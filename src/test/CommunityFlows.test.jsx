import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ToastProvider } from '../context/ToastContext';
import { useAppStore } from '../store/useAppStore';
import Polls from '../pages/Polls';
import Events from '../pages/Events';

const resident = (id) => ({ id, name: 'Demo Resident', email: `${id}@example.com`, role: 'Resident', block: 'A' });

function openPage(Page, user) {
  localStorage.setItem('crowdsolve_user', JSON.stringify(user));
  return render(<AuthProvider><ToastProvider><MemoryRouter><Page /></MemoryRouter></ToastProvider></AuthProvider>);
}

beforeEach(() => {
  useAppStore.setState({ polls: [{
    id: 'poll-1', question: 'Choose a day', options: [
      { id: 'sat', text: 'Saturday', votes: 1 }, { id: 'sun', text: 'Sunday', votes: 0 }
    ], totalVotes: 1, hasVoted: true, selectedOptionId: 'sat'
  }], events: [] });
});

test('another resident can vote without inheriting the first resident’s choice', () => {
  const first = openPage(Polls, resident('user-002'));
  fireEvent.click(screen.getByRole('button', { name: 'Sunday' }));
  expect(screen.getByText(/Sunday \(Your vote\)/)).toBeInTheDocument();
  first.unmount();

  openPage(Polls, resident('user-001'));
  expect(screen.getByText(/Saturday \(Your vote\)/)).toBeInTheDocument();
});

test('a resident can browse events but cannot create one', () => {
  openPage(Events, resident('user-002'));
  expect(screen.queryByRole('button', { name: 'Add event' })).not.toBeInTheDocument();
});
