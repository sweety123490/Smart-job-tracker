import { STATUS_OPTIONS, PLATFORM_OPTIONS, LOCATION_TYPE_OPTIONS } from '../../utils/constants';
import './Filters.css';

/**
 * Filters - Panel with dropdowns for status, platform, location type, and bookmark
 */
const Filters = ({ filters, onFilterChange, onClear }) => {
  const hasActiveFilters =
    (filters.status && filters.status !== 'All') ||
    (filters.platform && filters.platform !== 'All') ||
    (filters.locationType && filters.locationType !== 'All') ||
    filters.bookmarked;

  return (
    <div className="filters-panel">
      {/* Status */}
      <select
        className="filter-select"
        value={filters.status || 'All'}
        onChange={(e) => onFilterChange('status', e.target.value)}
      >
        <option value="All">All Statuses</option>
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      {/* Platform */}
      <select
        className="filter-select"
        value={filters.platform || 'All'}
        onChange={(e) => onFilterChange('platform', e.target.value)}
      >
        <option value="All">All Platforms</option>
        {PLATFORM_OPTIONS.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>

      {/* Location Type */}
      <select
        className="filter-select"
        value={filters.locationType || 'All'}
        onChange={(e) => onFilterChange('locationType', e.target.value)}
      >
        <option value="All">All Locations</option>
        {LOCATION_TYPE_OPTIONS.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>

      {/* Bookmarked toggle */}
      <label className="filter-checkbox-label">
        <input
          type="checkbox"
          checked={!!filters.bookmarked}
          onChange={(e) => onFilterChange('bookmarked', e.target.checked)}
          className="filter-checkbox"
        />
        <span>Bookmarked Only</span>
      </label>

      {/* Clear filters */}
      {hasActiveFilters && (
        <button className="filter-clear-btn" onClick={onClear}>
          Clear Filters
        </button>
      )}
    </div>
  );
};

export default Filters;
