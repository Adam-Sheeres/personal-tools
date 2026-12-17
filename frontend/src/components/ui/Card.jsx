import React from 'react';

const Card = ({ children, title, subtitle, className = "" }) => {
  return (
    <div className={`bg-white rounded-lg p-6 shadow-sm border border-stone-200 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h2 className="text-base font-semibold text-stone-800">{title}</h2>}
          {subtitle && <p className="text-sm text-stone-500 mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
