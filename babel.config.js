module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins:[
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@theme': './src/theme',
          '@shared': './src/shared',
          '@navigation': './src/navigation',
          '@assets': './src/assets',
        }
     }
    ]
    
  ]
};
