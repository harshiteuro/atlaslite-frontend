import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1 className="error-title">Page Not Found</h1>
        <p className="error-message">
          Oops! The page you're looking for doesn't exist.
        </p>
        <p className="error-description">
          The page might have been moved, deleted, or you entered the wrong URL.
        </p>
        <div className="action-buttons">
          <Link to="/" className="btn btn-primary">
            Go Home
          </Link>
          <Link to="/ats" className="btn btn-secondary">
            ATS Scoring
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
