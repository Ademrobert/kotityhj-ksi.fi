import type { APIRoute } from 'astro';
import { siteConfig } from '../data/siteConfig.js';

// Dynamic (not public/robots.txt) so the Sitemap line always matches the
// active domain (siteConfig.url, driven by PUBLIC_SITE_DOMAIN — see
// docs/DOMAIN_MIGRATION.md) instead of needing a manual edit at the
// tyhjennyspalvelu.fi cutover.
export const GET: APIRoute = () => {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.url}/sitemap-index.xml\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
