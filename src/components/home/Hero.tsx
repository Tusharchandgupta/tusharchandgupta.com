import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ChevronLeft, ChevronRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../../data/portfolio';
import type { Project } from '../../types';

export function SocialLinks() {
  return <div className="socials">
    <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Github /></a>
    <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /></a>
    <a aria-label="Email Tushar" href={'mailto:' + profile.email}><Mail /></a>
    <span><MapPin size={16} /> {profile.city}</span>
  </div>;
}

const captions: Record<string, string> = {
  'tcg-pcb': 'STM32 Board Concept',
  'tcg-energy': 'Energy Monitor Concept',
  'tcg-ev': 'RFID Charger Concept',
};

function BoardShowcase({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const board = projects[index];
  if (!board) return null;
  function spin(direction: number) {
    setIndex(i => (i + direction + projects.length) % projects.length);
  }

  return <div className="showcase" role="region" aria-label="Featured board concepts" aria-roledescription="carousel"
    onKeyDown={e => {
      if (e.key === 'ArrowLeft') spin(-1);
      if (e.key === 'ArrowRight') spin(1);
    }}>
    <div className="board-stage"
      onTouchStart={e => { start.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (start.current === null) return;
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 40) spin(dx < 0 ? 1 : -1);
        start.current = null;
      }}>
      <Link to={'/projects/' + board.slug} key={board.id} className="hero-object">
        <img draggable="false" src={board.image} alt={'Concept render of ' + board.title} />
      </Link>
    </div>
    <div className="board-controls">
      <button className="circle" aria-label="Previous board" onClick={() => spin(-1)}><ChevronLeft size={18}/></button>
      <div className="control-center">
        <Link to={'/projects/' + board.slug} aria-live="polite">{captions[board.id] || board.title}</Link>
        <div className="board-dots">
          {projects.map((p, i) => <button key={p.id} onClick={() => setIndex(i)}
            aria-label={'Show ' + p.title} aria-pressed={index === i} />)}
        </div>
      </div>
      <button className="circle" aria-label="Next board" onClick={() => spin(1)}><ChevronRight size={18}/></button>
    </div>
  </div>;
}

export function Hero({ projects }: { projects: Project[] }) {
  return <section className="tcg-hero" id="home">
    <div className="frame hero-grid">
      <div className="intro">
        <p className="eyebrow">Hi, I'm</p>
        <h1>Tushar Chand<br/><span className="mint">Gupta.</span></h1>
        <p className="speciality">Embedded Systems <span>&amp;</span> PCB Design</p>
        <p className="summary">I’m a final-year ECE student at Bundelkhand University building hardware and firmware for smart energy, EV charging, and IoT.</p>
        <div className="actions">
          <Link className="solid" to="/#projects">View projects <ArrowDown size={17} /></Link>
          <a className="secondary-action" href={profile.resume} download><Download size={17} /> Download résumé</a>
        </div>
        <SocialLinks />
      </div>
      <BoardShowcase projects={projects} />
    </div>
  </section>;
}
