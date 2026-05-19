import React from 'react';
import StatItem from '../ui/StatItem.jsx';

const UserProfileCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="card animate-fade-in">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <img
          src={user.avatar}
          alt={user.name || user.username}
          className="w-20 h-20 rounded-full border-2 border-gh-primary flex-shrink-0"
        />
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl font-bold text-gh-text leading-tight">
            {user.name || user.username}
          </h2>
          <a
            href={user.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gh-primary text-sm font-mono hover:underline"
          >
            @{user.username}
          </a>
          {user.bio && (
            <p className="text-gh-muted text-sm mt-2 leading-relaxed">{user.bio}</p>
          )}
          <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 mt-3 text-xs text-gh-muted">
            {user.location && <span>📍 {user.location}</span>}
            {user.company && <span>🏢 {user.company}</span>}
            {user.blog && (
              <a
                href={user.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gh-primary hover:underline"
              >
                🔗 Website
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-5">
        <StatItem icon="📦" label="Repos" value={user.publicRepos} />
        <StatItem icon="👥" label="Followers" value={user.followers} />
        <StatItem icon="👣" label="Following" value={user.following} />
      </div>
    </div>
  );
};

export default UserProfileCard;
