module.exports = function (api) {
  api.cache(true);
  return {
    // Expo SDK 54 already owns the automatic JSX transform. Adding the
    // NativeWind preset would register a second transform in development.
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }]],
    plugins: ['react-native-worklets/plugin'],
  };
};
