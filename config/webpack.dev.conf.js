const path = require('path')
const webpack = require('webpack')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const { VueLoaderPlugin } = require('vue-loader')

function resolve (dir) {
  return path.join(__dirname, '..', dir)
}

module.exports = {
  mode: 'development',
  entry: {
    tests: 'mocha-loader!./test/unit/index.js',
    demo: './src/demo.js'
  },
  resolve: {
    extensions: ['.js', '.vue'],
    alias: {
      vue: 'vue/dist/vue.esm-bundler.js',
      '@': resolve('src')
    }
  },
  output: {
    path: resolve('test/unit'),
    filename: '[name].js',
    publicPath: '/'
  },
  module: {
    rules: [{
      test: /\.js$/,
      exclude: /node_modules|vue\/dist/,
      loader: 'babel-loader'
    },
    {
      test: /\.vue$/,
      loader: 'vue-loader'
    },
    {
      test: /\.css$/,
      use: ['vue-style-loader', { loader: 'css-loader', options: { esModule: false } }]
    }]
  },
  plugins: [
    new VueLoaderPlugin(),
    new webpack.DefinePlugin({
      __VUE_OPTIONS_API__: true,
      __VUE_PROD_DEVTOOLS__: false,
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
    }),
    new webpack.ProvidePlugin({ process: 'process/browser' }),
    new CopyWebpackPlugin({ patterns: [ { from: resolve('src/assets'), to: 'assets', noErrorOnMissing: true } ] })
  ],
  devServer: {
    static: { directory: resolve('test/unit') },
    hot: true,
    open: true
  },
  devtool: 'eval-source-map'
}
