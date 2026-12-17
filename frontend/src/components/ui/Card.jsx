import React from 'react';

const Card = ({ children, title, subtitle, className = "" }) => {
  return (
    <div className={`bg-white rounded-xl p-6 shadow-sm border border-slate-200 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h2 className="text-lg font-semibold text-slate-900">{title}</h2>}
          {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
