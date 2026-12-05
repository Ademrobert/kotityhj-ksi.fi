import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { rehypeTaskListA11y } from './src/lib/rehypeTaskListA11y.js';

// Tyhjennyspalvelu (brand) / tyhjennysapu.fi (technical domain, until the
// tyhjennyspalvelu.fi DNS cutover — see docs/DOMAIN_MIGRATION.md) —
// trilingual (fi default / sv / en) Astro site.
// output: 'static' (default) — every page is fully prerendered SSG for max
// SEO & speed. Form submissions are handled by Web3Forms (external service),
// no server-side rendering needed.
//
// `site` drives the sitemap's absolute URLs and BaseHead's canonical/OG
// tags. Reads the same PUBLIC_SITE_DOMAIN env var as src/data/siteConfig.js
// so both stay in sync — set it in Vercel's Production env to
// tyhjennyspalvelu.fi at cutover time, no code change needed.
export default defineConfig({
  site: `https://${process.env.PUBLIC_SITE_DOMAIN || 'kotityhjaksi.fi'}`,
  // Canonical URLs (BaseHead/alternates.js) have no trailing slash, so the
  // sitemap and the server must agree: /vaasa, never /vaasa/. Without this
  // the sitemap listed /vaasa/ while every page declared /vaasa canonical.
  trailingSlash: 'never',
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
  i18n: {
    locales: ['fi', 'sv', 'en'],
    defaultLocale: 'fi',
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  redirects: {
    // Compat redirects for conventional paths external tools/crawlers assume
    // by default — the real pages live at localized slugs (/ukk) and the
    // sitemap integration's actual output filename (/sitemap-index.xml).
    '/faq': '/ukk',
    '/sitemap.xml': '/sitemap-index.xml',

    // Legacy tyhjennyspalvelu.fi (the old WordPress site at the future
    // domain — inventoried 2026-08-25, see docs/DOMAIN_MIGRATION.md for the
    // full legacy URL map and decision rule) → closest current page. These
    // only take effect once tyhjennyspalvelu.fi is added as a domain on
    // this Vercel project and DNS points here; harmless no-ops on
    // tyhjennysapu.fi in the meantime since none of these paths exist there.
    '/privacy-policy': '/tietosuoja',
    '/raivaussiivous-ja-asuntojen-tyhjennys-asunnon-tyhjennys-ja-siivous-erikoissiivousten-ammattilaisilta': '/asunnon-tyhjennys',
    '/kuolinpesan-tyhjennys-asunnon-tyhjennys-tilojen-tyhjennys-kuolinpesan-siivous-asunnon-raivaus-kiinteiston-tyhjennyspalvelu-jatteiden-kierratys-muuttosiivous-irtaimiston-havittaminen-kiinteis': '/kuolinpesan-tyhjennys',
    '/kuolinpesan-tyhjennys-kilpailuta-kuolinpesan-tyhjennys': '/kuolinpesan-tyhjennys-hinta',
  },
  markdown: {
    // Blog post checklists use GFM task-list syntax ("- [ ]") purely as a
    // visual bullet, not an interactive control — see rehypeTaskListA11y.js
    // for why the resulting disabled checkboxes need to be hidden from AT.
    rehypePlugins: [rehypeTaskListA11y],
  },
  // NOTE: @astrojs/sitemap's built-in `i18n` alternate-linking is
  // deliberately NOT used here. It infers alternates by matching URL path
  // segments across locales, which breaks for this site because city slugs
  // differ per language (e.g. /turku vs /sv/abo vs /en/turku). Using it
  // produced a sitemap with incomplete/incorrect hreflang annotations
  // (verified during QA — see docs/QA_REPORT.md). Every page instead
  // carries fully correct <link rel="alternate" hreflang="..."> tags in its
  // own <head> (src/components/BaseHead.astro), which is a complete and
  // valid hreflang implementation on its own — the sitemap only needs to
  // list URLs.
  integrations: [
    sitemap({
      // Localized 404 pages are real routes (/sv/404, /en/404) but must not
      // be submitted to Google.
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],
});
