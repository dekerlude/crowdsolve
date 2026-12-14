import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';

// UI tests use a controlled API boundary instead of the Vite environment.
jest.mock('../api/crowdsolveApi', () => ({
  getIssues: jest.fn().mockResolvedValue([]), getPosts: jest.fn().mockResolvedValue([]),
  saveIssue: jest.fn(), updateIssue: jest.fn(), removeIssue: jest.fn(),
  savePost: jest.fn(), updatePost: jest.fn(), removePost: jest.fn()
}));

afterEach(() => {
  cleanup();
  localStorage.clear();
});
