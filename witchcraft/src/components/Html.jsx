/* Renders a trusted, hand-written HTML fragment from data.js (keeps Thai phrase spans intact). */
export default function Html({ as: Tag = 'span', html, ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}
