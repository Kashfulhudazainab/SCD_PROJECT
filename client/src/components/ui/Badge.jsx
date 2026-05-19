import React from 'react';

const Badge = ({ children, color = '#8b949e', className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border border-gh-border bg-gh-bg text-gh-muted ${className}`}
  >
    <span
      className="w-2 h-2 rounded-full flex-shrink-0"
      style={{ backgroundColor: color }}
    />
    {children}
  </span>
);

export default Badge;
