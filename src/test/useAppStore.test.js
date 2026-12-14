import { useAppStore } from '../store/useAppStore';
import * as api from '../api/crowdsolveApi';

jest.mock('../api/crowdsolveApi', () => ({
  getIssues: jest.fn(), getPosts: jest.fn(),
  saveIssue: jest.fn(), updateIssue: jest.fn(), removeIssue: jest.fn(),
  savePost: jest.fn(), updatePost: jest.fn(), removePost: jest.fn()
}));

beforeEach(() => {
  jest.resetAllMocks();
  useAppStore.setState({ issues: [], posts: [], pending: [], error: '', loading: false });
});

test('keeps an offline report and sends it before refreshing the API data', async () => {
  const issue = { id: 'issue-new', title: 'Broken light' };
  api.saveIssue.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(issue);
  api.getIssues.mockResolvedValueOnce([issue]);
  api.getPosts.mockResolvedValueOnce([]);

  await useAppStore.getState().addIssue(issue);
  expect(useAppStore.getState().issues).toContainEqual(issue);
  expect(useAppStore.getState().pending).toHaveLength(1);

  await useAppStore.getState().loadApp();
  expect(api.saveIssue).toHaveBeenCalledTimes(2);
  expect(useAppStore.getState().pending).toHaveLength(0);
  expect(useAppStore.getState().issues).toContainEqual(issue);
});

test('does not replace saved data when replay still fails', async () => {
  const post = { id: 'post-new', content: 'Lost keys' };
  api.savePost.mockRejectedValue(new Error('offline'));
  await useAppStore.getState().addPost(post);
  await useAppStore.getState().loadApp();

  expect(api.getPosts).not.toHaveBeenCalled();
  expect(useAppStore.getState().posts).toContainEqual(post);
  expect(useAppStore.getState().pending).toHaveLength(1);
});
