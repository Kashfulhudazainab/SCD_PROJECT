import React from 'react';
import Badge from '../ui/Badge.jsx';
import { getLanguageColor, truncate } from '../../utils/index.js';

const RepoCard = ({ repo }) => {
  if (!repo) return null;

  return (
    <a
      href={repo.htmlUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="card block hover:border-gh-primary hover:-translate-y-0.5 transition-all duration-200 group"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-gh-primary font-semibold text-sm group-hover:underline leading-tight">
          {repo.name}
        </span>
        {repo.language && (
          <Badge color={getLanguageColor(repo.language)} className="flex-shrink-0">
            {repo.language}
          </Badge>
        )}
      </div>

      <p className="text-gh-muted text-xs leading-relaxed mb-3 min-h-[2.5rem]">
        {truncate(repo.description, 90) || 'No description provided.'}
      </p>

      <div className="flex items-center gap-4 text-gh-muted text-xs">
        <span className="flex items-center gap-1">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current" aria-hidden>
            <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
          </svg>
          {repo.stars}
        </span>
        <span className="flex items-center gap-1">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current" aria-hidden>
            <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0Z" />
          </svg>
          {repo.forks}
        </span>
        {repo.homepage && (
          <span
            onClick={(e) => { e.preventDefault(); window.open(repo.homepage, '_blank'); }}
            className="ml-auto text-gh-primary hover:underline cursor-pointer"
          >
            Live ↗
          </span>
        )}
      </div>

      {repo.topics?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {repo.topics.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="text-[10px] px-2 py-0.5 rounded-full bg-gh-primary/10 text-gh-primary border border-gh-primary/20"
            >
              {topic}
            </span>
          ))}
        </div>
      )}
    </a>
  );
};

export default RepoCard;
