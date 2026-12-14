import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DashboardStats from '../components/common/DashboardStats';

test('shows current counts and links to the right section', () => {
  render(<MemoryRouter><DashboardStats stats={[
    { label: 'Open issues', value: 3, note: 'Needs attention', icon: 'issues', color: 'orange', to: '/issues' },
    { label: 'Issues resolved', value: 12, note: 'Completed', icon: 'check', color: 'green', to: '/issues' }
  ]} /></MemoryRouter>);

  expect(screen.getByText('03')).toBeInTheDocument();
  expect(screen.getByText('12')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /open issues/i })).toHaveAttribute('href', '/issues');
});
