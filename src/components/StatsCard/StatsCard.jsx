import { motion } from 'framer-motion';
import './StatsCard.css';

/**
 * StatsCard - Displays a single stat metric
 * Used on Dashboard and Analytics pages
 */
const StatsCard = ({ title, value, icon, color, subtitle, delay = 0 }) => {
  return (
    <motion.div
      className="stats-card"
      style={{ '--card-accent': color }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="stats-card-header">
        <div className="stats-card-icon" style={{ background: `${color}22`, color }}>
          {icon}
        </div>
        <div className="stats-card-trend">{subtitle}</div>
      </div>
      <div className="stats-card-value">{value}</div>
      <div className="stats-card-title">{title}</div>
      <div className="stats-card-bar" style={{ background: color }} />
    </motion.div>
  );
};

export default StatsCard;
