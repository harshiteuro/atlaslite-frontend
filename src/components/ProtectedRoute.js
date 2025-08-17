import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const isAuthenticated = !!localStorage.getItem('authToken');

  console.log('ProtectedRoute check:', { isAuthenticated, pathname: location.pathname });

  if (!isAuthenticated) {
    // Redirect to login page with the current location as state
    // This allows us to redirect back to the intended page after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
