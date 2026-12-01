// Runtime fingerprint settings (read by expo-updates and EAS).
// Skip the app version + build number, so a version bump alone
// doesn't create a new runtime and cut older installs off from OTA updates.
// Must stay .cjs: package.json has "type": "module", and a .js file is silently ignored.
const { DEFAULT_SOURCE_SKIPS, SourceSkips } = require("expo/fingerprint");

/** @type {import('expo/fingerprint').Config} */
module.exports = {
  sourceSkips: DEFAULT_SOURCE_SKIPS | SourceSkips.ExpoConfigVersions,
};
