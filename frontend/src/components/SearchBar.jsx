import { Search, X } from 'lucide-react';

const SearchBar = ({ value, onChange, placeholder = 'Search tasks by title or description...' }) => {
  return (
    <div className="search-box">
      <Search size={16} className="search-icon" />
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search tasks"
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
