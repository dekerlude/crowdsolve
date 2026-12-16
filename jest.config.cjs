module.exports = {
  roots: ['<rootDir>/src'],
  modulePathIgnorePatterns: ['<rootDir>/output/', '<rootDir>/tmp/', '<rootDir>/dist/'],
  testEnvironment: 'jsdom',
  setupFiles: ['<rootDir>/src/test/polyfills.cjs'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.js'],
  transform: {
    '^.+\\.[jt]sx?$': ['babel-jest', {
      presets: [
        ['@babel/preset-env', { targets: { node: 'current' } }],
        ['@babel/preset-react', { runtime: 'automatic' }]
      ]
    }]
  },
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/tmp/', '/output/']
};
