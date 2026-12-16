import { useEffect, useRef, useState } from 'react';
import { D } from '../data.js';
import { prefersReducedMotion } from '../hooks.js';

const seg = (t) => (window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('th', { granularity: 'grapheme' }).segment(t)].map((x) => x.segment) : Array.from(t));
const FIRST = 'Digital Marketing & AI Specialist · ประสบการณ์มากกว่า 5 ปี';

function Key({ k, onSay, pressed }) {
  const ext = k.flag === 'ext' ? { target: '_blank', rel: 'noopener' } : {};
  return (
    <a className={'key' + (k.flag === 'en' ? ' ken' : '') + (pressed ? ' down' : '')} href={k.href} {...ext} data-k={k.k}
      onMouseEnter={() => onSay(k.say)} onFocus={() => onSay(k.say)}
      onClick={(e) => { if (k.flag === 'stay') { e.preventDefault(); onSay(k.say); } }}>
      <span className="cap"><b>{k.ch}</b></span>
      <small>{k.row === 'r2' ? <><span className="lg">{k.lg}</span><span className="sm">{k.sm}</span></> : k.lg}</small>
    </a>
  );
}

export default function Typewriter() {
  const [text, setText] = useState(seg(FIRST));
  const [n, setN] = useState(seg(FIRST).length);
  const [status, setStatus] = useState('READY');
  const [pressed, setPressed] = useState(null);
  const tm = useRef();
  const box = useRef();
  const say = (t) => {
    clearTimeout(tm.current);
    const s = seg(t); setText(s);
    if (prefersReducedMotion()) { setN(s.length); return; }
    let i = 0; setStatus('TYPING');
    const step = () => { i++; setN(i); if (i < s.length) tm.current = setTimeout(step, 20); else setStatus('READY'); };
    step();
  };
  useEffect(() => {
    const map = {}; D.keys.forEach((k) => { if (!(k.k in map)) map[k.k] = k; });
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || /input|textarea/i.test(e.target.tagName)) return;
      const r = box.current.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return;
      const k = e.key === 'Enter' ? map.enter : map[(e.key || '').toLowerCase()]; if (!k) return;
      e.preventDefault(); setPressed(k.k); say(k.say);
      setTimeout(() => { setPressed(null); box.current.querySelector(`[data-k="${k.k}"]`)?.click(); }, 220);
    };
    addEventListener('keydown', onKey);
    return () => { removeEventListener('keydown', onKey); clearTimeout(tm.current); };
  }, []);
  const shown = text.slice(0, Math.max(0, n - 1)).join('');
  return (
    <section className="tw-sec" id="typewriter" ref={box} aria-label="คีย์บอร์ดเปิดแต่ละหมวด">
      <div className="in">
        <p className="lbl rv">The Typewriter</p>
        <div className="tw-wrap rv"><div className="machine">
          <div className="paper" aria-live="polite">
            <div className="top"><span>RESUME / DARUNEE PAMONATA</span><span>{status}</span></div>
            <p className="typed">{shown}<span className="tail">{text[n - 1] || ''}<i /></span></p>
          </div>
          <div className="roller" aria-hidden="true" />
          <div className="body">
            <div className="row r1">{D.keys.filter((k) => k.row === 'r1').map((k) => <Key key={k.k} k={k} onSay={say} pressed={pressed === k.k} />)}</div>
            <div className="row r2">{D.keys.filter((k) => k.row === 'r2').map((k) => <Key key={k.k} k={k} onSay={say} pressed={pressed === k.k} />)}</div>
          </div>
        </div></div>
        <p className="hint"><span className="w">กดแป้นพิมพ์ดีด</span> <span className="w">หรือพิมพ์</span> A N T R E S U M <span className="w">บนคีย์บอร์ด</span> <span className="w">เพื่อเปิดแต่ละหมวด</span></p>
      </div>
    </section>
  );
}
