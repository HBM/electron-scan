import HtmlWebpackPlugin from 'html-webpack-plugin'
export default () => ({
  mode: 'production',
  devtool: false,
  entry: './src/renderer.tsx',
  target: 'electron-renderer',
  module: {
    rules: [
      {
        test: /\.tsx$/,
        use: {
          loader: 'esbuild-loader',
          options: {
            loader: 'tsx',
            target: 'es2020'
          }
        },
        exclude: /node_modules/
      },
      {
        test: /\.ts$/,
        use: {
          loader: 'esbuild-loader',
          options: {
            loader: 'ts',
            target: 'es2020'
          }
        },
        exclude: /node_modules/
      }
    ]
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js']
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: 'electron-scan',
      favicon: 'src/assets/hbk-logo.ico',
      template: 'src/index.html'
    })
  ]
})
