import React from 'react';

const Footer = () => (
  <footer className="border-t border-gh-border mt-auto">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-gh-muted text-sm">
      <p className="font-mono">
        <span className="text-gh-primary">GitPortfolio</span>
      </p>
      <p>© {new Date().getFullYear()} GitHub Portfolio Generator</p>
    </div>
  </footer>
);

export default Footer;
