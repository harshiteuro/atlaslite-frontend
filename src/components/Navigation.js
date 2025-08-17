import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authAPI } from '../services/api';
import './Navigation.css';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = !!localStorage.getItem('authToken');

  const handleLogout = () => {
    // Remove JWT token from localStorage
    localStorage.removeItem('authToken');
    console.log('Logged out successfully - token removed');
    navigate('/login');
  };

  // Don't show navigation on login/signup pages
  if (location.pathname === '/login' || location.pathname === '/signup') {
    return null;
  }

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <Link to="/" className="nav-logo">
            ATSLite
          </Link>
        </div>
        
        <div className="nav-menu">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </Link>
          <Link to="/ats" className={`nav-link ${location.pathname === '/ats' ? 'active' : ''}`}>
            ATS Scoring
          </Link>
        </div>

        <div className="nav-auth">
          {isAuthenticated ? (
            <div className="auth-buttons">
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="nav-btn login-btn">
                Sign In
              </Link>
              <Link to="/signup" className="nav-btn signup-btn">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
