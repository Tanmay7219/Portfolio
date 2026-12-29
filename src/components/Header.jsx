import { useState } from 'react';
import { Menu, Moon, Sun, X, Command } from 'lucide-react';
import { navItems, profile } from '../data/portfolio.js';

export default function Header({ theme, onToggleTheme, onOpenPalette, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="reading-progress" id="reading-progress" />
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Go to home">
            <span className="brand-mark">TS</span>
            <span>tanmay<span className="brand-dot">.</span></span>
          </a>

          <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navItems.map(([id, label]) => (
              <a
                href={`#${id}`}
                key={id}
                className={activeSection === id ? 'active' : ''}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="icon-btn palette-trigger" onClick={onOpenPalette} aria-label="Open command menu" title="Command menu (Ctrl+K)">
              <Command size={17} />
            </button>
            <button className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a className="btn btn-small btn-primary nav-resume" href={profile.resume} target="_blank" rel="noreferrer">Resume <span>↗</span></a>
            <button className="menu-btn" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
