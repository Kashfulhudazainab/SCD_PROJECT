import { useCallback } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import { loadGitHubData } from '../services/githubService.js';
import { generatePortfolio } from '../services/api.js';

const useGitHub = () => {
  const { setLoading, setError, setUser, setRepos, setPortfolio, selectedTheme, selectedRepoIds } = useAppContext();

  const loadData = useCallback(async (username) => {
    setLoading('user', true);
    setError(null);
    try {
      const { user, repos } = await loadGitHubData(username);
      setUser(user);
      setRepos(repos);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading('user', false);
    }
  }, [setLoading, setError, setUser, setRepos]);

  const buildPortfolio = useCallback(async ({ username, theme, customBio }) => {
    setLoading('portfolio', true);
    setError(null);
    try {
      const response = await generatePortfolio({
        username,
        theme: theme || selectedTheme,
        customBio,
        selectedRepoIds,
      });
      setPortfolio(response.data);
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading('portfolio', false);
    }
  }, [setLoading, setError, setPortfolio, selectedTheme, selectedRepoIds]);

  return { loadData, buildPortfolio };
};

export default useGitHub;
