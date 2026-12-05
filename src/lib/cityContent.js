import { useTranslations, t } from '../i18n/index.js';
import { siteConfig } from '../data/siteConfig.js';
import { cities } from '../data/cities.js';

const pad5 = (n) => String(n).padStart(5, '0');

/**
 * Composes fully unique, per-language, per-city copy from the shared
 * cityPage templates in src/i18n/*.js and the raw facts in src/data/cities.js.
 * This is what keeps the 33 city pages from reading as duplicate doorway
 * pages: each gets a different neighborhood list, nearby-towns list and
 * region, substituted into naturally-written per-language sentences —
 * operational differentiation, not invented "local color" trivia (a
 * previous `fact` field held one-line city-history/geography sentences,
 * removed per direct feedback that a resident doesn't need to be told
 * their own city's history to decide whether to request a quote).
 */
export function composeCityContent(lang, city) {
  const dict = useTranslations(lang);
  const tpl = dict.cityPage;

  const cityName = city.name[lang];
  const cityIn = lang === 'fi' ? city.fi_inessive : cityName;
  const fromCity = lang === 'fi' ? city.fi_elative : cityName;
  const regionName = city.region[lang];
  const regionIn = lang === 'fi' ? city.fi_regionInessive : regionName;
  const neighborhoods = city.neighborhoods.join(', ');
  const hasNearby = city.nearby.length > 0;
  const nearby = hasNearby ? city.nearby.join(', ') : regionIn;
  const nearbyFirst = city.nearby[0];
  // Short nearby list for meta descriptions (keeps them under ~160 chars).
  const nearbyShort = city.nearby.slice(0, 2).join(lang === 'fi' ? ' ja ' : lang === 'sv' ? ' och ' : ' and ');
  const nearbyShortSuffix = hasNearby
    ? (lang === 'fi' ? ` ja lähikunnissa (${city.nearby.slice(0, 2).join(', ')})` : lang === 'sv' ? ` samt ${nearbyShort}` : ` plus ${nearbyShort}`)
    : '';
  const cityGen = lang === 'fi' ? city.fi_genitive : cityName;

  const vars = {
    city: cityName,
    cityIn,
    fromCity,
    region: regionName,
    regionIn,
    neighborhoods,
    nearby,
    nearbyFirst,
    nearbyShortSuffix,
    cityGen,
    waste: city.waste || '',
    pcFrom: city.postcodeRange ? pad5(city.postcodeRange[0]) : '',
    pcTo: city.postcodeRange ? pad5(city.postcodeRange[1]) : '',
    businessId: siteConfig.businessId,
    phone: siteConfig.phoneDisplay,
  };

  // Base content
  const content = {
    metaTitle: t(tpl.metaTitle, vars),
    metaDescription: t(tpl.metaDescription, vars),
    h1: t(tpl.h1, vars),
    introLead: t(tpl.introLead, vars),
    introBody: t(tpl.introBody, vars),
    servicesTitle: t(tpl.servicesTitle, vars),
    areasTitle: t(tpl.areasTitle, vars),
    areasBody: t(tpl.areasBody, vars),
    faqTitle: t(tpl.faqTitle, vars),
    // FAQ items that name a nearby municipality are dropped for cities with
    // no listed neighbours, instead of rendering "Do you also serve ?".
    faq: tpl.faq
      .filter((item) => hasNearby || !item.q.includes('{nearbyFirst}'))
      .map((item) => ({
        q: t(item.q, vars),
        a: t(item.a, vars),
      })),
    neighborhoodsLabel: t(tpl.neighborhoodsLabel, vars),
    neighborhoodList: city.neighborhoods,
    nearbyLabel: t(tpl.nearbyLabel, vars),
    // Nearby towns that have their own city page get linked.
    nearbyList: city.nearby.map((name) => {
      const match = cities.find((c) => c.name.fi === name || c.name[lang] === name);
      return { name, slug: match ? match.slug[lang] : null };
    }),
    postcodeLine: city.postcodeRange ? t(tpl.postcodeLine, vars) : '',
    recyclingTitle: t(tpl.recyclingTitle, vars),
    recyclingBody: t(city.waste ? tpl.recyclingBodyNamed : tpl.recyclingBody, vars),
    otherCitiesTitle: t(tpl.otherCitiesTitle, vars),
    // Same-region cities first, then the rest alphabetically — anchor text
    // "Tyhjennyspalvelu {city}" for every other city page.
    otherCities: cities
      .filter((c) => c.key !== city.key)
      .sort((a, b) => {
        const ra = a.region.fi === city.region.fi ? 0 : 1;
        const rb = b.region.fi === city.region.fi ? 0 : 1;
        return ra - rb || a.name[lang].localeCompare(b.name[lang], lang);
      })
      .map((c) => ({
        slug: c.slug[lang],
        label: t(tpl.otherCitiesLink, { city: c.name[lang] }),
      })),
    regionName,
    nearbyNames: city.nearby,
    testimonialsTitle: t(tpl.testimonialsTitle, vars),
    formTitle: t(tpl.formTitle, vars),
    cityName,
  };

  // Add enrichment content if available
  if (city.enrichment) {
    const enr = city.enrichment;
    if (enr.operationalContext) {
      content.operationalContextTitle = tpl.operationalContextTitle
        ? t(tpl.operationalContextTitle, vars)
        : 'Tyhjennyksen käytännön järjestelyt';
      content.operationalContext = enr.operationalContext[lang] || '';
    }
    if (enr.storageDetails) {
      content.storageDetails = enr.storageDetails[lang] || '';
    }
    if (enr.remoteServiceIntro) {
      content.remoteServiceIntro = enr.remoteServiceIntro[lang] || '';
    }
    if (enr.remoteServiceBody) {
      content.remoteServiceBody = enr.remoteServiceBody[lang] || '';
    }
    if (enr.priceFactors) {
      content.priceFactorsTitle = tpl.priceFactorsTitle
        ? t(tpl.priceFactorsTitle, vars)
        : 'Mitkä asiat vaikuttavat hintaan?';
      content.priceFactors = enr.priceFactors[lang] || '';
    }
    if (enr.nearbyAreasContext) {
      content.nearbyAreasContext = enr.nearbyAreasContext[lang] || '';
    }
  }

  return content;
}
