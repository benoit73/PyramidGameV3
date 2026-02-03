module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/build/'],
  testMatch: ['**/tests/**/*.(test|spec).(ts|tsx)'],
};
