import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import useGitHub from '../hooks/useGitHub.js';
import ErrorMessage from '../components/ui/ErrorMessage.jsx';

const EXAMPLE_USERS = ['torvalds', 'gaearon', 'sindresorhus', 'addyosmani', 'yyx990803'];

const Generate = () => {
  const [input, setInput] = useState('');
  const { loading, error, reset } = useAppContext();
  const { loadData } = useGitHub();
  const navigate = useNavigate();

  const isLoading = loading.user;

  const handleSubmit = async (username) => {
    const sanitized = username.trim().toLowerCase();
    if (!sanitized) return;

    reset();
    try {
      await loadData(sanitized);
      navigate('/preview');
    } catch {
      // error set in context
    }
  };

  const onFormSubmit = (e) => {
    e.preventDefault();
    handleSubmit(input);
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gh-text mb-2">Generate Your Portfolio</h1>
        <p className="text-gh-muted">Enter a GitHub username to fetch profile &amp; repositories.</p>
      </div>

      <div className="card mb-6">
        <form onSubmit={onFormSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gh-muted mb-1.5">
              GitHub Username
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gh-muted font-mono text-sm">
                @
              </span>
              <input
                id="username"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. torvalds"
                className="input-field pl-8"
                disabled={isLoading}
                autoFocus
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-gh-bg/40 border-t-gh-bg rounded-full animate-spin" />
                Fetching…
              </>
            ) : (
              'Fetch & Preview →'
            )}
          </button>
        </form>
      </div>

      {error && <ErrorMessage message={error} onRetry={() => handleSubmit(input)} />}

    

      <div className="mt-10 card bg-gh-primary/5 border-gh-primary/20">
        <h3 className="text-gh-primary font-semibold text-sm mb-2">ℹ️ How it works</h3>
        <ol className="text-gh-muted text-sm space-y-1 list-decimal list-inside">
          <li>Enter a GitHub username above</li>
          <li>We fetch your profile and top repositories</li>
          <li>Choose a theme and customize your bio</li>
          <li>Download or share your portfolio link</li>
        </ol>
      </div>
    </div>
  );
};

export default Generate;
