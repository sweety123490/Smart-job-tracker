import { NavLink, useLocation } from 'react-router-dom';
import {
  MdDashboard,
  MdWork,
  MdAddCircle,
  MdBarChart,
  MdClose,
} from 'react-icons/md';
import { motion, AnimatePresence } from 'framer-motion';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <MdDashboard /> },
  { path: '/applications', label: 'Applications', icon: <MdWork /> },
  { path: '/applications/new', label: 'Add Job', icon: <MdAddCircle /> },
  { path: '/analytics', label: 'Analytics', icon: <MdBarChart /> },
];

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="sidebar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}
        initial={false}
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="logo-icon">
            <MdWork size={22} />
          </div>
          <span className="logo-text">JobTracker</span>
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Close sidebar">
            <MdClose size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
              }
              onClick={onClose}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span className="sidebar-link-label">{item.label}</span>
              {location.pathname === item.path && (
                <motion.div
                  className="sidebar-active-indicator"
                  layoutId="activeIndicator"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <p className="sidebar-footer-text">Smart Job Tracker v1.0</p>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
