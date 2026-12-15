import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { GlobalSearchModal } from '../common/GlobalSearchModal';

const sections = ['Home', 'Projects', 'Experience', 'Skills', 'About'];
export const resources = [
  ['/resources', 'All resources'], ['/virtual-lab', 'Virtual lab'], ['/tools', 'Calculators'],
  ['/wiki', 'Hardware wiki'], ['/pcb-design', 'PCB design'], ['/downloads', 'Downloads'],
  ['/books', 'Books'], ['/directories', 'Directories'], ['/blog', 'Blog'],
];

export const Brand = () => (
  <Link to="/" className="wordmark" aria-label="Tushar Chand Gupta home">
    <img src="/chip.svg" alt="" width="37" height="37" />
    <span>TCG<span className="mint">.</span></span>
  </Link>
);

export function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [search, setSearch] = useState(false);
  const [active, setActive] = useState('Home');
  const header = useRef<HTMLElement>(null);
  const location = useLocation();

  function closeMenus() {
    setMobile(false);
    setDropdown(false);
  }

  useEffect(() => {
    closeMenus();
    const { pathname } = location;
    if (pathname !== '/') {
      setActive(sections.find(s => pathname.startsWith('/' + s.toLowerCase())) || '');
      return;
    }
    function trackSection() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atEnd) {
        setActive(location.hash === '#contact' ? '' : 'About');
        return;
      }
      const current = sections.filter(s => {
        const section = document.getElementById(s.toLowerCase());
        return section && section.getBoundingClientRect().top <= 145;
      });
      setActive(current[current.length - 1] || 'Home');
    }
    trackSection();
    window.addEventListener('scroll', trackSection, { passive: true });
    return () => window.removeEventListener('scroll', trackSection);
  }, [location]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeMenus();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        closeMenus();
        setSearch(value => !value);
      }
    }
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) closeMenus();
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', outside);
    };
  }, []);

  return <>
    <header className="tcg-header" ref={header}>
      <div className="frame nav-row">
        <Brand />
        <nav className={mobile ? 'nav-links open' : 'nav-links'} aria-label="Main" id="navigation">
          {sections.map(s => <Link key={s} to={s === 'Home' ? '/' : '/#' + s.toLowerCase()}
            aria-current={s === active ? 'location' : undefined}>{s}</Link>)}
          <div className="resources-menu" onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false);
          }}>
            <button aria-expanded={dropdown} onClick={() => setDropdown(!dropdown)}>
              Resources <ChevronDown size={15} />
            </button>
            {dropdown && <div className="resource-list">
              {resources.map(([url, label]) => <Link to={url} key={url}>{label}</Link>)}
              <button onClick={() => { closeMenus(); setSearch(true); }}><Search size={15} /> Search site</button>
            </div>}
          </div>
        </nav>
        <div className="nav-actions">
          <Link className="nav-contact" to="/#contact">Get in touch <ArrowUpRight size={17} /></Link>
          <button className="toggle-nav" aria-controls="navigation" aria-label={mobile ? 'Close menu' : 'Open menu'}
            aria-expanded={mobile} onClick={() => { setMobile(!mobile); setDropdown(false); }}>
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
    <GlobalSearchModal isOpen={search} onClose={() => setSearch(false)} />
  </>;
}
