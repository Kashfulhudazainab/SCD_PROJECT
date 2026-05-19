import React from 'react';

const SkeletonCard = ({ className = '' }) => (
  <div className={`card animate-pulse ${className}`}>
    <div className="flex items-center gap-4 mb-4">
      <div className="skeleton w-16 h-16 rounded-full" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-4 w-2/3 rounded" />
        <div className="skeleton h-3 w-1/3 rounded" />
      </div>
    </div>
    <div className="space-y-2">
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-4/5 rounded" />
      <div className="skeleton h-3 w-3/5 rounded" />
    </div>
  </div>
);

export const SkeletonRepoCard = () => (
  <div className="card animate-pulse space-y-3">
    <div className="flex justify-between items-center">
      <div className="skeleton h-4 w-1/2 rounded" />
      <div className="skeleton h-5 w-16 rounded-full" />
    </div>
    <div className="skeleton h-3 w-full rounded" />
    <div className="skeleton h-3 w-4/5 rounded" />
    <div className="flex gap-3 mt-2">
      <div className="skeleton h-3 w-10 rounded" />
      <div className="skeleton h-3 w-10 rounded" />
    </div>
  </div>
);

export default SkeletonCard;
