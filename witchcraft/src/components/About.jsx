import { D } from '../data.js';
import Html from './Html.jsx';
import { Divider, Sparkle } from './Ornaments.jsx';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="in about-g">
        <figure className="arch rv">
          <div className="arch-in"><span className="arc" aria-hidden="true">0</span><img src="hero-darunee.jpg" alt="ดารุณี ปะโมนะตา" /><span className="plate">Darunee Pamonata</span></div>
          <figcaption>Digital Marketing · <span className="w">บริษัท</span> <span className="w">ซินด้า</span> <span className="w">(ประเทศไทย)</span> <span className="w">จำกัด</span></figcaption>
        </figure>
        <div className="about-t">
          <p className="lbl rv left">Chapter I</p>
          <h2 className="h2 rv left">About Me <Sparkle /></h2>
          <p className="lead rv">A marketer who believes good decisions start with good data — <em>and a little bit of magic.</em></p>
          <Html as="p" className="rv" html={D.about[0]} />
          <Html as="p" className="rv" html={D.about[1]} />
          <p className="rv"><b><span className="w">ความสนใจด้านอาชีพ:</span></b> <Html html={D.cpSub} /></p>
          <blockquote className="stmt rv">“Good marketing starts with good data.”<span><span className="w">การตลาดที่ดี</span> <span className="w">เริ่มจากข้อมูลที่ดี</span></span></blockquote>
          <ul className="edu rv">{D.edu.map((e, i) => <Html as="li" key={i} html={e} />)}</ul>
          <div className="facts">{D.facts.map((f, i) => (
            <div className="fact rv" key={i}><Html as="b" html={f.b} /><Html html={f.t} /></div>
          ))}</div>
        </div>
      </div>
      <Divider />
    </section>
  );
}
