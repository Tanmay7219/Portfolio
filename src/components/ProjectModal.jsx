import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = event => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.classList.remove('modal-open'); };
  }, [project, onClose]);

  if (!project) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <button className="modal-close icon-btn" onClick={onClose} aria-label="Close project details"><X size={19} /></button>
        <span className="eyebrow">{project.type}</span>
        <h2 id="project-modal-title">{project.title}</h2>
        <p className="modal-summary">{project.summary}</p>
        <div className="modal-info-grid">
          <div><span className="detail-label">Problem space</span><p>{project.problem}</p></div>
          <div><span className="detail-label">Approach</span><p>{project.approach}</p></div>
        </div>
        <div className="modal-contributions">
          <span className="detail-label">Work and focus areas</span>
          {project.contributions.map(item => <p key={item}><CheckCircle2 size={16} /> {item}</p>)}
        </div>
        <div className="tag-row modal-tags">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
        <p className="project-caveat">{project.note}</p>
        <div className="project-modal-actions">
          {project.liveDemoUrl && (
            <a className="btn btn-primary" href={project.liveDemoUrl} target="_blank" rel="noreferrer">
              Open live website <ExternalLink size={16} />
            </a>
          )}
          {project.githubUrl && (
            <a className="btn btn-ghost" href={project.githubUrl} target="_blank" rel="noreferrer">
              View source on GitHub <ExternalLink size={16} />
            </a>
          )}
          <button className="btn btn-primary" onClick={onClose}>Close details <ArrowUpRight size={16} /></button>
        </div>
      </section>
    </div>
  );
}
