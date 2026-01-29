import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const PrivateRoute = () => {
  const { user, loading } = useAuth();

  // If the authentication status is still being checked, show a loading indicator
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div>Loading...</div>
      </div>
    );
  }

  // If the user is authenticated, render the child route.
  // The <Outlet /> component renders the actual page component we are protecting.
  // If not authenticated, redirect to the /login page.
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;