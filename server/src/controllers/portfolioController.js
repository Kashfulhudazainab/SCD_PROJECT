const githubService = require('../services/githubService');
const portfolioBuilder = require('../services/portfolioBuilder');
const User = require('../models/User');
const Repo = require('../models/Repo');
const Portfolio = require('../models/Portfolio');

const generatePortfolio = async (req, res, next) => {
  try {
    const { username, theme = 'dark', customBio, selectedRepoIds } = req.body;

    if (!username) {
      return res.status(400).json({ success: false, message: 'Username is required', data: null });
    }

    const sanitizedUsername = username.trim().toLowerCase();

    // Fetch or get user
    let user = await User.findOne({ username: sanitizedUsername });
    if (!user) {
      const userData = await githubService.fetchUserProfile(sanitizedUsername);
      user = await User.findOneAndUpdate(
        { username: sanitizedUsername },
        { ...userData, fetchedAt: new Date() },
        { upsert: true, new: true }
      );
    }

    // Fetch repos
    let repos = await Repo.find({ ownerUsername: sanitizedUsername });
    if (repos.length === 0) {
      const rawRepos = await githubService.fetchUserRepos(sanitizedUsername);
      repos = await Promise.all(
        rawRepos.map((repo) =>
          Repo.findOneAndUpdate(
            { repoId: repo.repoId },
            { ...repo, ownerId: user._id, fetchedAt: new Date() },
            { upsert: true, new: true }
          )
        )
      );
    }

    // Filter to only user-selected repos if provided, otherwise use top 6 by stars
    let selectedRepos = repos;
    if (selectedRepoIds && Array.isArray(selectedRepoIds) && selectedRepoIds.length > 0) {
      const idSet = new Set(selectedRepoIds.map(String));
      selectedRepos = repos.filter(
        (r) => idSet.has(String(r.repoId)) || idSet.has(String(r._id))
      );
    } else {
      // fallback: top 6 by stars (non-fork)
      selectedRepos = repos
        .filter((r) => !r.isFork)
        .sort((a, b) => b.stars - a.stars)
        .slice(0, 6);
    }

    const userData = user.toObject();
    const skills = githubService.extractSkills(selectedRepos);
    const generatedHtml = portfolioBuilder.generatePortfolioHtml({
      user: userData,
      repos: selectedRepos,
      theme,
      customBio,
    });

    const portfolio = await Portfolio.findOneAndUpdate(
      { username: sanitizedUsername },
      {
        userId: user._id,
        username: sanitizedUsername,
        selectedTheme: theme,
        projects: selectedRepos.map((r) => ({
          repoId: r.repoId,
          name: r.name,
          description: r.description,
          htmlUrl: r.htmlUrl,
          homepage: r.homepage,
          language: r.language,
          stars: r.stars,
          forks: r.forks,
          topics: r.topics,
        })),
        skills,
        generatedHtml,
        customBio,
      },
      { upsert: true, new: true }
    );

    res.json({ success: true, message: 'Portfolio generated successfully', data: portfolio });
  } catch (error) {
    next(error);
  }
};

const getPortfolio = async (req, res, next) => {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({ success: false, message: 'Username is required', data: null });
    }

    const portfolio = await Portfolio.findOne({ username: username.toLowerCase() }).populate(
      'userId',
      'username name avatar bio location followers following publicRepos githubUrl company blog'
    );

    if (!portfolio) {
      return res
        .status(404)
        .json({ success: false, message: 'Portfolio not found', data: null });
    }

    res.json({ success: true, message: 'Portfolio fetched successfully', data: portfolio });
  } catch (error) {
    next(error);
  }
};

module.exports = { generatePortfolio, getPortfolio };
