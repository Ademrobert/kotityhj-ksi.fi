// Builds every favicon size from src/assets/images/favicon-source.png
// (the Kotityhjäksi hexagon logo, 180x180). Re-run after changing it:
//   node scripts/generate-favicons.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const root = new URL('..', import.meta.url);
const src = new URL('src/assets/images/favicon-source.png', root).pathname;
const out = (p) => new URL(`public/${p}`, root).pathname;

const png = (size) =>
  sharp(src)
    .resize(size, size, { fit: 'contain', background: '#ffffff', kernel: 'lanczos3' })
    .flatten({ background: '#ffffff' })
    .png()
    .toBuffer();

// Standalone PNGs
await writeFile(out('favicon-32x32.png'), await png(32));
await writeFile(out('favicon-48x48.png'), await png(48));
await writeFile(out('favicon-192x192.png'), await png(192));
await writeFile(out('apple-touch-icon.png'), await png(180));

// favicon.ico with embedded 16/32/48 PNG images (valid ICO format)
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const dir = sizes.map((size, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(size, 0); e.writeUInt8(size, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(images[i].length, 8); e.writeUInt32LE(offset, 12);
  offset += images[i].length;
  return e;
});
await writeFile(out('favicon.ico'), Buffer.concat([header, ...dir, ...images]));

// Web app manifest (Android home screen / Chrome)
await writeFile(out('site.webmanifest'), JSON.stringify({
  name: 'Kotityhjäksi',
  short_name: 'Kotityhjäksi',
  icons: [{ src: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' }],
  theme_color: '#084b4e',
  background_color: '#ffffff',
  display: 'browser',
}, null, 2));

console.log('favicons written to public/');
