/* eslint-disable @typescript-eslint/no-var-requires */
/*eslint-disable node/no-unpublished-require */
const path = require('path')
const ImageminPlugin = require('imagemin-webpack')
const imageminOptipng = require('imagemin-optipng')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const TerserPlugin = require('terser-webpack-plugin')
const GitRevisionPlugin = require('git-revision-webpack-plugin')
const webpack = require('webpack')

const root = path.resolve(__dirname, 'src')

const TARGET = Object.freeze({
  ALL: 'all',
  DEV: 'dev',
  NODE: 'node',
  WEBVIEWS: 'webviews',
  WEBCHAT: 'webchat',
})

const MODE_DEV = 'development'
const MODE_PROD = 'production'
const hubtypeDefaults = {
  API_URL: 'https://api.hubtype.com',
  WEBCHAT_PUSHER_KEY: '434ca667c8e6cb3f641c',
}

const CONFIG_ENVIRONMENTS = ['production', 'staging', 'local']

const resolveConfig = {
  extensions: ['*', '.js', '.jsx', '.ts', '.tsx'],
  alias: {
    BotonicProject: path.resolve(__dirname, 'src'),
    '@botonic/react': path.resolve('./node_modules/@botonic/react'),
    '@botonic/core': path.resolve('./node_modules/@botonic/core'),
  },
}

const terserPlugin = new TerserPlugin({
  terserOptions: {
    keep_fnames: true,
    sourceMap: true,
  },
})

const typescriptLoaderConfig = {
  test: /\.(js|jsx|ts|tsx)$/,
  //exclude: /node_modules[\/\\](?!(@botonic)[\/\\])/,
  exclude: /node_modules[/\\](?!(@botonic\/(core|react))[/\\])/,
  use: {
    loader: 'babel-loader',
    options: {
      sourceType: 'unambiguous', //https://github.com/babel/babel/issues/8900
      cacheDirectory: true,
      presets: [
        '@babel/react',
        // babel/env before typescript to avoid losing constructor auto-assign https://github.com/babel/babel/issues/8752#issuecomment-486541662
        [
          '@babel/env',
          {
            modules: false, // Needed for tree shaking to work.
          },
        ],
        '@babel/typescript',
      ],
      plugins: [
        require('@babel/plugin-proposal-object-rest-spread'),
        require('@babel/plugin-proposal-class-properties'),
        //require('babel-plugin-add-module-exports'),
        require('@babel/plugin-transform-runtime'),
      ],
    },
  },
}

const fileLoaderConfig = {
  test: /\.(png|svg|jpg|gif|glb|gltf|obj|fbx|mtl)$/,
  use: [
    {
      loader: 'file-loader',
      options: {
        outputPath: 'assets',
      },
    },
  ],
}

const nullLoaderConfig = {
  test: /\.(scss|css)$/,
  use: 'null-loader',
}

const stylesLoaderConfig = {
  test: /\.(scss|css)$/,
  use: ['style-loader', 'css-loader', 'sass-loader'],
}

const imageminPlugin = new ImageminPlugin({
  bail: false,
  cache: false,
  imageminOptions: {
    plugins: [
      imageminOptipng({
        optimizationLevel: 5,
      }),
    ],
  },
})

function log(message) {
  // using errors to avoid screwing up webpack-bundle-analyzer when running with --profile
  console.error(message)
}

function htmlWebpackPlugin(templateName) {
  return new HtmlWebpackPlugin({
    template:
      './node_modules/@botonic/react/src/' + templateName + '.template.html',
    filename: 'index.html',
  })
}

function getConfigEnvironment() {
  const configEnvironment = String(process.env.ENVIRONMENT).toLowerCase()
  if (!CONFIG_ENVIRONMENTS.includes(configEnvironment)) {
    console.error(
      `You need to set env var ENVIRONMENT to one of these: ${CONFIG_ENVIRONMENTS}. Current value: ${configEnvironment}`
    )
    // eslint-disable-next-line no-process-exit
    process.exit(1)
  }
  return configEnvironment
}

function getPlugins(mode, target) {
  const environment = getConfigEnvironment()
  log(
    `Generating bundle for: ${target}\nWebpack running on mode '${mode}' with env var ENVIRONMENT set to: ${environment}`
  )
  const gitRevisionPlugin = new GitRevisionPlugin()
  const package = require('./package.json')
  return [
    imageminPlugin,
    gitRevisionPlugin,
    new webpack.EnvironmentPlugin({
      HUBTYPE_API_URL: process.env.HUBTYPE_API_URL || hubtypeDefaults.API_URL,
      BOTONIC_TARGET: target,
      WEBCHAT_PUSHER_KEY:
        process.env.WEBCHAT_PUSHER_KEY || hubtypeDefaults.WEBCHAT_PUSHER_KEY,
      BOTONIC_PROJECT_ROOT: JSON.stringify(path.resolve(__dirname, 'src')),
      ENVIRONMENT: environment,
      GIT_VERSION: JSON.stringify(gitRevisionPlugin.version()),
      GIT_COMMITHASH: JSON.stringify(gitRevisionPlugin.commithash()),
      GIT_BRANCH: JSON.stringify(gitRevisionPlugin.branch()),
      PACKAGE_VERSION: package.version,
    }),
  ]
}

