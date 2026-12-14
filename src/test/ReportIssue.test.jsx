import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ToastProvider } from '../context/ToastContext';
import { useAppStore } from '../store/useAppStore';
import ReportIssue from '../pages/ReportIssue';

test('shows validation errors and focuses the issue title', () => {
  localStorage.setItem('crowdsolve_user', JSON.stringify({
    id: 'user-001', name: 'Kartik Sehgal', email: 'resident@crowdsolve.com', role: 'Resident'
  }));
  useAppStore.setState({ issues: [] });

  render(<AuthProvider><ToastProvider><MemoryRouter><ReportIssue /></MemoryRouter></ToastProvider></AuthProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Submit Issue' }));

  expect(screen.getByText('Use at least 5 characters.')).toBeInTheDocument();
  expect(screen.getByLabelText('Issue title')).toHaveFocus();
  expect(useAppStore.getState().issues).toHaveLength(0);
});
