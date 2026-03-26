import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdEdit, MdDelete, MdBookmark, MdBookmarkBorder, MdLocationOn, MdCalendarToday, MdOpenInNew } from 'react-icons/md';
import { motion } from 'framer-motion';
import { formatDate, formatSalary, getInitials, getCompanyLogoUrl } from '../../utils/helpers';
import { STATUS_COLORS } from '../../utils/constants';
import './JobCard.css';

/**
 * JobCard - Displays a single job application card with actions
 */
const JobCard = ({ application, onDelete, onBookmark }) => {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();

  const { id, company, role, location, salary, platform, status, appliedDate, interviewDate, bookmarked } = application;
  const statusStyle = STATUS_COLORS[status] || { bg: '#f3f4f6', text: '#374151' };

  return (
    <motion.div
      className="job-card"
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
    >
      {/* Header */}
      <div className="job-card-header">
        <div className="job-card-logo-wrapper">
          {!imgError ? (
            <img
              src={getCompanyLogoUrl(company)}
              alt={company}
              className="job-card-logo"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="job-card-logo-fallback">
              {getInitials(company)}
            </div>
          )}
        </div>

        <div className="job-card-info">
          <h3 className="job-card-role">{role}</h3>
          <p className="job-card-company">{company}</p>
        </div>

        {/* Bookmark button */}
        <button
          className={`job-card-bookmark ${bookmarked ? 'bookmarked' : ''}`}
          onClick={() => onBookmark(id)}
          title={bookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          {bookmarked ? <MdBookmark size={20} /> : <MdBookmarkBorder size={20} />}
        </button>
      </div>

      {/* Meta */}
      <div className="job-card-meta">
        <span className="job-card-meta-item">
          <MdLocationOn size={14} />
          {location}
        </span>
        <span className="job-card-meta-item">
          <MdCalendarToday size={14} />
          {formatDate(appliedDate)}
        </span>
      </div>

      {/* Tags row */}
      <div className="job-card-tags">
        <span
          className="job-card-status"
          style={{ background: statusStyle.bg, color: statusStyle.text }}
        >
          {status}
        </span>
        <span className="job-card-platform">{platform}</span>
        <span className="job-card-salary">{formatSalary(salary)}</span>
      </div>

      {/* Interview date if exists */}
      {interviewDate && (
        <div className="job-card-interview">
          🗓 Interview: {formatDate(interviewDate)}
        </div>
      )}

      {/* Actions */}
      <div className="job-card-actions">
        <button
          className="job-card-btn job-card-btn-edit"
          onClick={() => navigate(`/applications/${id}`)}
        >
          <MdEdit size={15} /> Edit
        </button>
        <button
          className="job-card-btn job-card-btn-delete"
          onClick={() => onDelete(id)}
        >
          <MdDelete size={15} /> Delete
        </button>
      </div>
    </motion.div>
  );
};

export default JobCard;
