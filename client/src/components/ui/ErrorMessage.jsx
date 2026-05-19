import React from 'react';

const ErrorMessage = ({ message, onRetry }) => (
  <div className="card border-red-500/30 bg-red-500/5 flex flex-col items-center gap-3 text-center py-8">
    <span className="text-3xl">⚠️</span>
    <p className="text-gh-text font-medium">Something went wrong</p>
    <p className="text-gh-muted text-sm max-w-sm">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn-secondary mt-2 text-sm">
        Try Again
      </button>
    )}
  </div>
);

export default ErrorMessage;
