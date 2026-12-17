import React, { useState } from 'react';

const SearchBar = ({ onSearch, placeholder = "Search tools..." }) => {
  const [query, setQuery] = useState('');

  const handleInput = (e) => {
    setQuery(e.target.value);
    onSearch && onSearch(e.target.value);
  };

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={query}
        onChange={handleInput}
        placeholder={placeholder}
        className="w-full pl-4 pr-10 py-2.5 rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-text)] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition-colors"
      />
    </div>
  );
};

export default SearchBar;
