import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, token, loading } = useAuthStore();
  const location = useLocation();

  // If we have a token but loading is still true, wait for checkAuth
  if (loading && token) {
    return null;
  }

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const role = user?.role?.toLowerCase();

  // Wait if user data hasn't arrived yet but token exists (should be handled by checkAuth loading)
  if (!role && token) {
    return null;
  }

  if (allowedRoles && !allowedRoles.some(r => r.toLowerCase() === role)) {
    // If logged in but unauthorized, redirect to their specific dashboard instead of landing
    if (role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (role === 'psikolog') return <Navigate to="/psikolog/dashboard" replace />;
    return <Navigate to="/chat" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
