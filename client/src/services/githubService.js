import { fetchUserProfile, fetchUserRepos } from './api.js';

export const loadGitHubData = async (username) => {
  const [userResponse, reposResponse] = await Promise.all([
    fetchUserProfile(username),
    fetchUserRepos(username),
  ]);

  return {
    user: userResponse.data,
    repos: reposResponse.data,
  };
};
