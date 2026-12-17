import React from 'react';

const Button = ({ children, className = '', ...props }) => {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:bg-stone-200 disabled:text-stone-500 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
