/**
 * React Native's Modal computes its container side once, at import:
 *   const side = I18nManager.getConstants().isRTL ? 'right' : 'left';
 * which freezes the value for the lifetime of the JS runtime.
 *
 * Rather than copying the whole component, this wraps the real one and pins both
 * inline edges. The animation type, presentation and accessibility behaviour all
 * stay in React Native's implementation.
 */

const React = require('react');

const RealModalModule = require('react-native/Libraries/Modal/Modal');
const RealModal = RealModalModule.default || RealModalModule;

const fillBothEdges = { left: 0, right: 0 };

function Modal(props) {
  return React.createElement(RealModal, {
    ...props,
    style: [props.style, fillBothEdges],
  });
}

Modal.displayName = 'Modal';

module.exports = Modal;
module.exports.default = Modal;
