// ---------------------------------------------------------------------------
// English (en) — native adaptation of the Finnish source (src/i18n/fi.js)
// for expats and international estate administrators. Uses Finnish city
// names (not translated). FLAGGED FOR HUMAN NATIVE-SPEAKER REVIEW BEFORE
// LAUNCH — see TRANSLATION_GLOSSARY.md.
// ---------------------------------------------------------------------------
export const en = {
  lang: 'en',
  htmlLang: 'en',
  dir: 'ltr',

  meta: {
    siteName: 'Kotityhjäksi',
    defaultTitle: 'Estate & Apartment Clearing in Finland | Kotityhjäksi',
    defaultDescription:
      'Kotityhjäksi clears and cleans homes with care across Finland. Estate clearing, move-out cleaning and responsible recycling. A quote within 24 hours.',
  },

  nav: {
    home: 'Home',
    services: 'Services',
    cities: 'Service areas',
    professionals: 'For estate administrators & lawyers',
    professionalsShort: 'For professionals',
    professionalsGroup: 'For professionals',
    realEstateAgents: 'For real estate agents',
    realEstateAgentsShort: 'Real estate agents',
    contact: 'Contact',
    blog: 'Blog',
    skipToContent: 'Skip to content',
    menuLabel: 'Main menu',
    menuToggle: 'Open menu',
    menuTitle: 'Menu',
    menuClose: 'Close menu',
    viewAllServices: 'View all services',
    viewAllAreas: 'View all service areas',
  },

  blog: {
    metaTitle: 'Blog – Clearing & Moving Advice | Kotityhjäksi',
    metaDescription:
      'Tips and guides for estate clearing, move-out cleaning and responsible recycling. Practical help for a difficult time and for life’s changes.',
    h1: 'Blog',
    intro:
      'We’ve gathered practical guides and tips on estate clearing, moving, cleaning and recycling — written to stay clear even when the situation isn’t easy.',
    allCategories: 'All articles',
    readMore: 'Read the article',
    publishedOn: 'Published',
    author: 'Author',
    tableOfContents: 'In this article',
    readingTime: '{min} min read',
    featuredLabel: 'Latest article',
    allCategoriesFilter: 'All',
    noResults: 'There are no articles in this category yet.',
    relatedPosts: 'Read next',
    relatedService: 'Related service',
    ctaTitle: 'Need help right now?',
    ctaBody: 'Get a free quote — we respond within 24 hours.',
    ctaButton: 'Get a quote within 24h',
    backToBlog: 'Back to the blog',
    breadcrumbHome: 'Home',
  },

  header: {
    ctaQuote: 'Get a quote',
    callLabel: 'Call',
    languageLabel: 'Language',
    chooseCityLabel: 'City',
    chooseCityAriaLabel: 'Choose your service area',
  },

  hero: {
    eyebrow: 'All of Finland · Estate clearing · Moving',
    h1: 'Fast clearing for homes, storage units and estates – a quote within 24 hours',
    promise: 'A quote within 24 hours',
    subtitle:
      'We help with estate clearing, moving and cleaning across Finland. A clear quote, an agreed schedule, and careful work.',
    ctaQuote: 'Get a free quote',
    ctaQuoteToCity: 'Get a quote for {city}',
    ctaCall: 'Call: {phone}',
  },

  trustStats: {
    items: [
      { value: '✓', label: 'We serve customers across many parts of Finland' },
      { value: '24h', label: 'written quote' },
      { value: '✓', label: 'Insured operations' },
    ],
  },

  heroStarter: {
    title: 'Start your quote request',
    city: 'City',
    cityPlaceholder: 'Select a city',
    timeline: 'What’s your timeline?',
    timelineOptions: {
      asap: 'As soon as possible',
      weeks: 'Within a few weeks',
      unsure: 'Not sure yet',
    },
    cta: 'Continue your quote request',
  },

  comparisonTable: {
    title: 'The usual way vs. Kotityhjäksi',
    subtitle: 'Here’s how the difference shows up in practice.',
    oldWayHeading: 'The usual way',
    usHeading: 'Kotityhjäksi',
    rows: [
      { oldWay: 'You wait weeks for a quote', us: 'A written quote within 24 hours' },
      { oldWay: 'You have no idea where your things end up', us: 'Documented, responsible recycling' },
      { oldWay: 'Unclear pricing and surprise invoices', us: 'A fixed, written quote upfront' },
      { oldWay: 'Hard to reach, no direct contact', us: 'A direct phone number and a fast reply' },
      { oldWay: 'No understanding of a sensitive situation', us: 'Calm, respectful work' },
    ],
  },

  objectionNote: {
    body: 'Wondering how much this costs, whether you need to be there, or what happens to the belongings? We answer the most common questions in our {faqLink}.',
    linkText: 'FAQ',
  },

  empathy: {
    title: 'We understand this can be a difficult time',
    bodyFamily:
      'We’re here to help at a difficult time – we clear your loved one’s home with care and respect, on your schedule.',
    bodyProfessional:
      'We’re also a reliable partner for estate administrators and lawyers: a written quote fast, clear invoicing, and documented recycling.',
  },

  homeFeature: {
    eyebrow: 'Estates',
    title: 'When it’s an estate',
    body: 'Estate clearing can be handled as a whole even when the beneficiaries don’t live in the same city. We agree on key handover, the scope of work and contact in advance.',
    points: [
      'A written quote',
      'Valuables and documents handled separately',
      'Recycling and waste disposal',
      'A final clean where needed',
      'Can be handled remotely too',
    ],
    cta: 'Estate clearing',
    ctaSecondary: 'Services for estate administrators',
  },

  homeComplete: {
    eyebrow: 'Pricing',
    title: 'One assignment. One agreed scope.',
    body: 'Every property is different, so we don’t use artificial standard prices. The agreed quote can include clearing, sorting, transport, recycling and disposal costs, and a final clean where needed — you don’t have to arrange them separately yourself.',
    breakdownItems: ['Clearing', 'Sorting', 'Transport', 'Recycling', 'Final clean'],
    cta: 'What shapes the price?',
  },

  homePro: {
    eyebrow: 'For professionals',
    title: 'For estate administrators and real-estate agents',
    body: 'Practical arrangements for estates and properties going to sale, with one partner — a written quote, a clear process, and remote arrangements where needed.',
    card1Title: 'For estate administrators and lawyers',
    card1Desc: 'Documentation, clear invoicing, and an extended payment term of up to 90 days case by case.',
    card1Cta: 'Services for estate administrators',
    card2Title: 'For real estate agents',
    card2Desc: 'A property ready for photography, a viewing or handover.',
    card2Cta: 'For real estate agents',
  },

  process: {
    title: 'How it works',
    steps: [
      {
        title: 'Tell us about the property',
        desc: 'Tell us briefly about the situation through the form or by phone. We respond quickly.',
      },
      {
        title: 'Get a quote within 24 hours',
        desc: 'We prepare a clear, fixed quote within one business day.',
      },
      {
        title: 'We agree on the details',
        desc: 'We agree on a schedule and practical arrangements that suit you.',
      },
      {
        title: 'We take care of the work',
        desc: 'We do the work on the agreed day and leave the home clean.',
      },
    ],
  },

  services: {
    title: 'Services',
    allServicesNote: 'See every service and exactly what it includes on its own page.',
    situationTitle: 'What do you need?',
    groups: {
      wholeProperty: { title: 'A whole home or estate', desc: 'When everything in the property needs clearing.' },
      itemsOnly: { title: 'Just items removed', desc: 'When you only need individual items or one space cleared.' },
      cleaning: { title: 'Cleaning', desc: 'When the home needs to be ready for handover or sale.' },
      business: { title: 'For businesses & housing companies', desc: 'Premises, shared spaces and vacant rental flats.' },
    },
  },

  servicesPage: {
    metaTitle: 'Clearing & Cleaning Services | Kotityhjäksi',
    metaDescription:
      'Every Kotityhjäksi service in one place: estate clearing, move-out cleaning, apartment and storage clearing, furniture removal, final cleaning, and business services. Quote within 24 hours.',
    eyebrow: 'Services',
    h1: 'How can we help?',
    intro:
      'Choose the service that fits your situation. We can clear the whole property or help with individual items, storage, recycling, or final cleaning.',
    ctaQuote: 'Request a quote',
    ctaPhotos: 'Send photos of the property',

    needSelectorTitle: 'What do you need?',
    needSelectorItems: [
      {
        title: 'Estate',
        body: "A loved one’s home or apartment needs to be cleared.",
        cta: 'Estate clearing',
      },
      {
        title: 'Whole apartment cleared',
        body: 'Moving, sale, or another situation.',
        cta: 'Apartment clearing',
      },
      {
        title: 'Apartment for sale',
        body: 'Property cleared and, if needed, cleaned before the next step.',
        cta: 'Prepare apartment for sale',
      },
      {
        title: 'Just items removed',
        body: 'Sofa, bed, cabinets, or other furniture.',
        cta: 'Furniture removal',
      },
      {
        title: 'Storage or cellar',
        body: 'The space needs to be emptied.',
        cta: 'Storage clearing',
      },
      {
        title: 'Cleaning',
        body: 'Final cleaning or move-out cleaning.',
        cta: 'Cleaning services',
      },
    ],

    primaryTitle: 'Complete services',
    secondaryTitle: 'Other services',

    chainTitle: 'One assignment. An agreed whole.',
    chainItems: ['Clearing', 'Sorting', 'Transport', 'Recycling / waste handling', 'Final cleaning if needed'],
    chainBody:
      'You don’t have to arrange each step with a different service provider.',

    professionalsTitle: 'For professionals',
    professionalsBody:
      'We serve estate administrators, lawyers, and real estate agents across Finland.',

    finalCtaTitle: 'Not sure which service fits your situation?',
    finalCtaBody:
      'Send a few photos or tell us briefly about the property. We’ll help you choose the right package.',
    finalCtaPrimary: 'Send photos',
    finalCtaSecondary: 'Request a quote',
  },

  cleaningPage: {
    metaTitle: 'Cleaning Services | Kotityhjäksi',
    metaDescription:
      'Professional cleaning for homes before sale, handover, and after renovation. Final cleaning, move-out cleaning, and post-clearing cleaning. Quote within 24 hours.',
    eyebrow: 'Cleaning',
    h1: 'Cleaning when your home needs to be ready for the next stage',
    intro:
      'Alongside clearing or as a separate service, we handle agreed cleaning for example before a sale, handover, renovation, or a new tenant moving in.',
    whenTitle: 'When is cleaning service needed?',
    whenItems: [
      { title: 'After estate clearing', desc: 'Home cleaned for sale or handover.' },
      { title: 'After a tenant moves out', desc: 'Home in handover condition before the next tenant.' },
      { title: 'Before a sale', desc: 'Property in presentable condition for photography and viewings.' },
      { title: 'Before a new tenant', desc: 'Clean home ready for a new occupant.' },
      { title: 'Before handover', desc: 'Final cleaning according to purchase or lease agreement.' },
      { title: 'After clearing', desc: 'Thorough cleaning once belongings have been removed.' },
    ],
    servicesTitle: 'Cleaning services',
    servicesIntro: 'We offer cleaning tailored to your situation as a standalone service or as part of a complete clearing job.',
    servicesItems: [
      {
        key: 'final-cleaning',
        title: 'Final cleaning',
        desc: 'Thorough cleaning before a sale, handover, or after renovation.',
      },
      {
        key: 'move-out-cleaning',
        title: 'Move-out cleaning',
        desc: 'Rental home in handover condition, on time.',
      },
      {
        key: 'after-clearing',
        title: 'Cleaning after clearing',
        desc: 'Once belongings are removed, we clean the home for the next stage.',
      },
      {
        key: 'deep-clearing',
        title: 'Deep cleaning',
        desc: 'More demanding cleaning when a space has significant dust, dirt, or debris.',
      },
    ],
    combinedTitle: 'Empty and clean in one job',
    combinedBody:
      'When a home or other space needs to be emptied, we can also arrange the necessary final or deep cleaning at the same time. You do not need to organize clearing and cleaning from different providers.',
    processTitle: 'How it works',
    processSteps: [
      { title: 'Tell us about your property', desc: 'Briefly describe the situation and your needs.' },
      { title: 'Receive a quote', desc: 'Agreed cleaning or clearing and cleaning as a written quote.' },
      { title: 'Agree on timing', desc: 'The schedule is tailored to your situation.' },
      { title: 'Home ready', desc: 'After cleaning, the space is ready for the next stage.' },
    ],
    areasTitle: 'We serve all of Finland',
    areasBody:
      'Cleaning service is available in the same locations as our clearing service. Check your area on the Service Areas page.',
    areasCta: 'View service areas',
    faqTitle: 'Common cleaning questions',
    faq: [
      {
        q: 'Is cleaning automatically included in clearing?',
        a: 'No. Cleaning is arranged separately and included in the quote as needed.',
      },
      {
        q: 'Can I order just cleaning without clearing?',
        a: 'Yes. Cleaning can be ordered as a standalone service when the space is already empty.',
      },
      {
        q: 'What is the difference between final cleaning and move-out cleaning?',
        a: 'Move-out cleaning is specifically designed for handing over a rental home. Final cleaning suits sales, renovations, and other situations.',
      },
      {
        q: 'How quickly can cleaning be done?',
        a: 'The schedule is arranged according to your situation. You usually receive a quote within 24 hours.',
      },
    ],
    finalCtaTitle: 'Do you need cleaning, or clearing and cleaning?',
    finalCtaBody:
      'Tell us about your property and your needs, and we will suggest the right solution and a fixed price.',
    finalCtaPrimary: 'Request a quote',
    finalCtaSecondary: 'View service areas',
  },

  whyUs: {
    title: 'Why choose Kotityhjäksi',
    points: [
      {
        title: 'Renovim Oy, Business ID {businessId}',
        desc: 'A registered Finnish company — no grey-economy risk.',
      },
      {
        title: 'Insured work',
        desc: 'Our work is insured, so you can trust us without worry.',
      },
      {
        title: 'Responsible recycling',
        desc: 'We recycle and donate as much as possible, instead of sending everything to landfill.',
      },
      {
        title: 'We serve all of Finland',
        desc: 'We carry out clearing and cleaning work in multiple cities across Finland.',
      },
    ],
  },

  areasPage: {
    metaTitle: 'Service Areas | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi serves many locations across Finland. Check by city or postcode, view services, and request a quote.',
    eyebrow: 'Service areas',
    h1: 'Clearing service near you',
    intro:
      'Choose a location or check by postcode to see if we serve your area.',

    searchTitle: 'Where do you need service?',
    searchLabel: 'City or postcode',
    searchPlaceholder: 'e.g. Tampere or 33100',
    searchButton: 'Check',
    searchInvalid: 'Enter a valid city or 5-digit postcode.',
    searchMatchPrefix: '✓ We serve ',
    searchMatchSuffix: ' and surrounding areas.',
    searchNoMatch: 'We could not identify the area directly. Contact us and we’ll check availability for your area.',
    searchContactCta: 'Ask about service',

    topCitiesTitle: 'Largest service areas',
    regionsTitle: 'Service areas by region',

    promiseTitle: 'The same clear service, regardless of location',
    promiseFeatures: [
      'Written quote',
      'Agreed whole package',
      'Clearing and transport',
      'Recycling / waste handling',
      'Final cleaning if needed',
    ],

    finalCtaTitle: 'Didn’t find your area?',
    finalCtaBody:
      'Contact us and tell us where you need help. We’ll be happy to check whether we can serve your area.',
    finalCtaPrimary: 'Request a quote',
    finalCtaSecondary: 'Call us',
  },

  areas: {
    title: 'Examples of our service areas',
    subtitle: 'We also serve many other locations. Check availability by postcode or request a quote.',
    viewCity: 'View {city}',
    serviceEyebrow: 'Our service',
    serviceHeadline:
      'You get a complete service from us — from clearing the space to sorting belongings, recycling, and a final clean where needed.',
    features: [
      {
        title: 'Time and peace of mind',
        desc: 'We free up your time and reduce your stress — handling removal, sorting and cleaning where needed under one agreement.',
      },
      {
        title: 'Experienced help',
        desc: 'We go through every job carefully, whether it involves personal belongings or large furniture.',
      },
      {
        title: 'Fair pricing',
        desc: 'No surprises, no hidden costs. You always get a fixed quote in advance, before you commit to anything.',
      },
    ],
  },

  testimonials: {
    title: 'What our customers say',
    nationalFallbackTitle: 'What our customers say, from across Finland',
    seeMore: 'More customer experiences',
    items: [
      {
        quote:
          'Clearing my father’s home was handled with respect and without rushing us. We had the quote the very next day.',
        name: 'Anja',
        context: 'Helsinki',
        rating: 5,
      },
      {
        quote:
          'As an estate administrator, I appreciate that invoicing and the schedule were clear from the start. I recommend them to colleagues.',
        name: 'Markku',
        context: 'lawyer',
        rating: 5,
      },
      {
        quote:
          'The move-out clean was thorough and the flat was ready for handover on time. Thank you for the help during a heavy time.',
        name: 'Liisa',
        context: 'Tampere',
        rating: 5,
      },
      {
        quote: 'The cellar storage unit was full of decades of stuff. Now it’s empty and tidy, done in a single day.',
        name: 'Pekka',
        context: 'Espoo',
        rating: 5,
      },
      {
        quote:
          'Booked a final clean before selling the flat. The estate agent praised the result, and it sold fast.',
        name: 'Sari',
        context: 'Turku',
        rating: 5,
      },
      {
        quote: 'Just one old sofa needed to go, and no moving company wanted such a small job. They took it on.',
        name: 'Jussi',
        context: 'Oulu',
        rating: 5,
      },
      {
        quote:
          'My father moved into care and the flat had to be cleared quickly. Everything was done within a week, start to finish.',
        name: 'Minna',
        context: 'Vantaa',
        rating: 5,
      },
      {
        quote: 'As a property manager I book our building’s cellar clear-out with them every year. Same quality and timing every time.',
        name: 'Antti',
        context: 'property manager',
        rating: 5,
      },
      {
        quote: 'Valuables and paperwork were set aside before anything else, exactly as agreed. That was a relief.',
        name: 'Riitta',
        context: 'Jyväskylä',
        rating: 5,
      },
      {
        quote: 'Fast pickup, fair price. Didn’t have to explain anything twice.',
        name: 'Timo',
        context: 'Lahti',
        rating: 5,
      },
      {
        quote:
          'We had to move to another city on short notice. The cleaning was done exactly when the keys had to be handed over.',
        name: 'Hanna',
        context: 'Kuopio',
        rating: 5,
      },
      {
        quote: 'My parents’ attic was full of boxes nobody had opened in years. The space is usable again now.',
        name: 'Olli',
        context: 'Pori',
        rating: 5,
      },
      {
        quote:
          'I work with several service providers, and this has been one of the most reliable. The schedules always hold.',
        name: 'Kaisa',
        context: 'estate administrator',
        rating: 5,
      },
      {
        quote: 'Called about a single sofa, and they came the same week. No fuss.',
        name: 'Ville',
        context: 'Raisio',
        rating: 5,
      },
      {
        quote: 'Renovation dust had gotten into every corner. After the final clean, the flat smelled brand new.',
        name: 'Elina',
        context: 'Nokia',
        rating: 5,
      },
      {
        quote: 'We cleared an old office space on behalf of the company. The invoice went straight to the business, as agreed.',
        name: 'Matti',
        context: 'Kangasala',
        rating: 5,
      },
    ],
  },

  form: {
    title: 'Get a quote',
    subtitle: 'Fill in the form and we’ll be in touch within 24 hours.',
    name: 'Name',
    phone: 'Phone number',
    email: 'Email',
    city: 'City',
    cityPlaceholder: 'Select a city',
    service: 'Service',
    servicePlaceholder: 'Select a service',
    serviceOther: 'Other / not sure',
    timeline: 'What’s your timeline? (optional)',
    timelinePlaceholder: 'Select if you already know',
    message: 'Tell us briefly about the situation',
    messagePlaceholder: 'e.g. size of the home, preferred timing, or other important details',
    submit: 'Send quote request',
    submitting: 'Sending…',
    reassurance: ['No obligation', 'A reply within 24 hours', 'Your details are handled securely'],
    privacyNote: 'Your details are handled confidentially. Read our {privacyLink}.',
    privacyLinkText: 'privacy policy',
    successTitle: 'Thank you for reaching out!',
    successBody: 'We’ll contact you within 24 hours.',
    errorTitle: 'Something went wrong',
    errorBody: 'Please try again shortly, or call us directly: {phone}.',
    errorRequired: 'Please fill in this field.',
    errorEmail: 'Please check the email address.',
    errorPhone: 'Please check the phone number.',
    honeypotLabel: 'Leave this field empty',
  },

  footer: {
    company: 'Kotityhjäksi · Renovim Oy',
    businessId: 'Business ID',
    tagline: 'Clearing and cleaning homes with care, across Finland.',
    contact: 'Contact details',
    links: 'Links',
    legal: 'Privacy & terms',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
    rights: 'All rights reserved.',
  },

  professionals: {
    metaTitle: 'Estate Clearing for Estate Administrators & Law Firms | Kotityhjäksi',
    metaDescription:
      'Estate clearing for estate administrators, executors and law firms. Written quote, documentation, remote arrangements, and — case by case — up to 90 days to pay.',
    eyebrow: 'For estate administrators and law firms',
    h1: 'Estate clearing for estate administrators and law firms',
    intro:
      'One partner for clearing, documentation, recycling, and getting the property ready for handover or sale.',
    audience:
      'We work with estate administrators, executors, law firms, executors of wills, and estate beneficiaries across Finland.',
    problem:
      'Clearing an estate is often just one part of a bigger picture. The property may need to be ready for sale quickly, there can be several beneficiaries in different locations, and costs and the handling of belongings need to be documented clearly.',
    ctaQuote: 'Request a written quote',
    ctaPartnership: 'Ask about a cooperation arrangement',

    trustCards: [
      { title: 'Fast quote', desc: 'A written, itemised quote.', icon: 'document-check' },
      { title: 'Up to 90 days to pay', desc: 'Agreed case by case.', icon: 'calendar-check' },
      { title: 'Documented work', desc: 'A summary and photo documentation on request.', icon: 'shield-check' },
      { title: 'Can be handled remotely', desc: 'Beneficiaries don’t necessarily need to be on site.', icon: 'map-pin' },
    ],

    whyTitle: 'Why estate administrators and law firms choose Kotityhjäksi',
    whyPoints: [
      {
        title: 'Written quote',
        desc: 'The scope of work and costs are agreed in writing before work begins, ready to attach to the estate’s records.',
      },
      {
        title: 'Clear invoicing',
        desc: 'The invoice can be addressed, as agreed, directly to the estate or to the instructing party, with itemised costs.',
      },
      {
        title: 'Flexible payment term',
        desc: 'For the estate, a longer payment term of up to 90 days can be agreed case by case — see more below.',
      },
      {
        title: 'Documentation',
        desc: 'The progress and outcome of the work can be documented as agreed, for example with photos, if needed.',
      },
      {
        title: 'Remote-friendly assignment',
        desc: 'Beneficiaries, the estate administrator, or the lawyer don’t necessarily need to be on site — key handover and communication can be arranged remotely.',
      },
      {
        title: 'One point of contact',
        desc: 'Communication can go through the estate administrator or law firm, or directly with the beneficiaries, as agreed.',
      },
    ],

    paymentTerm: {
      title: 'Flexible payment term for estates, up to 90 days',
      body: 'We understand that an estate’s funds are not always immediately available, even when the property needs to be cleared quickly, for example ahead of a sale or handover.',
      body2:
        'That’s why, case by case, we can agree a longer payment term for the estate — up to 90 days from completion of the work.',
      body3:
        'This means clearing and preparing the property for sale doesn’t necessarily have to be delayed just because releasing the estate’s funds takes time.',
      note: 'An extended payment term is always agreed in writing before work begins.',
    },

    scopeTitle: 'An estate can be handled with a single assignment',
    scopeIntro: 'The scope of the assignment is always agreed case by case — not every item below is automatically included in every assignment.',
    scopeItems: [
      { title: 'Estate clearing', desc: 'Sorting, carrying and removal of belongings.' },
      {
        title: 'Setting aside important documents and valuables',
        desc: 'Agreed items are left untouched or set aside for later handling.',
      },
      {
        title: 'Recycling and waste handling',
        desc: 'Usable items and materials are directed, where possible, to reuse or recycling, and waste to appropriate disposal.',
      },
      { title: 'Final cleaning', desc: 'If needed, the property is cleaned ready for handover or sale.' },
      { title: 'Documentation', desc: 'The property and the outcome of the work can be documented with photos if needed.' },
    ],

    saleProcessTitle: 'When a property needs to go to sale quickly',
    saleProcessSteps: [
      'Property details or photos are sent to Kotityhjäksi',
      'A written quote is provided',
      'Key handover and the scope of work are agreed',
      'Items to be kept are identified',
      'Clearing, sorting and removal are carried out',
      'Final cleaning is done if needed',
      'The agreed documentation is delivered',
      'The property can move to the next stage, for example to an estate agent',
    ],

    remoteTitle: 'Not based in the same area?',
    remoteBody:
      'That’s not a problem. Estate clearing can also be arranged when the estate administrator, lawyer or beneficiaries live in a different area or abroad.',
    remoteBody2:
      'Key handover, the scope of work and communication can be agreed remotely. If needed, the progress and outcome of the work can be documented with photos.',
    remoteCta: 'Request a quote for a remotely handled property',

    cooperationTitle: 'Handling several estates?',
    cooperationBody:
      'If your firm or organisation regularly handles estates, we can agree a consistent cooperation arrangement.',
    cooperationBody2:
      'The aim is to reduce the administrative work of each new assignment and use the same agreed approach for quote requests, communication, documentation and invoicing.',
    cooperationBenefits: [
      'One point of contact',
      'A consistent quoting process',
      'Consistent documentation',
      'An agreed invoicing practice',
      'Agreed ways of working',
      'Coverage across several locations, subject to availability',
    ],
    cooperationCta: 'Ask about a cooperation arrangement',

    dualCta: {
      single: { title: 'A single estate', cta: 'Request a quote' },
      firm: { title: 'Law firm or multiple assignments', cta: 'Ask about a cooperation arrangement' },
    },

    processDiagram: [
      'Contact',
      'Quote',
      'Instructions and keys',
      'Clearing',
      'Documentation / cleaning',
      'Invoicing',
    ],

    heroPanel: {
      scopeLabel: 'Assignment',
      offerLabel: 'Quote',
      offerValue: '24 h',
      paymentLabel: 'Payment term',
      paymentValue: 'Up to 90 days',
      remoteLabel: 'The assignment can be handled',
      remoteValue: 'Remotely',
      daysUnit: 'days to pay',
    },

    ctaTitle: 'Request a quote for an estate',
    ctaBody: 'Share the estate’s address and an estimated scope, and you’ll receive a written quote within 24 hours.',

    finalCtaTitle: 'Need a reliable partner for estate clearing?',
    finalCtaBody:
      'Send us the property’s basic details, the location and, if possible, a few photos. You’ll receive a written quote and a proposal for how the work would be carried out.',

    faq: [
      {
        q: 'Can the invoice be addressed directly to the estate?',
        a: 'Invoicing is agreed as part of the assignment. The invoice can be addressed, as agreed, to the estate or to another instructing party.',
      },
      {
        q: 'Can the estate get a longer payment term?',
        a: 'Yes. Case by case, we can agree a payment term of up to 90 days from completion of the work. An extended payment term is always agreed in writing before work begins.',
      },
      {
        q: 'How is scheduling coordinated with the estate inventory and other deadlines?',
        a: 'We always tell you how quickly the clearing can be carried out, and agree a date that fits the estate inventory (perunkirjoitus) and the estate’s other deadlines. A written quote is provided within 24 hours.',
      },
      {
        q: 'Do the beneficiaries need to be on site?',
        a: 'Not necessarily. Key handover, the scope of work and communication can be agreed remotely, including when beneficiaries live in a different area or abroad.',
      },
      {
        q: 'What happens if you find important documents or valuables?',
        a: 'Agreed items, such as important documents and valuables, are left untouched or set aside for later handling according to the agreed instructions.',
      },
      {
        q: 'Can you document the work?',
        a: 'Yes, the property and the outcome of the work can be documented as agreed, for example with photos, if needed.',
      },
      {
        q: 'Can you do the final cleaning?',
        a: 'Yes, if needed, the property is cleaned ready for handover or sale as part of the assignment.',
      },
      {
        q: 'Can you communicate directly with the beneficiaries?',
        a: 'You can choose whether we communicate directly with the beneficiaries or whether everything goes through the estate administrator or law firm.',
      },
      {
        q: 'Do you work with law firms on an ongoing basis?',
        a: 'Yes. If your firm regularly handles estates, we can agree a consistent cooperation arrangement for quote requests, documentation and invoicing.',
      },
    ],

    form: {
      intentQuestion: 'How can we help?',
      clientType: {
        label: 'Instructing party',
        placeholder: 'Select',
        options: [
          { value: 'heir', label: 'Estate beneficiary' },
          { value: 'law-firm', label: 'Law firm' },
          { value: 'estate-administrator', label: 'Estate administrator / executor' },
          { value: 'executor', label: 'Executor of will' },
          { value: 'real-estate-agent', label: 'Real estate agent' },
          { value: 'other', label: 'Other' },
        ],
      },
      organisation: { label: 'Organisation / law firm (if applicable)' },
      paymentInterest: {
        label: 'Is an extended payment term needed?',
        options: [
          { value: 'no', label: 'No' },
          { value: 'maybe', label: 'Maybe' },
          { value: 'yes', label: 'Yes, we’d like to discuss this' },
        ],
        note: 'An extended payment term is agreed case by case and in writing before work begins.',
      },
    },
  },

  pricingGuide: {
    metaTitle: 'What Does Estate Clearing Cost? | Kotityhjäksi',
    metaDescription:
      'See what shapes the cost of estate clearing. You get a clear written quote where the agreed work, transport, recycling and other costs are accounted for in advance.',
    eyebrow: 'Pricing',
    h1: 'What does estate clearing cost?',
    intro:
      'Every property is different, so we don’t use artificial standard prices. This page explains what shapes the cost and how you get a clear, competitive quote before work begins.',
    ctaQuote: 'Request a written quote',
    ctaPhoto: 'Send photos of the property',
    footerLinkLabel: 'What does estate clearing cost?',

    whyTitle: 'Why don’t we publish fixed prices?',
    whyBody1:
      'The cost depends on the size of the home, the amount of belongings, the floor and whether there’s a lift, how much sorting is needed, and whether a final clean is also required. Two seemingly similar-sized properties can need very different amounts of work.',
    whyBody2:
      'That’s why we don’t publish estimates on the website that would be misleading for most properties. Instead, we give every property its own written quote for the agreed scope.',

    breakdownTitle: 'What makes up the agreed quote?',
    breakdownIntro: 'Depending on the property, the quote can include:',
    breakdownItems: [
      'Clearing work',
      'Sorting',
      'Carrying',
      'Transport',
      'Recycling and waste disposal',
      'Agreed extras, such as a final clean',
    ],
    breakdownResult: 'Agreed total quote',

    factorsTitle: 'What affects the price?',
    factors: [
      { title: 'Size of the home and amount of belongings', desc: 'Floor area and volume of items drive most of the work.' },
      { title: 'Floor and lift access', desc: 'A walk-up building or a cramped stairwell adds to carrying time.' },
      { title: 'Sorting needed', desc: 'Separating items to keep, sell and recycle takes longer than a straight removal.' },
      { title: 'Final cleaning', desc: 'If the property needs to be sale- or handover-ready, cleaning is agreed as part of the same quote.' },
      { title: 'Timeline', desc: 'A very tight schedule can affect how the work is arranged.' },
    ],

    recyclingTitle: 'Recycling and disposal costs as part of the quote',
    recyclingBody1:
      'The quote accounts for the property’s transport, recycling and disposal costs as clearly as possible in advance, alongside the agreed work.',
    recyclingBody2:
      'You don’t need to work out the fees or transport arrangements for a recycling centre or waste facility yourself — they’re included in the agreed scope.',

    processTitle: 'How is the quote prepared?',
    processSteps: [
      'You tell us briefly about the property',
      'You receive a written quote within 24 hours',
      'We agree on a schedule',
      'The work is done to the agreed quote',
    ],

    photoTitle: 'Photos make the quote faster',
    photoBody:
      'A few photos and the basic details of the property help us assess the scope quickly and accurately — often before we’ve even visited.',

    competitiveTitle: 'A clear, competitive quote — not a “cheapest price” promise',
    competitiveBody:
      'We don’t claim to be the cheapest on the market. We promise a clear, competitive quote for the agreed scope, which you see in writing before committing to anything.',

    paymentTermNote: 'For estates, we can also agree an extended payment term case by case.',
    paymentTermLink: 'See our page for estate administrators',

    faq: [
      {
        q: 'Why won’t you give even a ballpark price?',
        a: 'Estates vary so much in size and volume of belongings that a ballpark figure would mislead most customers. We’d rather explain exactly what shapes the price, then give you a fixed quote for your specific property.',
      },
      {
        q: 'Can I get a quote without an in-person visit?',
        a: 'Often, yes. Details about the property and a few photos are usually enough for a written quote. For unusually large or complex properties, we may suggest a short visit.',
      },
      {
        q: 'Is final cleaning included in the price?',
        a: 'Final cleaning isn’t automatically part of every job, but it can be included in the quote where needed — just tell us the property needs to be sale- or handover-ready.',
      },
      {
        q: 'Can the price change during the work?',
        a: 'The agreed quote covers the scope agreed in advance. If something significantly outside that scope turns up during the work, we always agree it with you before continuing.',
      },
      {
        q: 'Can an estate get a longer payment term?',
        a: 'Yes — for estates we can agree an extended payment term case by case, up to 90 days, always in writing before work begins.',
      },
    ],
  },

  realEstateAgents: {
    metaTitle: 'For Real Estate Agents | Clearing Before a Sale | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi helps agents and sellers get properties ready for photography, sale or handover. Clearing, removal, recycling and final cleaning in one assignment.',
    eyebrow: 'For real estate agents',
    h1: 'Kotityhjäksi — helping you get a property ready for sale',
    intro:
      'When an apartment, an estate, or another property needs clearing before photography, viewings, sale or handover, we handle the agreed scope in one assignment.',
    audience:
      'Clearing, sorting, removal, recycling and final cleaning where needed can all be agreed at once, so you don’t have to coordinate several providers.',
    ctaQuote: 'Request a quote for your client',
    ctaPartnership: 'Ask about a cooperation model',

    trustCards: [
      { title: 'One partner', desc: 'Clearing, transport, recycling and cleaning.' },
      { title: 'A clear quote', desc: 'The agreed scope, settled before work begins.' },
      { title: 'Remote arrangements', desc: 'The seller doesn’t necessarily need to be present.' },
      { title: 'Property ready for the next step', desc: 'Ready for photography, a viewing or handover.' },
    ],

    whyTitle: 'When is Kotityhjäksi useful?',
    whyPoints: [
      { title: 'An estate going to sale', desc: 'The property needs clearing before photography or the sale can start.' },
      { title: 'The seller lives elsewhere', desc: 'Key handover and practical arrangements can be agreed remotely.' },
      { title: 'The home is full of belongings', desc: 'Furniture, storage and other belongings can be cleared as agreed.' },
      { title: 'The property needs to be photo-ready', desc: 'A final clean can be agreed after clearing.' },
      { title: 'Handover is approaching', desc: 'The property can be brought to the agreed handover condition before the keys change hands.' },
    ],

    processDiagram: [
      'Property details',
      'Written quote',
      'Clearing and sorting',
      'Removal and recycling',
      'Final clean where needed',
      'Property ready for the next step',
    ],

    scopeTitle: 'One point of contact, one agreed scope',
    scopeIntro: 'The client doesn’t need to source transport, clearing, waste disposal and cleaning separately.',
    scopeItems: [
      { title: 'Clearing', desc: 'Sorting, carrying and removing belongings.' },
      { title: 'Transport', desc: 'Items taken onward as agreed.' },
      { title: 'Recycling', desc: 'Usable items directed to reuse or recycling.' },
      { title: 'Waste disposal', desc: 'The rest goes to proper waste disposal.' },
      { title: 'Final cleaning', desc: 'The property brought to sale- or handover-ready condition where needed.' },
    ],

    saleProcessTitle: 'Property ready for the next step',
    saleProcessSteps: [
      'Property details or photos are sent to Kotityhjäksi',
      'A written quote is provided',
      'A schedule is agreed around photography, a viewing or handover',
      'Clearing, sorting and removal are carried out',
      'A final clean is done where needed',
      'The property is ready for the next step',
    ],

    remoteTitle: 'Seller or estate beneficiaries live elsewhere?',
    remoteBody:
      'Clearing can be arranged even when the seller or estate beneficiaries don’t live near the property.',
    remoteBody2:
      'Key handover, work instructions and contact can all be agreed in advance. The result can be documented with photos where needed.',
    remoteCta: 'Ask about a remotely handled property',

    cooperationEyebrow: 'Cooperation',
    cooperationTitle: 'A partner when a property needs more than a listing service',
    cooperationBody:
      'Kotityhjäksi complements an agent’s service when a property isn’t yet ready for the market or handover. You can refer the client directly to us, and we’ll handle the quote request and assignment directly with them — who commissions the work and how it’s invoiced is always agreed separately with the client.',
    cooperationBody2:
      'If your agency regularly comes across properties that need clearing, we can agree on a consistent way of getting in touch and working together.',
    cooperationBenefits: [
      'One point of contact',
      'A clear quote process',
      'Remote arrangements',
      'An agreed scope',
      'Service in several cities',
    ],
    cooperationCta: 'Ask about a cooperation model',

    estateTitle: 'An estate’s home going to sale',
    estateBody:
      'An estate’s home may need clearing before photography, valuation or a sale can move forward. Kotityhjäksi can handle the practical clearing together with the estate’s beneficiaries, the estate administrator, or another named contact.',

    finalCtaTitle: 'Should we help get the property ready for the next step?',
    finalCtaBody:
      'Send us the property’s basic details, the city, and a few photos if you can. You’ll get a written quote and a suggestion for how the work could be carried out.',

    faq: [
      {
        q: 'Can an agent request a quote on the client’s behalf?',
        a: 'Yes. The practical quote request can be started through the agent, but who commissions the service and invoicing is always agreed separately with the client.',
      },
      {
        q: 'Can the client order the service directly?',
        a: 'Yes. You can refer the client directly to Kotityhjäksi, and we’ll handle the quote request and assignment with them.',
      },
      {
        q: 'Can you clear a property before photography?',
        a: 'Yes, the work schedule can be agreed relative to the planned photography or other sale preparation.',
      },
      {
        q: 'Can you do the final cleaning at the same time?',
        a: 'Yes, final cleaning can be included in the assignment where needed.',
      },
      {
        q: 'Can this be handled if the seller lives elsewhere?',
        a: 'Yes. Key handover, work instructions and contact can be agreed remotely, and the seller doesn’t necessarily need to be present.',
      },
      {
        q: 'Do you handle estate properties?',
        a: 'Yes — see also our estate clearing service and our page for estate administrators.',
      },
      {
        q: 'Can an agency have an ongoing partnership with you?',
        a: 'Yes. If your agency regularly comes across properties that need clearing, we’re happy to agree on a consistent way of getting in touch and working together.',
      },
    ],
  },

  professionalsHub: {
    metaTitle: 'For Professionals | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi partners with estate administrators, lawyers and real-estate agents. Written quote, documentation and remote arrangements across Finland.',
    eyebrow: 'For professionals',
    h1: 'A reliable partner for estate administrators and real-estate agents',
    intro:
      'We give our partners a clear process for clearing, cleaning and preparing homes and estates for handover or sale on an agreed schedule.',
    audience:
      'We serve estate administrators, lawyers, executors and real-estate agents across Finland.',
    ctaQuote: 'Request a quote',
    ctaPartnership: 'Ask about a cooperation model',

    trustCards: [
      { title: 'Written quote', desc: 'You’ll usually receive a quote within 24 hours.' },
      { title: 'Documentation', desc: 'The result is photographed on request.' },
      { title: 'Remote arrangements', desc: 'Assignments can also be arranged remotely.' },
      { title: 'One partner', desc: 'Clearing, recycling and cleaning under one agreement.' },
    ],

    hubCards: [
      {
        title: 'For estate administrators and lawyers',
        desc: 'Estate clearing with documentation, clear invoicing and, where needed, flexible payment terms.',
        cta: 'See the estate administrators page',
      },
      {
        title: 'For real-estate agents',
        desc: 'Get a property ready for photography, viewings or handover in a single assignment.',
        cta: 'See the agents page',
      },
    ],

    whyTitle: 'Why partner with Kotityhjäksi?',
    whyPoints: [
      { title: 'Clear process', desc: 'Every step is agreed in writing in advance.' },
      { title: 'Fast quote', desc: 'We usually reply to quote requests within 24 hours.' },
      { title: 'Flexibility', desc: 'Assignments can be arranged even when the parties are in different locations.' },
      { title: 'Responsible recycling', desc: 'Usable items are directed to reuse or recycling.' },
      { title: 'Coverage across Finland', desc: 'We serve multiple locations across Finland.' },
      { title: 'One contact person', desc: 'Each assignment is given a dedicated contact.' },
    ],

    processTitle: 'How the partnership works',
    processSteps: ['Contact', 'Quote', 'Schedule and instructions', 'Execution', 'Documentation and invoicing'],

    finalCtaTitle: 'Ready to work together?',
    finalCtaBody:
      'Get in touch and tell us what kinds of properties you handle. We’ll explain how Kotityhjäksi can support you.',

    faq: [
      {
        q: 'Can the assignment be arranged remotely?',
        a: 'Yes. Key handover, instructions and communication can be arranged remotely, and the property can be handled based on written instructions.',
      },
      {
        q: 'Is the service only for estates?',
        a: 'No. We also handle properties being prepared for sale, vacant flats and other cases where a reliable partner is needed.',
      },
      {
        q: 'How is a quote request answered?',
        a: 'We usually reply within 24 hours and provide a written quote defining the scope of work and schedule.',
      },
    ],
  },

  saleReady: {
    metaTitle: 'Property Sale-Ready | Kotityhjäksi',
    metaDescription:
      'Get a property sale-ready in one assignment: clearing, removal, recycling and final cleaning. Request a quote within 24 hours.',
    eyebrow: 'Sale-ready',
    shortTitle: 'Property sale-ready',
    h1: 'Property sale-ready – clearing, removal and final cleaning',
    intro:
      'When a property needs to be ready for photography, viewings or handover, we handle clearing, removal of items and, where needed, final cleaning under one agreement.',
    ctaQuote: 'Request a quote',

    whenUsefulTitle: 'When is this service useful?',
    whenUsefulItems: [
      { title: 'An estate going to sale', desc: 'The estate property is cleared and cleaned so the sale can begin.' },
      { title: 'The seller lives elsewhere', desc: 'The whole process can be arranged remotely; the seller does not need to be present.' },
      { title: 'The home is full of belongings', desc: 'Furniture, storage and other items are removed as agreed.' },
      { title: 'Photography or handover is approaching', desc: 'The schedule is aligned with photography, viewings or handover.' },
    ],

    processTitle: 'How is a property made sale-ready?',
    processSteps: [
      'Send the property details and photos',
      'You receive a written quote',
      'We agree a schedule',
      'We clear and sort the items',
      'Final cleaning is done if needed',
      'The property is ready for the next step',
    ],

    includedTitle: 'What can the assignment include?',
    includedIntro: 'The scope is always agreed case by case — not every item below is automatically included in every quote.',
    includedItems: [
      { title: 'Clearing items', desc: 'Furniture and belongings are carefully removed.' },
      { title: 'Recycling and removal', desc: 'Items are sorted for reuse, donation or disposal.' },
      { title: 'Final cleaning', desc: 'The property is cleaned ready for photography or handover.' },
      { title: 'Documentation', desc: 'The result is photographed on request.' },
    ],

    pricingTitle: 'What shapes the price?',
    pricingBody:
      'The price depends on the size of the property, the volume of items, the floor, lift access and the extent of cleaning. You always receive a written quote before work begins.',

    agentCrossTitle: 'For real-estate agents',
    agentCrossBody:
      'If you’re an agent, you can refer the client directly to us. We handle the quote request and assignment in cooperation with the client.',
    agentCrossCta: 'See agent cooperation options',

    finalCtaTitle: 'Request a quote for property clearing',
    finalCtaBody:
      'Tell us the location, size and condition of the property, and attach a few photos if you can. You’ll usually receive a quote within 24 hours.',

    faq: [
      {
        q: 'What does “sale-ready” mean?',
        a: 'The property is cleaned and cleared so it is ready for photography, viewings or handover.',
      },
      {
        q: 'Does the seller need to be present?',
        a: 'Not necessarily. Everything can be arranged remotely with written instructions and key handover.',
      },
      {
        q: 'Is final cleaning included in the price?',
        a: 'Final cleaning can be included in the quote where needed.',
      },
      {
        q: 'How quickly can the work be done?',
        a: 'The schedule is always tailored to the situation. We usually reply to quote requests within 24 hours.',
      },
    ],
  },

  remoteEstate: {
    metaTitle: 'Remote Estate Clearing | Kotityhjäksi',
    metaDescription:
      'Estate clearing can also be handled remotely: key handover, written instructions, photo documentation and final cleaning. Request a quote across Finland.',
    eyebrow: 'Remote service',
    h1: 'Remote estate clearing – when you can’t be on site',
    intro:
      'If the estate administrator, beneficiary or another family member cannot be on site, an estate can be cleared reliably at a distance using written instructions and arranged key handover.',

    keyHandoverTitle: 'Key handover',
    keyHandoverBody:
      'Keys can be sent to us by post, collected from an agreed location or handed over via a local contact. The method is agreed in writing.',

    instructionsTitle: 'Written instructions',
    instructionsBody:
      'We prepare clear instructions together on which items should be kept, which should be discarded and how any special wishes for the property are handled.',

    keepItemsTitle: 'Items to keep',
    keepItemsBody:
      'Important documents, valuables and keepsakes are carefully separated and delivered to the agreed recipient or stored securely.',

    communicationTitle: 'Communication',
    communicationBody:
      'We stay in touch by phone, email or message throughout the process. You can follow progress and give further instructions if needed.',

    photoDocTitle: 'Photo documentation',
    photoDocBody:
      'On request, we document the stages of the work and the final result with photos, so you can see the condition of the property without visiting.',

    finalCleanTitle: 'Final cleaning',
    finalCleanBody:
      'The property is cleaned for handover or sale where needed, so it is ready for the next stage.',

    crossLinksTitle: 'See also',
    crossLinks: [
      { label: 'For estate administrators', target: 'professionals' },
      { label: 'Estate clearing', target: 'estateClearing' },
    ],

    ctaQuote: 'Request a quote for remote clearing',

    finalCtaTitle: 'Want to clear an estate remotely?',
    finalCtaBody:
      'Tell us about the property and your wishes, and we’ll provide a quote and suggest a secure remote arrangement.',

    faq: [
      {
        q: 'Can keys be sent by post?',
        a: 'Yes, keys can be sent securely by post or handed over via an agreed contact.',
      },
      {
        q: 'How do I make sure important items don’t go missing?',
        a: 'We prepare detailed instructions for items to keep and document the work stages.',
      },
      {
        q: 'Does remote clearing suit someone living abroad?',
        a: 'Yes. Communication and instructions work by email and phone regardless of location.',
      },
      {
        q: 'Will I receive photos of the result?',
        a: 'Yes, photo documentation can be included in the assignment.',
      },
    ],
  },

  quotePage: {
    metaTitle: 'Get a Quote | Kotityhjäksi',
    metaDescription:
      'Submit a quote request and attach photos of the property. We reply within 24 hours and provide a written quote.',
    h1: 'Get a quote',
    intro:
      'Tell us briefly about the property and attach photos if you like. You’ll receive a written quote defining the scope and price in advance.',

    stepLabelLocation: '1. Location',
    stepLabelWhat: '2. What do you need?',
    stepLabelPhotos: '3. Attach photos',
    stepLabelContact: '4. Contact details',

    photoLabel: 'Attach photos of the property',
    photoHelp: 'You can attach several photos. File names and sizes will be included in the quote request so we can assess the property more accurately.',
    photoNone: 'No photos selected yet',
    photoSelected: 'Selected photos:',
    photoRemove: 'Remove',

    stepNext: 'Continue',
    stepBack: 'Back',

    referralLabel: 'How did you hear about us? (optional)',
    referralPlaceholder: 'E.g. Google, recommendation, estate agent',

    reassurance: ['No obligation', 'Reply within 24 hours', 'Your details are handled securely'],
    privacyNote: 'Your details are handled confidentially. Read our {privacyLink}.',
    privacyLinkText: 'privacy policy',

    submit: 'Send quote request',
    submitting: 'Sending…',
    successTitle: 'Thank you for your request!',
    successBody: 'We’ll contact you within 24 hours.',
    errorTitle: 'Something went wrong',
    errorBody: 'Please try again shortly, or call us directly: {phone}.',
    errorRequired: 'Please fill in this field.',
    errorEmail: 'Please check the email address.',
    errorPhone: 'Please check the phone number.',
    errorFileSize: 'Individual files must be 10 MB or smaller.',
  },

  references: {
    metaTitle: 'References | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi references. We publish verified customer experiences and case examples as they become available.',
    h1: 'References',
    intro:
      'This page gathers verified customer experiences and case examples. We do not yet have published references.',

    placeholderTitle: 'References are being collected',
    placeholderBody:
      'We don’t make up customers or case studies. Only verified experiences collected with the customer’s permission are published here.',

    modelTitle: 'How do references work?',
    modelBody:
      'Every published reference is verified and includes the customer’s consent. We share the property type, service and general experience without details that could identify the customer.',

    ctaTitle: 'Would you like to share your experience?',
    ctaBody:
      'If you’ve used our service and would like to give permission for us to publish a reference, please get in touch.',
    ctaButton: 'Contact us',
  },

  privacy: {
    metaTitle: 'Privacy Policy | Kotityhjäksi',
    h1: 'Privacy Policy',
    updated: 'Updated',
    intro:
      'This privacy policy explains how Renovim Oy processes personal data in accordance with the EU General Data Protection Regulation (GDPR).',
    sections: [
      {
        title: '1. Data controller',
        body: 'Renovim Oy, Business ID {businessId}. Contact details are listed below under "Contact".',
      },
      {
        title: '2. Data we collect',
        body: 'When you submit a quote request, we collect your name, phone number, email address, city and the content of your message. We do not collect unnecessary data.',
      },
      {
        title: '3. Purpose of use',
        body: 'Data is used solely to prepare a quote, maintain contact, and deliver the service. We do not sell data to third parties.',
      },
      {
        title: '4. Storage and security',
        body: 'Data is stored in a secured Supabase database and retained only as long as necessary. Access is restricted.',
      },
      {
        title: '5. Your rights',
        body: 'You have the right to access, correct and request deletion of your data. Contact us: {email}.',
      },
      {
        title: '6. Contact',
        body: 'Renovim Oy, {email}, {phone}.',
      },
    ],
  },

  cookies: {
    metaTitle: 'Cookie Policy | Kotityhjäksi',
    h1: 'Cookie Policy',
    intro:
      'This website uses cookies to ensure the site functions correctly and to understand how it is used.',
    sections: [
      {
        title: 'Necessary cookies',
        body: 'These are required for the site’s core functions, such as remembering your language choice. They cannot be turned off.',
      },
      {
        title: 'Analytics cookies',
        body: 'We use Google Analytics 4 to understand how the site is used. Google Analytics is loaded and analytics cookies are set only after you accept them.',
      },
      {
        title: 'Managing cookies',
        body: 'You can change your choice at any time with the button below or in your browser settings.',
      },
    ],
    banner: {
      text: 'We use optional analytics cookies to understand how the site is used. Read more in our {cookiesLink}.',
      linkText: 'cookie policy',
      accept: 'Accept all',
      necessaryOnly: 'Necessary only',
    },
    manageButton: 'Change cookie settings',
  },

  about: {
    metaTitle: 'About Us – Clearing Service in Finland | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi is a service from Renovim Oy that clears and cleans homes with care across Finland. Read more about us.',
    h1: 'About us',
    intro:
      'Kotityhjäksi is part of Renovim Oy. We help families and businesses with clearing and cleaning homes, storage spaces and estates across Finland — with care, reliability, and always a written quote.',
    missionTitle: 'Why we do this work',
    missionBody:
      'Clearing a home is often tied to a big life change — the death of a loved one, a move, or a fresh start. We want that process to feel safe and simple, whether you’re a family member or a professional such as an estate administrator.',
    valuesTitle: 'Our values',
    values: [
      { title: 'Care', desc: 'We treat every home and its story with respect.' },
      { title: 'Reliability', desc: 'Renovim Oy is a registered, insured Finnish company.' },
      { title: 'Responsibility', desc: 'We recycle and donate as much as possible.' },
      { title: 'Clarity', desc: 'A fixed quote and a clear schedule, no surprises.' },
    ],
    teamNote:
      'Behind us is an experienced team that has completed hundreds of clearings across Finland.',
  },

  contact: {
    metaTitle: 'Contact & Quote Request | Kotityhjäksi',
    metaDescription: 'Contact Kotityhjäksi — phone, email and a quote form. We respond within 24 hours.',
    h1: 'Contact us',
    intro: 'The easiest way is to call or fill in the form below — we respond within 24 hours.',
    callTitle: 'Call us',
    callDesc: 'The fastest way — we answer on weekdays and often give a quote during the call itself.',
    emailTitle: 'Send an email',
    emailDesc: 'Briefly describe the situation and we’ll reply within 24 hours.',
    companyTitle: 'Company details',
  },

  faqPage: {
    metaTitle: 'Frequently Asked Questions | Kotityhjäksi',
    metaDescription:
      'Answers to the most common questions about Kotityhjäksi’s services, pricing and scheduling.',
    h1: 'Frequently asked questions',
    intro:
      'We’ve gathered the most common questions here. Service-specific questions are on each service’s own page.',
    items: [
      {
        q: 'Where in Finland do you operate?',
        a: 'We serve over 20 cities across Finland — see Service areas on the homepage for the full list.',
      },
      {
        q: 'How quickly do I get a quote?',
        a: 'We always provide a written quote within 24 hours of contact.',
      },
      {
        q: 'Is your work insured?',
        a: 'Yes, Renovim Oy’s operations are insured.',
      },
      {
        q: 'How is my data handled?',
        a: 'See our privacy policy — we don’t sell data to third parties.',
      },
      {
        q: 'Can I cancel or reschedule an agreed time?',
        a: 'Yes, get in touch as soon as possible and we’ll agree on a new time.',
      },
      {
        q: 'Does asking for a quote commit me to anything?',
        a: 'No. Requesting a quote is free and doesn’t obligate you to book the service — you decide, with no pressure, whether the quote works for you.',
      },
      {
        q: 'What happens to items after clearing?',
        a: 'We sort items into what to keep, sell, donate and recycle, so as little as possible ends up in landfill.',
      },
      {
        q: 'Can you work evenings or weekends?',
        a: 'Yes, we always agree on a time that suits your schedule, including evenings and weekends where needed.',
      },
      {
        q: 'What if the home has an unusually large amount of belongings?',
        a: 'That’s fine — tell us about the situation in advance and we’ll set aside enough time, and extra people if needed.',
      },
    ],
  },

  common: {
    readFaq: 'Frequently asked questions',
    backHome: 'Back home',
    phoneAria: 'Call {phone}',
    callToAction: 'Get a quote within 24 hours',
    skipLink: 'Skip to main content',
  },

  cityPage: {
    metaTitle: "Clearing Service {city} | Estate & Apartment Clearing",
    metaDescription:
      "Clearing service in {city}: estate, apartment and storage clearing{nearbyShortSuffix}. Fixed quote within 24 hours.",
    h1: "Clearing Service in {city} – Homes, Estates and Storage",
    introLead:
      "Kotityhjäksi serves {city} and all of {region}. We handle clearing of homes, estates, storage spaces and individual items, plus a final clean where needed.",
    introBody:
      "We know {city} well -- we carry out clearing and cleaning work in areas such as {neighborhoods}. We also serve nearby municipalities: {nearby}.",
    servicesTitle: "Our services in {city}",
    areasTitle: "Clearing service in {city} and the surrounding area",
    neighborhoodsLabel: "Areas in {city}",
    nearbyLabel: "Nearby municipalities",
    postcodeLine: "We cover every postcode area in {city} ({pcFrom}–{pcTo}) and the surrounding municipalities.",
    recyclingTitle: "Recycling and waste handling in {city}",
    recyclingBodyNamed:
      "We sort items on site: usable furniture and goods go to reuse and donation, metal, electronics and other recyclables to the right collection streams. The rest goes to the regional waste management facilities ({waste}). Transport and waste fees are always included in the quote, so you never need to drive to a waste station yourself.",
    recyclingBody:
      "We sort items on site: usable furniture and goods go to reuse and donation, metal, electronics and other recyclables to the right collection streams. The rest goes to the regional waste management facilities. Transport and waste fees are always included in the quote, so you never need to drive to a waste station yourself.",
    otherCitiesTitle: "Clearing service in other cities",
    otherCitiesLink: "Clearing service {city}",
    areasBody:
      "We don’t stop at the city centre -- we’re happy to travel to {city}’s surrounding areas and neighbouring municipalities, such as {nearby}.",
    operationalContextTitle: "Practical arrangements for clearing in {city}",
    priceFactorsTitle: "What affects the price in {city}?",
    faqTitle: "Frequently asked questions -- {city}",
    faq: [
      {
        q: "How quickly can I get a quote in {city}?",
        a: "We provide a written quote within 24 hours of contact, including in {city} and the surrounding area.",
      },
      {
        q: "Do you also serve {nearbyFirst}?",
        a: "Yes, besides {city} we also serve nearby municipalities, such as {nearby}. Any transport and other work-related costs are always included in the quote given in advance, so you know the agreed price before work begins.",
      },
      {
        q: "What happens to items after the clearing?",
        a: "We recycle and donate as much as possible. The rest goes to proper waste disposal, and we can document this on request.",
      },
      {
        q: "Can the clearing be ordered on behalf of an estate?",
        a: "Yes, we help both family members and estate administrators or lawyers. The invoice can be addressed directly to the estate.",
      },
      {
        q: "How much does a clearing service cost in {city}?",
        a: "The price depends on the size of the property, the amount of contents, the floor and lift access, and whether a final clean is needed. In {city} we always give a fixed written quote before work starts, with transport, recycling and waste fees included.",
      },
      {
        q: "How quickly can the clearing be done in {city}?",
        a: "How long the job takes depends on the size of the property and the amount of contents, and we state the estimated duration in the quote. At best we can start the day after the quote is accepted.",
      },
      {
        q: "Can the clearing in {city} be handled if I live elsewhere?",
        a: "Yes. Key handover, photos and communication are arranged remotely, so you don't need to be in {city} while we work. You receive photos before and after the job.",
      },
      {
        q: "Is a final clean included in the clearing in {city}?",
        a: "A final clean can be added to the same quote, so the home is ready for sale, rental or handover once the clearing is done.",
      },
    ],
    testimonialsTitle: "What our customers say, from {city}",
    formTitle: "Get a quote -- {city}",
  },

  // ------------------ CITY + SERVICE COMBINATION PAGE TEMPLATE ------------------
  cityServicePage: {
    metaTitle: '{service} in {city} | Kotityhjäksi',
    metaDescription: '{service} in {city}: a written quote within 24 hours. We also serve {nearby}.',
    h1: '{service} in {city}',
    introLead: 'Kotityhjäksi serves {city} and all of {region}.',
    includedTitle: 'What’s included',
    areasTitle: 'Service area: {city}',
    areasBody:
      '{service} is available in areas such as {neighborhoods}. We also serve nearby municipalities: {nearby}.',
    pricingTitle: 'What affects the price',
    faqTitle: 'Frequently asked questions – {service} in {city}',
    faq: [
      {
        q: 'How quickly can I get a quote in {city}?',
        a: 'We provide a written quote within 24 hours of contact, including in {city} and the surrounding area.',
      },
      {
        q: 'Do you also serve {nearbyFirst}?',
        a: 'Yes, besides {city} we also serve nearby municipalities, such as {nearby}. Any transport and other costs are always included in the quote given in advance.',
      },
    ],
    testimonialsTitle: 'What our customers say, from {city}',
    formTitle: 'Get a quote – {service} in {city}',
    cityLinkLabel: 'See all our services in {city}',
    serviceLinkLabel: 'See {service} across Finland',
  },

  notFound: {
    metaTitle: 'Page Not Found | Kotityhjäksi',
    eyebrow: '404',
    h1: 'This page couldn’t be found',
    body: 'The link may be out of date, or the address may be mistyped. You can go back to the homepage or continue via one of the links below.',
    linkHome: 'Back to homepage',
    linkServices: 'All services',
    linkBlog: 'Blog',
    linkContact: 'Contact us',
  },
};
