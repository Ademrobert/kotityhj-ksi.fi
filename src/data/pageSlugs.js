// Per-language slugs for static (non-city) pages, so hreflang alternates and
// the language switcher can resolve the equivalent page in another language.
export const pageSlugs = {
  professionals: { fi: 'pesanhoitajille', sv: 'for-boutredningsman', en: 'for-professionals' },
  // B2B landing page for real-estate agents — see src/components/pages/RealEstateAgentsPage.astro.
  realEstateAgents: { fi: 'kiinteistonvalittajille', sv: 'for-fastighetsmaklare', en: 'for-real-estate-agents' },
  // The canonical page targeting "kuolinpesän tyhjennys hinta" intent — see
  // src/components/pages/PricingGuidePage.astro. Explains what shapes the
  // cost of the agreed quote without publishing fixed/fake prices (per the
  // brief: no arbitrary euro ranges, no fake calculator).
  pricingGuide: { fi: 'kuolinpesan-tyhjennys-hinta', sv: 'dodsbotomning-pris', en: 'estate-clearing-price' },
  privacy: { fi: 'tietosuoja', sv: 'integritetspolicy', en: 'privacy-policy' },
  cookies: { fi: 'evasteet', sv: 'kakor', en: 'cookies' },
  about: { fi: 'meista', sv: 'om-oss', en: 'about' },
  contact: { fi: 'yhteystiedot', sv: 'kontakt', en: 'contact' },
  faq: { fi: 'ukk', sv: 'vanliga-fragor', en: 'faq' },
  // Dedicated index pages so "Tyhjennys"/"Siivous"/"Palvelualueet" in the
  // header nav link to real pages, not an in-page anchor scroll on the
  // homepage — see docs/VISUAL_DESIGN_MUUTTOVELHOT.md.
  services: { fi: 'palvelut', sv: 'tjanster', en: 'services' },
  cleaning: { fi: 'siivous', sv: 'stadning', en: 'cleaning' },
  areas: { fi: 'palvelualueet', sv: 'verksamhetsorter', en: 'service-areas' },
  // Per the content directive: fi index at /blog (not translated — "blogi"
  // was considered but "blog" is the more commonly used term in Finnish
  // too), sv at /sv/blogg, en at /en/blog.
  blog: { fi: 'blog', sv: 'blogg', en: 'blog' },
  // Professional-services hub that links to the two dedicated B2B audience
  // pages. See src/components/pages/ProfessionalsHubPage.astro.
  professionalsHub: { fi: 'ammattilaisille', sv: 'for-proffs', en: 'professional-services' },
  // "Property ready for sale" commercial landing page — see
  // src/components/pages/SaleReadyPage.astro.
  saleReady: { fi: 'asunto-myyntikuntoon', sv: 'bostad-saljklar', en: 'property-sale-ready' },
  // Dedicated page for remote estate clearing intent — see
  // src/components/pages/RemoteEstatePage.astro.
  remoteEstate: { fi: 'kuolinpesan-tyhjennys-etana', sv: 'dodsbotomning-pa-distans', en: 'remote-estate-clearing' },
  // Dedicated photo-based quote request page — see
  // src/components/pages/QuotePage.astro.
  quote: { fi: 'tarjous', sv: 'offert', en: 'quote' },
  // Public case-study / reference index — see
  // src/components/pages/ReferencesPage.astro and src/data/cases.js.
  references: { fi: 'referenssit', sv: 'referenser', en: 'references' },
};

// Blog category slugs (used in the URL as /blog/kategoria/{slug}) and
// display labels per language.
export const blogCategories = {
  kuolinpesa: {
    slug: { fi: 'kuolinpesa', sv: 'dodsbo', en: 'estate' },
    label: { fi: 'Kuolinpesä', sv: 'Dödsbo', en: 'Estate' },
  },
  'muutto-ja-myynti': {
    slug: { fi: 'muutto-ja-myynti', sv: 'flytt-och-forsaljning', en: 'moving-and-selling' },
    label: { fi: 'Muutto & myynti', sv: 'Flytt & försäljning', en: 'Moving & selling' },
  },
  siivous: {
    slug: { fi: 'siivous', sv: 'stadning', en: 'cleaning' },
    label: { fi: 'Siivous', sv: 'Städning', en: 'Cleaning' },
  },
  'kierratys-ja-ymparisto': {
    slug: { fi: 'kierratys-ja-ymparisto', sv: 'atervinning-och-miljo', en: 'recycling-and-environment' },
    label: { fi: 'Kierrätys & ympäristö', sv: 'Återvinning & miljö', en: 'Recycling & environment' },
  },
  'vinkit-ja-oppaat': {
    slug: { fi: 'vinkit-ja-oppaat', sv: 'tips-och-guider', en: 'tips-and-guides' },
    label: { fi: 'Vinkit & oppaat', sv: 'Tips & guider', en: 'Tips & guides' },
  },
};
