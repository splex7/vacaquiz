
import React from 'react';

const Header = ({ title, showBackButton, onBack }) => {
  return (
    <header className="app-header">
      {showBackButton && (
        <button className="back-button" onClick={onBack}>
          &lt; Back
        </button>
      )}
      <h1>{title}</h1>
      {/* This is a placeholder to balance the flexbox layout when the back button is present */}
      {showBackButton && <div className="back-button-placeholder" style={{ width: '60px' }}></div>}
    </header>
  );
};

export default Header;
