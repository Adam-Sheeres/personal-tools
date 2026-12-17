import React from 'react';

const Button = ({ children, variant = 'generic', onClick, className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-4 py-2 rounded-md font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    generic: `bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary)]/90 focus:ring-[var(--color-primary)]`,
    secondary: `bg-stone-200 text-stone-700 hover:bg-stone-300 focus:ring-stone-400`,
    action: `bg-[var(--color-primary)] text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm focus:ring-[var(--color-primary)]`
  };

  const handleActionClick = () => {
    // Add click animation class that will be removed after animation completes
    const button = event.currentTarget;
    if (button && button.classList) {
      button.classList.add('animate-click');
      setTimeout(() => {
        button.classList.remove('animate-click');
      }, 300);
    }
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick || handleActionClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
