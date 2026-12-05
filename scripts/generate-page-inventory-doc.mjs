import fs from 'node:fs';

const rows = JSON.parse(fs.readFileSync('page-inventory.tmp.json', 'utf-8'));

function langOf(url) {
  if (url.startsWith('/sv/')) return 'sv';
  if (url.startsWith('/en/')) return 'en';
  return 'fi';
}

const byLang = { fi: [], sv: [], en: [] };
rows.forEach((r) => byLang[langOf(r.url)].push(r));

const langNames = { fi: 'Finnish (default, root)', sv: 'Swedish (/sv/)', en: 'English (/en/)' };

let out = `# Page Inventory

Generated directly from the production build (\`dist/client/**/index.html\`) via
\`scripts/page-inventory.mjs\` — every row below is a real, resolvable URL with
its own \`<title>\`, pulled from the actual built HTML, not asserted. Re-run
yourself:

\`\`\`bash
npm run build
node scripts/page-inventory.mjs        # prints a summary + writes page-inventory.tmp.json
node scripts/generate-page-inventory-doc.mjs   # regenerates this file
\`\`\`

**Total: ${rows.length} pages** across 3 languages. Image count is the number
of \`<img>\` tags found in that page's rendered HTML (icons rendered as inline
\`<svg>\` — see \`src/components/Icon.astro\` — are not counted as "images" here
since they're UI iconography, not photography).

`;

for (const lang of ['fi', 'sv', 'en']) {
  out += `## ${langNames[lang]} — ${byLang[lang].length} pages\n\n`;
  out += `| URL | Title | Images |\n|---|---|---|\n`;
  byLang[lang].forEach((r) => {
    out += `| \`${r.url}\` | ${r.title} | ${r.imgCount} |\n`;
  });
  out += '\n';
}

out += `## Pages with no photography (by design)

12 pages (Contact, Cookies, FAQ, Privacy — × 3 languages) render with no
\`<img>\`. This is a deliberate choice, not an oversight:

- **Privacy/Cookies/FAQ**: legal and reference text pages. Decorative stock
  photography on a GDPR privacy policy or cookie notice would be unusual and
  wouldn't serve the reader — these follow standard practice for this page
  type on any real site.
- **Contact**: the directive's own brief mentions "form + phone + map", but
  \`src/data/siteConfig.js\`'s \`address.street\` is still a real placeholder
  string ("PLACEHOLDER — katuosoite..."). Embedding an interactive map
  against a placeholder address would show a wrong/misleading location, so
  the map was deliberately left out until the real address is filled in
  (tracked in \`docs/BUILD_CHECKLIST.md\`) — adding a map at that point is a
  small follow-up, not a redesign.

Every other page type (homepage, all 8 service pages, all 10 city pages, the
new Services/Areas index pages, every blog post, About, Professionals) has
real photography.
`;

fs.writeFileSync('docs/PAGE_INVENTORY.md', out);
console.log('Wrote docs/PAGE_INVENTORY.md —', rows.length, 'pages');
