# CITY PAGE SEO BASELINE

Generated: 2026-09-22

## Current City Pages Inventory

### Finland Cities Served (11 total)

| City | FI URL | FI Title | FI Meta Desc | H1 | Status | Priority |
|---|---|---|---|---|---|---|
| Helsinki | `/helsinki` | Tyhjennyspalvelu Helsinki \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Helsinki: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Sipoo, Kerava, Kauniainen, Vantaa. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Helsingissä | Template-based | STABLE |
| Espoo | `/espoo` | Tyhjennyspalvelu Espoo \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Espoossa: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Kauniainen, Kirkkonummi, Vihti. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Espoossa | Template-based | STABLE |
| Tampere | `/tampere` | Tyhjennyspalvelu Tampere \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Tampereella: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Ylöjärvi, Nokia, Kangasala, Pirkkala. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Tampereella | Template-based | **PRIORITY** |
| Vantaa | `/vantaa` | Tyhjennyspalvelu Vantaa \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Vantaalla: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Kerava, Tuusula, Sipoo. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Vantaalla | Template-based | STABLE |
| Oulu | `/oulu` | Tyhjennyspalvelu Oulu \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Oulussa: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Kempele, Kiiminki, Liminka, Muhos. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Oulussa | Template-based | STABLE |
| Turku | `/turku` | Tyhjennyspalvelu Turku \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Turussa: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Naantali, Parainen, Masku. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Turussa | Template-based | **PRIORITY** |
| Jyväskylä | `/jyvaskyla` | Tyhjennyspalvelu Jyväskylä \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Jyväskylässä: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Muurame, Laukaa, Uurainen. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Jyväskylässä | Template-based | STABLE |
| Lahti | `/lahti` | Tyhjennyspalvelu Lahti \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Lahdessa: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Hollola, Nastola, Orimattila. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Lahdessa | Template-based | STABLE |
| Kuopio | `/kuopio` | Tyhjennyspalvelu Kuopio \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Kuopiossa: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Siilinjärvi, Suonenjoki. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Kuopiossa | Template-based | STABLE |
| Pori | `/pori` | Tyhjennyspalvelu Pori \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Porissa: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Ulvila, Nakkila, Harjavalta. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Porissa | Template-based | STABLE |
| Porvoo | `/porvoo` | Tyhjennyspalvelu Porvoo \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Porvoossa: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Sipoo, Askola, Myrskylä, Pukkila. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Porvoossa | Template-based | STABLE |
| Vaasa | `/vaasa` | Tyhjennyspalvelu Vaasa \| Kuolinpesän tyhjennys & siivous \| Tarjous 24h | Tyhjennyspalvelu Vaasassa: kuolinpesän tyhjennys, muuttosiivous ja poisvienti. Palvelemme myös Mustasaari, Laihia, Vöyri, Maalahti. Tarjous 24 tunnin sisällä. | Tyhjennyspalvelu Vaasassa | Template-based | **PRIORITY** |

## Current Architecture Assessment

### Content Generation Model
- **Type**: Template-based variable substitution
- **Location**: `src/i18n/fi.js` (cityPage template) + `src/lib/cityContent.js` (composition)
- **Pattern**: Simple variable replacement ({city}, {cityIn}, {nearby}, {neighborhoods}, etc.)
- **Languages**: FI, SV, EN (all derived from templates)
- **Multilingual URLs**: `/[city]`, `/sv/[city]`, `/en/[city]`

### What's Currently in Place
1. ✅ Per-city grammatical forms (inessive, genitive, illative, elative)
2. ✅ Neighborhood list per city
3. ✅ Nearby municipalities list
4. ✅ Region/maakunta reference
5. ✅ Basic 4-question FAQ template
6. ✅ Process steps (shared national)
7. ✅ Service cards (shared national)
8. ✅ Testimonials (filtered by language)
9. ✅ Related blog articles (filtered by language)
10. ✅ Photo credit attribution per city

### What's Missing / Generic

The current template approach results in:
- **Identical structure** across all 11 cities (same FAQ questions just with city name swapped)
- **No city-specific operational details** (access, stairs, lifts, storage, parking, etc.)
- **No remote clearing section** (though this is a key differentiator)
- **No price factors section** (what actually affects cost in each city)
- **No city-specific service area clarification** (which nearby municipalities are truly served)
- **Generic introduction** repeated 11 times with only variable substitution

## Priority City Analysis

### Tampere (Priority 1)
- Current: Template-based generic content
- Opportunities: Large regional hub, strong market, university city, multiple neighborhoods
- Local assets: Neighborhoods well-documented, nearby coverage clear
- Enrichment target: Add operational details for central apartment buildings, explain stairs/lifts/parking complexity, add remote estate section

### Turku (Priority 2)
- Current: Template-based generic content
- Opportunities: Coastal city, historic center, distinct neighborhoods, strong market
- Local assets: Port Arthur area, distinct neighborhoods, nearby coverage clear
- Enrichment target: Add operational details specific to old/new building types, harbor/coastal access patterns

### Vaasa (Priority 3 - Bilingual Special)
- Current: Template-based, but serves bilingual market (FI/SV)
- Opportunities: Bilingual market, distinct Swedish-speaking regions (Korsholm, etc.)
- Local assets: Swedish names well-documented (Vasa/Vörå/etc.), bilingual neighborhoods
- Enrichment target: Ensure Swedish version is native (not machine translated), add operational details, strengthen bilingual experience

## Implementation Strategy

### Phase 1: Enrichment Model (No URL/Structure Changes)
1. Extend `src/data/cities.js` to include city-specific operational details
2. Create city-specific FAQ and content fields
3. Expand `cityContent.js` to use these new fields
4. Add new content sections to `CityPage.astro` component
5. Translate/adapt all new content across FI/SV/EN

### Phase 2: Priority Cities (Tampere, Turku, Vaasa)
1. Define unique operational context for each
2. Write 2-3 genuinely local FAQs per city
3. Add remote clearing section to all three
4. Add price factors section to all three
5. Strengthen local service area narrative

### Phase 3: Secondary Cities (Others)
1. Review for unnecessary changes
2. Apply minimal enrichment where valuable
3. Protect existing strong SEO signals
4. No change unless clear improvement

### Phase 4: Build & Validation
1. Full npm run build
2. Test all city pages (FI/SV/EN variants)
3. Verify SEO metadata (title, description, H1, canonical, hreflang)
4. Check internal links
5. Verify forms, CTAs, mobile layout
6. Regression test: Helsinki, Espoo, Vantaa, Oulu

## Safe Boundaries (Do Not Touch)
- ✅ URLs / slugs / routes
- ✅ Canonical architecture
- ✅ hreflang multilingual config
- ✅ Web3Forms (form component & integration)
- ✅ GA4 analytics
- ✅ Design / layout / colors / fonts
- ✅ Navigation structure
- ✅ Dependencies

---

## Next Steps
1. Extend cities.js data model with city-specific enrichment fields
2. Create city-specific content for Tampere, Turku, Vaasa
3. Update cityContent.js to compose these new fields
4. Update CityPage.astro to render new sections
5. Translate all new content across languages
6. Build and test
7. Report findings
