import React from 'react';

const ToolItem = ({ label, path, isActive, onNavigate }) => {
  const handleClick = (e) => {
    // Let the browser handle "open in new tab/window" clicks
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <a
      href={path}
      onClick={handleClick}
      aria-current={isActive ? 'page' : undefined}
      className={`whitespace-nowrap rounded-md px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-stone-900 ${
        isActive ? 'bg-primary text-white' : 'text-text hover:bg-stone-100'
      }`}
    >
      {label}
    </a>
  );
};

export default ToolItem;
