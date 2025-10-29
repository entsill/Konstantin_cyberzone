export default {
	mode: 'development',
	entry: './src/main.js',
	output: {
		filename: './dist/bundle.js',
	},
	module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
    ],
  }
};