import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdMenu, MdAdd, MdSearch, MdNotifications } from 'react-icons/md';
import './Navbar.css';

const Navbar = ({ onMenuClick }) => {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      {/* Left: Hamburger */}
      <button className="navbar-menu-btn" onClick={onMenuClick} aria-label="Open menu">
        <MdMenu size={24} />
      </button>

      {/* Center: Brand (mobile) */}
      <div className="navbar-brand-mobile">
        <span>JobTracker</span>
      </div>

      {/* Right Actions */}
      <div className="navbar-actions">
        <button
          className="navbar-icon-btn"
          onClick={() => navigate('/applications/new')}
          title="Add Application"
        >
          <MdAdd size={20} />
        </button>
        <div className="navbar-avatar" title="User">
          SK
        </div>
      </div>
    </header>
  );
};

export default Navbar;
