import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full));
    } else if (entry.name === 'index.html') {
      out.push(full);
    }
  }
  return out;
}

const files = walk('dist/client').sort();
const rows = files.map((f) => {
  const html = fs.readFileSync(f, 'utf-8');
  const rel = path.relative('dist/client', path.dirname(f)).split(path.sep).join('/');
  const url = rel === '' ? '/' : `/${rel}/`;
  const titleMatch = html.match(/<title>([^<]*)<\/title>/);
  const title = titleMatch ? titleMatch[1] : '(no title found)';
  const imgCount = (html.match(/<img /g) || []).length;
  const hasSvgIcon = /<svg /.test(html);
  return { url, title, imgCount, hasSvgIcon };
});

fs.writeFileSync('page-inventory.tmp.json', JSON.stringify(rows, null, 2));
console.log('Total pages:', rows.length);
const zeroImg = rows.filter((r) => r.imgCount === 0);
console.log('Pages with 0 <img> tags:', zeroImg.length);
zeroImg.forEach((r) => console.log('  NO <img>:', r.url, '| has svg icon:', r.hasSvgIcon));
