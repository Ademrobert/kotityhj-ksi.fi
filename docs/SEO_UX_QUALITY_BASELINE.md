# SEO & UX Quality Baseline

**Date:** 2026-09-23  
**Branch:** master  
**Baseline before fixes**

## Homepage

- **Title:** Tyhjennyspalvelu ja raivaussiivous | Renovim Oy
- **H1:** (via Hero component - confirms visually)
- **Service-area wording:** "koko Suomessa" (throughout metadata)
- **City count shown:** Expected 19, needs verification in AreasList
- **Footer tagline:** "Kodin tyhjennys ja siivous kunnioittavasti, koko Suomessa"
- **Quote CTA:** Visible in hero, footer form present

## Core Service Pages

### /kuolinpesan-tyhjennys
- Title: Standard service title pattern
- Service-area wording: Generic nationwide
- City-list component: Present (checks if cities are linked)
- Recycling wording: Needs audit
- Internal city links: Needs verification

### /asunnon-tyhjennys
- Similar structure to above
- Recycling/donation claim needs verification

### /varaston-tyhjennys
- Similar structure

### /kesamokin-tyhjennys
- Similar structure (if applicable)

## /tarjous (Quote Page)

- **Main quote form:** Present
- **Footer quote form:** Present (DUPLICATE - this is the issue)
- **CTA flow:** User sees two separate form opportunities on same page
- **Issue:** Conversion friction from duplicate forms

## New Cities - Testimonial Headings

The 7 new cities (Joensuu, Savonlinna, Kuusamo, Lappeenranta, Hanko, Salo, Kotka) need verification:

**Current pattern in i18n:** `'Asiakkaidemme kokemuksia {fromCity}'`

Expected behavior (from code):
- If 4+ testimonials from city exist → use city-specific heading
- If <4 testimonials from city → use generic heading

**ISSUE DETECTED:** Code comment in fi.js lines 453-460 states there's a `nationalFallbackTitle` but Testimonials.astro doesn't use it correctly. It always uses the passed-in city-specific title, even when testimonials aren't local.

## Existing City Data Verification

All 19 cities present in cities.js:
1. Helsinki (enrichment: yes)
2. Espoo (enrichment: yes)
3. Tampere (enrichment: yes)
4. Vantaa (enrichment: no)
5. Oulu (enrichment: no)
6. Turku (enrichment: yes)
7. Jyväskylä (enrichment: no)
8. Lahti (enrichment: no)
9. Kuopio (enrichment: yes)
10. Joensuu (enrichment: yes) [NEW]
11. Savonlinna (enrichment: yes) [NEW]
12. Kuusamo (enrichment: yes) [NEW]
13. Lappeenranta (enrichment: yes) [NEW]
14. Hanko (enrichment: yes) [NEW]
15. Salo (enrichment: yes) [NEW]
16. Kotka (enrichment: yes) [NEW]
17. Pori (enrichment: no)
18. Porvoo (enrichment: no)
19. Vaasa (enrichment: yes)

## Known Issues to Fix

1. ✗ Testimonial headings claiming city-specific reviews when testimonials aren't from that city
2. ✗ Service-area wording inconsistent ("koko Suomessa" vs "laajasti eri puolilla Suomea")
3. ✗ Recycling/donation wording potentially overstated
4. ✗ New cities may have overconfident local claims
5. ✗ /tarjous duplicate footer form
6. ✗ Homepage city list may not show all 19 cities
7. ✗ Service pages may not link to new cities

## Build Baseline

- Expected page count: 366
- Sitemap: Present
- Robots.txt: Present (to verify)
