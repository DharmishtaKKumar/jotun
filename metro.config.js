const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const {
 withSentryConfig
} = require("@sentry/react-native/metro");

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
const jsoMetroPluginConfig = require("obfuscator-io-metro-plugin")(
    {
      // for these option look javascript-obfuscator library options from  above url
      compact: false,
      sourceMap: false, // source Map generated after obfuscation is not useful right now so use default value i.e. false
      controlFlowFlattening: true,
      controlFlowFlatteningThreshold: 1,
      numbersToExpressions: true,
      simplify: true,
      stringArrayShuffle: true,
      splitStrings: true,
      stringArrayThreshold: 1,
    },
    {
      runInDev: false /* optional */,
      logObfuscatedFiles: true /* optional generated files will be located at ./.jso */,
    }
  );

module.exports = withSentryConfig(mergeConfig(getDefaultConfig(__dirname), jsoMetroPluginConfig));