import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import SkillsExplorer from './components/SkillsExplorer.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import DeveloperTerminal from './components/DeveloperTerminal.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import { navItems } from './data/portfolio.js';

function readSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem('tanmay-theme');
    return savedTheme === 'light' ? 'light' : 'dark';
  } catch {
    // Storage can be unavailable in restricted or private browsing contexts.
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(readSavedTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const toggleTheme = useCallback(() => setTheme(current => current === 'dark' ? 'light' : 'dark'), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('tanmay-theme', theme);
    } catch {
      // The selected theme still works for this session when storage is blocked.
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen(open => !open);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sections = navItems.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window)) return undefined;
    try {
      const observer = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      }, { rootMargin: '-24% 0px -62% 0px', threshold: [0, 0.15, 0.35, 0.6] });
      sections.forEach(section => observer.observe(section));
      return () => observer.disconnect();
    } catch (error) {
      console.warn('Section navigation observer is unavailable:', error);
      return undefined;
    }
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? window.scrollY / scrollable * 100 : 0;
      const bar = document.getElementById('reading-progress');
      if (bar) bar.style.width = `${percent}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll('.reveal'));
    const showAll = () => revealElements.forEach(element => element.classList.add('revealed'));

    if (!('IntersectionObserver' in window)) {
      showAll();
      return undefined;
    }

    let revealObserver;
    try {
      revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      }), { threshold: 0.12 });
      revealElements.forEach(element => revealObserver.observe(element));
    } catch (error) {
      console.warn('Scroll reveal is unavailable; showing all content:', error);
      if (revealObserver) revealObserver.disconnect();
      showAll();
      return undefined;
    }

    return () => revealObserver.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => setPaletteOpen(true)} activeSection={activeSection} />
      <main id="main">
        <Hero />
        <About />
        <SkillsExplorer />
        <Experience />
        <Projects />
        <Education />
        <DeveloperTerminal />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={closePalette} onToggleTheme={toggleTheme} theme={theme} />
    </>
  );
}
