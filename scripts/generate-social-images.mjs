// Generates the static social/share assets referenced from BaseHead.astro
// and SchemaOrg.astro: /og-image.jpg (1200x630 Open Graph / Twitter card),
// /apple-touch-icon.png (180x180) and /logo.png (schema.org Organization
// logo). Re-run after changing the hero photo or logo:
//   node scripts/generate-social-images.mjs
import sharp from 'sharp';

const root = new URL('..', import.meta.url);
const src = (p) => new URL(p, root).pathname;

const W = 1200, H = 630;
const overlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#073b3e" stop-opacity="0.96"/>
      <stop offset="0.55" stop-color="#073b3e" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#073b3e" stop-opacity="0.15"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <g font-family="Helvetica, Arial, sans-serif" fill="#ffffff">
    <text x="72" y="120" font-size="28" font-weight="700" fill="#5eead4" letter-spacing="3">KOTITYHJÄKSI</text>
    <text x="72" y="232" font-size="68" font-weight="800">Kuolinpesän ja</text>
    <text x="72" y="314" font-size="68" font-weight="800">asunnon tyhjennys</text>
    <text x="72" y="396" font-size="34" font-weight="500" fill="#d1fae5">Kirjallinen tarjous 24 tunnissa · koko Suomi</text>
    <rect x="72" y="460" width="330" height="72" rx="10" fill="#14b8a6"/>
    <text x="102" y="507" font-size="30" font-weight="700">Pyydä tarjous →</text>
  </g>
</svg>`);

await sharp(src('src/assets/images/asunnon-varaston-tai-kuolinpesan-nopea-tyhjennys.jpg'))
  .resize(W, H, { fit: 'cover', position: 'right' })
  .composite([{ input: overlay }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(src('public/og-image.jpg'));

await sharp(src('src/assets/images/logo-icon.png'))
  .resize(150, 150, { fit: 'contain', background: '#ffffff' })
  .extend({ top: 15, bottom: 15, left: 15, right: 15, background: '#ffffff' })
  .flatten({ background: '#ffffff' })
  .png()
  .toFile(src('public/apple-touch-icon.png'));

// Organization logo for schema.org: hexagon icon + "Kotityhjäksi" wordmark.
const iconBuf = await sharp(src('src/assets/images/logo-icon.png'))
  .resize(220, 220, { fit: 'contain', background: '#ffffff' })
  .png()
  .toBuffer();
const wordmark = Buffer.from(`
<svg width="760" height="260" xmlns="http://www.w3.org/2000/svg">
  <rect width="760" height="260" fill="#ffffff"/>
  <text x="260" y="138" font-family="Helvetica, Arial, sans-serif" font-size="86" font-weight="800" fill="#073b3e">Kotityhjäksi</text>
  <text x="264" y="190" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="600" letter-spacing="6" fill="#475569">RENOVIM OY</text>
</svg>`);
await sharp(wordmark)
  .composite([{ input: iconBuf, left: 20, top: 20 }])
  .png()
  .toFile(src('public/logo.png'));

console.log('social images written to public/');
