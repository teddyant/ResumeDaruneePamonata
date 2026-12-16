/* Renders a trusted, hand-written HTML fragment from data.js (keeps Thai phrase spans intact).
   Hyphenated words such as "On-tour" are kept whole so a line never breaks at the hyphen. */
const keepHyphens = (html) => html.split(/(<[^>]*>)/).map((part) =>
  part.startsWith('<') ? part : part.replace(/[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+/g, '<span class="w">$&</span>')
).join('');

export default function Html({ as: Tag = 'span', html, ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: keepHyphens(html) }} />;
}
