import { Code2, GraduationCap, Lightbulb, Rocket } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';

const highlights = [
  { icon: Code2, title: 'Build', text: 'I enjoy creating useful web applications with clear structure and maintainable code.' },
  { icon: Lightbulb, title: 'Learn', text: 'I keep strengthening my Java, problem-solving, database, and full-stack development skills.' },
  { icon: Rocket, title: 'Improve', text: 'I like exploring better ways to make software more usable, efficient, and reliable.' },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionTitle eyebrow="A little about me" title="Curious by nature.\nDeveloper by choice." description="A quick introduction to the person behind the code." />
        <div className="about-grid">
          <div className="about-copy reveal">
            <p className="lead-copy">I’m a final-year <strong>Computer Engineering</strong> student who enjoys building software that solves everyday problems.</p>
            <p>My current focus is Java full-stack development. I work with Java, Spring Boot, React, REST APIs, and databases, while continuing to practise data structures, algorithms, and core computer science concepts.</p>
            <p>Alongside application development, my final-year team project explores green software analysis — understanding how code patterns can affect resource usage and how developers can write more efficient software.</p>
            <div className="about-note"><GraduationCap size={19} /><span>BE Computer Engineering · Expected 2027 · SPPU</span></div>
          </div>
          <div className="highlight-list">
            {highlights.map(({ icon: Icon, title, text }, index) => (
              <article className="highlight-card reveal" key={title} style={{ '--delay': `${index * 90}ms` }}>
                <div className="highlight-icon"><Icon size={20} /></div>
                <div><h3>{title}</h3><p>{text}</p></div>
                <span className="highlight-index">0{index + 1}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
