// ---------------------------------------------------------------------------
// Swedish (sv) - Finland-Swedish (finlandssvenska), native adaptation of the
// Finnish source (src/i18n/fi.js), not a literal translation.
// Uses Finland-Swedish terminology: dödsbo, dödsbotömning, boutredningsman,
// flyttstädning. FLAGGED FOR HUMAN NATIVE-SPEAKER REVIEW BEFORE LAUNCH -
// see TRANSLATION_GLOSSARY.md.
// ---------------------------------------------------------------------------
export const sv = {
  lang: 'sv',
  htmlLang: 'sv-FI',
  dir: 'ltr',

  meta: {
    siteName: 'Kotityhjäksi',
    defaultTitle: 'Dödsbo- och bostadstömning i Finland | Kotityhjäksi',
    defaultDescription:
      'Dödsbotömning, bostadstömning och grovstädning i hela Finland. Fast skriftlig offert inom 24 timmar – transport och återvinning ingår.',
  },

  nav: {
    home: 'Hem',
    services: 'Tömning',
    cleaning: 'Städning',
    cities: 'Verksamhetsorter',
    professionals: 'För boutredningsmän och jurister',
    professionalsShort: 'Boutredningsmän',
    professionalsGroup: 'För proffs',
    realEstateAgents: 'För fastighetsmäklare',
    realEstateAgentsShort: 'Fastighetsmäklare',
    contact: 'Kontakt',
    blog: 'Blogg',
    skipToContent: 'Gå till innehållet',
    menuLabel: 'Huvudmeny',
    menuToggle: 'Öppna menyn',
    menuTitle: 'Meny',
    menuClose: 'Stäng menyn',
    viewAllServices: 'Se alla tömnings-tjänster',
    viewAllCleaning: 'Se alla städtjänster',
    viewAllAreas: 'Se alla verksamhetsorter',
    clearingHomes: 'Hem och bostäder',
    clearingItems: 'Bortforsling av saker',
    clearingBusiness: 'För företag',
    cleaningReady: 'Bostaden klar för nästa skede',
    cleaningWithClearing: 'I samband med tömning',
    cleaningAfterClearing: 'Städning efter tömning',
    cleaningDeep: 'Grovstädning',
  },

  blog: {
    metaTitle: 'Blogg – råd om tömning och flytt | Kotityhjäksi',
    metaDescription:
      'Tips och guider för dödsbotömning, flyttstädning och ansvarsfull återvinning. Praktisk hjälp i en svår stund och vid livets förändringar.',
    h1: 'Blogg',
    intro:
      'Här har vi samlat praktiska guider och tips om dödsbotömning, flytt, städning och återvinning - skrivna så att allt förblir tydligt även när situationen inte är enkel.',
    allCategories: 'Alla artiklar',
    readMore: 'Läs artikeln',
    publishedOn: 'Publicerad',
    author: 'Skribent',
    tableOfContents: 'I den här artikeln',
    readingTime: '{min} min lästid',
    featuredLabel: 'Senaste artikeln',
    allCategoriesFilter: 'Alla',
    noResults: 'Det finns inga artiklar i den här kategorin ännu.',
    relatedPosts: 'Läs även',
    relatedService: 'Relaterad tjänst',
    ctaTitle: 'Behöver du hjälp just nu?',
    ctaBody: 'Begär en kostnadsfri offert - vi svarar inom 24 timmar.',
    ctaButton: 'Begär offert inom 24h',
    backToBlog: 'Tillbaka till bloggen',
    breadcrumbHome: 'Hem',
  },

  header: {
    ctaQuote: 'Begär offert',
    callLabel: 'Ring',
    languageLabel: 'Språk',
    chooseCityLabel: 'Ort',
    chooseCityAriaLabel: 'Välj ditt verksamhetsområde',
  },

  hero: {
    eyebrow: 'Hela Finland · Dödsbon · Flytt',
    h1: 'Snabb tömning av bostad, förråd eller dödsbo - offert inom 24 timmar',
    promise: 'Offert inom 24 timmar',
    subtitle:
      'Vi hjälper till med dödsbotömning, flytt och städning i hela Finland. Tydlig offert, avtalad tidsplan och noggrant utfört arbete.',
    ctaQuote: 'Begär en kostnadsfri offert',
    ctaQuoteToCity: 'Begär offert till {city}',
    ctaCall: 'Ring: {phone}',
  },

  trustStats: {
    items: [
      { value: '✓', label: 'Vi betjänar kunder på många orter runt om i Finland' },
      { value: '24h', label: 'skriftlig offert' },
      { value: '✓', label: 'Försäkrad verksamhet' },
    ],
  },

  heroStarter: {
    title: 'Starta din offertförfrågan',
    city: 'Ort',
    cityPlaceholder: 'Välj ort',
    timeline: 'Vilken tidsplan?',
    timelineOptions: {
      asap: 'Så snart som möjligt',
      weeks: 'Inom några veckor',
      unsure: 'Vet inte ännu',
    },
    cta: 'Fortsätt offertförfrågan',
  },

  comparisonTable: {
    title: 'När du ordnar steg för steg',
    subtitle: 'jämfört med Kotityhjäksi',
    oldWayHeading: 'Flera kontakter',
    usHeading: 'Ett avtal',
    rows: [
      { oldWay: 'Tömning, transport och städning separat', us: 'Alla steg i ett uppdrag' },
      { oldWay: 'Du måste ordna transporterna', us: 'Vi sköter avtalad bortforsling och transport' },
      { oldWay: 'Återvinningsstationen är ditt ansvar', us: 'Transport och avfallshantering inkluderat' },
      { oldWay: 'Du måste ofta vara på plats', us: 'Nyckelshämtning kan ordnas' },
      { oldWay: 'Flera leverantörers scheman att samordna', us: 'Snabb start, ofta redan nästa dag' },
    ],
  },

  objectionNote: {
    body: 'Undrar du hur mycket det kostar, om du behöver vara på plats, eller vad som händer med sakerna? Vi svarar på de vanligaste frågorna i {faqLink}.',
    linkText: 'våra vanliga frågor',
  },

  empathy: {
    title: 'Vi förstår att situationen kan vara svår',
    bodyFamily:
      'Vi hjälper dig i en svår stund - vi sköter tömningen av din närståendes hem med respekt och omsorg, enligt din tidsplan.',
    bodyProfessional:
      'Vi är också en pålitlig samarbetspartner för boutredningsmän och jurister: skriftlig offert snabbt, tydlig fakturering och dokumenterad återvinning.',
  },

  homeFeature: {
    eyebrow: 'Dödsbon',
    title: 'När det gäller ett dödsbo',
    body: 'Dödsbotömningen kan skötas som en helhet även om delägarna inte bor på samma ort. Vi avtalar om nyckelöverlämning, arbetets omfattning och kontakt i förväg.',
    points: [
      'Skriftlig offert',
      'Separat hantering av värdeföremål och dokument',
      'Återvinning och avfallshantering',
      'Slutstädning vid behov',
      'Går även att sköta på distans',
    ],
    cta: 'Dödsbotömning',
    ctaSecondary: 'Tjänster för boutredningsmän',
  },

  homeComplete: {
    eyebrow: 'Prissättning',
    title: 'Ett uppdrag. En avtalad helhet.',
    body: 'Varje objekt är olika, så vi använder inte konstgjorda standardpriser. Den avtalade offerten kan omfatta tömning, sortering, transport, återvinnings- och avfallskostnader samt vid behov slutstädning - ni behöver inte ordna dem separat själva.',
    breakdownItems: ['Tömning', 'Sortering', 'Transport', 'Återvinning', 'Slutstädning'],
    cta: 'Vad avgör priset?',
  },

  homePro: {
    eyebrow: 'För proffs',
    title: 'För boutredningsmän och fastighetsmäklare',
    body: 'Praktiska arrangemang för dödsbon och objekt till salu, med en och samma samarbetspartner - skriftlig offert, tydlig process och distansarrangemang vid behov.',
    card1Title: 'För boutredningsmän och jurister',
    card1Desc: 'Dokumentation, tydlig fakturering och från fall till fall upp till 90 dagars betalningstid.',
    card1Cta: 'Tjänster för boutredningsmän',
    card2Title: 'För fastighetsmäklare',
    card2Desc: 'Objektet klart för fotografering, visning eller överlämning.',
    card2Cta: 'För fastighetsmäklare',
  },

  process: {
    title: 'Så här går det till',
    steps: [
      {
        title: 'Berätta om objektet',
        desc: 'Berätta kort om situationen via formuläret eller per telefon. Vi svarar snabbt.',
      },
      {
        title: 'Du får en offert inom 24 timmar',
        desc: 'Vi gör en tydlig, fast offert inom en vardag.',
      },
      {
        title: 'Vi kommer överens om detaljerna',
        desc: 'Vi avtalar tidsplan och praktiska frågor på ett sätt som passar dig.',
      },
      {
        title: 'Vi sköter arbetet',
        desc: 'Vi utför arbetet den avtalade dagen och lämnar hemmet städat.',
      },
    ],
  },

  services: {
    title: 'Tjänster',
    allServicesNote: 'Se alla tjänster och vad de innehåller på respektive sida.',
    situationTitle: 'Vad behöver du?',
    groups: {
      wholeProperty: { title: 'Hem och bostäder', desc: 'När allt i objektet ska tömmas.' },
      itemsOnly: { title: 'Bortforsling av saker', desc: 'När du bara behöver enstaka saker eller ett utrymme tömt.' },
      cleaning: { title: 'Städning', desc: 'När bostaden ska vara klar för överlämning eller försäljning.' },
      business: { title: 'För företag', desc: 'Lokaler, förråd och andra företagsutrymmen.' },
    },
  },

  servicesPage: {
    metaTitle: 'Tömnings- och städtjänster | Kotityhjäksi',
    metaDescription:
      'Alla Kotityhjäksis tjänster på en sida: dödsbotömning, flyttstädning, bostads- och förrådstömning, möbelbortforsling, slutstädning och företagstjänster. Offert inom 24 timmar.',
    eyebrow: 'Tjänster',
    h1: 'Hur kan vi hjälpa dig?',
    intro:
      'Välj den tjänst som passar din situation. Vi kan sköta tömningen av hela objektet eller hjälpa dig med enskilda föremål, förråd, återvinning eller slutstädning.',
    ctaQuote: 'Begär offert',
    ctaPhotos: 'Skicka bilder på objektet',

    needSelectorTitle: 'Vad behöver du?',
    needSelectorItems: [
      {
        title: 'Dödsbo',
        body: 'En närståendes hem eller bostad måste tömmas.',
        cta: 'Dödsbotömning',
      },
      {
        title: 'Hela bostaden tömd',
        body: 'Flytt, försäljning eller annan situation.',
        cta: 'Bostadstömning',
      },
      {
        title: 'Bostad till försäljning',
        body: 'Objektet tömt och vid behov städat inför nästa steg.',
        cta: 'Gör bostaden försäljningsklar',
      },
      {
        title: 'Bara bort med saker',
        body: 'Soffa, säng, skåp eller annat bohag.',
        cta: 'Bortforsling av möbler',
      },
      {
        title: 'Förråd eller källare',
        body: 'Utrymmet måste tömmas.',
        cta: 'Förrådstömning',
      },
      {
        title: 'Städning',
        body: 'Slutstädning eller flyttstädning.',
        cta: 'Städtjänster',
      },
    ],

    primaryTitle: 'Helhetstjänster',
    secondaryTitle: 'Övriga tjänster',

    chainTitle: 'Ett uppdrag. En överenskommen helhet.',
    chainItems: ['Tömning', 'Sortering', 'Transport', 'Återvinning / avfallshantering', 'Vid behov slutstädning'],
    chainBody:
      'Du behöver inte ordna varje steg från olika tjänsteleverantörer.',

    professionalsTitle: 'För yrkesverksamma',
    professionalsBody:
      'Vi betjänar boutredningsmän, advokater och fastighetsmäklare i hela Finland.',

    finalCtaTitle: 'Vet du inte vilken tjänst som passar din situation?',
    finalCtaBody:
      'Skicka några bilder eller berätta kort om objektet. Vi hjälper dig att välja rätt helhet.',
    finalCtaPrimary: 'Skicka bilder',
    finalCtaSecondary: 'Begär offert',
  },

  cleaningPage: {
    metaTitle: 'Slutstädning och flyttstädning | Kotityhjäksi',
    metaDescription:
      'Städtjänster för bostäder inför försäljning, överlämning och efter renovering. Slutstädning, flyttstädning och städning efter tömning. Offert inom 24 timmar.',
    eyebrow: 'Städning',
    h1: 'Städning när bostaden ska vara klar för nästa skede',
    intro:
      'I samband med tömning eller som separat tjänst utför vi avtalad städning, till exempel inför försäljning, överlämning, renovering eller innan en ny hyresgäst flyttar in.',

    whenTitle: 'När behövs städtjänsten?',
    whenItems: [
      { title: 'Efter dödsbotömning', desc: 'Bostaden städas inför försäljning eller överlämning.' },
      { title: 'Efter att hyresgästen flyttat ut', desc: 'Bostaden i överlämningsskick inför nästa hyresgäst.' },
      { title: 'Inför försäljning', desc: 'Objektet i presentabelt skick för fotografering och visning.' },
      { title: 'Inför ny hyresgäst', desc: 'Ren bostad som väntar på ny hyresgäst.' },
      { title: 'Inför överlämning', desc: 'Slutstädning enligt köpe- eller hyresavtal.' },
      { title: 'Efter röjning', desc: 'Grundlig städning när sakerna förts bort.' },
    ],

    servicesTitle: 'Städtjänster',
    servicesIntro: 'Vi erbjuder städning efter situation - separat eller som en del av en helhetstömning.',
    servicesItems: [
      {
        key: 'final-cleaning',
        title: 'Slutstädning',
        desc: 'Grundlig rengöring inför försäljning, överlämning eller efter renovering.',
      },
      {
        key: 'move-out-cleaning',
        title: 'Flyttstädning',
        desc: 'Hyresbostad i överlämningsskick i tid.',
      },
      {
        key: 'after-clearing',
        title: 'Städning efter tömning',
        desc: 'När sakerna förts bort städas bostaden inför nästa skede.',
      },
      {
        key: 'deep-clearing',
        title: 'Grovstädning',
        desc: 'Krävande städning när utrymmet innehåller mycket damm, smuts eller skräp.',
      },
    ],

    combinedTitle: 'Tömt och rent i samma uppdrag',
    combinedBody:
      'När en bostad eller annat utrymme ska tömmas kan vi samtidigt avtala om nödvändig slut- eller grovstädning. Du behöver inte ordna tömning och städning från olika leverantörer.',

    processTitle: 'Så fungerar det',
    processSteps: [
      { title: 'Berätta om objektet', desc: 'Beskriv situationen och dina önskemål kort.' },
      { title: 'Få offert', desc: 'Avtalad städning eller tömning + städning som skriftlig offert.' },
      { title: 'Avtala tid', desc: 'Tidplanen anpassas efter din situation.' },
      { title: 'Bostaden klar', desc: 'Efter städningen är utrymmet redo för nästa skede.' },
    ],

    areasTitle: 'Vi betjänar hela Finland',
    areasBody:
      'Städtjänsten är tillgänglig på samma orter som vår tömningstjänst. Kontrollera din egen på sidan Verksamhetsorter.',
    areasCta: 'Se verksamhetsorter',

    faqTitle: 'Vanliga frågor om städning',
    faq: [
      {
        q: 'Ingår städning automatiskt i tömningen?',
        a: 'Nej. Städning avtalas separat och ingår i offerten vid behov.',
      },
      {
        q: 'Kan jag beställa bara städning utan tömning?',
        a: 'Ja. Städning kan beställas som självständig tjänst när utrymmet redan är tomt.',
      },
      {
        q: 'Vad är skillnaden mellan slutstädning och flyttstädning?',
        a: 'Flyttstädning är särskilt anpassad för överlämning av hyresbostad. Slutstädning passar även inför försäljning, renovering och andra situationer.',
      },
      {
        q: 'Hur snabbt kan städningen göras?',
        a: 'Tidplanen avtalas efter situationen. Offert får du vanligtvis inom 24 timmar.',
      },
    ],

    finalCtaTitle: 'Behöver du städning eller tömning och städning?',
    finalCtaBody:
      'Berätta om objektet och dina önskemål, så föreslår vi rätt helhet och ett fast pris.',
    finalCtaPrimary: 'Begär offert',
    finalCtaSecondary: 'Se verksamhetsorter',
  },

  whyUs: {
    title: 'Varför välja Kotityhjäksi',
    points: [
      {
        title: 'Renovim Oy, FO-nummer {businessId}',
        desc: 'Registrerat finländskt företag, ingen grå ekonomi.',
      },
      {
        title: 'Försäkrad verksamhet',
        desc: 'Vårt arbete är försäkrat, så du kan lita på oss utan oro.',
      },
      {
        title: 'Ansvarsfull återvinning',
        desc: 'Vi återvinner och skänker bort så mycket som möjligt i stället för att allt hamnar på soptippen.',
      },
      {
        title: 'Vi betjänar hela Finland',
        desc: 'Vi utför tömningar och städningar på flera orter runt om i Finland.',
      },
    ],
  },

  areasPage: {
    metaTitle: 'Verksamhetsorter | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi betjänar på flera orter runt om i Finland. Kontrollera stad eller postnummer, se tjänster och begär offert.',
    eyebrow: 'Verksamhetsorter',
    h1: 'Tömningstjänst nära dig',
    intro:
      'Välj ort eller kontrollera med postnummer om vi betjänar ditt område.',

    searchTitle: 'Var behöver du tjänsten?',
    searchLabel: 'Stad eller postnummer',
    searchPlaceholder: 't.ex. Tammerfors eller 33100',
    searchButton: 'Kontrollera',
    searchInvalid: 'Ange en giltig stad eller ett 5-siffrigt postnummer.',
    searchMatchPrefix: '✓ Vi betjänar ',
    searchMatchSuffix: ' och närområdena.',
    searchNoMatch: 'Vi kunde inte identifiera området direkt. Kontakta oss så kontrollerar vi tillgängligheten för ditt område.',
    searchContactCta: 'Fråga om tjänsten',

    topCitiesTitle: 'Största verksamhetsorterna',
    regionsTitle: 'Verksamhetsorter efter landskap',

    promiseTitle: 'Samma tydliga tjänst oavsett ort',
    promiseFeatures: [
      'Skriftlig offert',
      'Överenskommen helhet',
      'Tömning och transport',
      'Återvinning / avfallshantering',
      'Vid behov slutstädning',
    ],

    finalCtaTitle: 'Hittade du inte din ort?',
    finalCtaBody:
      'Kontakta oss och berätta var du behöver hjälp. Vi kontrollerar gärna om vi kan betjäna ditt område.',
    finalCtaPrimary: 'Begär offert',
    finalCtaSecondary: 'Ring oss',
  },

  areas: {
    title: 'Exempel på våra serviceområden',
    subtitle: 'Vi betjänar även många andra orter. Kontrollera tillgängligheten med postnummer eller begär en offert.',
    viewCity: 'Se {city}',
    serviceEyebrow: 'Våra tjänster',
    serviceHeadline:
      'Ni får en helhetstjänst av oss - från tömning av utrymmet till sortering av saker, återvinning och vid behov slutstädning.',
    features: [
      {
        title: 'Tid och sinnesro',
        desc: 'Vi frigör er tid och minskar stressen - vi sköter bortforsling, sortering och vid behov städning med ett enda avtal.',
      },
      {
        title: 'Kunnig hjälp',
        desc: 'Vi går noggrant igenom varje uppdrag, oavsett om det gäller personliga föremål eller stora möbler.',
      },
      {
        title: 'Rättvis prissättning',
        desc: 'Inga överraskningar och inga dolda kostnader. Ni får alltid en fast offert i förväg, innan ni förbinder er till något.',
      },
    ],
  },

  testimonials: {
    title: 'Kundomdömen',
    nationalFallbackTitle: 'Våra kunders omdömen runt om i Finland',
    seeMore: 'Fler kundomdömen',
    items: [
      {
        quote:
          'Tömningen av min pappas hem sköttes med respekt och utan stress. Jag fick offerten redan följande dag.',
        name: 'Anja',
        context: 'Helsingfors',
        rating: 5,
      },
      {
        quote:
          'Som boutredningsman uppskattar jag att fakturering och tidsplan var tydliga från början. Rekommenderar till kollegor.',
        name: 'Markku',
        context: 'jurist',
        rating: 5,
      },
      {
        quote:
          'Flyttstädningen var noggrann och bostaden klar i tid för överlämning. Tack för hjälpen under en tung period.',
        name: 'Liisa',
        context: 'Tammerfors',
        rating: 5,
      },
      {
        quote: 'Källarförrådet var fullt av saker från flera decennier. Nu är det tomt och prydligt, på en enda dag.',
        name: 'Pekka',
        context: 'Esbo',
        rating: 5,
      },
      {
        quote:
          'Beställde slutstädning inför försäljningen. Mäklaren berömde resultatet, och bostaden såldes snabbt.',
        name: 'Sari',
        context: 'Åbo',
        rating: 5,
      },
      {
        quote: 'En enda gammal soffa skulle bort, men inget flyttbolag ville ta ett så litet jobb. Det gjorde de.',
        name: 'Jussi',
        context: 'Uleåborg',
        rating: 5,
      },
      {
        quote:
          'Min far flyttade till vårdhem och bostaden skulle tömmas snabbt. Allt var klart inom en vecka, från början till slut.',
        name: 'Minna',
        context: 'Vanda',
        rating: 5,
      },
      {
        quote: 'Som disponent beställer jag källarröjning av bostadsbolaget hos dem varje år. Alltid samma kvalitet och tidsplan.',
        name: 'Antti',
        context: 'disponent',
        rating: 5,
      },
      {
        quote: 'Värdeföremål och papper gicks igenom före resten, precis som avtalat. Det gav ett lugn.',
        name: 'Riitta',
        context: 'Jyväskylä',
        rating: 5,
      },
      {
        quote: 'Snabb hämtning, rimligt pris. Behövde inte förklara något två gånger.',
        name: 'Timo',
        context: 'Lahtis',
        rating: 5,
      },
      {
        quote:
          'Vi flyttade med kort varsel till en annan ort. Städningen var klar precis när nycklarna skulle lämnas.',
        name: 'Hanna',
        context: 'Kuopio',
        rating: 5,
      },
      {
        quote: 'Mina föräldrars vind var full av lådor som ingen öppnat på år. Nu är utrymmet i bruk igen.',
        name: 'Olli',
        context: 'Björneborg',
        rating: 5,
      },
      {
        quote:
          'Jag samarbetar med flera leverantörer, och det här har varit ett av de mest pålitliga. Tidsplanerna håller.',
        name: 'Kaisa',
        context: 'boutredningsman',
        rating: 5,
      },
      {
        quote: 'Ringde om en enda soffa, och de kom samma vecka. Inget krångel.',
        name: 'Ville',
        context: 'Reso',
        rating: 5,
      },
      {
        quote: 'Byggdammet efter renoveringen satt i varenda skrymsle. Efter slutstädningen doftade bostaden helt ny.',
        name: 'Elina',
        context: 'Nokia',
        rating: 5,
      },
      {
        quote: 'Vi tömde en gammal lokal å företagets vägnar. Fakturan gick direkt till företaget, precis som avtalat.',
        name: 'Matti',
        context: 'Kangasala',
        rating: 5,
      },
    ],
  },

  form: {
    title: 'Begär offert',
    subtitle: 'Fyll i formuläret så kontaktar vi dig inom 24 timmar.',
    name: 'Namn',
    phone: 'Telefonnummer',
    email: 'E-post',
    city: 'Ort',
    cityPlaceholder: 'Välj ort',
    service: 'Tjänst',
    servicePlaceholder: 'Välj tjänst',
    serviceOther: 'Annat / vet inte säkert',
    timeline: 'Vilken tidsplan? (valfritt)',
    timelinePlaceholder: 'Välj om du redan vet',
    message: 'Berätta kort om situationen',
    messagePlaceholder: 'T.ex. bostadens storlek, önskad tidsplan eller annan viktig information',
    submit: 'Skicka offertförfrågan',
    submitting: 'Skickar…',
    reassurance: ['Inga bindningar', 'Svar inom 24 timmar', 'Dina uppgifter hanteras säkert'],
    privacyNote: 'Dina uppgifter behandlas konfidentiellt. Läs {privacyLink}.',
    privacyLinkText: 'vår integritetspolicy',
    successTitle: 'Tack för din förfrågan!',
    successBody: 'Vi kontaktar dig inom 24 timmar.',
    errorTitle: 'Något gick fel',
    errorBody: 'Försök igen om en stund eller ring oss direkt: {phone}.',
    errorRequired: 'Fyll i det här fältet.',
    errorEmail: 'Kontrollera e-postadressen.',
    errorPhone: 'Kontrollera telefonnumret.',
    honeypotLabel: 'Lämna det här fältet tomt',
  },

  footer: {
    company: 'Kotityhjäksi · Renovim Oy',
    businessId: 'FO-nummer',
    tagline: 'Tömning och städning av hemmet med respekt, i hela Finland.',
    contact: 'Kontaktuppgifter',
    links: 'Länkar',
    legal: 'Integritet och villkor',
    privacy: 'Integritetspolicy',
    cookies: 'Cookiepolicy',
    rights: 'Alla rättigheter förbehållna.',
  },

  professionals: {
    metaTitle: 'Dödsbotömning för boutredningsmän och advokatbyråer | Kotityhjäksi',
    metaDescription:
      'Dödsbotömning för boutredningsmän, boutredare och advokatbyråer. Skriftlig offert, dokumentation, distansarrangemang och vid behov upp till 90 dagars betalningstid.',
    eyebrow: 'För boutredningsmän och advokatbyråer',
    h1: 'Dödsbotömning för boutredningsmän och advokatbyråer',
    intro:
      'En partner för tömning, dokumentation, återvinning och iordningställande av bostaden för överlåtelse eller försäljning.',
    audience:
      'Vi betjänar boutredare, skiftesmän, advokatbyråer, testamentsexekutorer och dödsbodelägare i hela Finland.',
    problem:
      'Dödsbotömning är ofta bara en del av en större helhet. Bostaden kan behöva iordningställas snabbt för försäljning, delägarna kan vara flera och bo på olika orter, samtidigt som kostnader och hantering av lösöret måste kunna dokumenteras tydligt.',
    ctaQuote: 'Begär skriftlig offert',
    ctaPartnership: 'Fråga om samarbetsmodell',

    trustCards: [
      { title: 'Snabb offert', desc: 'Skriftlig och specificerad offert.', icon: 'document-check' },
      { title: 'Upp till 90 dagars betalningstid', desc: 'Avtalas från fall till fall.', icon: 'calendar-check' },
      { title: 'Dokumenterat arbete', desc: 'Sammanställning och bilddokumentation vid behov.', icon: 'shield-check' },
      { title: 'Kan skötas på distans', desc: 'Delägarna behöver inte nödvändigtvis vara på plats.', icon: 'map-pin' },
    ],

    whyTitle: 'Varför anlitar boutredningsmän och advokatbyråer Kotityhjäksi?',
    whyPoints: [
      {
        title: 'Skriftlig offert',
        desc: 'Arbetets omfattning och kostnader avtalas skriftligt innan arbetet påbörjas, redo att bifogas dödsboets handlingar.',
      },
      {
        title: 'Tydlig fakturering',
        desc: 'Fakturan kan enligt överenskommelse ställas direkt till dödsboet eller den uppdragsgivande parten, med specificerade kostnader.',
      },
      {
        title: 'Flexibel betalningstid',
        desc: 'För dödsboet kan vi från fall till fall avtala en längre betalningstid, upp till 90 dagar - se mer nedan.',
      },
      {
        title: 'Dokumentation',
        desc: 'Arbetets framskridande och resultat kan vid behov dokumenteras på överenskommet sätt, till exempel med bilder.',
      },
      {
        title: 'Uppdrag som kan skötas på distans',
        desc: 'Delägarna, boutredaren eller advokaten behöver inte nödvändigtvis vara på plats själva - nyckelöverlämning och kontakt kan avtalas på distans.',
      },
      {
        title: 'En kontaktperson',
        desc: 'Kommunikationen kan gå via boutredaren eller advokatbyrån, eller enligt överenskommelse direkt med delägarna.',
      },
    ],

    paymentTerm: {
      title: 'Flexibel betalningstid för dödsbon, upp till 90 dagar',
      body: 'Vi förstår att dödsboets tillgångar inte alltid är omedelbart tillgängliga, även om bostaden behöver tömmas snabbt, till exempel inför försäljning eller överlåtelse.',
      body2:
        'Därför kan vi från fall till fall avtala en längre betalningstid för dödsboet, upp till 90 dagar från att arbetet slutförts.',
      body3:
        'På så sätt behöver tömningen och iordningställandet av bostaden inte nödvändigtvis skjutas upp bara för att det tar tid innan dödsboets tillgångar frigörs.',
      note: 'Den förlängda betalningstiden avtalas alltid skriftligt innan arbetet påbörjas.',
    },

    scopeTitle: 'Dödsboet kan skötas med ett enda uppdrag',
    scopeIntro: 'Uppdragets omfattning avtalas alltid från fall till fall - alla punkter ingår inte automatiskt i varje uppdrag.',
    scopeItems: [
      { title: 'Dödsbotömning', desc: 'Sortering, bärning och bortforsling av lösöret.' },
      {
        title: 'Avskiljning av viktiga dokument och värdeföremål',
        desc: 'Överenskomna föremål lämnas orörda eller avskiljs för senare hantering.',
      },
      {
        title: 'Återvinning och avfallshantering',
        desc: 'Användbara saker och material styrs i möjligaste mån till återanvändning eller återvinning, och avfall till korrekt avfallshantering.',
      },
      { title: 'Slutstädning', desc: 'Vid behov städas bostaden för överlämning eller försäljning.' },
      { title: 'Dokumentation', desc: 'Objektet och arbetets resultat kan vid behov dokumenteras med bilder.' },
    ],

    saleProcessTitle: 'När bostaden snabbt behöver bli säljklar',
    saleProcessSteps: [
      'Uppgifter eller bilder om objektet skickas till Kotityhjäksi',
      'Skriftlig offert lämnas',
      'Nyckelöverlämning och uppdragets avgränsning avtalas',
      'Saker som ska sparas identifieras',
      'Tömning, sortering och bortforsling utförs',
      'Vid behov utförs slutstädning',
      'Överenskommen dokumentation levereras',
      'Objektet kan föras vidare till nästa skede, till exempel till mäklaren',
    ],

    remoteTitle: 'Är ni inte själva på samma ort?',
    remoteBody:
      'Inga problem. Dödsbotömning kan avtalas även när boutredaren, advokaten eller delägarna bor på en annan ort eller utomlands.',
    remoteBody2:
      'Nyckelöverlämning, uppdragets avgränsning och kontakt kan avtalas på distans. Vid behov kan arbetets framskridande och resultat dokumenteras med bilder.',
    remoteCta: 'Begär offert för ett objekt som sköts på distans',

    cooperationTitle: 'Hanterar ni flera dödsbon?',
    cooperationBody:
      'Om er byrå eller organisation regelbundet hanterar dödsbon kan vi avtala om en enhetlig samarbetsmodell.',
    cooperationBody2:
      'Målet är att minska det administrativa arbetet för varje nytt uppdrag och använda samma överenskomna arbetssätt för offertförfrågningar, kontakt, dokumentation och fakturering.',
    cooperationBenefits: [
      'En kontaktkanal',
      'Enhetlig offertprocess',
      'Konsekvent dokumentation',
      'Överenskommen faktureringspraxis',
      'Överenskomna arbetssätt',
      'Täckning på flera orter enligt tillgänglighet',
    ],
    cooperationCta: 'Fråga om samarbetsmodell',

    dualCta: {
      single: { title: 'Ett enskilt dödsbo', cta: 'Begär offert' },
      firm: { title: 'Advokatbyrå eller flera uppdrag', cta: 'Fråga om samarbetsmodell' },
    },

    processDiagram: ['Kontakt', 'Offert', 'Instruktioner och nycklar', 'Tömning', 'Dokumentation / städning', 'Fakturering'],

    heroPanel: {
      scopeLabel: 'Uppdrag',
      offerLabel: 'Offert',
      offerValue: '24 h',
      paymentLabel: 'Betalningstid',
      paymentValue: 'Upp till 90 dagar',
      remoteLabel: 'Uppdraget kan skötas',
      remoteValue: 'På distans',
      daysUnit: 'dagars betalningstid',
    },

    ctaTitle: 'Begär offert för boutredning',
    ctaBody: 'Uppge dödsboets adress och en uppskattning av omfattningen, så får ni en skriftlig offert inom 24 timmar.',

    finalCtaTitle: 'Behöver ni en pålitlig partner för dödsbotömning?',
    finalCtaBody:
      'Skicka objektets grunduppgifter, ort och om möjligt några bilder. Ni får en skriftlig offert och ett förslag på hur arbetet kan genomföras.',

    faq: [
      {
        q: 'Kan fakturan ställas direkt till dödsboet?',
        a: 'Faktureringen avtalas i samband med uppdraget. Fakturan kan enligt överenskommelse ställas till dödsboet eller till den uppdragsgivande parten.',
      },
      {
        q: 'Kan dödsboet få en längre betalningstid?',
        a: 'Ja. Vi kan från fall till fall avtala om högst 90 dagars betalningstid från att arbetet slutförts. Den förlängda betalningstiden avtalas alltid skriftligt innan arbetet påbörjas.',
      },
      {
        q: 'Hur anpassas tidsplanen till bouppteckningen och andra frister?',
        a: 'Vi berättar alltid hur snabbt tömningen kan genomföras och kommer överens om en tidpunkt som passar bouppteckningen och dödsboets övriga tidsplan. Skriftlig offert lämnas inom 24 timmar.',
      },
      {
        q: 'Behöver delägarna vara på plats?',
        a: 'Inte nödvändigtvis. Nyckelöverlämning, uppdragets avgränsning och kontakt kan avtalas på distans, även när delägarna bor på en annan ort eller utomlands.',
      },
      {
        q: 'Vad händer om ni hittar viktiga dokument eller värdeföremål?',
        a: 'Överenskomna föremål, som viktiga dokument och värdeföremål, lämnas orörda eller avskiljs för senare hantering enligt överenskomna instruktioner.',
      },
      {
        q: 'Kan ni dokumentera arbetet?',
        a: 'Ja, objektet och arbetets resultat kan vid behov dokumenteras på överenskommet sätt, till exempel med bilder.',
      },
      {
        q: 'Kan ni utföra slutstädning?',
        a: 'Ja, vid behov städas bostaden för överlämning eller försäljning som en del av uppdraget.',
      },
      {
        q: 'Kan ni ha direktkontakt med delägarna?',
        a: 'Ni väljer om vi kommunicerar direkt med delägarna eller om allt går via boutredaren eller advokatbyrån.',
      },
      {
        q: 'Betjänar ni advokatbyråer som återkommande partner?',
        a: 'Ja. Om er byrå regelbundet hanterar dödsbon kan vi avtala om en enhetlig samarbetsmodell för offertförfrågningar, dokumentation och fakturering.',
      },
    ],

    form: {
      intentQuestion: 'Hur kan vi hjälpa er?',
      clientType: {
        label: 'Uppdragsgivare',
        placeholder: 'Välj',
        options: [
          { value: 'heir', label: 'Dödsbodelägare' },
          { value: 'law-firm', label: 'Advokatbyrå' },
          { value: 'estate-administrator', label: 'Boutredare / skiftesman' },
          { value: 'executor', label: 'Testamentsexekutor' },
          { value: 'real-estate-agent', label: 'Fastighetsmäklare' },
          { value: 'other', label: 'Annat' },
        ],
      },
      organisation: { label: 'Organisation / advokatbyrå (om tillämpligt)' },
      paymentInterest: {
        label: 'Behövs en förlängd betalningstid?',
        options: [
          { value: 'no', label: 'Nej' },
          { value: 'maybe', label: 'Eventuellt' },
          { value: 'yes', label: 'Ja, vi vill diskutera detta' },
        ],
        note: 'En förlängd betalningstid avtalas från fall till fall och skriftligt innan arbetet påbörjas.',
      },
    },
  },

  pricingGuide: {
    metaTitle: 'Vad kostar en dödsbotömning? | Kotityhjäksi',
    metaDescription:
      'Se vad som avgör priset på en dödsbotömning. Ni får en tydlig skriftlig offert där avtalat arbete, transport, återvinning och andra kostnader beaktas i förväg.',
    eyebrow: 'Prissättning',
    h1: 'Vad kostar en dödsbotömning?',
    intro:
      'Varje objekt är olika, så vi använder inte konstgjorda standardpriser. På den här sidan berättar vi vad som avgör priset och hur ni får en tydlig, konkurrenskraftig offert innan arbetet påbörjas.',
    ctaQuote: 'Begär skriftlig offert',
    ctaPhoto: 'Skicka bilder på objektet',
    footerLinkLabel: 'Vad kostar en dödsbotömning?',

    whyTitle: 'Varför publicerar vi inte fasta priser?',
    whyBody1:
      'Priset påverkas av bostadens storlek, mängden lösöre, våning och avsaknad av hiss, hur mycket sortering som behövs, samt om även slutstädning behövs. Två till synes likstora objekt kan kräva mycket olika mängd arbete.',
    whyBody2:
      'Därför publicerar vi inte uppskattningar som skulle vara missvisande för de flesta objekt. Istället ger vi varje objekt en egen, skriftlig offert för den avtalade helheten.',

    breakdownTitle: 'Vad består den avtalade helhetsoffert av?',
    breakdownIntro: 'Offerten kan vid behov omfatta:',
    breakdownItems: [
      'Tömningsarbete',
      'Sortering',
      'Bärning',
      'Transport',
      'Återvinning och avfallshantering',
      'Avtalade tilläggstjänster, till exempel slutstädning',
    ],
    breakdownResult: 'Avtalad helhetsoffert',

    factorsTitle: 'Vad påverkar priset?',
    factors: [
      { title: 'Bostadens storlek och mängden lösöre', desc: 'Kvadratmeter och mängden saker avgör mest arbetets varaktighet.' },
      { title: 'Våning och hiss', desc: 'Ett flerbostadshus utan hiss eller ett trångt trapphus förlänger bärningstiden.' },
      { title: 'Sorteringsbehov', desc: 'Att skilja på sparade, sålda och återvunna saker tar mer tid än direkt bortforsling.' },
      { title: 'Slutstädning', desc: 'Om objektet ska vara klart för försäljning eller överlämning avtalas städningen som en del av samma offert.' },
      { title: 'Tidsplan', desc: 'En mycket brådskande tidsplan kan påverka hur arbetet organiseras.' },
    ],

    recyclingTitle: 'Återvinnings- och avfallskostnader som en del av offerten',
    recyclingBody1:
      'I offerten beaktas utöver det avtalade arbetet även objektets transport-, återvinnings- och avfallskostnader så tydligt som möjligt i förväg.',
    recyclingBody2:
      'Ni behöver inte själva ta reda på avgifter och transportarrangemang för Sortti-stationen, avfallsstationen eller annan mottagningspunkt - de ingår i den avtalade helheten.',

    processTitle: 'Hur görs offerten?',
    processSteps: [
      'Ni berättar kort om objektet',
      'Ni får en skriftlig offert inom 24 timmar',
      'Vi avtalar en tidpunkt',
      'Arbetet utförs enligt den avtalade offerten',
    ],

    photoTitle: 'Bilder gör offerten snabbare',
    photoBody:
      'Några bilder och grundläggande information om objektet hjälper oss att snabbt och exakt bedöma arbetets omfattning - ofta redan innan vi besökt platsen.',

    competitiveTitle: 'Tydlig och konkurrenskraftig offert - inte ett lägsta-pris-löfte',
    competitiveBody:
      'Vi lovar inte att vara billigast på marknaden. Vi lovar en tydlig och konkurrenskraftig offert för den avtalade helheten, som ni ser skriftligt innan ni förbinder er till något.',

    paymentTermNote: 'För dödsbon kan vi från fall till fall även avtala om förlängd betalningstid.',
    paymentTermLink: 'Läs mer på vår sida för boutredningsmän',

    faq: [
      {
        q: 'Varför berättar ni inte ens ett riktpris?',
        a: 'Dödsbons storlek och mängden lösöre varierar så mycket att ett riktpris skulle vilseleda de flesta kunder. Vi berättar hellre exakt vad som avgör priset och ger sedan en fast offert för just ert objekt.',
      },
      {
        q: 'Kan jag få en offert utan besök på plats?',
        a: 'Ofta ja. Uppgifter om objektet och några bilder räcker i många fall för att göra en skriftlig offert. För särskilt stora eller ovanliga objekt kan vi föreslå ett kort besök.',
      },
      {
        q: 'Ingår slutstädning i priset?',
        a: 'Slutstädning ingår inte automatiskt i varje uppdrag, men kan inkluderas i offerten vid behov - berätta bara att objektet ska vara klart för försäljning eller överlämning.',
      },
      {
        q: 'Kan priset ändras under arbetets gång?',
        a: 'Den avtalade offerten täcker den i förväg avtalade helheten. Om något väsentligt avviker från offerten under arbetets gång avtalar vi alltid det med er innan vi fortsätter.',
      },
      {
        q: 'Kan dödsboet få en längre betalningstid?',
        a: 'Ja, för dödsbon kan vi från fall till fall avtala om en förlängd betalningstid, högst 90 dagar - alltid skriftligt innan arbetet påbörjas.',
      },
    ],
  },

  realEstateAgents: {
    metaTitle: 'För fastighetsmäklare | Tömning inför bostadsförsäljning | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi hjälper mäklare och säljare att få bostäder klara för fotografering, försäljning eller överlämning. Tömning, bortforsling, återvinning och slutstädning i ett och samma uppdrag.',
    eyebrow: 'För fastighetsmäklare',
    h1: 'Kotityhjäksi - som hjälper er få objektet klart för försäljning',
    intro:
      'När en bostad, ett dödsbo eller ett annat objekt behöver tömmas inför fotografering, visning, försäljning eller överlämning, sköter vi den avtalade helheten i ett och samma uppdrag.',
    audience:
      'Tömning, sortering, bortforsling, återvinning och vid behov slutstädning kan avtalas på en gång, så att ni slipper samordna flera leverantörer.',
    ctaQuote: 'Begär offert åt er kund',
    ctaPartnership: 'Fråga om samarbetsmodell',

    trustCards: [
      { title: 'En samarbetspartner', desc: 'Tömning, transport, återvinning och städning.' },
      { title: 'Tydlig offert', desc: 'Avtalad helhet innan arbetet påbörjas.' },
      { title: 'Distansarrangemang', desc: 'Säljaren behöver inte nödvändigtvis vara på plats.' },
      { title: 'Objektet redo för nästa steg', desc: 'Klart till exempel för fotografering, visning eller överlämning.' },
    ],

    whyTitle: 'När är Kotityhjäksi till hjälp?',
    whyPoints: [
      { title: 'Dödsbo till försäljning', desc: 'Bostaden behöver tömmas innan fotografering eller att försäljningen inleds.' },
      { title: 'Säljaren bor på en annan ort', desc: 'Nyckelöverlämning och praktiska arrangemang kan avtalas på distans.' },
      { title: 'Bostaden är full av lösöre', desc: 'Möbler, förråd och annat lösöre kan tömmas enligt överenskommelse.' },
      { title: 'Objektet ska vara redo för fotografering', desc: 'Efter tömningen kan slutstädning avtalas.' },
      { title: 'Överlämningen närmar sig', desc: 'Objektet kan iordningställas till avtalat överlämningsskick innan nycklarna byter ägare.' },
    ],

    processDiagram: [
      'Uppgifter om objektet',
      'Skriftlig offert',
      'Tömning och sortering',
      'Bortforsling och återvinning',
      'Slutstädning vid behov',
      'Objektet redo för nästa steg',
    ],

    scopeTitle: 'En kontakt, en avtalad helhet',
    scopeIntro: 'Kunden behöver inte själv konkurrensutsätta transport, tömning, avfallshantering och städning separat.',
    scopeItems: [
      { title: 'Tömning', desc: 'Sortering, bärning och bortforsling av lösöret.' },
      { title: 'Transport', desc: 'Sakerna transporteras vidare på avtalat sätt.' },
      { title: 'Återvinning', desc: 'Användbara saker går vidare till återanvändning eller återvinning.' },
      { title: 'Avfallshantering', desc: 'Resten lämnas till rätt avfallshantering.' },
      { title: 'Slutstädning', desc: 'Objektet iordningställs vid behov för försäljning eller överlämning.' },
    ],

    saleProcessTitle: 'Objektet redo för nästa steg',
    saleProcessSteps: [
      'Uppgifter eller bilder på objektet skickas till Kotityhjäksi',
      'Skriftlig offert lämnas',
      'Tidsplan avtalas enligt fotografering, visning eller överlämning',
      'Tömning, sortering och bortforsling utförs',
      'Slutstädning utförs vid behov',
      'Objektet är redo för nästa steg',
    ],

    remoteTitle: 'Säljaren eller dödsbodelägarna på en annan ort?',
    remoteBody:
      'Tömningen kan ordnas även när säljaren eller dödsbodelägarna inte bor nära objektet.',
    remoteBody2:
      'Nyckelöverlämning, arbetsinstruktioner och kontakt kan avtalas i förväg. Vid behov kan slutresultatet dokumenteras med bilder.',
    remoteCta: 'Fråga om ett objekt som sköts på distans',

    cooperationEyebrow: 'Samarbete',
    cooperationTitle: 'En partner när objektet behöver mer än en förmedlingstjänst',
    cooperationBody:
      'Kotityhjäksi kompletterar mäklarens tjänst när objektet ännu inte är redo för marknaden eller överlämning. Ni kan hänvisa kunden direkt till oss, varefter vi sköter offertförfrågan och uppdraget direkt med kunden - beställare och fakturering avtalas alltid separat med kunden.',
    cooperationBody2:
      'Om er byrå regelbundet stöter på objekt som behöver tömmas kan vi avtala om ett enhetligt sätt att kontakta och samarbeta.',
    cooperationBenefits: [
      'En kontaktpunkt',
      'Tydlig offertprocess',
      'Distansarrangemang',
      'Avtalad helhet',
      'Tjänst på flera orter',
    ],
    cooperationCta: 'Fråga om samarbetsmodell',

    estateTitle: 'Dödsboets bostad till försäljning',
    estateBody:
      'Ett dödsbos bostad kan behöva tömmas innan fotografering, värdering eller försäljning kan gå vidare. Kotityhjäksi kan sköta den praktiska tömningen tillsammans med dödsbodelägarna, boutredningsmannen eller en annan utsedd kontaktperson.',

    finalCtaTitle: 'Ska vi hjälpa till att få objektet redo för nästa steg?',
    finalCtaBody:
      'Skicka grundläggande uppgifter om objektet, orten och gärna några bilder. Ni får en skriftlig offert och ett förslag på hur arbetet kan genomföras.',

    faq: [
      {
        q: 'Kan mäklaren begära offert åt kunden?',
        a: 'Ja. Den praktiska offertförfrågan kan inledas via mäklaren, men beställare och fakturering avtalas alltid separat med kunden.',
      },
      {
        q: 'Kan kunden beställa tjänsten direkt?',
        a: 'Ja. Ni kan hänvisa kunden direkt till Kotityhjäksi, varefter vi sköter offertförfrågan och uppdraget med hen.',
      },
      {
        q: 'Kan ni tömma bostaden inför fotografering?',
        a: 'Ja, arbetets tidsplan kan avtalas i förhållande till den planerade fotograferingen eller andra förberedelser inför försäljning.',
      },
      {
        q: 'Kan ni göra slutstädningen samtidigt?',
        a: 'Ja, slutstädning kan inkluderas i uppdraget vid behov.',
      },
      {
        q: 'Kan tjänsten skötas även om säljaren bor någon annanstans?',
        a: 'Ja. Nyckelöverlämning, arbetsinstruktioner och kontakt kan avtalas på distans, och säljaren behöver inte nödvändigtvis vara på plats.',
      },
      {
        q: 'Sköter ni dödsbons bostäder?',
        a: 'Ja, se även vår tjänst för dödsbotömning och vår sida för boutredningsmän.',
      },
      {
        q: 'Kan mäklarbyrån ha ett löpande samarbete med er?',
        a: 'Ja. Om er byrå regelbundet stöter på objekt som behöver tömmas avtalar vi gärna om ett enhetligt sätt att kontakta och samarbeta.',
      },
    ],
  },

  professionalsHub: {
    metaTitle: 'För proffs | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi är en partner för boutredningsmän, advokater och fastighetsmäklare. Skriftlig offert, dokumentation och distansarrangemang i hela Finland.',
    eyebrow: 'För proffs',
    h1: 'En pålitlig partner för boutredningsmän och fastighetsmäklare',
    intro:
      'Vi erbjuder våra samarbetspartners en tydlig process där hem och dödsbon töms, städas och görs klara för överlåtelse enligt överenskommen tidplan.',
    audience:
      'Vi betjänar boutredningsmän, advokater, skiftesmän och fastighetsmäklare i hela Finland.',
    ctaQuote: 'Begär offert',
    ctaPartnership: 'Fråga om samarbetsmodell',

    trustCards: [
      { title: 'Skriftlig offert', desc: 'Du får offerten vanligtvis inom 24 timmar.' },
      { title: 'Dokumentation', desc: 'Arbetets resultat dokumenteras vid behov.' },
      { title: 'Distansarrangemang', desc: 'Uppdraget kan ordnas även på distans.' },
      { title: 'En partner', desc: 'Tömning, återvinning och städning i ett avtal.' },
    ],

    hubCards: [
      {
        title: 'För boutredningsmän och advokater',
        desc: 'Dödsbotömning där dokumentation, tydlig fakturering och vid behov flexibel betalningstid ingår i tjänsten.',
        cta: 'Se tjänsten för boutredningsmän',
      },
      {
        title: 'För fastighetsmäklare',
        desc: 'Få en bostad klar för fotografering, visning eller överlämning i ett enda uppdrag.',
        cta: 'Se tjänsten för mäklare',
      },
    ],

    whyTitle: 'Varför välja Kotityhjäksi som partner?',
    whyPoints: [
      { title: 'Tydlig process', desc: 'Varje steg avtalas skriftligt i förväg.' },
      { title: 'Snabb offert', desc: 'Vi svarar vanligtvis på offertförfrågan inom ett dygn.' },
      { title: 'Flexibilitet', desc: 'Uppdraget kan ordnas även när parterna bor på olika orter.' },
      { title: 'Ansvarsfull återvinning', desc: 'Begagnade saker styrs till återanvändning eller återvinning.' },
      { title: 'Täcker Finland', desc: 'Vi betjänar flera orter i hela Finland.' },
      { title: 'En kontaktperson', desc: 'Varje uppdrag får en egen kontaktperson.' },
    ],

    processTitle: 'Samarbetets steg',
    processSteps: ['Kontakt', 'Offert', 'Tidsplan och instruktioner', 'Genomförande', 'Dokumentation och fakturering'],

    finalCtaTitle: 'Ska vi börja samarbeta?',
    finalCtaBody:
      'Hör av dig och berätta vilka slags objekt du hanterar. Vi berättar hur Kotityhjäksi kan stötta dig.',

    faq: [
      {
        q: 'Kan uppdraget ordnas på distans?',
        a: 'Ja. Nyckelöverlämning, instruktioner och kontakt kan avtalas på distans, och objektet kan skötas utifrån skriftliga instruktioner.',
      },
      {
        q: 'Passar tjänsten bara dödsbon?',
        a: 'Nej. Vi hanterar också bostäder som ska göras säljklara, tomma lägenheter och andra objekt där en pålitlig partner behövs.',
      },
      {
        q: 'Hur besvaras en offertförfrågan?',
        a: 'Vi svarar vanligtvis inom ett dygn och lämnar en skriftlig offert där arbetets omfattning och tidsplan anges.',
      },
    ],
  },

  saleReady: {
    metaTitle: 'Bostad säljklar | Kotityhjäksi',
    metaDescription:
      'Få bostaden säljklar i ett enda uppdrag: tömning, bortforsling, återvinning och flyttstädning. Begär offert inom 24 timmar.',
    eyebrow: 'Säljklar',
    shortTitle: 'Bostad säljklar',
    h1: 'Bostad säljklar - tömning, bortforsling och flyttstädning',
    intro:
      'När en bostad behöver bli klar för fotografering, visning eller överlämning sköter vi tömning, bortforsling av saker och vid behov flyttstädning i ett och samma avtal.',
    ctaQuote: 'Begär offert',

    whenUsefulTitle: 'När passar tjänsten?',
    whenUsefulItems: [
      { title: 'Dödsbo till försäljning', desc: 'Dödsboets bostad töms och städas så att försäljningen kan inledas.' },
      { title: 'Säljaren bor annanstans', desc: 'Hela processen kan ordnas på distans; säljaren behöver inte vara på plats.' },
      { title: 'Bostaden är full av saker', desc: 'Möbler, förråd och övrigt lösöre tas bort enligt överenskommelse.' },
      { title: 'Fotografering eller överlämning närmar sig', desc: 'Tidsplanen anpassas efter fotografering, visning eller överlämning.' },
    ],

    processTitle: 'Hur får man bostaden säljklar?',
    processSteps: [
      'Skicka objektets uppgifter och bilder',
      'Du får en skriftlig offert',
      'Vi avtalar en tidsplan',
      'Vi tömmer och sorterar sakerna',
      'Vid behov utförs flyttstädning',
      'Objektet är redo för nästa steg',
    ],

    includedTitle: 'Vad kan uppdraget omfatta?',
    includedIntro: 'Uppdragets omfattning avtalas alltid från fall till fall - inte alla punkter nedan ingår automatiskt i varje offert.',
    includedItems: [
      { title: 'Tömning av saker', desc: 'Möbler och lösöre tas bort omsorgsfullt.' },
      { title: 'Återvinning och bortforsling', desc: 'Saker sorteras för återanvändning, donation eller avfall.' },
      { title: 'Flyttstädning', desc: 'Bostaden städas till fotograferings- eller överlämningskick.' },
      { title: 'Dokumentation', desc: 'Arbetets resultat dokumenteras vid behov.' },
    ],

    pricingTitle: 'Vad påverkar priset?',
    pricingBody:
      'Priset beror på bostadens storlek, mängden saker, våning, hissens tillgänglighet och städningens omfattning. Du får alltid en skriftlig offert innan arbetet påbörjas.',

    agentCrossTitle: 'För fastighetsmäklaren',
    agentCrossBody:
      'Om du är mäklare kan du hänvisa kunden direkt till oss. Vi sköter offertförfrågan och uppdraget i samarbete med kunden.',
    agentCrossCta: 'Se samarbetsmöjligheter för mäklare',

    finalCtaTitle: 'Begär offert för bostadstömning',
    finalCtaBody:
      'Berätta var bostaden finns, hur stor den är och vad läget är, och bifoga gärna några bilder. Du får offert vanligtvis inom ett dygn.',

    faq: [
      {
        q: 'Vad betyder säljklar?',
        a: 'Bostaden är städad och tömd så att den är redo för fotografering, visning eller överlämning.',
      },
      {
        q: 'Behöver säljaren vara på plats?',
        a: 'Inte nödvändigtvis. Allt kan avtalas på distans med skriftliga instruktioner och nyckelöverlämning.',
      },
      {
        q: 'Inkluderar priset flyttstädning?',
        a: 'Flyttstädning kan inkluderas i offerten vid behov.',
      },
      {
        q: 'Hur snabbt kan arbetet göras?',
        a: 'Tidsplanen anpassas alltid efter situationen. Vi svarar på offertförfrågan vanligtvis inom ett dygn.',
      },
    ],
  },

  remoteEstate: {
    metaTitle: 'Dödsbotömning på distans | Kotityhjäksi',
    metaDescription:
      'Dödsbotömning fungerar även på distans: nyckelöverlämning, skriftliga instruktioner, bilddokumentation och flyttstädning. Begär offert i hela Finland.',
    eyebrow: 'Distans',
    h1: 'Dödsbotömning på distans - när du inte är på plats',
    intro:
      'Om boutredaren, dödsbodelägaren eller en närstående inte kan komma till platsen kan dödsbotömningen skötas tryggt på distans med skriftliga instruktioner och nyckelöverlämning.',

    keyHandoverTitle: 'Nyckelöverlämning',
    keyHandoverBody:
      'Nycklarna kan skickas till oss per post, hämtas på överenskommen plats eller överlämnas via en lokal kontaktperson. Överlämnings sätt avtalas skriftligt.',

    instructionsTitle: 'Skriftliga instruktioner',
    instructionsBody:
      'Vi tar tillsammans fram tydliga instruktioner om vilka saker som ska sparas, vilka som ska kasseras och hur särskilda önskemål för bostaden beaktas.',

    keepItemsTitle: 'Saker som ska sparas',
    keepItemsBody:
      'Viktiga dokument, värdeföremål och minnessaker särskiljs noggrant och levereras till avtalad mottagare eller förvaras säkert.',

    communicationTitle: 'Kontakt',
    communicationBody:
      'Vi håller kontakten per telefon, e-post eller meddelanden under hela processen. Du kan följa framstegen och ge ytterligare instruktioner vid behov.',

    photoDocTitle: 'Bilddokumentation',
    photoDocBody:
      'Vid behov dokumenterar vi arbetets olika skeden och slutresultatet med bilder, så att du får en bild av bostadens skick utan att besöka platsen.',

    finalCleanTitle: 'Flyttstädning',
    finalCleanBody:
      'Bostaden städas vid behov för överlämning eller försäljning, så att den är redo för nästa skede.',

    crossLinksTitle: 'Se också',
    crossLinks: [
      { label: 'För boutredningsmän', target: 'professionals' },
      { label: 'Dödsbotömning', target: 'estateClearing' },
    ],

    ctaQuote: 'Begär offert för distansuppdrag',

    finalCtaTitle: 'Vill du tömma ett dödsbo på distans?',
    finalCtaBody:
      'Berätta om objektet och dina önskemål, så lämnar vi en offert och föreslår en trygg distanslösning.',

    faq: [
      {
        q: 'Kan nycklar skickas per post?',
        a: 'Ja, nycklarna kan skickas säkert per post eller överlämnas via en överenskommen kontaktperson.',
      },
      {
        q: 'Hur vet jag att viktiga saker inte försvinner?',
        a: 'Vi tar fram detaljerade instruktioner för saker som ska sparas och dokumenterar arbetets skeden.',
      },
      {
        q: 'Passar distanstömning för den som bor utomlands?',
        a: 'Ja. Kontakt och instruktioner fungerar per e-post och telefon oavsett var du bor.',
      },
      {
        q: 'Får jag bilder på slutresultatet?',
        a: 'Ja, bilddokumentation kan inkluderas i uppdraget.',
      },
    ],
  },

  quotePage: {
    metaTitle: 'Begär offert | Kotityhjäksi',
    metaDescription:
      'Fyll i offertförfrågan och bifoga bilder på objektet. Vi svarar inom 24 timmar och lämnar en skriftlig offert.',
    h1: 'Begär offert',
    intro:
      'Berätta kort om objektet och bifoga gärna bilder. Du får en skriftlig offert där arbetets omfattning och pris anges i förväg.',

    stepLabelLocation: '1. Ort',
    stepLabelWhat: '2. Vad behöver du?',
    stepLabelPhotos: '3. Bifoga bilder',
    stepLabelContact: '4. Kontaktuppgifter',

    photoLabel: 'Bifoga bilder på objektet',
    photoHelp: 'Du kan bifoga flera bilder. Bildernas namn och storlek läggs till i offertförfrågan så att vi kan bedöma objektet noggrannare.',
    photoNone: 'Inga bilder valda ännu',
    photoSelected: 'Valda bilder:',
    photoRemove: 'Ta bort',

    stepNext: 'Fortsätt',
    stepBack: 'Tillbaka',

    referralLabel: 'Hur hörde du om oss? (valfritt)',
    referralPlaceholder: 'T.ex. Google, rekommendation, mäklare',

    reassurance: ['Inga bindningar', 'Svar inom 24 timmar', 'Dina uppgifter hanteras säkert'],
    privacyNote: 'Dina uppgifter behandlas konfidentiellt. Läs {privacyLink}.',
    privacyLinkText: 'integritetspolicyn',

    submit: 'Skicka offertförfrågan',
    submitting: 'Skickar…',
    successTitle: 'Tack för din förfrågan!',
    successBody: 'Vi kontaktar dig inom 24 timmar.',
    errorTitle: 'Något gick fel',
    errorBody: 'Försök igen om en stund eller ring oss direkt: {phone}.',
    errorRequired: 'Fyll i det här fältet.',
    errorEmail: 'Kontrollera e-postadressen.',
    errorPhone: 'Kontrollera telefonnumret.',
    errorFileSize: 'Enskild fil får vara högst 10 MB.',
  },

  references: {
    metaTitle: 'Referenser | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksis referenser. Vi publicerar verifierade kundupplevelser och uppdragsexempel allteftersom de kommer in.',
    h1: 'Referenser',
    intro:
      'På den här sidan samlar vi verifierade kundupplevelser och uppdragsexempel. För tillfället har vi ännu inte publicerade referenser.',

    placeholderTitle: 'Referenser samlas in just nu',
    placeholderBody:
      'Vi hittar inte på kunder eller fallbeskrivningar. Här publicerar vi endast verifierade upplevelser som samlats in med kundens tillåtelse.',

    modelTitle: 'Hur fungerar referenser?',
    modelBody:
      'Varje publicerad referens verifieras och inkluderar kundens samtycke. Vi anger objekttyp, tjänst och den allmänna upplevelsen utan detaljer som skulle kunna identifiera kunden.',

    ctaTitle: 'Vill du dela med dig av din upplevelse?',
    ctaBody:
      'Om du har använt vår tjänst och vill ge tillåtelse att publicera en referens, hör av dig till oss.',
    ctaButton: 'Kontakta oss',
  },

  privacy: {
    metaTitle: 'Integritetspolicy | Kotityhjäksi',
    h1: 'Integritetspolicy',
    updated: 'Uppdaterad',
    intro:
      'I denna integritetspolicy berättar vi hur Renovim Oy behandlar personuppgifter enligt EU:s allmänna dataskyddsförordning (GDPR).',
    sections: [
      {
        title: '1. Personuppgiftsansvarig',
        body: 'Renovim Oy, FO-nummer {businessId}. Kontaktuppgifter finns nedan under "Kontakt".',
      },
      {
        title: '2. Uppgifter som samlas in',
        body: 'Vid en offertförfrågan samlar vi in namn, telefonnummer, e-postadress, ort och meddelandets innehåll. Vi samlar inte in onödiga uppgifter.',
      },
      {
        title: '3. Ändamål',
        body: 'Uppgifterna används endast för att ta fram offerten, hålla kontakt och genomföra tjänsten. Vi säljer inte uppgifter till tredje part.',
      },
      {
        title: '4. Lagring och datasäkerhet',
        body: 'Uppgifterna lagras i en skyddad Supabase-databas och sparas endast så länge det behövs. Åtkomsten är begränsad.',
      },
      {
        title: '5. Dina rättigheter',
        body: 'Du har rätt att granska, rätta och begära radering av dina uppgifter. Kontakta oss: {email}.',
      },
      {
        title: '6. Kontakt',
        body: 'Renovim Oy, {email}, {phone}.',
      },
    ],
  },

  cookies: {
    metaTitle: 'Cookiepolicy | Kotityhjäksi',
    h1: 'Cookiepolicy',
    intro:
      'Den här webbplatsen använder cookies för att säkerställa funktionen och för att förstå hur webbplatsen används.',
    sections: [
      {
        title: 'Nödvändiga cookies',
        body: 'Dessa behövs för webbplatsens grundfunktioner, till exempel för att komma ihåg språkval. De kan inte stängas av.',
      },
      {
        title: 'Analyscookies',
        body: 'Vi använder Google Analytics 4 för att förstå hur webbplatsen används. Google Analytics läses in och analyscookies placeras först när du godkänner dem.',
      },
      {
        title: 'Hantera cookies',
        body: 'Du kan när som helst ändra ditt val med knappen nedan eller i webbläsarens inställningar.',
      },
    ],
    banner: {
      text: 'Vi använder valfria analyscookies för att förstå hur webbplatsen används. Läs mer i {cookiesLink}.',
      linkText: 'vår cookiepolicy',
      accept: 'Godkänn alla',
      necessaryOnly: 'Endast nödvändiga',
    },
    manageButton: 'Ändra cookieinställningar',
  },

  about: {
    metaTitle: 'Om oss – tömningstjänst i hela Finland | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi är en tjänst från Renovim Oy som tömmer och städar hem med respekt i hela Finland. Läs mer om oss.',
    h1: 'Om oss',
    intro:
      'Kotityhjäksi är en del av Renovim Oy. Vi hjälper familjer och företag med tömning och städning av hem, förråd och dödsbon i hela Finland - med respekt, pålitlighet och alltid med en skriftlig offert.',
    missionTitle: 'Varför vi gör det här arbetet',
    missionBody:
      'Att tömma ett hem hänger ofta ihop med en stor livsförändring - en närståendes bortgång, en flytt eller en nystart. Vi vill göra processen trygg och enkel, oavsett om det gäller en familj eller en yrkesperson, som en boutredningsman.',
    valuesTitle: 'Våra värderingar',
    values: [
      { title: 'Respekt', desc: 'Vi behandlar varje hem och dess historia med omtanke.' },
      { title: 'Pålitlighet', desc: 'Renovim Oy är ett registrerat, försäkrat finländskt företag.' },
      { title: 'Ansvar', desc: 'Vi återvinner och skänker bort så mycket som möjligt.' },
      { title: 'Tydlighet', desc: 'Fast offert och tydlig tidsplan, inga överraskningar.' },
    ],
    teamNote:
      'Bakom oss finns ett erfaret team som utfört hundratals tömningar runt om i Finland.',
  },

  contact: {
    metaTitle: 'Kontakt och offertförfrågan | Kotityhjäksi',
    metaDescription: 'Kontakta Kotityhjäksi - telefon, e-post och offertformulär. Vi svarar inom 24 timmar.',
    h1: 'Kontakta oss',
    intro: 'Enklast är att ringa eller fylla i formuläret nedan - vi svarar inom 24 timmar.',
    callTitle: 'Ring oss',
    callDesc: 'Snabbast - vi svarar under vardagar och ger ofta en offert redan under samtalet.',
    emailTitle: 'Skicka e-post',
    emailDesc: 'Berätta kort om situationen, så svarar vi inom 24 timmar.',
    companyTitle: 'Företagsuppgifter',
  },

  faqPage: {
    metaTitle: 'Vanliga frågor | Kotityhjäksi',
    metaDescription: 'Svar på de vanligaste frågorna om Kotityhjäksis tjänster, priser och tidsplaner.',
    h1: 'Vanliga frågor',
    intro:
      'Här har vi samlat de vanligaste frågorna. Tjänstespecifika frågor hittar ni på respektive tjänsts egen sida.',
    items: [
      {
        q: 'Var i Finland verkar ni?',
        a: 'Vi betjänar över 20 städer runt om i Finland, se Verksamhetsorter på startsidan för hela listan.',
      },
      {
        q: 'Hur snabbt får jag en offert?',
        a: 'Vi lämnar alltid en skriftlig offert inom 24 timmar från kontakt.',
      },
      {
        q: 'Är er verksamhet försäkrad?',
        a: 'Ja, Renovim Oy:s verksamhet är försäkrad.',
      },
      {
        q: 'Hur behandlas mina uppgifter?',
        a: 'Se vår integritetspolicy - vi säljer inte uppgifter till tredje part.',
      },
      {
        q: 'Kan jag avboka eller flytta en avtalad tid?',
        a: 'Ja, hör av er så snart som möjligt så avtalar vi en ny tid.',
      },
      {
        q: 'Förbinder jag mig till något genom att be om en offert?',
        a: 'Nej. Det är kostnadsfritt att be om en offert och det förpliktar inte till att beställa tjänsten - ni avgör i lugn och ro om offerten passar er.',
      },
      {
        q: 'Vad händer med sakerna efter tömningen?',
        a: 'Vi sorterar sakerna i det som ska sparas, säljas, skänkas och återvinnas, så att så lite som möjligt hamnar på soptippen.',
      },
      {
        q: 'Går det att jobba även kvällar eller helger?',
        a: 'Ja, vi avtalar alltid en tidpunkt enligt er tidsplan, vid behov även kvällar och helger.',
      },
      {
        q: 'Tänk om bostaden har ovanligt mycket saker?',
        a: 'Inga problem - berätta om situationen i förväg så avsätter vi tillräckligt med tid och vid behov fler medarbetare.',
      },
    ],
  },

  common: {
    readFaq: 'Vanliga frågor',
    backHome: 'Till startsidan',
    phoneAria: 'Ring {phone}',
    callToAction: 'Begär offert inom 24 timmar',
    skipLink: 'Gå till huvudinnehållet',
  },

  cityPage: {
    metaTitle: 'Tömningstjänst {city} | Dödsbo- & bostadstömning',
    metaDescription:
      'Tömningstjänst i {city}: tömning av dödsbon, bostäder och förråd{nearbyShortSuffix}. Fast offert inom 24 timmar.',
    h1: 'Tömningstjänst i {city} – bostäder, dödsbon och förråd',
    introLead:
      'Kotityhjäksi betjänar {city} och hela {region}. Vi sköter tömning av bostäder, dödsbon, förråd och enskilda saker samt slutstädning vid behov.',
    introBody:
      'Vi känner {city} väl - vi utför tömningar och städningar till exempel i områdena {neighborhoods}. Vi betjänar även närliggande kommuner: {nearby}.',
    servicesTitle: 'Våra tjänster i {city}',
    areasTitle: 'Tömningstjänst i {city} med omnejd',
    neighborhoodsLabel: 'Områden i {city}',
    nearbyLabel: 'Grannkommuner',
    postcodeLine: 'Vi betjänar alla postnummerområden i {city} ({pcFrom}–{pcTo}) samt kringliggande kommuner.',
    recyclingTitle: 'Återvinning och avfallshantering i {city}',
    recyclingBodyNamed:
      'Vi sorterar sakerna redan på plats: användbara möbler och saker går till återbruk och donation, metall, elektronik och andra återvinningsbara fraktioner till rätt insamling. Resten lämnas till den regionala avfallshanteringen ({waste}). Transporter och avfallsavgifter ingår alltid i offerten, så du behöver inte själv köra till en avfallsstation.',
    recyclingBody:
      'Vi sorterar sakerna redan på plats: användbara möbler och saker går till återbruk och donation, metall, elektronik och andra återvinningsbara fraktioner till rätt insamling. Resten lämnas till den regionala avfallshanteringen. Transporter och avfallsavgifter ingår alltid i offerten, så du behöver inte själv köra till en avfallsstation.',
    otherCitiesTitle: 'Tömningstjänst på andra orter',
    otherCitiesLink: 'Tömningstjänst {city}',
    areasBody:
      'Vi stannar inte bara i centrum - vi kör gärna även till {city}s närområden och grannkommuner, som {nearby}.',
    operationalContextTitle: 'Praktiska arrangemang för tömningen i {city}',
    priceFactorsTitle: 'Vad påverkar priset i {city}?',
    faqTitle: 'Vanliga frågor - {city}',
    faq: [
      {
        q: 'Hur snabbt får jag en offert i {city}?',
        a: 'Vi lämnar en skriftlig offert inom 24 timmar från kontakt, även i {city} och närområdena.',
      },
      {
        q: 'Betjänar ni även {nearbyFirst}?',
        a: 'Ja, utöver {city} betjänar vi även närliggande kommuner, som {nearby}. Eventuella transport- och andra kostnader som hör till arbetet ingår alltid i offerten som ges i förväg, så ni vet det avtalade priset innan arbetet påbörjas.',
      },
      {
        q: 'Vad händer med sakerna efter tömningen?',
        a: 'Vi återvinner och skänker bort så mycket som möjligt. Resten lämnas till rätt avfallshantering, och vi kan dokumentera detta vid behov.',
      },
      {
        q: 'Kan tömningen beställas för ett dödsbo?',
        a: 'Ja, vi hjälper både anhöriga och boutredningsmän/jurister. Fakturan kan ställas direkt till dödsboet.',
      },
      {
        q: 'Vad kostar en tömningstjänst i {city}?',
        a: 'Priset beror på objektets storlek, mängden saker, våning och hiss samt om slutstädning behövs. I {city} ger vi alltid ett fast skriftligt pris innan arbetet börjar, och transport, återvinning och avfallsavgifter ingår.',
      },
      {
        q: 'Hur snabbt kan tömningen göras i {city}?',
        a: 'Arbetets längd beror på objektets storlek och mängden saker, och vi anger den beräknade tiden redan i offerten. I bästa fall kan vi börja redan dagen efter att offerten godkänts.',
      },
      {
        q: 'Kan tömningen skötas i {city} fast jag bor på annan ort?',
        a: 'Ja. Nyckelöverlämning, bilder och kontakt sköts på distans, och du behöver inte vara på plats i {city} under arbetet. Du får bilder före och efter arbetet.',
      },
      {
        q: 'Ingår slutstädning i tömningen i {city}?',
        a: 'Slutstädning kan läggas till i samma offert, så att bostaden är redo för försäljning, uthyrning eller överlåtelse efter tömningen.',
      },
    ],
    testimonialsTitle: 'Våra kunders omdömen från {city}',
    formTitle: 'Begär offert - {city}',
  },

  // ------------------ CITY + SERVICE COMBINATION PAGE TEMPLATE ------------------
  cityServicePage: {
    metaTitle: '{service} i {city} | Kotityhjäksi',
    metaDescription: '{service} i {city}: skriftlig offert inom 24 timmar. Vi betjänar även {nearby}.',
    h1: '{service} i {city}',
    introLead: 'Kotityhjäksi betjänar {city} och hela {region}.',
    includedTitle: 'Vad ingår i tjänsten',
    areasTitle: 'Verksamhetsområde {city}',
    areasBody:
      '{service} går att utföra till exempel i områdena {neighborhoods}. Vi betjänar även närliggande kommuner: {nearby}.',
    pricingTitle: 'Vad påverkar priset',
    faqTitle: 'Vanliga frågor - {service} i {city}',
    faq: [
      {
        q: 'Hur snabbt får jag en offert i {city}?',
        a: 'Vi lämnar en skriftlig offert inom 24 timmar från kontakt, även i {city} och närområdena.',
      },
      {
        q: 'Betjänar ni även {nearbyFirst}?',
        a: 'Ja, utöver {city} betjänar vi även närliggande kommuner, som {nearby}. Eventuella transport- och andra kostnader ingår alltid i offerten som ges i förväg.',
      },
    ],
    testimonialsTitle: 'Våra kunders omdömen från {city}',
    formTitle: 'Begär offert - {service} i {city}',
    cityLinkLabel: 'Se alla våra tjänster i {city}',
    serviceLinkLabel: 'Se {service} i hela Finland',
  },

  notFound: {
    metaTitle: 'Sidan hittades inte | Kotityhjäksi',
    eyebrow: '404',
    h1: 'Den här sidan hittades inte',
    body: 'Länken kan ha upphört att gälla, eller så är adressen felstavad. Du kan gå till startsidan eller fortsätta via någon av länkarna nedan.',
    linkHome: 'Till startsidan',
    linkServices: 'Alla tjänster',
    linkBlog: 'Blogg',
    linkContact: 'Kontakta oss',
  },
};
