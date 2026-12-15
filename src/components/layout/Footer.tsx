import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Brand } from './Navbar';

export function Footer() {
  return <footer className="tcg-footer">
    <div className="frame">
      <Brand />
      <span>© {new Date().getFullYear()} Tushar Chand Gupta</span>
      <nav aria-label="Footer">
        <Link to="/projects">Projects</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/admin">Admin</Link>
      </nav>
      <button onClick={() => window.scrollTo(0, 0)} aria-label="Back to top"><ArrowUp size={17} /></button>
    </div>
  </footer>;
}
