import { Hero } from '../components/home/Hero';
import { FeaturedProjects } from '../components/home/FeaturedProjects';
import { About, Experience, Skills } from './AboutPage';
import { Contact } from './ContactPage';
import { StorageService } from '../services/storageService';

export function HomePage() {
  const projects = StorageService.getProjects().filter(p => p.status === 'published').slice(0, 3);
  return <div className="portfolio">
    <Hero projects={projects} />
    <FeaturedProjects projects={projects} />
    <Experience />
    <Skills />
    <About />
    <Contact />
  </div>;
}
