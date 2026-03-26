import { motion } from 'framer-motion';
import './Loader.css';

/**
 * Loader - Full-page or inline loading spinner
 */
const Loader = ({ fullPage = false }) => {
  return (
    <div className={`loader-wrapper ${fullPage ? 'loader-fullpage' : ''}`}>
      <motion.div
        className="loader-spinner"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
      />
      {fullPage && <p className="loader-text">Loading...</p>}
    </div>
  );
};

export default Loader;
