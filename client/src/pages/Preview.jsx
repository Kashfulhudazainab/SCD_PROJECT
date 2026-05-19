import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import useGitHub from '../hooks/useGitHub.js';
import UserProfileCard from '../components/portfolio/UserProfileCard.jsx';
import RepoList from '../components/portfolio/RepoList.jsx';
import StatsDashboard from '../components/portfolio/StatsDashboard.jsx';
import ThemeSwitcher from '../components/portfolio/ThemeSwitcher.jsx';
import SkeletonCard from '../components/ui/SkeletonCard.jsx';
import ErrorMessage from '../components/ui/ErrorMessage.jsx';
import { downloadFile } from '../utils/index.js';

const Preview = () => {
  const { userData, repos, portfolio, selectedTheme, loading, error } = useAppContext();
  const { buildPortfolio } = useGitHub();
  const navigate = useNavigate();
  const [customBio, setCustomBio] = useState('');
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const isUserLoading = loading.user;
  const isPortfolioLoading = loading.portfolio;

  if (!userData && !isUserLoading) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center animate-fade-in">
        <p className="text-4xl mb-4">🔍</p>
        <p className="text-gh-text font-semibold mb-2">No profile loaded</p>
        <p className="text-gh-muted text-sm mb-6">Go back and enter a GitHub username first.</p>
        <Link to="/generate" className="btn-primary">← Back to Generate</Link>
      </div>
    );
  }

  const publicUrl = userData
    ? `${window.location.origin}/portfolio/${userData.username}`
    : '';

  const handleGenerate = async () => {
    if (!userData) return;
    try {
      await buildPortfolio({
        username: userData.username,
        theme: selectedTheme,
        customBio: customBio.trim() || undefined,
      });
      setGenerated(true);
    } catch {
      // error handled in context
    }
  };

  const handleDownload = () => {
    if (portfolio?.generatedHtml) {
      downloadFile(portfolio.generatedHtml, `${userData.username}-portfolio.html`);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 animate-fade-in">
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gh-text">Portfolio Preview</h1>
          {userData && (
            <p className="text-gh-muted text-sm font-mono mt-0.5">@{userData.username}</p>
          )}
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link to="/generate" className="btn-secondary text-sm">
            ← Change User
          </Link>
          {generated && portfolio && (
            <>
              <button onClick={handleDownload} className="btn-secondary text-sm">
                ⬇ Download HTML
              </button>
              <button
                onClick={handleCopyLink}
                className="btn-secondary text-sm flex items-center gap-1.5"
              >
                {copied ? '✅ Copied!' : '🔗 Copy Link'}
              </button>
              <Link
                to={`/portfolio/${userData.username}`}
                className="btn-primary text-sm"
              >
                View Public Page →
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Shareable link bar — shown after generation */}
      {generated && portfolio && (
        <div className="mb-6 flex items-center gap-3 bg-gh-surface border border-gh-border rounded-lg px-4 py-2.5">
          <span className="text-gh-muted text-xs font-mono flex-1 truncate">
            🔗 {publicUrl}
          </span>
          <button
            onClick={handleCopyLink}
            className="text-xs text-gh-primary hover:underline whitespace-nowrap font-semibold"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          {isUserLoading ? (
            <SkeletonCard />
          ) : (
            <UserProfileCard user={userData} />
          )}

          <StatsDashboard repos={repos} />
          <ThemeSwitcher />

          {/* Custom bio */}
          <div className="card">
            <label className="block text-gh-primary font-semibold text-sm uppercase tracking-wider mb-2">
              Custom Bio
            </label>
            <textarea
              value={customBio}
              onChange={(e) => setCustomBio(e.target.value)}
              placeholder={userData?.bio || 'Override your GitHub bio here…'}
              rows={3}
              className="input-field text-sm resize-none"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isPortfolioLoading || !userData}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2"
          >
            {isPortfolioLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-gh-bg/40 border-t-gh-bg rounded-full animate-spin" />
                Generating…
              </>
            ) : generated ? (
              '🔄 Regenerate'
            ) : (
              '✨ Generate Portfolio'
            )}
          </button>

          {error && <ErrorMessage message={error} />}

          {generated && portfolio && (
            <div className="card border-gh-secondary/30 bg-gh-secondary/5 text-center py-4">
              <p className="text-gh-secondary font-semibold text-sm mb-0.5">✅ Portfolio ready!</p>
              <p className="text-gh-muted text-xs">Download or share the public link above.</p>
            </div>
          )}
        </div>

        {/* Main content */}
        <div className="lg:col-span-2 space-y-5">
          <RepoList repos={repos} loading={isUserLoading} />

          {generated && portfolio?.generatedHtml && (
            <div className="card">
              <h3 className="text-gh-primary font-semibold text-sm uppercase tracking-wider mb-3">
                Generated Preview
              </h3>
              <div className="rounded-lg overflow-hidden border border-gh-border">
                <div className="flex items-center gap-1.5 px-3 py-2 bg-gh-bg border-b border-gh-border">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                  <span className="ml-2 text-gh-muted text-xs font-mono">
                    {userData.username}-portfolio.html
                  </span>
                </div>
                <iframe
  srcDoc={portfolio.generatedHtml}
  title="Portfolio Preview"
  className="w-full h-[500px]"
  // Add allow-popups and allow-popups-to-escape-sandbox
  sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox"
/>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Preview;
