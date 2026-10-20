/**
 * Metro config wrapper.
 *
 *     const { getDefaultConfig } = require('expo/metro-config');
 *     const { withLiveDirection } = require('react-native-live-direction/metro');
 *
 *     module.exports = withLiveDirection(getDefaultConfig(__dirname));
 *
 * It redirects React Native's own I18nManager and Modal modules to this package's
 * live implementations. The redirect happens after normal resolution, so it is
 * independent of specifiers, package exports conditions and platform extensions.
 */

const path = require('path');

const PACKAGE_ROOT = __dirname;
const SHIMS = path.join(PACKAGE_ROOT, 'src', 'shims');

function resolveInProject(projectRoot, specifier) {
  return require.resolve(specifier, { paths: [projectRoot] });
}

function buildRedirects(projectRoot, { modal = true } = {}) {
  const redirects = new Map();

  redirects.set(
    resolveInProject(projectRoot, 'react-native/Libraries/ReactNative/I18nManager.js'),
    path.join(SHIMS, 'I18nManager.js')
  );

  if (modal) {
    redirects.set(
      resolveInProject(projectRoot, 'react-native/Libraries/Modal/Modal.js'),
      path.join(SHIMS, 'Modal.js')
    );
  }

  return redirects;
}

function withLiveDirection(config, options = {}) {
  const projectRoot = options.projectRoot || config.projectRoot || process.cwd();

  let redirects;
  try {
    redirects = buildRedirects(projectRoot, options);
  } catch (error) {
    throw new Error(
      '[react-native-live-direction] Could not resolve React Native internals. ' +
        'This package tracks React Native internals and may not support your version yet.\n' +
        `Original error: ${error.message}`
    );
  }

  return {
    ...config,
    resolver: {
      ...config.resolver,
      resolveRequest(context, moduleName, platform) {
        const upstream = context.resolveRequest;
        if (typeof upstream !== 'function') {
          throw new Error(
            '[react-native-live-direction] Metro did not provide context.resolveRequest. ' +
              'Remove the withLiveDirection wrapper or upgrade Metro.'
          );
        }

        const resolution = upstream(context, moduleName, platform);

        // Don't redirect requires coming from our own shims: the Modal shim
        // legitimately loads the real React Native implementation.
        const origin = context.originModulePath || '';
        if (origin.startsWith(PACKAGE_ROOT)) {
          return resolution;
        }

        if (resolution && resolution.type === 'sourceFile') {
          const shim = redirects.get(resolution.filePath);
          if (shim) {
            return { ...resolution, filePath: shim };
          }
        }

        return resolution;
      },
    },
  };
}

module.exports = { withLiveDirection };
