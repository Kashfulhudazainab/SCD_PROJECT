import React, { useMemo } from 'react';
import { getLanguageColor } from '../../utils/index.js';

const StatsDashboard = ({ repos }) => {
  const stats = useMemo(() => {
    if (!repos || repos.length === 0) return null;

    const totalStars = repos.reduce((sum, r) => sum + (r.stars || 0), 0);
    const totalForks = repos.reduce((sum, r) => sum + (r.forks || 0), 0);

    const langCounts = {};
    repos.forEach((r) => {
      if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    });

    const topLangs = Object.entries(langCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    const total = topLangs.reduce((s, [, v]) => s + v, 0);

    return { totalStars, totalForks, topLangs, total };
  }, [repos]);

  if (!stats) return null;

  return (
    <div className="card animate-fade-in space-y-4">
      <h3 className="text-gh-primary font-semibold text-sm uppercase tracking-wider">
        Stats Overview
      </h3>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gh-bg rounded-lg p-3 border border-gh-border text-center">
          <p className="text-2xl font-bold text-gh-text">{stats.totalStars}</p>
          <p className="text-gh-muted text-xs mt-0.5">Total Stars</p>
        </div>
        <div className="bg-gh-bg rounded-lg p-3 border border-gh-border text-center">
          <p className="text-2xl font-bold text-gh-text">{stats.totalForks}</p>
          <p className="text-gh-muted text-xs mt-0.5">Total Forks</p>
        </div>
      </div>

      {stats.topLangs.length > 0 && (
        <div>
          <p className="text-gh-muted text-xs mb-2">Languages</p>
          <div className="flex h-2.5 rounded-full overflow-hidden gap-px">
            {stats.topLangs.map(([lang, count]) => (
              <div
                key={lang}
                style={{
                  width: `${(count / stats.total) * 100}%`,
                  backgroundColor: getLanguageColor(lang),
                }}
                title={`${lang}: ${Math.round((count / stats.total) * 100)}%`}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2.5">
            {stats.topLangs.map(([lang, count]) => (
              <span key={lang} className="flex items-center gap-1.5 text-xs text-gh-muted">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: getLanguageColor(lang) }}
                />
                {lang}
                <span className="text-gh-border">
                  {Math.round((count / stats.total) * 100)}%
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatsDashboard;
