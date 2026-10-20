const { getDefaultConfig } = require('expo/metro-config');
const { withLiveDirection } = require('react-native-live-direction/metro');

module.exports = withLiveDirection(getDefaultConfig(__dirname));
