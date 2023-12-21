module.exports = {
  extends: '@botonic/eslint-config/index.js',
  overrides: [
    {
      files: ['*.js'],
      rules: {
        'node/no-extraneous-require': 0,
      },
    },
  ],
}
