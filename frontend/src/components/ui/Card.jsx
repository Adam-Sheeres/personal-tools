import React from 'react';
import { theme } from '../../theme';

const Card = ({ children, title, subtitle, className = "" }) => {
  return (
    <div className={`bg-[var(--color-surface)] p-6 rounded-[var(--radius)] shadow-[var(--shadow)] border border-[var(--color-border)] ${className}`}>
      {title && <h2 className="text-xl font-bold mb-2">{title}</h2>}
      {subtitle && <p className="text-sm text-[var(--color-secondary)] mb-4">{subtitle}</p>}
      {children}
    </div>
  );
};

export default Card;
