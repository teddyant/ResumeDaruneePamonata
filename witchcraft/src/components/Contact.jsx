import { D } from '../data.js';
import { Sparkle } from './Ornaments.jsx';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="in cbar rv">
        <div className="ct">
          <h2>Let’s Connect <Sparkle /></h2>
          <p><span className="w">ยินดีพูดคุยเรื่องงาน</span> Digital Marketing <span className="w">และ</span> Marketing Data</p>
        </div>
        <ul className="cl">
          <li><b>Tel</b>061-129-3757</li>
          <li><b>Email</b>darunee.pamo@hotmail.com</li>
          <li><b>LINE</b>0611293757</li>
        </ul>
        <div className="cbtn">
          <a className="btn light" href={D.PDF} target="_blank" rel="noopener">Resume (PDF)</a>
          <a className="btn ghost" href="https://www.linkedin.com/in/darunee-pamonata-966363418/" target="_blank" rel="noopener">LinkedIn</a>
          <a className="btn ghost" href={D.AI} target="_blank" rel="noopener">AI Portfolio</a>
        </div>
      </div>
      <footer className="foot"><span>© 2569 Darunee Pamonata</span><span>Good marketing starts with good data. <Sparkle /></span></footer>
    </section>
  );
}
