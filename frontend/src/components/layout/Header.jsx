import React from 'react';
import SearchBar from '../common/SearchBar';

const Header = ({ onSearch }) => {
  return (
    <header className="flex h-16 flex-shrink-0 items-center border-b border-border bg-surface">
      <div className="flex-shrink-0 px-4 md:w-64 md:px-7">
        <h1 className="whitespace-nowrap text-lg font-semibold tracking-tight text-primary md:text-xl">
          Personal Tools
        </h1>
      </div>
      <div className="min-w-0 flex-1 pr-4 md:px-8">
        <div className="mx-auto max-w-2xl">
          <SearchBar onSearch={onSearch} placeholder="Find a tool..." />
        </div>
      </div>
    </header>
  );
};

export default Header;
