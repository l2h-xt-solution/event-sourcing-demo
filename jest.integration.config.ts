import type { JestConfigWithTsJest } from 'ts-jest';

const config: JestConfigWithTsJest = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  rootDir: 'test',
  setupFiles: ['<rootDir>/setup.ts'],
  testMatch: ['<rootDir>/**/*.spec.ts'],
};

export default config;
