import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ProtectedRoute } from '../components/common/ProtectedRoute';

function openAdminPage() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/login" element={<p>Sign in</p>} />
          <Route path="/dashboard" element={<p>Resident dashboard</p>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><p>Admin controls</p></ProtectedRoute>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
}

test('a guest is sent to login', () => {
  openAdminPage();
  expect(screen.getByText('Sign in')).toBeInTheDocument();
});

test('a resident cannot open the admin page', () => {
  localStorage.setItem('crowdsolve_user', JSON.stringify({ id: 'resident-1', email: 'resident@example.com', role: 'Resident' }));
  openAdminPage();
  expect(screen.getByText('Resident dashboard')).toBeInTheDocument();
});

test('an admin can open the admin page', () => {
  localStorage.setItem('crowdsolve_user', JSON.stringify({ id: 'admin-1', email: 'admin@example.com', role: 'Admin' }));
  openAdminPage();
  expect(screen.getByText('Admin controls')).toBeInTheDocument();
});
