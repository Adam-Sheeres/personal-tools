import React from 'react';

const Card = ({ children, title, subtitle }) => {
  return (
    <section className="rounded-lg border border-border bg-surface p-5 md:p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-secondary">{subtitle}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
};

export default Card;
