import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ToastProvider } from '../context/ToastContext';
import Login from '../pages/Login';
import AdminSignup from '../pages/AdminSignup';

function open(Page, url = '/login') {
  render(<MemoryRouter initialEntries={[url]}><AuthProvider><ToastProvider><Page /></ToastProvider></AuthProvider></MemoryRouter>);
}

test('login identifies malformed email with an accessible error', () => {
  open(Login);
  const email = screen.getByLabelText('Email address');
  fireEvent.change(email, { target: { value: 'invalid' } });
  fireEvent.click(screen.getByRole('button', { name: /^Log in/ }));
  expect(email).toHaveAttribute('aria-invalid', 'true');
  expect(email).toHaveAccessibleDescription('Enter a valid email address.');
});

test('resident signup accepts surrounding email whitespace', () => {
  open(Login, '/login?mode=signup');
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: '  resident@example.com  ' } });
  fireEvent.click(screen.getByRole('button', { name: /Create account/ }));
  expect(screen.getByLabelText('Email address')).toHaveAttribute('aria-invalid', 'false');
  expect(screen.getByText('Enter your full name.')).toBeInTheDocument();
});

test('admin signup accepts trimmed email and requires five numeric code digits', () => {
  open(AdminSignup);
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: ' admin@example.com ' } });
  fireEvent.change(screen.getByLabelText('Admin code'), { target: { value: 'abcde' } });
  fireEvent.click(screen.getByRole('button', { name: /Create Admin account/ }));
  expect(screen.getByLabelText('Email address')).toHaveAttribute('aria-invalid', 'false');
  expect(screen.getByLabelText('Admin code')).toHaveAccessibleDescription('Enter the 5-digit admin code.');
});
