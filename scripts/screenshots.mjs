import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'screenshots');
const BASE = 'http://localhost:4321';

// Breakpoints required by the redesign brief.
const breakpoints = [
  { name: '1440', width: 1440, height: 900 },
  { name: '1024', width: 1024, height: 768 },
  { name: '768', width: 768, height: 1024 },
  { name: '430', width: 430, height: 932 },
  { name: '390', width: 390, height: 844 },
];

// Pages that need full breakpoint coverage.
const fullCoveragePages = [
  { path: '/palvelut', name: 'palvelut' },
  { path: '/palvelualueet', name: 'palvelualueet' },
];

// Additional pages that need desktop + mobile only.
const extraPages = [
  { path: '/', name: 'homepage' },
  { path: '/kuolinpesan-tyhjennys', name: 'service-kuolinpesan' },
  { path: '/tampere', name: 'city-tampere' },
  { path: '/ammattilaisille', name: 'ammattilaisille' },
];

async function capture(browser, pageCfg, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const url = `${BASE}${pageCfg.path}`;
  console.log(`Capturing ${url} @ ${viewport.name}`);
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const file = join(OUT, `${pageCfg.name}-${viewport.name}.png`);
  await page.screenshot({ path: file, fullPage: true });
  await context.close();
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();

  for (const pageCfg of fullCoveragePages) {
    for (const vp of breakpoints) {
      await capture(browser, pageCfg, vp);
    }
  }

  for (const pageCfg of extraPages) {
    await capture(browser, pageCfg, breakpoints[0]); // desktop
    await capture(browser, pageCfg, breakpoints[3]); // mobile (430)
  }

  await browser.close();
  console.log(`Screenshots saved to ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
