const githubAxios = require('../config/github');

const inMemoryCache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

const getCached = (key) => {
  const entry = inMemoryCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    inMemoryCache.delete(key);
    return null;
  }
  return entry.data;
};

const setCache = (key, data) => {
  inMemoryCache.set(key, { data, timestamp: Date.now() });
};

const fetchWithRetry = async (url, retries = 3) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await githubAxios.get(url);
      return response.data;
    } catch (error) {
      const status = error.response?.status;
      if (status === 429 || status === 403) {
        const retryAfter = parseInt(error.response?.headers?.['retry-after'] || '60', 10);
        console.warn(`Rate limited. Waiting ${retryAfter}s before retry ${attempt}/${retries}`);
        if (attempt < retries) {
          await new Promise((resolve) => setTimeout(resolve, retryAfter * 1000));
        } else {
          throw new Error('GitHub API rate limit exceeded. Please try again later.');
        }
      } else if (status === 404) {
        throw new Error('GitHub user not found.');
      } else {
        throw error;
      }
    }
  }
};

const normalizeUser = (rawUser) => ({
  githubId: rawUser.id,
  username: rawUser.login,
  name: rawUser.name || rawUser.login,
  avatar: rawUser.avatar_url,
  bio: rawUser.bio,
  location: rawUser.location,
  blog: rawUser.blog,
  company: rawUser.company,
  email: rawUser.email,
  publicRepos: rawUser.public_repos,
  followers: rawUser.followers,
  following: rawUser.following,
  githubUrl: rawUser.html_url,
  createdAt: rawUser.created_at,
});

const normalizeRepo = (rawRepo, ownerId, ownerUsername) => ({
  repoId: rawRepo.id,
  ownerId,
  ownerUsername,
  name: rawRepo.name,
  fullName: rawRepo.full_name,
  description: rawRepo.description,
  htmlUrl: rawRepo.html_url,
  homepage: rawRepo.homepage,
  language: rawRepo.language,
  stars: rawRepo.stargazers_count,
  forks: rawRepo.forks_count,
  watchers: rawRepo.watchers_count,
  isFork: rawRepo.fork,
  topics: rawRepo.topics || [],
});

const fetchUserProfile = async (username) => {
  const cacheKey = `user:${username}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const rawUser = await fetchWithRetry(`/users/${username}`);
  const normalized = normalizeUser(rawUser);
  setCache(cacheKey, normalized);
  return normalized;
};

const fetchUserRepos = async (username) => {
  const cacheKey = `repos:${username}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const rawRepos = await fetchWithRetry(
    `/users/${username}/repos?sort=updated&per_page=100&type=owner`
  );
  const normalized = rawRepos.map((r) => normalizeRepo(r, null, username));
  setCache(cacheKey, normalized);
  return normalized;
};

const filterTopRepos = (repos, limit = 6) =>
  repos
    .filter((repo) => !repo.isFork)
    .sort((a, b) => b.stars - a.stars)
    .slice(0, limit);

const extractSkills = (repos) => {
  const langCounts = {};
  repos.forEach((repo) => {
    if (repo.language) {
      langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
    }
  });
  return Object.entries(langCounts)
    .sort(([, a], [, b]) => b - a)
    .map(([lang]) => lang);
};

module.exports = {
  fetchUserProfile,
  fetchUserRepos,
  filterTopRepos,
  extractSkills,
  normalizeRepo,
};
