import { useEffect, useRef, useState } from 'react';
import { D } from '../data.js';
import Html from './Html.jsx';
import { Divider, Sparkle, roman } from './Ornaments.jsx';
import { prefersReducedMotion } from '../hooks.js';

/* a project card that behaves like a framed print: tilts toward the pointer and lifts off the page */
function TiltCard({ w, i, wide, onOpen }) {
  const ref = useRef();
  const move = (e) => {
    if (prefersReducedMotion() || e.pointerType === 'touch') return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty('--rx', `${(-y * (wide ? 5 : 9)).toFixed(2)}deg`);
    ref.current.style.setProperty('--ry', `${(x * (wide ? 6 : 11)).toFixed(2)}deg`);
    ref.current.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
    ref.current.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
  };
  const leave = () => { ['--rx', '--ry'].forEach((p) => ref.current.style.setProperty(p, '0deg')); };
  return (
    <article className={'card rv' + (wide ? ' wide' : '') + (w.portrait ? ' portrait' : '')}>
      <div className="tilt" ref={ref} onPointerMove={move} onPointerLeave={leave}>
        <span className="arc" aria-hidden="true">{roman(i + 1)}</span>
        <button className="frame-btn" onClick={() => onOpen(w)} aria-label={'ดูรายละเอียด ' + w.alt}>
          <span className="cv"><img src={w.img} alt={w.alt} loading="lazy" decoding="async" />{!/^\d+$/.test(w.n) && <Html className="no" html={w.n} />}</span>
        </button>
        <div className="cb">
          <Html className="kind" html={w.tag} />
          <h3><button className="tbtn" onClick={() => onOpen(w)}><Html html={w.title} /></button></h3>
          {wide && <Html as="p" html={w.desc} />}
          {w.stat && <Html as="p" className="stat" html={w.stat} />}
          {wide && w.photo && <figure className="pph"><img src={w.photo.src} alt={w.photo.alt} loading="lazy" decoding="async" /><Html as="figcaption" html={w.photo.cap} /></figure>}
          {wide && w.cap && <Html as="p" className="cap-t" html={w.cap} />}
          <button className="more" onClick={() => onOpen(w)}>View Project <span aria-hidden="true">→</span></button>
        </div>
        <i className="glare" aria-hidden="true" />
      </div>
    </article>
  );
}

function Modal({ w, onClose }) {
  const box = useRef();
  useEffect(() => {
    const prev = document.activeElement;
    box.current?.focus();
    const k = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; prev?.focus?.(); };
  }, []);
  return (
    <div className="modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={'sheet-m' + (w.portrait ? ' portrait' : '')} role="dialog" aria-modal="true" aria-label={w.alt} tabIndex={-1} ref={box}>
        <button className="x" onClick={onClose} aria-label="ปิด">×</button>
        <img src={w.img} alt={w.alt} />
        <div className="mb">
          <Html className="kind" html={w.tag} />
          <Html as="h3" html={w.title} />
          <Html as="p" html={w.desc} />
          {w.stat && <Html as="p" className="stat" html={w.stat} />}
          {w.photo && <figure className="pph"><img src={w.photo.src} alt={w.photo.alt} /><Html as="figcaption" html={w.photo.cap} /></figure>}
          {w.cap && <Html as="p" className="cap-t" html={w.cap} />}
          {w.role && <dl className="meta"><dt>Role</dt><Html as="dd" html={w.role} /><dt>Tools</dt><Html as="dd" html={w.tools} /></dl>}
          {w.links.length > 0 && <div className="links">{w.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener"><Html html={l.label} /> ↗</a>
          ))}</div>}
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [open, setOpen] = useState(null);
  return (
    <section className="work" id="work">
      <div className="in">
        <p className="lbl rv">Chapter V</p>
        <h2 className="h2 rv"><Sparkle /> Featured Work <Sparkle /></h2>
        <Divider />
        <p className="sub rv"><span className="w">ผลงานจริง</span><wbr /><span className="w">ทั้งงานกิจกรรม</span> <span className="w">คอนเทนต์</span> <span className="w">เว็บไซต์</span> <span className="w">และเกม</span> — <span className="w">กดที่การ์ดเพื่อดูรายละเอียด</span></p>
        <div className="grid">{D.works.map((w, i) => <TiltCard key={w.title} w={w} i={i} wide={i < 2} onOpen={setOpen} />)}</div>
      </div>
      {open && <Modal w={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
