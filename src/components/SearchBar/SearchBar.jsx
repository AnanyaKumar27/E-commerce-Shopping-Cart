import { FiSearch, FiX } from 'react-icons/fi';
import './SearchBar.css';

export default function SearchBar({ value, onChange, placeholder = 'Search products…' }) {
  return (
    <div className="search-bar">
      <FiSearch size={16} className="search-bar__icon" />
      <input
        type="text"
        className="search-bar__input"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button className="search-bar__clear" onClick={() => onChange('')}>
          <FiX size={14} />
        </button>
      )}
    </div>
  );
}
