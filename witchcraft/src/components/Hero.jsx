import { lazy, Suspense, useEffect, useState } from 'react';
import { D } from '../data.js';
import Html from './Html.jsx';
import { Lily, Sparkle } from './Ornaments.jsx';
import { hasWebGL, prefersReducedMotion, useOnScreen } from '../hooks.js';

const Scene = lazy(() => import('../Scene.jsx'));

/* the engraved sun-and-moon drawing doubles as the poster while 3D loads and as the no-WebGL fallback */
const Poster = () => <Html as="div" className="poster" html={D.banner} />;

export default function Hero() {
  const [ref, onScreen] = useOnScreen('120px');
  const [gl, setGl] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const ok = hasWebGL();
    setGl(ok);
    if (!ok) return;
    const go = () => setReady(true);
    'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 900 }) : setTimeout(go, 300);
  }, []);
  return (
    <header className="hero" id="top" ref={ref}>
      <div className="sky" aria-hidden="true"><i className="cl c1" /><i className="cl c2" /><i className="cl c3" /></div>
      <Lily className="lily l1" /><Lily className="lily l2" />
      <div className="stage" aria-label="ฉากสามมิติ: หนังสือเวทลอยอยู่กลางวงแหวนดาว">
        {gl && ready ? (
          <Suspense fallback={<Poster />}><Scene active={onScreen} reduce={prefersReducedMotion()} /></Suspense>
        ) : gl === false ? <Poster /> : null}
      </div>
      <div className="in hero-in">
        <div className="hero-copy">
          <h1 className="headline">Working through the night to bring <em>wise ideas</em> to light.</h1>
          <p className="hello">Hello! I'm <b>Darunee Pamonata</b>, <span className="nw">a Digital Marketing</span> <span className="nw">&amp; AI Specialist.</span></p>
          <p className="intro"><span className="w">ดารุณี</span> <span className="w">ปะโมนะตา</span> <span className="w">(แอ๊นท์)</span> · <span className="w">ใช้</span> AI <span className="w">วิเคราะห์ข้อมูล</span><wbr /><span className="w">และทำรายงานให้ผู้บริหาร</span> <span className="w">ประสบการณ์มากกว่า</span> 5 <span className="w">ปี</span></p>
          <div className="cta">
            <a className="btn" href="#work">Explore My Work <Sparkle /></a>
            <a className="btn o" href={D.PDF} target="_blank" rel="noopener">Resume (PDF)</a>
          </div>
          {gl && <p className="tip"><Sparkle /> <span className="w">แตะหนังสือเพื่อหมุน</span> · <span className="w">เลื่อนเมาส์เพื่อดูมุมต่างๆ</span></p>}
        </div>
      </div>
      <a href="#typewriter" className="scroll-cue" aria-label="เลื่อนลง"><span>Scroll down</span><i /></a>
    </header>
  );
}
