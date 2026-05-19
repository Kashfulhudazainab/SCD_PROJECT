const themes = {
  dark: {
    bg: '#0d1117',
    surface: '#161b22',
    primary: '#58a6ff',
    secondary: '#3fb950',
    text: '#e6edf3',
    subtext: '#8b949e',
    border: '#30363d',
    accent: '#f78166',
  },
  light: {
    bg: '#ffffff',
    surface: '#f6f8fa',
    primary: '#0969da',
    secondary: '#1a7f37',
    text: '#1f2328',
    subtext: '#57606a',
    border: '#d0d7de',
    accent: '#cf222e',
  },
  ocean: {
    bg: '#0a192f',
    surface: '#112240',
    primary: '#64ffda',
    secondary: '#ccd6f6',
    text: '#ccd6f6',
    subtext: '#8892b0',
    border: '#233554',
    accent: '#f6c90e',
  },
  forest: {
    bg: '#1b2a1b',
    surface: '#243424',
    primary: '#88c070',
    secondary: '#a8d8a8',
    text: '#e8f5e9',
    subtext: '#a5c8a5',
    border: '#2e4a2e',
    accent: '#ffd54f',
  },
  sunset: {
    bg: '#1a0a00',
    surface: '#2d1500',
    primary: '#ff7043',
    secondary: '#ffb74d',
    text: '#fff3e0',
    subtext: '#ffcc80',
    border: '#4a2000',
    accent: '#f06292',
  },
};

const buildPortfolioJson = ({ user, repos, theme = 'dark', customBio }) => {
  const skills = [...new Set(repos.map((r) => r.language).filter(Boolean))];
  return {
    user: {
      ...user,
      bio: customBio || user.bio,
    },
    repos,
    skills,
    theme,
    generatedAt: new Date().toISOString(),
  };
};

const generatePortfolioHtml = ({ user, repos, theme = 'dark', customBio }) => {
  const t = themes[theme] || themes.dark;
  const skills = [...new Set(repos.map((r) => r.language).filter(Boolean))];
  const bio = customBio || user.bio || '';

  const repoCards = repos
    .map(
      (repo) => `
      <div class="repo-card">
        <div class="repo-header">
          <a href="${repo.htmlUrl}" target="_blank" rel="noopener" class="repo-name">${repo.name}</a>
          ${repo.language ? `<span class="repo-lang">${repo.language}</span>` : ''}
        </div>
        <p class="repo-desc">${repo.description || 'No description provided.'}</p>
        <div class="repo-stats">
          <span>⭐ ${repo.stars}</span>
          <span>🍴 ${repo.forks}</span>
          ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="repo-link">🔗 Live</a>` : ''}
        </div>
        ${repo.topics?.length ? `<div class="topics">${repo.topics.map((t) => `<span class="topic">${t}</span>`).join('')}</div>` : ''}
      </div>`
    )
    .join('');

  const skillBadges = skills.map((s) => `<span class="skill-badge">${s}</span>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${user.name || user.username} | Portfolio</title>
  <meta name="description" content="${bio}" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${t.bg}; color: ${t.text}; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; }
    a { color: ${t.primary}; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .container { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem; }
    .profile { display: flex; align-items: center; gap: 2rem; padding: 2.5rem; background: ${t.surface}; border-radius: 12px; border: 1px solid ${t.border}; margin-bottom: 2rem; }
    .avatar { width: 96px; height: 96px; border-radius: 50%; border: 3px solid ${t.primary}; }
    .profile-info h1 { font-size: 1.8rem; font-weight: 700; color: ${t.text}; }
    .profile-info .username { color: ${t.primary}; font-size: 1rem; margin-bottom: 0.5rem; }
    .profile-info .bio { color: ${t.subtext}; margin: 0.5rem 0; }
    .profile-meta { display: flex; gap: 1.5rem; margin-top: 0.75rem; font-size: 0.875rem; color: ${t.subtext}; }
    .profile-meta span::before { margin-right: 4px; }
    .section { margin-bottom: 2.5rem; }
    .section h2 { font-size: 1.2rem; font-weight: 600; color: ${t.primary}; border-bottom: 1px solid ${t.border}; padding-bottom: 0.5rem; margin-bottom: 1.25rem; }
    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .skill-badge { background: ${t.surface}; border: 1px solid ${t.border}; color: ${t.secondary}; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem; font-weight: 500; }
    .repos-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
    .repo-card { background: ${t.surface}; border: 1px solid ${t.border}; border-radius: 10px; padding: 1.25rem; transition: border-color 0.2s, transform 0.2s; }
    .repo-card:hover { border-color: ${t.primary}; transform: translateY(-2px); }
    .repo-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; }
    .repo-name { font-weight: 600; font-size: 1rem; }
    .repo-lang { font-size: 0.75rem; color: ${t.accent}; background: ${t.bg}; padding: 0.15rem 0.5rem; border-radius: 10px; border: 1px solid ${t.border}; }
    .repo-desc { color: ${t.subtext}; font-size: 0.875rem; margin-bottom: 0.75rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .repo-stats { display: flex; gap: 1rem; font-size: 0.8rem; color: ${t.subtext}; }
    .repo-link { color: ${t.primary}; }
    .topics { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.75rem; }
    .topic { background: ${t.bg}; border: 1px solid ${t.border}; color: ${t.subtext}; padding: 0.1rem 0.5rem; border-radius: 12px; font-size: 0.7rem; }
    footer { text-align: center; color: ${t.subtext}; font-size: 0.8rem; padding: 2rem 0; border-top: 1px solid ${t.border}; }
    @media (max-width: 600px) { .profile { flex-direction: column; text-align: center; } .profile-meta { flex-wrap: wrap; justify-content: center; } }
  </style>
</head>
<body>
  <div class="container">
    <div class="profile">
      <img src="${user.avatar}" alt="${user.name}" class="avatar" />
      <div class="profile-info">
        <h1>${user.name || user.username}</h1>
        <div class="username"><a href="${user.githubUrl}" target="_blank">@${user.username}</a></div>
        ${bio ? `<p class="bio">${bio}</p>` : ''}
        <div class="profile-meta">
          ${user.location ? `<span>📍 ${user.location}</span>` : ''}
          ${user.company ? `<span>🏢 ${user.company}</span>` : ''}
          <span>👥 ${user.followers} followers</span>
          <span>📦 ${user.publicRepos} repos</span>
          ${user.blog ? `<span><a href="${user.blog}" target="_blank">🔗 Website</a></span>` : ''}
        </div>
      </div>
    </div>

    ${skills.length ? `<div class="section"><h2>Tech Stack</h2><div class="skills">${skillBadges}</div></div>` : ''}

    <div class="section">
      <h2>Top Projects</h2>
      <div class="repos-grid">${repoCards}</div>
    </div>

    <footer>
      <p>Generated with <a href="https://github-portfolio-gen.app" target="_blank">GitHub Portfolio Generator</a> · ${new Date().getFullYear()}</p>
    </footer>
  </div>
</body>
</html>`;
};

module.exports = { buildPortfolioJson, generatePortfolioHtml, themes };
