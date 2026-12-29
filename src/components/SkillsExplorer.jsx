import { useMemo, useState } from 'react';
import { Braces, Database, Layout, Server, Search, Sparkles } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { skillGroups } from '../data/portfolio.js';

const icons = { Backend: Server, Frontend: Layout, Database, 'Core & Tools': Braces };

export default function SkillsExplorer() {
  const [active, setActive] = useState('Backend');
  const [search, setSearch] = useState('');
  const selected = skillGroups.find(group => group.name === active) ?? skillGroups[0];
  const filtered = useMemo(() => selected.skills.filter(skill => `${skill.name} ${skill.note}`.toLowerCase().includes(search.toLowerCase())), [selected, search]);
  const Icon = icons[selected.name] ?? Sparkles;

  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <SectionTitle eyebrow="My toolkit" title="Skills I’m building with." description="Explore my technical toolkit by area. Skill labels describe my current familiarity, not a formal proficiency score." />
        <div className="skills-layout reveal">
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {skillGroups.map(group => {
              const TabIcon = icons[group.name] ?? Sparkles;
              return <button key={group.name} className={`skill-tab ${active === group.name ? 'selected' : ''}`} onClick={() => { setActive(group.name); setSearch(''); }} role="tab" aria-selected={active === group.name}>
                <TabIcon size={17} /><span>{group.name}</span><span className="tab-count">{group.skills.length}</span>
              </button>;
            })}
          </div>
          <div className="skill-panel" role="tabpanel">
            <div className="skill-panel-head">
              <div className="skill-panel-icon"><Icon size={20} /></div>
              <div><h3>{selected.name}</h3><p>{selected.description}</p></div>
            </div>
            <label className="skill-search"><Search size={16} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Find a skill..." aria-label="Search skills" /></label>
            <div className="skill-items">
              {filtered.length ? filtered.map(skill => <div className="skill-item" key={skill.name}>
                <div className="skill-item-main"><strong>{skill.name}</strong><span>{skill.level}</span></div>
                <p>{skill.note}</p>
              </div>) : <p className="empty-state">No matching skills in this category.</p>}
            </div>
            <div className="skill-footnote"><Sparkles size={14} /> I’m continuously learning and improving through practice and projects.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
