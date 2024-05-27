module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // "transform-remove-console",
    'react-native-reanimated/plugin'
  ],
  env: {
    production: {
      plugins: ["transform-remove-console"],     //removing consoles.log from app during release (production) versions
    },
  },
};