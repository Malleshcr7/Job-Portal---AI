import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, loading } = useAuthContext();

  const handleLogout = () => {
    // Spring Security's default logout URL is /logout
    window.location.href = '/logout';
  };

  if (loading) {
    return null; // Don't render navbar until auth state is known
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-blue-600">JobPortal</Link>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-gray-600 hover:text-blue-500">Home</Link>
            {isAuthenticated && user.role === 'RECRUITER' && (
              <Link to="/post-job" className="text-gray-600 hover:text-blue-500">Post a Job</Link>
            )}
            {isAuthenticated ? (
              <>
                <span className="text-gray-700">Welcome, {user.name}</span>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;