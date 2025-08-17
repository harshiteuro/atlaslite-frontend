import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const isAuthenticated = !!localStorage.getItem('authToken');

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="hero-section">
          <h1 className="hero-title">
            Welcome to <span className="highlight">ATSLite</span>
          </h1>
          <p className="hero-subtitle">
            Optimize your resume for Applicant Tracking Systems and increase your chances of landing interviews
          </p>
          <div className="hero-buttons">
            {isAuthenticated ? (
              <Link to="/ats" className="btn btn-primary">
                Go to ATS Scoring
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary">
                  Sign In to Get Started
                </Link>
                <Link to="/signup" className="btn btn-secondary">
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="features-section">
          <h2>Why Choose ATSLite?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📄</div>
              <h3>PDF Text Extraction</h3>
              <p>Automatically extract text content from your PDF resumes for accurate ATS analysis</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Smart Matching</h3>
              <p>Compare your resume against job descriptions to identify matching keywords and skills</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Detailed Analysis</h3>
              <p>Get comprehensive insights into your resume's ATS compatibility and improvement suggestions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Instant Results</h3>
              <p>Receive your ATS score and recommendations in seconds, not hours</p>
            </div>
          </div>
        </div>

        {!isAuthenticated && (
          <div className="cta-section">
            <h2>Ready to Optimize Your Resume?</h2>
            <p>Join thousands of job seekers who have improved their interview success rate</p>
            <div className="cta-buttons">
              <Link to="/signup" className="btn btn-primary">
                Create Free Account
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
