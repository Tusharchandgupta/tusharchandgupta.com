import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectVisual } from './ProjectVisual';
import type { Project } from '../../types';

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return <div className="project-grid">
    {projects.map((project, i) => <article key={project.id} className="project-tile">
      <ProjectVisual project={project} lazy={i > 2} />
      <div className="tile-info">
        <span className="micro">{project.category}</span>
        <h3><Link to={'/projects/' + project.slug}>{project.title}</Link><ArrowUpRight size={21} /></h3>
        <p>{project.description}</p>
      </div>
    </article>)}
  </div>;
}

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return <section id="projects" className="band">
    <div className="frame">
      <div className="section-header">
        <h2>Featured projects</h2>
        <Link className="text-link" to="/projects">View all projects <ArrowRight size={17} /></Link>
      </div>
      <ProjectGrid projects={projects} />
    </div>
  </section>;
}
