import React, { useState } from 'react';
import RepoCard from './RepoCard.jsx';
import { SkeletonRepoCard } from '../ui/SkeletonCard.jsx';
import { useAppContext } from '../../context/AppContext.jsx';

const SORT_OPTIONS = [
  { value: 'stars', label: '⭐ Stars' },
  { value: 'forks', label: '🍴 Forks' },
  { value: 'name', label: '🔤 Name' },
];

const RepoList = ({ repos, loading }) => {
  const { selectedRepoIds, setSelectedRepoIds } = useAppContext();
  const [search, setSearch] = useState('');
  const [langFilter, setLangFilter] = useState('');
  const [sortBy, setSortBy] = useState('stars');
  const [showForks, setShowForks] = useState(false);

  const toggleRepo = (id) => {
    const sid = String(id);
    setSelectedRepoIds(
      selectedRepoIds.includes(sid)
        ? selectedRepoIds.filter((x) => x !== sid)
        : [...selectedRepoIds, sid]
    );
  };

  if (loading) {
    return (
      <div>
        <h3 className="text-gh-primary font-semibold text-sm mb-3 uppercase tracking-wider">
          All Repositories
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonRepoCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (!repos || repos.length === 0) {
    return (
      <div className="card text-center py-10 text-gh-muted">
        <p className="text-2xl mb-2">📭</p>
        <p className="text-sm">No public repositories found.</p>
      </div>
    );
  }

  const languages = [...new Set(repos.map((r) => r.language).filter(Boolean))].sort();

  let filtered = repos.filter((r) => {
    if (!showForks && r.isFork) return false;
    if (langFilter && r.language !== langFilter) return false;
    if (search && !r.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'stars') return b.stars - a.stars;
    if (sortBy === 'forks') return b.forks - a.forks;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const selectedCount = selectedRepoIds.length;

  const selectAll = () =>
    setSelectedRepoIds(filtered.map((r) => String(r.repoId || r._id)));
  const selectNone = () => setSelectedRepoIds([]);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <h3 className="text-gh-primary font-semibold text-sm uppercase tracking-wider">
          All Repositories
          <span className="ml-2 text-gh-muted font-normal normal-case">
            ({repos.length} total)
          </span>
        </h3>
        <span className="text-xs text-gh-muted">
          <span className="font-semibold text-gh-text">{selectedCount}</span> selected for portfolio
        </span>
      </div>

      {/* Filters */}
      <div className="card mb-4 flex flex-wrap gap-2 items-center">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search repos…"
          className="input-field text-xs py-1.5 px-3 flex-1 min-w-[130px]"
        />
        <select
          value={langFilter}
          onChange={(e) => setLangFilter(e.target.value)}
          className="input-field text-xs py-1.5 px-2"
        >
          <option value="">All languages</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="input-field text-xs py-1.5 px-2"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <label className="flex items-center gap-1.5 text-xs text-gh-muted cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showForks}
            onChange={(e) => setShowForks(e.target.checked)}
            className="accent-gh-primary"
          />
          Forks
        </label>
        <div className="flex gap-1.5 ml-auto">
          <button
            onClick={selectAll}
            className="text-xs px-2.5 py-1 rounded bg-gh-primary/10 text-gh-primary
                       hover:bg-gh-primary/20 border border-gh-primary/30 transition-colors"
          >
            Select all
          </button>
          <button
            onClick={selectNone}
            className="text-xs px-2.5 py-1 rounded bg-gh-surface text-gh-muted
                       hover:text-gh-text border border-gh-border transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="card text-center py-8 text-gh-muted text-sm">
          No repositories match your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((repo) => {
            const id = String(repo.repoId || repo._id);
            const isSelected = selectedRepoIds.includes(id);
            return (
              <div
                key={id}
                onClick={() => toggleRepo(id)}
                className={`relative cursor-pointer rounded-lg transition-all duration-150
                  ${isSelected
                    ? 'ring-2 ring-gh-primary shadow-lg shadow-gh-primary/10'
                    : 'ring-1 ring-gh-border opacity-55 hover:opacity-75'
                  }`}
              >
                {/* Checkbox badge */}
                <div
                  className={`absolute top-2.5 right-2.5 z-10 w-5 h-5 rounded-full border-2
                    flex items-center justify-center text-[10px] font-bold transition-all
                    ${isSelected
                      ? 'bg-gh-primary border-gh-primary text-white'
                      : 'bg-gh-surface border-gh-border'
                    }`}
                >
                  {isSelected && '✓'}
                </div>

                {repo.isFork && (
                  <div className="absolute top-2.5 left-2.5 z-10 text-[10px] px-1.5 py-0.5
                                  rounded-full bg-gh-surface border border-gh-border text-gh-muted">
                    fork
                  </div>
                )}

                <RepoCard repo={repo} />
              </div>
            );
          })}
        </div>
      )}

      {/* Selection summary pill bar */}
      {selectedCount > 0 && (
        <div className="mt-4 card border-gh-primary/20 bg-gh-primary/5">
          <p className="text-xs text-gh-muted mb-2">
            <span className="font-semibold text-gh-primary">{selectedCount}</span>{' '}
            repo{selectedCount !== 1 ? 's' : ''} included in your portfolio:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {repos
              .filter((r) => selectedRepoIds.includes(String(r.repoId || r._id)))
              .map((r) => (
                <span
                  key={r.repoId || r._id}
                  onClick={(e) => { e.stopPropagation(); toggleRepo(r.repoId || r._id); }}
                  className="text-xs px-2 py-0.5 rounded-full bg-gh-primary/10 text-gh-primary
                             border border-gh-primary/20 font-mono cursor-pointer hover:bg-gh-primary/20"
                  title="Click to remove"
                >
                  {r.name} ×
                </span>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RepoList;
