import { useMemo, useState } from 'react';
import { ArrowUpRight, Boxes, ExternalLink, FolderGit2, Github } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import ProjectModal from './ProjectModal.jsx';
import { projects } from '../data/portfolio.js';

const categories = ['All', ...new Set(projects.map(project => project.category))];

export default function Projects() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const visibleProjects = useMemo(() => category === 'All' ? projects : projects.filter(project => project.category === category), [category]);

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionTitle eyebrow="Selected work" title="Projects with a purpose." description="A selection of academic and full-stack work. Open a project to read more about its problem, approach, and current status." />
        <div className="project-toolbar reveal">
          <div className="filter-pills" aria-label="Filter projects">
            {categories.map(item => <button key={item} className={`filter-pill ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <span className="project-count">{visibleProjects.length} PROJECT{visibleProjects.length === 1 ? '' : 'S'}</span>
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project, index) => <article className="project-card reveal" key={project.id} style={{ '--delay': `${index * 80}ms` }}>
            <div className={`project-visual visual-${index % 3}`}>
              <div className="visual-top"><span><FolderGit2 size={15} /> CASE STUDY / 0{projects.indexOf(project) + 1}</span><span className="visual-status">{project.status}</span></div>
              <div className="visual-symbol">{project.id === 'green-analyzer' ? 'eco()' : project.id === 'resume-builder' ? 'resume.build()' : 'work.connect()'}</div>
              <div className="visual-orbit" />
            </div>
            <div className="project-card-body">
              <div className="project-type-row"><span>{project.type}</span><span className="project-category">{project.category}</span></div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="tag-row">{project.stack.slice(0, 4).map(item => <span className="tag" key={item}>{item}</span>)}{project.stack.length > 4 && <span className="tag tag-more">+{project.stack.length - 4}</span>}</div>
              {(project.githubUrl || project.liveDemoUrl) && (
                <div className="project-card-actions" aria-label={`Links for ${project.title}`}>
                  {project.githubUrl && (
                    <a className="btn btn-ghost project-action-btn" href={project.githubUrl} target="_blank" rel="noreferrer">
                      <Github size={15} /> GitHub
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a className="btn btn-primary project-action-btn" href={project.liveDemoUrl} target="_blank" rel="noreferrer">
                      Open website <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              )}
              <button className="project-link" onClick={() => setSelected(project)}>Explore case study <ArrowUpRight size={16} /></button>
            </div>
          </article>)}
        </div>
        <div className="projects-footnote"><Boxes size={16} /> Some projects are academic or ongoing. Details identify the current scope; no unverified impact metrics are displayed.</div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
