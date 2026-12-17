import React from 'react';
import SearchBar from '../common/SearchBar';

const Header = ({ onSearch }) => {
  return (
    <header className="h-16 border-b border-slate-200 bg-white flex">
      {/* Left section - Title */}
      <div className="w-64 flex items-center px-5 py-3.5 border-r border-slate-200">
        <h1 className="text-xl font-semibold text-blue-600 whitespace-nowrap tracking-tight">
          Personal Tools
        </h1>
      </div>
      
      {/* Right section - Search bar, centered */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-lg">
          <SearchBar onSearch={onSearch} placeholder="Find a tool..." />
        </div>
      </div>
    </header>
  );
};

export default Header;
