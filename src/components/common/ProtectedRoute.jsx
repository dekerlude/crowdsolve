import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Redirect guests to login and keep admin pages restricted by role.
export function ProtectedRoute({ children, adminOnly = false }) {
  const { user, role } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (adminOnly && role !== 'Admin') return <Navigate to="/dashboard" replace />;
  return children;
}
