import { D } from '../data.js';
import Html from './Html.jsx';
import { Divider, Sparkle, roman } from './Ornaments.jsx';

const ICONS = [
  <g key="a"><path d="M24 6l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" /><path d="M37 28l1.5 4.5L43 34l-4.5 1.5L37 40l-1.5-4.5L31 34l4.5-1.5z" /><path d="M11 30l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" /></g>,
  <path key="b" d="M12 34V22M20 34V14M28 34V18M36 34V10M8 36h32" />,
  <g key="c"><path d="M10 20v8l6 1 4 8h4l-2-8 16 6V9L18 18H10z" /><path d="M42 18c2 2 2 6 0 8" /></g>,
  <g key="d"><rect x="10" y="6" width="28" height="32" rx="3" /><path d="M16 14h16M16 20h16M16 26h10" /><path d="M16 32l3 3 6-6" /></g>,
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="in">
        <p className="lbl rv">Chapter II</p>
        <h2 className="h2 rv"><Sparkle /> Skills &amp; Tools <Sparkle /></h2>
        <Divider />
        <div className="sk">{D.skills.map((s, i) => (
          <div className="skc rv" key={s.title} style={{ '--d': `${i * 0.6}s` }}>
            <span className="arc" aria-hidden="true">{roman(i + 1)}</span>
            <div className="orb" aria-hidden="true">
              <span className="glass"><svg viewBox="0 0 48 44" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{ICONS[i]}</svg></span>
              <span className="stand" />
            </div>
            <Html as="h3" html={s.title} />
            <div className="chips">{s.chips.map((c) => <Html className="chip" key={c} html={c} />)}</div>
          </div>
        ))}</div>
      </div>
    </section>
  );
}
