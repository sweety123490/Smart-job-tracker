import { MdSearchOff } from 'react-icons/md';
import { motion } from 'framer-motion';
import './EmptyState.css';

/**
 * EmptyState - Shows when no data/results found
 */
const EmptyState = ({ title = 'No results found', message = 'Try adjusting your filters or add a new application.', icon, action }) => {
  return (
    <motion.div
      className="empty-state"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="empty-state-icon">
        {icon || <MdSearchOff size={48} />}
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-message">{message}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </motion.div>
  );
};

export default EmptyState;
