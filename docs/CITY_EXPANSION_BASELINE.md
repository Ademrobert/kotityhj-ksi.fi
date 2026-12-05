# CITY EXPANSION BASELINE AUDIT
**Date: 2026-09-22**

## Audit Summary

**Current build page count:** 345 pages

**Current cities in system:** 12 (Helsinki, Espoo, Vantaa, Tampere, Turku, Vaasa, Jyväskylä, Lahti, Oulu, Kuopio, Pori, Porvoo)

**Target expansion cities:** 8 (Joensuu, Savonlinna, Kuopio, Kuusamo, Lappeenranta, Hanko, Salo, Kotka)

---

## Target Cities Audit

| City | Exists | Key | Route FI | Route SV | Route EN | Current Title | H1 | Has Enrichment | Needs Verification |
|---|:---:|---|---|---|---|---|---|:---:|:---:|
| **Joensuu** | ❌ NO | `joensuu` | ❌ `/joensuu` | ❌ `/sv/joensuu` | ❌ `/en/joensuu` | N/A | N/A | No | Yes |
| **Savonlinna** | ❌ NO | `savonlinna` | ❌ `/savonlinna` | ❌ `/sv/savonlinna` | ❌ `/en/savonlinna` | N/A | N/A | No | Yes |
| **Kuopio** | ✅ YES | `kuopio` | ✅ `/kuopio` | ✅ `/sv/kuopio` | ✅ `/en/kuopio` | Template default | Template default | No | Enrich |
| **Kuusamo** | ❌ NO | `kuusamo` | ❌ `/kuusamo` | ❌ `/sv/kuusamo` | ❌ `/en/kuusamo` | N/A | N/A | No | **CRITICAL** |
| **Lappeenranta** | ❌ NO | `lappeenranta` | ❌ `/lappeenranta` | ❌ `/sv/lappeenranta` | ❌ `/en/lappeenranta` | N/A | N/A | No | Yes |
| **Hanko** | ❌ NO | `hanko` | ❌ `/hanko` | ❌ `/sv/hanko` | ❌ `/en/hanko` | N/A | N/A | No | Yes (SV support) |
| **Salo** | ❌ NO | `salo` | ❌ `/salo` | ❌ `/sv/salo` | ❌ `/en/salo` | N/A | N/A | No | Yes |
| **Kotka** | ❌ NO | `kotka` | ❌ `/kotka` | ❌ `/sv/kotka` | ❌ `/en/kotka` | N/A | N/A | No | Yes |

---

## Existing Cities (Protected)

All 12 existing cities generate routes successfully and must NOT be changed:

| City | Key | FI Route | SV Route | EN Route | Has Enrichment | Status |
|---|---|---|---|---|:---:|---|
| Helsinki | `helsinki` | `/helsinki` | `/sv/helsingfors` | `/en/helsinki` | No | ✅ PROTECTED |
| Espoo | `espoo` | `/espoo` | `/sv/esbo` | `/en/espoo` | No | ✅ PROTECTED |
| Vantaa | `vantaa` | `/vantaa` | `/sv/vanda` | `/en/vantaa` | No | ✅ PROTECTED |
| Tampere | `tampere` | `/tampere` | `/sv/tammerfors` | `/en/tampere` | **YES** | ✅ PROTECTED |
| Turku | `turku` | `/turku` | `/sv/abo` | `/en/turku` | **YES** | ✅ PROTECTED |
| Vaasa | `vaasa` | `/vaasa` | `/sv/vasa` | `/en/vaasa` | **YES** | ✅ PROTECTED |
| Jyväskylä | `jyvaskyla` | `/jyvaskyla` | `/sv/jyvaskyla` | `/en/jyvaskyla` | No | ✅ PROTECTED |
| Lahti | `lahti` | `/lahti` | `/sv/lahtis` | `/en/lahti` | No | ✅ PROTECTED |
| Oulu | `oulu` | `/oulu` | `/sv/uleaborg` | `/en/oulu` | No | ✅ PROTECTED |
| **Kuopio** | `kuopio` | `/kuopio` | `/sv/kuopio` | `/en/kuopio` | No | ✅ PROTECTED |
| Pori | `pori` | `/pori` | `/sv/bjorneborg` | `/en/pori` | No | ✅ PROTECTED |
| Porvoo | `porvoo` | `/porvoo` | `/sv/borga` | `/en/porvoo` | No | ✅ PROTECTED |

