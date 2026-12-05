import { localePath } from '../i18n/index.js';
import { pageSlugs } from '../data/pageSlugs.js';

/** Builds { fi, sv, en } absolute-path alternates for the homepage. */
export function homeAlternates() {
  return {
    fi: localePath('fi', '/'),
    sv: localePath('sv', '/'),
    en: localePath('en', '/'),
  };
}

/** Builds { fi, sv, en } alternates for a city page, using each language's own slug. */
export function cityAlternates(city) {
  return {
    fi: localePath('fi', `/${city.slug.fi}`),
    sv: localePath('sv', `/${city.slug.sv}`),
    en: localePath('en', `/${city.slug.en}`),
  };
}

/** Builds { fi, sv, en } alternates for a static page given its per-language slugs. */
export function staticAlternates(slugs) {
  return {
    fi: localePath('fi', `/${slugs.fi}`),
    sv: localePath('sv', `/${slugs.sv}`),
    en: localePath('en', `/${slugs.en}`),
  };
}

/** Builds { fi, sv, en } alternates for a service page — same slug in every language. */
export function serviceAlternates(service) {
  return {
    fi: localePath('fi', `/${service.slug}`),
    sv: localePath('sv', `/${service.slug}`),
    en: localePath('en', `/${service.slug}`),
  };
}

/** Builds { fi, sv, en } alternates for a /{city}/{service} combination page —
 *  city slug varies per language, service slug is shared. */
export function cityServiceAlternates(city, service) {
  return {
    fi: localePath('fi', `/${city.slug.fi}/${service.slug}`),
    sv: localePath('sv', `/${city.slug.sv}/${service.slug}`),
    en: localePath('en', `/${city.slug.en}/${service.slug}`),
  };
}

/** Builds { fi, sv, en } alternates for the blog index page. */
export function blogIndexAlternates() {
  return {
    fi: localePath('fi', `/${pageSlugs.blog.fi}`),
    sv: localePath('sv', `/${pageSlugs.blog.sv}`),
    en: localePath('en', `/${pageSlugs.blog.en}`),
  };
}

/** Builds { fi, sv, en } alternates for a blog post — same slug in every language. */
export function blogPostAlternates(slug) {
  return {
    fi: localePath('fi', `/${pageSlugs.blog.fi}/${slug}`),
    sv: localePath('sv', `/${pageSlugs.blog.sv}/${slug}`),
    en: localePath('en', `/${pageSlugs.blog.en}/${slug}`),
  };
}
