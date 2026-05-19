import React from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
  { icon: '⚡', title: 'Instant Generation', desc: 'Enter a GitHub username and get a portfolio in seconds.' },
  { icon: '🎨', title: '5 Unique Themes', desc: 'Dark, Light, Ocean, Forest, Sunset — pick your vibe.' },
  { icon: '📦', title: 'Top Repos Showcased', desc: 'Auto-selects your highest-starred, non-forked projects.' },
  { icon: '📊', title: 'Stats Dashboard', desc: 'Language breakdown, stars, forks — at a glance.' },
  { icon: '💾', title: 'Export as HTML', desc: 'Download a self-contained HTML file to host anywhere.' },
  { icon: '🔗', title: 'Shareable Link', desc: 'Every portfolio gets a permanent public URL.' },
];

const Home = () => (
  <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 animate-fade-in">
    {/* Hero */}
    <div className="text-center mb-16">
      <div className="inline-flex items-center gap-2 bg-gh-surface border border-gh-border px-4 py-1.5 rounded-full text-xs text-gh-muted font-mono mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-gh-secondary animate-pulse" />
        Open source · Free forever
      </div>

      <h1 className="text-4xl sm:text-5xl font-bold text-gh-text leading-tight mb-4">
        Turn your GitHub into a{' '}
        <span className="text-gradient">beautiful portfolio</span>
      </h1>

      <p className="text-gh-muted text-lg max-w-xl mx-auto leading-relaxed mb-8">
        Enter any GitHub username. We fetch your profile, repos, and stats — then generate
        a polished, themeable portfolio site instantly.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link to="/generate" className="btn-primary text-base px-8 py-3 w-full sm:w-auto text-center">
          Generate Portfolio →
        </Link>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary text-base px-8 py-3 w-full sm:w-auto text-center"
        >
          View on GitHub
        </a>
      </div>
    </div>

    {/* Demo preview */}
    <div className="relative mb-16">
      <div className="card border-gh-primary/30 overflow-hidden">
        <div className="flex items-center gap-1.5 mb-4">
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-green-500/70" />
          <span className="ml-2 text-gh-muted text-xs font-mono">gitportfolio.app/portfolio/torvalds</span>
        </div>
        <div className="flex items-center gap-4 p-4 bg-gh-bg rounded-lg border border-gh-border">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gh-primary to-gh-secondary flex-shrink-0 flex items-center justify-center text-xl">
            👤
          </div>
          <div>
            <div className="font-bold text-gh-text">Linus Torvalds</div>
            <div className="text-gh-primary text-sm font-mono">@torvalds</div>
            <div className="text-gh-muted text-xs mt-1">Creator of Linux and Git</div>
          </div>
          <div className="ml-auto flex gap-4 text-center hidden sm:flex">
            {[['2', 'Repos'], ['259k', 'Followers'], ['C', 'Language']].map(([val, label]) => (
              <div key={label}>
                <div className="font-bold text-gh-text text-sm">{val}</div>
                <div className="text-gh-muted text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-gh-muted text-xs font-mono">
        ↑ Sample preview
      </div> */}
    </div>

    {/* Features grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
      {FEATURES.map(({ icon, title, desc }) => (
        <div key={title} className="card hover:border-gh-primary/50 transition-colors duration-200">
          <span className="text-2xl mb-3 block">{icon}</span>
          <h3 className="font-semibold text-gh-text mb-1">{title}</h3>
          <p className="text-gh-muted text-sm leading-relaxed">{desc}</p>
        </div>
      ))}
    </div>

    {/* CTA */}
    <div className="text-center card border-gh-primary/30 bg-gh-primary/5 py-10">
      <h2 className="text-2xl font-bold text-gh-text mb-2">Ready to go?</h2>
      <p className="text-gh-muted mb-6">No sign-up required. Just your GitHub username.</p>
      <Link to="/generate" className="btn-primary px-10 py-3 text-base">
        Get Started →
      </Link>
    </div>
  </div>
);

export default Home;
