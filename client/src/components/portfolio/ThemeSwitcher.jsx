import React from 'react';
import { useAppContext } from '../../context/AppContext.jsx';

const THEMES = [
  { id: 'dark', label: 'Dark', preview: ['#0d1117', '#58a6ff', '#3fb950'] },
  { id: 'light', label: 'Light', preview: ['#ffffff', '#0969da', '#1a7f37'] },
  { id: 'ocean', label: 'Ocean', preview: ['#0a192f', '#64ffda', '#ccd6f6'] },
  { id: 'forest', label: 'Forest', preview: ['#1b2a1b', '#88c070', '#a8d8a8'] },
  { id: 'sunset', label: 'Sunset', preview: ['#1a0a00', '#ff7043', '#ffb74d'] },
];

const ThemeSwitcher = () => {
  const { selectedTheme, setTheme } = useAppContext();

  return (
    <div className="card animate-fade-in">
      <h3 className="text-gh-primary font-semibold text-sm uppercase tracking-wider mb-3">
        Theme
      </h3>
      <div className="grid grid-cols-5 gap-2">
        {THEMES.map(({ id, label, preview }) => (
          <button
            key={id}
            onClick={() => setTheme(id)}
            title={label}
            className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all duration-150
              ${selectedTheme === id
                ? 'border-gh-primary bg-gh-primary/10 scale-105'
                : 'border-gh-border hover:border-gh-muted'
              }`}
          >
            <div className="flex gap-0.5">
              {preview.map((color, i) => (
                <span
                  key={i}
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <span className="text-[10px] text-gh-muted leading-none">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ThemeSwitcher;
