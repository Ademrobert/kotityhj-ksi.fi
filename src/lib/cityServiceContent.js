import { useTranslations, t } from '../i18n/index.js';
import { siteConfig } from '../data/siteConfig.js';

/**
 * Composes genuinely unique /{city}/{service} page content by combining
 * real data from both src/data/cities.js and src/data/services.js — not a
 * copy-paste template with the city name swapped. The service's own
 * intro/included/pricingNote/faq (already real, written per-service) is
 * reused verbatim; only the opening locating sentence and a couple of FAQ
 * entries are newly composed here, from the same city vars cityContent.js
 * already uses for the plain city pages.
 */
export function composeCityServiceContent(lang, city, service) {
  const dict = useTranslations(lang);
  const tpl = dict.cityServicePage;
  const serviceContent = service[lang];

  const cityName = city.name[lang];
  const cityIn = lang === 'fi' ? city.fi_inessive : cityName;
  const fromCity = lang === 'fi' ? city.fi_elative : cityName;
  const regionName = city.region[lang];
  const regionIn = lang === 'fi' ? city.fi_regionInessive : regionName;
  const neighborhoods = city.neighborhoods.join(', ');
  const nearby = city.nearby.join(', ');
  const nearbyFirst = city.nearby[0];

  const vars = {
    city: cityName,
    cityIn,
    fromCity,
    region: regionName,
    regionIn,
    neighborhoods,
    nearby,
    nearbyFirst,
    service: serviceContent.title,
    businessId: siteConfig.businessId,
    phone: siteConfig.phoneDisplay,
  };

  // Local FAQ = 2 city-flavoured questions (same vars/wording as the plain
  // city page's own FAQ, so a visitor bouncing between the two sees
  // consistent answers) + this service's own FAQ (already real and
  // service-specific, from src/data/services.js).
  const localFaq = tpl.faq
    .filter((item) => city.nearby.length > 0 || !item.q.includes('{nearbyFirst}'))
    .map((item) => ({ q: t(item.q, vars), a: t(item.a, vars) }));
  const faq = [...localFaq, ...serviceContent.faq];

  return {
    metaTitle: t(tpl.metaTitle, vars),
    metaDescription: t(tpl.metaDescription, vars),
    h1: t(tpl.h1, vars),
    introLead: t(tpl.introLead, vars),
    introBody: serviceContent.intro,
    includedTitle: t(tpl.includedTitle, vars),
    included: serviceContent.included,
    areasTitle: t(tpl.areasTitle, vars),
    areasBody: t(tpl.areasBody, vars),
    pricingTitle: t(tpl.pricingTitle, vars),
    pricingNote: serviceContent.pricingNote,
    faqTitle: t(tpl.faqTitle, vars),
    faq,
    testimonialsTitle: t(tpl.testimonialsTitle, vars),
    formTitle: t(tpl.formTitle, vars),
    cityLinkLabel: t(tpl.cityLinkLabel, vars),
    serviceLinkLabel: t(tpl.serviceLinkLabel, vars),
    cityName,
  };
}
