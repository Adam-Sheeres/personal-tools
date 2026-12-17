import React from 'react';
import { theme } from '../theme';

const Button = ({ children, variant = 'primary', onClick, className = '', ...props })
  => {
    const baseStyles = "px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      primary: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary)]/90 focus:ring-[var(--color-primary)]",
      secondary: "bg-[var(--color-secondary)] text-white hover:bg-[var(--color-secondary)]/90 focus:ring-[var(--color-secondary)]",
      outline: "border border-[var(--color-border)] bg-transparent hover:bg-[var(--color-background)] text-[var(--color-text)]",
      danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500"
    };

    return (
      <button
        className={`${baseStyles} ${variants[variant]} ${className}`}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    );
  };

export default Button;
