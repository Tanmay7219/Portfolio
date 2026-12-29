import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio.js';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <span className="eyebrow"><span className="status-pulse" /> COMPUTER ENGINEERING · DEVELOPER</span>
          <h1>Hi, I’m <span className="gradient-text">Tanmay.</span><br />I build for the <span className="serif-italic">web.</span></h1>
          <div className="hero-role">{profile.role}<span className="typing-cursor" /></div>
          <p className="hero-copy">{profile.intro}</p>
          <div className="hero-buttons">
            <a className="btn btn-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="btn btn-ghost" href="#contact">Let’s connect <Mail size={16} /></a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15} /> {profile.location}</span>
            <span><span className="available-dot" /> {profile.availability}</span>
          </div>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /> GitHub</a>
            {profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /> LinkedIn</a> : <span className="social-pending"><Linkedin size={17} /> LinkedIn URL to add</span>}
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} /> Email</a>
          </div>
        </div>

        <div className="hero-art reveal" aria-label="Decorative developer profile illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="profile-card">
            <div className="profile-card-top"><span>DEVELOPER PROFILE</span><span className="live-indicator">● AVAILABLE</span></div>
            <div className="avatar-monogram">TS<span className="avatar-corner corner-one" /><span className="avatar-corner corner-two" /></div>
            <h3>{profile.name}</h3>
            <p>{profile.role}</p>
            <div className="code-snippet">
              <div><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div>
              <div><span className="code-muted">02</span> &nbsp; name: <span className="code-green">'Tanmay'</span>,</div>
              <div><span className="code-muted">03</span> &nbsp; focus: <span className="code-green">'Full Stack'</span>,</div>
              <div><span className="code-muted">04</span> &nbsp; learning: <span className="code-green">'Always'</span></div>
              <div><span className="code-muted">05</span> {'};'}</div>
            </div>
            <div className="profile-card-foot"><span>JAVA</span><span>SPRING BOOT</span><span>REACT</span></div>
          </div>
          <div className="float-chip chip-java">☕ Java</div>
          <div className="float-chip chip-react">⚛ React</div>
          <div className="float-chip chip-sql">▤ MySQL</div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </div>
      </div>
    </section>
  );
}
