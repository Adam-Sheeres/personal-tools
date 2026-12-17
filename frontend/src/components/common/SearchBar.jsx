import React from 'react';

const SearchBar = ({ onSearch, placeholder = 'Search tools...' }) => {
  return (
    <input
      type="search"
      aria-label={placeholder}
      onChange={(e) => onSearch(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-md border border-border bg-surface px-4 py-2 text-sm placeholder:text-stone-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
    />
  );
};

export default SearchBar;
