import React from 'react';
import Button from '../ui/Button';

const ToolItem = ({ label, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-md transition-colors ${
        isActive 
          ? "bg-[var(--color-primary)] text-white shadow-md" 
          : "text-[var(--color-text)] hover:bg-[var(--color-background)]"
      }`}
    >
      {label}
    </button>
  );
};

export default ToolItem;
