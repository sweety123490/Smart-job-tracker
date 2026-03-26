import { MdSearch, MdClose } from 'react-icons/md';
import './SearchBar.css';

/**
 * SearchBar - Reusable search input with clear button
 */
const SearchBar = ({ value, onChange, placeholder = 'Search by company or role...' }) => {
  return (
    <div className="search-bar">
      <MdSearch className="search-icon" size={20} />
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button className="search-clear" onClick={() => onChange('')} aria-label="Clear search">
          <MdClose size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
