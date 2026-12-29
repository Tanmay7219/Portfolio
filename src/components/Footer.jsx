import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand" href="#home"><span className="brand-mark">TS</span><span>tanmay<span className="brand-dot">.</span></span></a>
        <p>Designed and built with React. © {new Date().getFullYear()} {profile.name}.</p>
        <div className="footer-actions">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>}
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} /></a>
          <a href="#home" className="back-top" aria-label="Back to top"><ArrowUp size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
