import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isAuthenticated } from '../services/authService';

export function PrivateRoute() {
  const location = useLocation();

  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
}
