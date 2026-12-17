import React from 'react';

const Button = ({ children, variant = 'primary', onClick, className = '', ...props }) => {
  const variants = {
    primary: "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500",
    secondary: "bg-stone-600 text-white hover:bg-stone-700 focus:ring-stone-500",
    outline: "border border-stone-300 bg-transparent hover:bg-stone-50 text-stone-800",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500"
  };

  return (
    <button
      className={`inline-flex items-center justify-center px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
