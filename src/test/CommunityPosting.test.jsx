import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ToastProvider } from '../context/ToastContext';
import { useAppStore } from '../store/useAppStore';
import Community from '../pages/Community';

const originalAddPost = useAppStore.getState().addPost;
afterEach(() => useAppStore.setState({ addPost: originalAddPost }));

function openCommunity(addPost) {
  localStorage.setItem('crowdsolve_user', JSON.stringify({ id: 'resident', name: 'Demo Resident', email: 'demo@example.com', role: 'Resident', block: 'A' }));
  useAppStore.setState({ posts: [], addPost });
  render(<AuthProvider><ToastProvider><MemoryRouter><Community /></MemoryRouter></ToastProvider></AuthProvider>);
  fireEvent.change(screen.getByRole('textbox', { name: 'Write a community post' }), { target: { value: 'Can someone recommend a plumber?' } });
}

test('a slow save cannot publish the same draft twice', async () => {
  let finish;
  const addPost = jest.fn(() => new Promise(resolve => { finish = resolve; }));
  openCommunity(addPost);
  const button = screen.getByRole('button', { name: /Share post/ });
  fireEvent.click(button);
  expect(button).toBeDisabled();
  fireEvent.click(button);
  expect(addPost).toHaveBeenCalledTimes(1);
  await act(async () => finish());
  expect(screen.getByRole('textbox', { name: 'Write a community post' })).toHaveValue('');
});

test('a failed save keeps the draft and allows retry', async () => {
  openCommunity(jest.fn().mockRejectedValue(new Error('Storage full')));
  fireEvent.click(screen.getByRole('button', { name: /Share post/ }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not save your post');
  expect(screen.getByRole('textbox', { name: 'Write a community post' })).toHaveValue('Can someone recommend a plumber?');
  expect(screen.getByRole('button', { name: /Share post/ })).toBeEnabled();
});
