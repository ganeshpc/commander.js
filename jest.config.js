const config = {
  testEnvironment: 'node',
  collectCoverage: true,
  // transform removed: no TypeScript support
  testPathIgnorePatterns: ['/node_modules/'],
};

module.exports = config;
