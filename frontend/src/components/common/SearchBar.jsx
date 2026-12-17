import React, { useState } from 'react';
import Button from './ui/Button';

const SearchBar = ({ onSearch, placeholder = "Search tools..." }) => {
  const [query, setQuery] = useState('');

  const handleInput = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={handleInput}
        placeholder={placeholder}
        className="w-full px-4 py-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] focus:ring-2 focus:ring-[var(--color-primary)] outline-none"
      />
    </div>
  );
};

export default SearchBar;