---

## Kuopio - Special Status (EXISTS, NEEDS ENRICHMENT)

**Current state:** Kuopio exists in the system with basic template rendering, no enrichment content.

### Current Kuopio Content

**Finnish:**
- **Route:** https://www.tyhjennyspalvelu.fi/kuopio
- **Title:** (uses template) `Tyhjennyspalvelu Kuopio | Kuolinpesän tyhjennys & siivous | Tarjous 24h`
- **H1:** (uses template) `Tyhjennyspalvelu Kuopiossa`
- **Meta description:** (uses template) `Tyhjennyspalvelu Kuopiossa: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Siilinjärvi, Suonenjoki. Tarjous 24 tunnin sisällä.`

**Swedish:**
- **Route:** https://www.tyhjennyspalvelu.fi/sv/kuopio
- **English:**
- **Route:** https://www.tyhjennyspalvelu.fi/en/kuopio

### Kuopio Config (src/data/cities.js)

```javascript
{
  key: 'kuopio',
  slug: { fi: 'kuopio', sv: 'kuopio', en: 'kuopio' },
  name: { fi: 'Kuopio', sv: 'Kuopio', en: 'Kuopio' },
  fi_inessive: 'Kuopiossa',
  fi_genitive: 'Kuopion',
  fi_illative: 'Kuopioon',
  fi_elative: 'Kuopiosta',
  region: { fi: 'Pohjois-Savo', sv: 'Norra Savolax', en: 'the North Savo region' },
  fi_regionInessive: 'Pohjois-Savossa',
  postcodeRange: [70100, 70840],
  nearby: ['Siilinjärvi', 'Suonenjoki'],
  neighborhoods: [
    'Puijonlaakso', 'Petonen', 'Männistö', 'Julkula', 'Neulamäki', 'Levänen',
    'Saarijärvi', 'Siilinjärvi', 'Rypysuo',
  ],
  // NO enrichment object yet
}
```

**Action required:** Add enrichment block to Kuopio in cities.js for:
- operationalContext
- storageDetails
- remoteServiceIntro
- remoteServiceBody
- priceFactors
- nearbyAreasContext

---

## Route Architecture

**FI pages:** `/{city}` (e.g., `/joensuu`, `/kuopio`)
**SV pages:** `/sv/{city}` or `/sv/{slug}` (e.g., `/sv/kuopio`, `/sv/hanko`)
**EN pages:** `/en/{city}` (e.g., `/en/joensuu`, `/en/kuopio`)

The route generation is automatic from `src/pages/[city].astro` which maps all cities in `src/data/cities.js`.

---

## Component Structure

**Page component:** `src/components/pages/CityPage.astro`

**Content composition:** `src/lib/cityContent.js` - generates language-specific content

**Data source:** `src/data/cities.js`

**i18n templates:** `src/i18n/{fi,sv,en}.js` - `cityPage` object

---

## Enrichment Architecture

Cities with **enrichment** objects in `src/data/cities.js` get additional sections on their page:

### Enrichment Fields (Optional)

1. **operationalContext** - practical considerations for clearing in that city
2. **storageDetails** - storage/outbuilding specific to the city
3. **remoteServiceIntro** - heading for remote service section
4. **remoteServiceBody** - body content for remote service
5. **priceFactors** - price factor explanation
6. **nearbyAreasContext** - nearby area service coverage

Each field must be a dict with `{ fi, sv, en }` language variants.

### Current Enriched Cities

- **Tampere** - full enrichment
- **Turku** - full enrichment
- **Vaasa** - full enrichment

---

## SEO & Technical Verification

### Verified as of 2026-09-22

| Check | Status | Evidence |
|---|---|---|
| **Non-www redirect** | ✅ PASS | `curl -I https://tyhjennyspalvelu.fi/` → 308 redirect to www |
| **Sitemap generated** | ✅ PASS | `dist/sitemap-0.xml` exists with 345 entries |
| **Current page count** | ✅ 345 pages | Build output shows page count |
| **Astro build** | ✅ PASS | `npm run build` completes successfully |
| **Canonical URLs** | ✅ PASS | Generated with www.tyhjennyspalvelu.fi |

