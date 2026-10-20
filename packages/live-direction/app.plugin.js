const { createRunOncePlugin, withAndroidManifest, withInfoPlist } = require('expo/config-plugins');

const pkg = require('./package.json');

const DEFAULT_LOCALES = ['en', 'ar'];

/**
 * Prebuild-time configuration for react-native-live-direction.
 *
 * Declares the locales the app supports so the platform knows RTL is possible.
 * The runtime direction switch itself is handled by the native module, which is
 * autolinked — no config plugin is required for it.
 */
function withLiveDirection(config, props = {}) {
  const { locales = DEFAULT_LOCALES, supportsRTL = true } = props;

  config = withAndroidManifest(config, (cfg) => {
    const application = cfg.modResults.manifest.application?.[0];
    if (application && supportsRTL) {
      application.$['android:supportsRtl'] = 'true';
    }
    return cfg;
  });

  config = withInfoPlist(config, (cfg) => {
    cfg.modResults.CFBundleLocalizations = locales;
    cfg.modResults.CFBundleAllowMixedLocalizations = true;
    return cfg;
  });

  return config;
}

module.exports = createRunOncePlugin(withLiveDirection, pkg.name, pkg.version);