function sourceMap(mode) {
  // changing it from inline-source-map to cheap-eval-source-map, build time improved from 48s to 40s
  if (mode === MODE_PROD) {
    // Typescript: "inline-source-map" does not map Typescript correctly but there's a patch I didn't test https://github.com/webpack/webpack/issues/7172#issuecomment-414115819
    // from https://webpack.js.org/configuration/devtool/ inline-source-map is slow and not good for production
    //return 'cheap-eval-source-map'; // fast builds, not for production, transformed code (lines only)

    // slow, good for production.A full SourceMap is emitted as a separate file. but doesn't add a reference comment to the bundle. Useful if you only want SourceMaps to map error stack traces from error reports, but don't want to expose your SourceMap for the browser development tools.
    return 'hidden-source-map'
  } else if (mode === MODE_DEV) {
    // 'eval-source-map' would be a good fit for staging (slow but generates original code)
    // from documentation: quick build time, very quick rebuild, transformed code (lines only)
    return 'cheap-eval-source-map' //callstacks show links to TS code
  } else {
    throw new Error(
      'Invalid mode argument (' + mode + '). See package.json scripts'
    )
  }
}

function botonicDevConfig(mode, environment) {
  return {
    optimization: {
      minimizer: [terserPlugin],
    },
    mode,
    devtool: sourceMap(mode),
    target: 'web',
    entry: path.resolve('webpack-entries', 'dev-entry.ts'),

    module: {
      rules: [typescriptLoaderConfig, fileLoaderConfig, stylesLoaderConfig],
    },
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'webchat.botonic.js',
      library: 'Botonic',
      libraryTarget: 'umd',
      libraryExport: 'app',
      publicPath: './',
    },
    resolve: resolveConfig,
    devServer: {
      contentBase: path.join(__dirname, 'dist'),
      watchContentBase: true,
      historyApiFallback: true,
      publicPath: '/',
      hot: true,
    },
    plugins: [
      htmlWebpackPlugin('webchat'),
      new webpack.HotModuleReplacementPlugin(),
      ...getPlugins(mode, TARGET.DEV),
    ],
  }
}

function botonicWebchatConfig(mode, environment) {
  return {
    optimization: {
      minimizer: [terserPlugin],
    },
    mode,
    devtool: sourceMap(mode),
    target: 'web',
    entry: path.resolve('webpack-entries', 'webchat-entry.ts'),
    module: {
      rules: [typescriptLoaderConfig, fileLoaderConfig, stylesLoaderConfig],
    },
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'webchat.botonic.js',
      library: 'Botonic',
      libraryTarget: 'umd',
      libraryExport: 'app',
      publicPath: './',
    },
    resolve: resolveConfig,
    devServer: {
      contentBase: path.join(__dirname, 'dist'),
      watchContentBase: true,
      historyApiFallback: true,
      publicPath: '/',
      hot: true,
    },
    plugins: [
      htmlWebpackPlugin('webchat'),
      new webpack.HotModuleReplacementPlugin(),
      ...getPlugins(mode, TARGET.WEBCHAT),
    ],
  }
}

function botonicWebviewsConfig(mode, environment) {
  return {
    optimization: {
      sideEffects: true, // critical so that tree-shaking discards browser code from @botonic/react
      usedExports: true,
      minimize: true,
      minimizer: mode === MODE_PROD ? [terserPlugin] : [],
    },
    mode: mode,
    devtool: sourceMap(mode),
    target: 'web',
    entry: path.resolve('webpack-entries', 'webviews-entry.ts'),
    output: {
      path: path.resolve(__dirname, 'dist/webviews'),
      filename: 'webviews.js',
      library: 'BotonicWebview',
      libraryTarget: 'umd',
      libraryExport: 'app',
    },
    module: {
      rules: [
        typescriptLoaderConfig,
        {
          test: /\.(png|svg|jpg|gif)$/,
          use: [
            {
              loader: 'file-loader',
              options: {
                outputPath: '../assets',
              },
            },
          ],
        },
        stylesLoaderConfig,
      ],
    },
    resolve: resolveConfig,
    plugins: [
      htmlWebpackPlugin('webview'),
      ...getPlugins(mode, TARGET.WEBVIEWS),
    ],
  }
}

function botonicServerConfig(mode, environment) {
  return {
    optimization: {
      sideEffects: true, // critical so that tree-shaking discards browser code from @botonic/react
      minimizer: mode === MODE_PROD ? [terserPlugin] : [],
    },
    context: root,
    // 'mode' removed so that we're forced to be explicit
    target: 'node',
    entry: path.resolve('webpack-entries', 'node-entry.ts'),
    output: {
      filename: 'bot.js',
      library: 'bot',
      libraryTarget: 'umd',
      libraryExport: 'app',
    },
    module: {
      rules: [typescriptLoaderConfig, fileLoaderConfig, nullLoaderConfig],
    },
    resolve: resolveConfig,
    plugins: getPlugins(mode, TARGET.NODE),
  }
}

module.exports = function (env, argv) {
  if (env.target === 'all') {
    return [
      botonicServerConfig(argv.mode),
      botonicWebviewsConfig(argv.mode),
      botonicWebchatConfig(argv.mode),
    ]
  } else if (env.target === 'dev') {
    return [botonicDevConfig(argv.mode)]
  } else if (env.target === 'node') {
    return [botonicServerConfig(argv.mode)]
  } else if (env.target === 'webviews') {
    return [botonicWebviewsConfig(argv.mode)]
  } else if (env.target === 'webchat') {
    return [botonicWebchatConfig(argv.mode)]
  }
  throw new Error(`Invalid target ${env.target}`)
}
