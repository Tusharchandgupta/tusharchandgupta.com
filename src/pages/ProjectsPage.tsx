import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { StorageService } from '../services/storageService';
import { ProjectGrid } from '../components/home/FeaturedProjects';

export function ProjectsPage() {
  const [params, setParams] = useSearchParams();
  const projects = StorageService.getProjects().filter(p => p.status === 'published');
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const category = params.get('category') || 'All';
  const query = params.get('q') || '';
  const filtered = projects.filter(p => (category === 'All' || p.category === category)
    && [p.title, p.description, ...p.technologies].join(' ').toLowerCase().includes(query.trim().toLowerCase()));

  function filter(key: string, value: string) {
    const updated = new URLSearchParams(params);
    if (value && value !== 'All') updated.set(key, value);
    else updated.delete(key);
    setParams(updated, { replace: true });
  }

  return <div className="portfolio subpage">
    <div className="frame">
      <h1 className="page-heading">Hardware projects</h1>
      <div className="project-filters">
        <div>{categories.map(cat => <button key={cat} aria-pressed={category === cat}
          onClick={() => filter('category', cat)}>{cat}</button>)}</div>
        <label><Search size={17} /><input type="search" aria-label="Search projects" placeholder="Search projects or parts"
          value={query} onChange={e => filter('q', e.target.value)} /></label>
      </div>
      {filtered.length ? <ProjectGrid projects={filtered} /> : <div className="empty">
        <p>No projects match your search.</p>
        <button className="text-link" onClick={() => setParams({})}>Clear filters</button>
      </div>}
    </div>
  </div>;
}
