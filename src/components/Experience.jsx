import { BriefcaseBusiness, CalendarDays, MapPin } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { experience } from '../data/portfolio.js';

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <SectionTitle eyebrow="Where I’ve worked" title="Learning by doing." description="My practical exposure to web application development." />
        <div className="timeline">
          {experience.map((item, index) => <article className="timeline-card reveal" key={item.company} style={{ '--delay': `${index * 90}ms` }}>
            <div className="timeline-marker"><BriefcaseBusiness size={18} /></div>
            <div className="timeline-content">
              <div className="experience-top"><div><span className="eyebrow">INTERNSHIP</span><h3>{item.role}</h3><h4>{item.company}</h4></div><span className="date-chip"><CalendarDays size={14} /> {item.period}</span></div>
              <p className="experience-location"><MapPin size={14} /> {item.location}</p>
              <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
