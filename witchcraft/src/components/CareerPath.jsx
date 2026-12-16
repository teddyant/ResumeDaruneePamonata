import { D } from '../data.js';
import Html from './Html.jsx';
import { Divider, Sparkle } from './Ornaments.jsx';

export default function CareerPath() {
  return (
    <section className="path" id="path">
      <div className="in">
        <p className="lbl rv">Chapter IV</p>
        <h2 className="h2 rv"><Sparkle /> Career Path <Sparkle /></h2>
        <Divider />
        <Html as="p" className="sub rv" html={D.cpSub} />
        <div className="path-g">
          <Html as="div" className="tree rv" html={D.tree} />
          <Html as="div" className="why rv" html={D.why} />
        </div>
      </div>
    </section>
  );
}
