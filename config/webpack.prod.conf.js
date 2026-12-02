const path = require('path')
const { merge } = require('webpack-merge')
const { VueLoaderPlugin } = require('vue-loader')

function resolve (dir) {
  return path.join(__dirname, '..', dir)
}

const commonConfig = {
  mode: 'production',
  resolve: {
    extensions: ['.vue', '.js'],
    alias: {
      '@': resolve('src')
    }
  },
  output: {
    path: resolve('dist/')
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
  externals: {
    vue: { commonjs: 'vue', commonjs2: 'vue', amd: 'vue', root: 'Vue', window: 'Vue' }
  },
  plugins: [
    new VueLoaderPlugin()
  ]
}
module.exports = [
  merge(commonConfig, {
    entry: resolve('src/index.js'),
    output: {
      filename: 'vue-rangedate-picker.min.js',
      libraryTarget: 'window',
      library: 'VueRangedatePicker',
      libraryExport: 'default'
    }
  }),
  merge(commonConfig, {
    entry: resolve('src/RangedatePicker.vue'),
    optimization: {
      minimize: false
    },
    output: {
      filename: 'vue-rangedate-picker.js',
      libraryTarget: 'umd',
      library: 'vue-rangedate-picker',
      libraryExport: 'default',
      globalObject: 'this',
      umdNamedDefine: true
    }
  })
]
