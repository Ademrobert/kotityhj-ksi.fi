import { visit } from 'unist-util-visit';

// Blog articles use Markdown task lists ("- [ ]") purely as a visual
// checklist bullet, not an interactive control. Astro's default GFM
// processing renders them as `<input type="checkbox" disabled>` with no
// label, which Lighthouse/axe correctly flag (a form control needs a name).
// Since the checkbox is disabled and decorative, the accessible fix is to
// hide it from assistive tech rather than invent a fake label for a
// non-interactive control.
export function rehypeTaskListA11y() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (
        node.tagName === 'input' &&
        node.properties?.type === 'checkbox' &&
        node.properties?.disabled
      ) {
        node.properties['ariaHidden'] = 'true';
      }
    });
  };
}
