import React from 'react';
import { formatNumber } from '../../utils/index.js';

const StatItem = ({ icon, label, value }) => (
  <div className="flex flex-col items-center gap-1 px-4 py-3 bg-gh-bg rounded-lg border border-gh-border">
    <span className="text-xl">{icon}</span>
    <span className="text-gh-text font-bold text-lg leading-none">{formatNumber(value)}</span>
    <span className="text-gh-muted text-xs">{label}</span>
  </div>
);

export default StatItem;
