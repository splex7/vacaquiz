import React from 'react';

const BottomNav = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: 'parent', label: 'Decks' },
    // { id: 'settings', label: 'Settings' } // Future enhancement
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`nav-button ${currentView === item.id ? 'active' : ''}`}
          onClick={() => setCurrentView(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;