// ---------------------------------------------------------------------------
// Central site config. Replace the PLACEHOLDER values before launch — see
// BUILD_CHECKLIST.md item "Go-live replacements".
//
// Brand vs. domain migration (Tyhjennysapu → Kotityhjäksi): the brand
// shown to visitors is "Kotityhjäksi" everywhere, but the site still
// serves from tyhjennysapu.fi technically until DNS for tyhjennyspalvelu.fi
// is pointed at this Vercel project and the domain is added in the Vercel
// dashboard (owner action — see docs/DOMAIN_MIGRATION.md). `domain`/`url`
// below read an env var first so that cutover is a one-line Vercel env
// change (set PUBLIC_SITE_DOMAIN=tyhjennyspalvelu.fi in Production), not a
// code change or redeploy of logic.
// ---------------------------------------------------------------------------
// Production domain is kotityhjaksi.fi. PUBLIC_SITE_DOMAIN can still
// override it (e.g. for a staging deploy), but the default is the real one.
const activeDomain = import.meta.env.PUBLIC_SITE_DOMAIN || 'kotityhjaksi.fi';

export const siteConfig = {
  brand: 'Kotityhjäksi',
  legalName: 'Renovim Oy',
  domain: activeDomain,
  url: `https://${activeDomain}`,

  phoneDisplay: '040 221 1124',
  phoneHref: 'tel:+358402211124',

  // WhatsApp number in international format, digits only (no +, no spaces).
  // Used by WhatsAppButton.astro (wa.me links). Change here if WhatsApp
  // runs on a different number than the main phone line.
  whatsappNumber: '358402211124',
  // WhatsApp Business short link (Kotityhjäksi Renovim Oy). Every WhatsApp
  // button on the site opens this. Business short links carry their own
  // pre-filled message (set in the WhatsApp Business app), so no ?text=.
  whatsappUrl: 'https://wa.me/message/XOFK3L4SJ32BM1',

  // Public contact email for the Kotityhjäksi brand.
  // Shown in mailto links, contact cards, the privacy policy and schema.
  // NOTE: quote-form submissions do NOT go here automatically — Web3Forms
  // delivers them to the address the PUBLIC_WEB3FORMS_ACCESS_KEY was
  // created with (set in the Web3Forms dashboard, not in code).
  email: 'tarjous@kotityhjaksi.fi',

  businessId: '3209078-4',

  // Physical address removed per production requirements.
  // Service areas published separately; no public office address.
  address: null,

  social: {
    facebook: '',
    instagram: '',
  },
};
