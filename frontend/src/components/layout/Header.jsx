import React from 'react';
import SearchBar from './common/SearchBar';

const Header = ({ onSearch }) => {
  return (
    <header className="h-16 border-b border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-between px-8 shadow-sm">
      <h1 className="text-xl font-bold text-[var(--color-primary)]">Personal Tools</h1>
      <div className="flex items-center gap-4">
        <SearchBar onSearch={onSearch} />
      </div>
    </header>
  );
};

export default Header;