---

## Service Area Verification Status

**CRITICAL BLOCKERS:** Cities that REQUIRE service coverage verification before publishing

| City | Status | Evidence Needed | Brief Requirement |
|---|---|---|---|
| Joensuu | ⏳ VERIFY | Business data: Are Joensuu jobs accepted? | Section 7 |
| Savonlinna | ⏳ VERIFY | Business data: Are Savonlinna jobs accepted? | Section 8 |
| Kuusamo | 🛑 **CRITICAL** | Business data: Are Kuusamo jobs accepted? | Section 10 |
| Lappeenranta | ⏳ VERIFY | Business data: Are Lappeenranta jobs accepted? | Section 11 |
| Hanko | ⏳ VERIFY | Business data + SV translation: Hanko jobs accepted? | Section 12 |
| Salo | ⏳ VERIFY | Business data: Are Salo jobs accepted? | Section 13 |
| Kotka | ⏳ VERIFY | Business data: Are Kotka jobs accepted? | Section 14 |

**Kuopio** (exists): Enrich only, no publishing needed.

---

## Nearby Coverage Data

Current verified nearby areas (from cities.js):

| City | Verified Nearby |
|---|---|
| Helsinki | Sipoo, Kerava, Kauniainen, Vantaa |
| Espoo | Kauniainen, Kirkkonummi, Vihti |
| Tampere | Ylöjärvi, Nokia, Kangasala, Pirkkala |
| Vantaa | Kerava, Tuusula, Sipoo |
| Oulu | Kempele, Kiiminki, Liminka, Muhos |
| Turku | Naantali, Parainen, Masku |
| Jyväskylä | Muurame, Laukaa, Uurainen |
| Lahti | Hollola, Nastola, Orimattila |
| Kuopio | Siilinjärvi, Suonenjoki |
| Pori | Ulvila, Nakkila, Harjavalta |
| Porvoo | Sipoo, Askola, Myrskylä, Pukkila |
| Vaasa | Mustasaari, Laihia, Vöyri, Maalahti |

---

## Next Steps (Before Content Creation)

### Phase 1: Service Verification (BLOCKING)
1. ⏹️ Verify Joensuu service coverage
2. ⏹️ Verify Savonlinna service coverage  
3. 🛑 **CRITICAL:** Verify Kuusamo service coverage — publish blocked until confirmed
4. ⏹️ Verify Lappeenranta service coverage
5. ⏹️ Verify Hanko service coverage
6. ⏹️ Verify Salo service coverage
7. ⏹️ Verify Kotka service coverage

### Phase 2: Add to cities.js
1. Add 7 new city objects (once verified) with:
   - key, slug (FI/SV/EN), name
   - Finnish grammatical forms
   - region information
   - postcode range (if data available)
   - nearby municipalities (only verified)
   - neighborhoods (if locally known)
   - enrichment blocks (operationalContext, priceFactors, remoteServiceIntro, etc.)

### Phase 3: Enrich Kuopio
1. Add enrichment object to Kuopio config
2. Add operational context
3. Add price factors
4. Add remote service section

### Phase 4: Build & Test
1. Run `npm run build` — verify 345+ pages
2. Test routes for all new cities
3. Check HTML rendering (no unresolved variables)
4. Verify hreflang setup
5. Mobile check

### Phase 5: Documentation
1. Update `CITY_EXPANSION_COVERAGE_EVIDENCE.md`
2. Create `CITY_EXPANSION_REPORT.md`
3. Verify no existing cities were changed

---

## Important Reminders

✅ **SAFETY RULES IN EFFECT:**
- Do NOT change existing city URLs
- Do NOT modify existing city content unnecessarily
- Do NOT change navigation structure
- Do NOT modify Web3Forms
- Do NOT add new dependencies
- Do NOT use automated SEO tools
- Do NOT create thin doorway pages
- Do NOT invent business coverage without evidence
- Do NOT commit until full evidence review is complete

---

## Files Modified (After Audit)

None yet. This is baseline only.

## Files to Create

- `docs/CITY_EXPANSION_COVERAGE_EVIDENCE.md` — service coverage verification
- `docs/CITY_EXPANSION_REPORT.md` — final expansion report

---

*Audit completed: 2026-09-22 | Ready for Phase 1 verification*
