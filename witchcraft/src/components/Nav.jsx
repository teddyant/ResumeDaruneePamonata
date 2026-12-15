import { useEffect, useState } from 'react';
import { Sparkle } from './Ornaments.jsx';

const LINKS = [['top', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'], ['work', 'Work'], ['contact', 'Contact']];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');
  useEffect(() => {
    const secs = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return (
    <nav className="nav" aria-label="เมนูหลัก">
      <div className="in navin">
        <a href="#top" className="brand"><Sparkle className="brand-star" />darunee<span>pamonata</span></a>
        <button className="burger" aria-label="เปิดเมนู" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d={open ? 'M4 4l12 12M16 4L4 16' : 'M2 5h16M2 10h16M2 15h16'} /></svg>
        </button>
        <div id="menu" className={'menu' + (open ? ' open' : '')} onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {LINKS.map(([id, t]) => <a key={id} href={'#' + id} className={active === id ? 'cur' : ''}>{t}</a>)}
        </div>
      </div>
    </nav>
  );
}
