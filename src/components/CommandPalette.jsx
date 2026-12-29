import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Command, FileText, Home, Mail, Moon, Search, Sun, UserRound, Wrench, X } from 'lucide-react';
import { navItems, profile } from '../data/portfolio.js';

export default function CommandPalette({ open, onClose, onToggleTheme, theme }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const actions = [
    ...navItems.map(([id, label]) => ({ label: `Go to ${label}`, category: 'Navigate', icon: id === 'home' ? Home : UserRound, run: () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) })),
    { label: 'Toggle appearance', category: 'Preferences', icon: theme === 'dark' ? Sun : Moon, run: onToggleTheme },
    { label: 'Open resume PDF', category: 'Documents', icon: FileText, run: () => window.open(profile.resume, '_blank', 'noopener,noreferrer') },
    { label: 'Email Tanmay', category: 'Contact', icon: Mail, run: () => { window.location.href = `mailto:${profile.email}`; } },
    { label: 'Open developer playground', category: 'Explore', icon: Wrench, run: () => document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' }) },
  ];
  const filtered = useMemo(() => actions.filter(action => `${action.label} ${action.category}`.toLowerCase().includes(query.toLowerCase())), [query, theme]);

  useEffect(() => {
    if (!open) { setQuery(''); return undefined; }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = event => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('modal-open');
    return () => { window.clearTimeout(timer); document.removeEventListener('keydown', onKey); document.body.classList.remove('modal-open'); };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="palette-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="command-palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="palette-search"><Search size={18} /><input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)} placeholder="Where would you like to go?" /><kbd>ESC</kbd><button onClick={onClose} aria-label="Close command palette"><X size={17} /></button></div>
        <div className="palette-results">
          {filtered.map((action, index) => { const Icon = action.icon; return <button className="palette-result" key={action.label} onClick={() => { action.run(); onClose(); }}><span className="palette-result-icon"><Icon size={17} /></span><span className="palette-result-text"><strong>{action.label}</strong><small>{action.category}</small></span>{index === 0 && <kbd>↵</kbd>}<ArrowUpRight className="palette-arrow" size={15} /></button>; })}
          {!filtered.length && <p className="palette-empty">No actions found for “{query}”.</p>}
        </div>
        <div className="palette-footer"><span><Command size={12} /> QUICK NAVIGATION</span><span>Use <kbd>Ctrl</kbd> + <kbd>K</kbd> anytime</span></div>
      </section>
    </div>
  );
}
