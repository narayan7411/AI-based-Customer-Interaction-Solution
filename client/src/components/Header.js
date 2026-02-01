import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-icon">💪</div>
          <div className="logo-text">
            <h1>Iron Lady</h1>
            <p>AI Assistant</p>
          </div>
        </div>
        <div className="header-subtitle">
          Your intelligent fitness and wellness guide
        </div>
      </div>
    </header>
  );
};

export default Header;
