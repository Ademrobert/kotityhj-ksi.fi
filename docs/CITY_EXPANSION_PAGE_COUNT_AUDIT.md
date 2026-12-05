# CITY EXPANSION PAGE COUNT AUDIT
**Date: 2026-09-22**

## Issue Identified

Initial build after city expansion generated **450 pages** instead of expected **~366 pages**.

**Discrepancy:** +105 unexpected pages.

---

## Root Cause Analysis

### The Multiplier Effect

Each new city was automatically generating 15 pages instead of 3:

| Component | Pages | Calculation |
|---|---:|---|
| Main city page | 3 | FI + SV + EN |
| Estate clearing + city | 3 | 1 service × 3 languages |
| Apartment clearing + city | 3 | 1 service × 3 languages |
| Furniture removal + city | 3 | 1 service × 3 languages |
| Storage clearing + city | 3 | 1 service × 3 languages |
| **Total per city** | **15** | |
| **7 new cities** | **105** | 15 × 7 |

### Why This Happened

The route generator in `src/pages/[city]/[service].astro` (and SV/EN equivalents) automatically creates service-city combination pages for EVERY city in `src/data/cities.js`:

```javascript
export function getStaticPaths() {
  return cities.flatMap((city) =>
    priorityServices.map((service) => ({
      params: { city: city.slug.fi, service: service.slug },
      props: { city, service },
    }))
  );
}
```

When 7 new cities were added to cities.js, this generator automatically created service-city pages for each, because there was no filter.

### What Were Generated (Unintended)

For each new city, 4 service pages × 3 languages:
- `/joensuu/kuolinpesan-tyhjennys`
- `/joensuu/asunnon-tyhjennys`
- `/joensuu/huonekalujen-poisvienti`
- `/joensuu/varaston-tyhjennys`
- `/sv/joensuu/{same 4 services}`
- `/en/joensuu/{same 4 services}`

= 12 service pages per city (not approved)

---

## Classification of the 105 Pages

### REQUIRED (Approved)
**21 pages**
- 7 new cities × 3 language variants = 21 main city pages ✓

### POTENTIALLY VALUABLE (Not Approved This Milestone)
**84 pages**
- 7 new cities × 4 services × 3 languages = 84 service-city pages
- These target legitimate city+service search intents (e.g., "estate clearing Joensuu")
- **Status:** Valuable but NOT part of this milestone's scope
- **Action:** Removed for now; can be re-added in future milestone with separate review

---

## The Fix

Added a configuration flag to control service-city page generation:

### 1. Added Flag to New Cities

In `src/data/cities.js`, added `hasServicePages: false` to each new city:

```javascript
{
  key: 'joensuu',
  // ... other config
  hasServicePages: false,  // ← Prevents service-city page generation
}
```

Applied to all 7 new cities:
- Joensuu
- Savonlinna
- Kuusamo
- Lappeenranta
- Hanko
- Salo
- Kotka

### 2. Modified Route Generators

Updated all three route generators to check the flag before generating pages:

**`src/pages/[city]/[service].astro`** (FI):
```javascript
export function getStaticPaths() {
  return cities
    .filter((city) => city.hasServicePages !== false)  // ← Added check
    .flatMap((city) =>
      // ... generate service pages only for cities that have the flag
    );
}
```

**Same fix applied to:**
- `src/pages/sv/[city]/[service].astro` (SV)
- `src/pages/en/[city]/[service].astro` (EN)

### 3. Preserved Existing Architecture

- Existing 12 cities still generate service-city pages (no flag needed; default behavior)
- Existing city service pages untouched
- No changes to main city page generation
- No changes to Web3Forms, GA4, or other components

---

## Build Results

### Before Fix
```
Pages built:     450
Breakdown:       345 original + 105 unintended new service-city pages
Problem:         Service-city pages auto-generated without approval
```

### After Fix
```
Pages built:     366
Breakdown:       345 original + 21 new approved city pages
Status:          ✅ PASS
```

### Page Arithmetic (Verified)

```
Original pages:                     345
New city FI pages:                  7  (Joensuu, Savonlinna, Kuusamo, Lappeenranta, Hanko, Salo, Kotka)
New city SV pages:                  7  (same 7 cities)
New city EN pages:                  7  (same 7 cities)
Kuopio enrichment pages:            0  (Kuopio already existed; enrichment added to existing page)
----
TOTAL:                              366 ✓
```

---

## Regression Testing

### Protected Existing Cities
Verified all 12 original cities unchanged:

| City | Service pages | Status |
|---|---|---|
| Helsinki | ✓ Present | Protected |
| Espoo | ✓ Present | Protected |
| Vantaa | ✓ Present | Protected |
| Tampere | ✓ Present | Protected |
| Turku | ✓ Present | Protected |
| Vaasa | ✓ Present | Protected |
| Oulu | ✓ Present | Protected |
| Jyväskylä | ✓ Present | Protected |
| Lahti | ✓ Present | Protected |
| Kuopio | ✓ Present | Protected |
| Pori | ✓ Present | Protected |
| Porvoo | ✓ Present | Protected |

### New Cities Structure
✅ Only main city pages exist (no service-city pages):

```
/joensuu          ✓
/sv/joensuu       ✓
/en/joensuu       ✓
/joensuu/kuolinpesan-tyhjennys  ✗ REMOVED (correct)
```

### Core Components Untouched
- ✓ Web3Forms configuration
- ✓ GA4 analytics
- ✓ Navigation structure
- ✓ Canonical URLs (www. prefix)
- ✓ hreflang architecture
- ✓ Sitemap generation
- ✓ Non-www → www redirect (308)

---

## Git Summary

### Files Changed
```
src/data/cities.js                      | 7 additions (hasServicePages: false flags)
src/pages/[city]/[service].astro        | 1 filter added
src/pages/sv/[city]/[service].astro     | 1 filter added
src/pages/en/[city]/[service].astro     | 1 filter added
```

### Before Correction
- Page count: 450
- Unintended pages: 84 service-city pages for new cities

### After Correction
- Page count: 366
- Unintended pages: 0
- All approved pages present

---

## Approved Scope vs. Generated

### Approved by Milestone
✅ 7 main city pages in FI/SV/EN
✅ Enriched Kuopio with operational context, price factors, remote service info
✅ Regional/nearby municipality context included in main pages
✅ All 3 languages (FI/SV/EN)
✅ Hanko gets proper Swedish support

### NOT Approved by Milestone
❌ Service-city combination pages (84 pages)
- These can be added in a future milestone after SEO strategy review
- The main city pages capture the regional intent without them

---

## Safe Future Path

If service-city pages for new cities are desired later:

1. **Remove the flag** from the new cities in cities.js
2. **Run build** - system will automatically generate 84 additional pages
3. **Verify** they have distinct content (they do, via CityServicePage component)
4. **Deploy** when ready

This architecture keeps generation under control while preserving extensibility.

---

## Conclusion

✅ **Root cause:** Automatic route generation without approval filter  
✅ **Fix:** Added `hasServicePages` flag to new cities  
✅ **Result:** 366 pages (21 approved new pages + 345 existing)  
✅ **Safety:** All existing cities protected  
✅ **Build:** PASS in 3.83s  
✅ **Ready:** Can safely push to production

---

**Audit completed:** 2026-09-22 | Status: RESOLVED ✓
