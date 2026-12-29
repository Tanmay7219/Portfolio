import { Award, GraduationCap } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { certifications, education } from '../data/portfolio.js';

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionTitle eyebrow="Academic background" title="The foundation." description="Education and certifications supporting my software development journey." />
        <div className="education-layout">
          <div className="education-list">
            {education.map((item, index) => <article className="education-card reveal" key={item.qualification} style={{ '--delay': `${index * 70}ms` }}>
              <div className="education-icon"><GraduationCap size={20} /></div>
              <div className="education-details"><span className="education-period">{item.period}</span><h3>{item.qualification}</h3><p>{item.institute}</p><strong>{item.score}</strong></div>
            </article>)}
          </div>
          <aside className="cert-card reveal">
            <div className="cert-heading"><Award size={20} /><span>CERTIFICATIONS</span></div>
            <h3>Keep learning.</h3>
            <div className="cert-list">{certifications.map(cert => <div className="cert-item" key={cert}><span className="cert-check">✓</span><p>{cert}</p></div>)}</div>
            <p className="cert-note">Only listed credentials are shown. Add certificate links when available.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
