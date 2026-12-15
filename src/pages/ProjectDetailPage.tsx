import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { StorageService } from '../services/storageService';
import { ProjectVisual } from '../components/home/ProjectVisual';
import { profile } from '../data/portfolio';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const [expanded, setExpanded] = useState(false);
  const items = StorageService.getProjects().filter(p => p.status === 'published');
  const index = items.findIndex(p => p.slug === slug);
  const project = items[index];
  const next = items[(index + 1) % items.length];
  if (!project) return <div className="portfolio subpage">
    <div className="frame">
      <h1 className="page-heading">Project unavailable</h1>
      <Link className="text-link" to="/projects"><ArrowLeft size={16} /> All projects</Link>
    </div>
  </div>;

  return <article className="portfolio subpage">
    <div className="frame">
      <Link className="text-link" to="/projects"><ArrowLeft size={16} /> All projects</Link>
      <div className="project-detail">
        <figure>
          <ProjectVisual project={project} key={project.id} enlarge={() => setExpanded(true)} />
          {project.id.startsWith('tcg-') && <figcaption>Concept render · Illustrative component layout</figcaption>}
        </figure>
        <div>
          <p className="micro">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <dl>{project.specs.map(spec => <div key={spec.label}>
            <dt>{spec.label}</dt><dd>{spec.value}</dd>
          </div>)}</dl>
          <h2>Design approach</h2>
          {project.features.map(feature => <p key={feature}>{feature}</p>)}
          <div className="tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
          <div className="actions">
            {project.githubUrl && <a className="secondary-action" href={project.githubUrl}>GitHub <ArrowUpRight size={16} /></a>}
            {project.demoUrl && <a className="secondary-action" href={project.demoUrl}>Demo <ArrowUpRight size={16} /></a>}
            <a className="text-link" href={'mailto:' + profile.email + '?subject=' + encodeURIComponent(project.title)}>
              Ask about this project <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
      {items.length > 1 && <Link className="text-link next-project" to={'/projects/' + next.slug}>
        Next project <ArrowRight size={18} /> {next.title}
      </Link>}
    </div>
    {expanded && <dialog aria-label="Board preview" className="board-dialog"
      ref={node => { if (node && !node.open) node.showModal(); }}
      onClose={() => setExpanded(false)} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <button className="circle" onClick={e => e.currentTarget.closest('dialog')?.close()} aria-label="Close preview"><X size={20}/></button>
      <img src={project.image} alt={project.title} />
    </dialog>}
  </article>;
}
