import { D } from '../data.js';
import Html from './Html.jsx';
import { Divider, Sparkle } from './Ornaments.jsx';

export default function Experience() {
  return (
    <section className="exp" id="experience">
      <div className="in">
        <p className="lbl rv">Chapter III</p>
        <h2 className="h2 rv"><Sparkle /> Work Experience <Sparkle /></h2>
        <Divider />
        <div className="tl">{D.jobs.map((j, i) => (
          <article className={'job rv' + (i === 0 ? ' cur' : '')} id={j.id || undefined} key={i}>
            <div className="when"><Html className="y" as="div" html={j.yr} /><Html className="d" as="div" html={j.dt} /></div>
            <span className="dot" aria-hidden="true" />
            <div className="jc">
              <Html as="h3" html={j.title} />
              <Html className="co" as="div" html={j.co} />
              <ul>{j.items.map((it, k) => <Html as="li" key={k} html={it} />)}</ul>
              <div className="ach"><em>Achievement</em><Html html={j.ach} /></div>
            </div>
          </article>
        ))}</div>
      </div>
    </section>
  );
}
