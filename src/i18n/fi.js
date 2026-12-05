// ---------------------------------------------------------------------------
// Finnish (fi) - AUTHORITATIVE SOURCE COPY.
// Swedish and English are native adaptations of this file, not translations
// of it word-for-word. See TRANSLATION_GLOSSARY.md for shared terminology.
// ---------------------------------------------------------------------------
export const fi = {
  lang: 'fi',
  htmlLang: 'fi',
  dir: 'ltr',

  meta: {
    siteName: 'Kotityhjäksi',
    defaultTitle: 'Kuolinpesän ja asunnon tyhjennys | Kotityhjäksi',
    defaultDescription:
      'Kuolinpesän, asunnon ja varaston tyhjennys sekä raivaussiivous koko Suomessa. Kiinteä kirjallinen tarjous 24 tunnissa – kuljetus ja kierrätys mukana.',
  },

  nav: {
    home: 'Etusivu',
    services: 'Tyhjennys',
    cleaning: 'Siivous',
    cities: 'Palvelualueet',
    professionals: 'Pesänhoitajille ja asianajajille',
    professionalsShort: 'Pesänhoitajille',
    professionalsGroup: 'Ammattilaisille',
    realEstateAgents: 'Kiinteistönvälittäjille',
    realEstateAgentsShort: 'Kiinteistönvälittäjille',
    contact: 'Ota yhteyttä',
    blog: 'Blogi',
    skipToContent: 'Siirry sisältöön',
    menuLabel: 'Päävalikko',
    menuToggle: 'Avaa valikko',
    menuTitle: 'Valikko',
    menuClose: 'Sulje valikko',
    viewAllServices: 'Katso kaikki tyhjennyspalvelut',
    viewAllCleaning: 'Katso kaikki siivouspalvelut',
    viewAllAreas: 'Katso kaikki palvelualueet',
    // Header mega-menu group labels for the two service pillars.
    clearingHomes: 'Kodit ja asunnot',
    clearingItems: 'Tavaroiden poisvienti',
    clearingBusiness: 'Yrityksille',
    cleaningReady: 'Asunto valmiiksi seuraavaan vaiheeseen',
    cleaningWithClearing: 'Tyhjennyksen yhteydessä',
    cleaningAfterClearing: 'Tyhjennyksen jälkeinen siivous',
    cleaningDeep: 'Raivaussiivous',
  },

  blog: {
    metaTitle: 'Blogi – vinkit tyhjennykseen ja muuttoon | Kotityhjäksi',
    metaDescription:
      'Vinkkejä ja oppaita kuolinpesän tyhjennykseen, muuttosiivoukseen ja vastuulliseen kierrätykseen. Käytännön apua vaikeaan hetkeen ja arjen muutoksiin.',
    h1: 'Blogi',
    intro:
      'Kokosimme tähän käytännön oppaita ja vinkkejä kuolinpesän tyhjennykseen, muuttoon, siivoukseen ja kierrätykseen - kirjoitettu niin, että asiat pysyvät selkeinä silloinkin, kun tilanne ei ole helppo.',
    allCategories: 'Kaikki artikkelit',
    readMore: 'Lue artikkeli',
    publishedOn: 'Julkaistu',
    author: 'Kirjoittaja',
    tableOfContents: 'Tässä artikkelissa',
    readingTime: '{min} min lukuaika',
    featuredLabel: 'Uusin artikkeli',
    allCategoriesFilter: 'Kaikki',
    noResults: 'Tässä kategoriassa ei ole vielä artikkeleita.',
    relatedPosts: 'Lue myös',
    relatedService: 'Liittyvä palvelu',
    ctaTitle: 'Tarvitsetko apua juuri nyt?',
    ctaBody: 'Pyydä ilmainen tarjous - vastaamme 24 tunnin sisällä.',
    ctaButton: 'Pyydä tarjous 24h',
    backToBlog: 'Takaisin blogiin',
    breadcrumbHome: 'Etusivu',
  },

  header: {
    ctaQuote: 'Pyydä tarjous',
    callLabel: 'Soita',
    languageLabel: 'Kieli',
    chooseCityLabel: 'Paikkakunta',
    chooseCityAriaLabel: 'Valitse palvelualueesi',
  },

  hero: {
    eyebrow: 'Koko Suomi · Kuolinpesät · Muutot',
    h1: 'Asunnon, varaston tai kuolinpesän nopea tyhjennys - tarjous 24 tunnissa',
    promise: 'Tarjous 24 tunnin sisällä',
    subtitle:
      'Autamme kuolinpesän tyhjennyksissä, muutoissa ja siivouksissa useilla paikkakunnilla Suomessa. Selkeä tarjous, sovittu aikataulu ja huolellinen jälki.',
    ctaQuote: 'Pyydä ilmainen tarjous',
    ctaQuoteToCity: 'Pyydä tarjous {city}',
    ctaCall: 'Soita: {phone}',
  },

  trustStats: {
    items: [
      { value: '✓', label: 'Palvelemme laajasti eri puolilla Suomea' },
      { value: '24h', label: 'sisällä kirjallinen tarjous' },
      { value: '✓', label: 'Vakuutettu toiminta' },
    ],
  },

  heroStarter: {
    title: 'Aloita tarjouspyyntö',
    city: 'Paikkakunta',
    cityPlaceholder: 'Valitse paikkakunta',
    timeline: 'Millä aikataululla?',
    timelineOptions: {
      asap: 'Mahdollisimman pian',
      weeks: 'Muutaman viikon sisällä',
      unsure: 'En ole vielä varma',
    },
    cta: 'Jatka tarjouspyyntöä',
  },

  comparisonTable: {
    title: 'Kun järjestät vaiheet erikseen',
    subtitle: 'vs. Kotityhjäksi',
    oldWayHeading: 'Useita yhteydenottoja',
    usHeading: 'Yksi sopimus',
    rows: [
      { oldWay: 'Tyhjennys, kuljetus ja siivous erikseen', us: 'Kaikki vaiheet yhdellä toimeksiannolla' },
      { oldWay: 'Asiakkaan pitää järjestää kuljetukset', us: 'Hoidamme sovitun poisviennin ja kuljetuksen' },
      { oldWay: 'Jäteasemajärjestelyt asiakkaan vastuulla', us: 'Kuljetus ja jätteenkäsittely mukana' },
      { oldWay: 'Asiakkaan pitää olla paikalla usein', us: 'Avainten nouto voidaan sopia' },
      { oldWay: 'Usean toimijan aikataulut yhteensovitettava', us: 'Nopea aloitus, parhaimmillaan seuraavana päivänä' },
    ],
  },

  objectionNote: {
    body: 'Mietitkö, paljonko tämä maksaa, tarvitseeko sinun olla paikalla, vai mitä tavaroille tapahtuu? Vastaamme yleisimpiin kysymyksiin {faqLink}.',
    linkText: 'usein kysytyissä kysymyksissä',
  },

  empathy: {
    title: 'Ymmärrämme, että tilanne voi olla vaikea',
    bodyFamily:
      'Autamme sinua vaikeana hetkenä - hoidamme läheisen kodin tyhjennyksen kunnioittavasti ja huolella, aikataulussasi.',
    bodyProfessional:
      'Toimimme myös luotettavana kumppanina pesänhoitajille ja asianajajille: kirjallinen tarjous nopeasti, selkeä lasku ja dokumentoitu kierrätys.',
  },

  // Homepage editorial feature - the "kuolinpesä deserves its own large
  // story, not just one card in the service grid" section (brief §17/§62).
  // See src/components/KuolinpesaFeature.astro.
  homeFeature: {
    eyebrow: 'Kuolinpesät',
    title: 'Kun kyseessä on kuolinpesä',
    body: 'Kuolinpesän tyhjennys voidaan hoitaa kokonaisuutena, vaikka osakkaat eivät olisi samalla paikkakunnalla. Sovimme avainten luovutuksen, työn rajauksen ja yhteydenpidon etukäteen.',
    points: [
      'Kirjallinen tarjous',
      'Arvoesineiden ja asiakirjojen erillinen käsittely',
      'Kierrätys ja jätteenkäsittely',
      'Loppusiivous tarvittaessa',
      'Onnistuu myös etänä',
    ],
    cta: 'Kuolinpesän tyhjennys',
    ctaSecondary: 'Palvelut pesänhoitajille',
  },

  // Homepage "hassle-free / one agreed quote" editorial section - links to
  // /kuolinpesan-tyhjennys-hinta instead of repeating its content. See
  // src/components/CompleteServiceFeature.astro.
  homeComplete: {
    eyebrow: 'Hinnoittelu',
    title: 'Yksi toimeksianto. Koko sovittu kokonaisuus.',
    body: 'Jokainen kohde on erilainen, joten emme käytä keinotekoisia vakiohintoja. Sovittuun tarjoukseen voidaan sisällyttää tyhjennys, lajittelu, kuljetus, kierrätys- ja jätteenkäsittelymaksut sekä tarvittaessa loppusiivous - asiakkaan ei tarvitse järjestää niitä erikseen.',
    breakdownItems: ['Tyhjennys', 'Lajittelu', 'Kuljetus', 'Kierrätys', 'Loppusiivous'],
    cta: 'Mistä hinta muodostuu?',
  },

  // Homepage dual B2B teaser - both /pesanhoitajille and
  // /kiinteistonvalittajille get real visibility, not just a footer link.
  // See src/components/ProfessionalsTeaser.astro.
  homePro: {
    eyebrow: 'Ammattilaisille',
    title: 'Pesänhoitajille ja kiinteistönvälittäjille',
    body: 'Kuolinpesien ja myytävien kohteiden käytännön järjestelyt yhdellä kumppanilla - kirjallinen tarjous, selkeä prosessi ja tarvittaessa etäjärjestelyt.',
    card1Title: 'Pesänhoitajille ja lakitoimistoille',
    card1Desc: 'Dokumentointi, selkeä laskutus ja tapauskohtaisesti jopa 90 päivän maksuaika.',
    card1Cta: 'Palvelut pesänhoitajille',
    card2Title: 'Kiinteistönvälittäjille',
    card2Desc: 'Kohde valmiiksi kuvausta, näyttöä tai luovutusta varten.',
    card2Cta: 'Kiinteistönvälittäjille',
  },

  process: {
    title: 'Näin se toimii',
    steps: [
      {
        title: 'Kerro kohteesta',
        desc: 'Kerro lyhyesti tilanteesta lomakkeella tai soittamalla. Vastaamme nopeasti.',
      },
      {
        title: 'Saat kirjallisen tarjouksen',
        desc: 'Teemme selkeän, kiinteän tarjouksen yhden arkipäivän sisällä.',
      },
      {
        title: 'Sovimme yksityiskohdat',
        desc: 'Sovimme aikataulun ja käytännön asiat sinulle sopivalla tavalla.',
      },
      {
        title: 'Hoidamme työn',
        desc: 'Teemme työn sovittuna päivänä ja jätämme kodin siistiksi.',
      },
    ],
  },

  services: {
    title: 'Palvelut',
    allServicesNote: 'Katso kaikki palvelut ja niiden sisältö tarkemmin omalta sivultaan.',
    situationTitle: 'Mitä tarvitset?',
    groups: {
      wholeProperty: { title: 'Kodit ja asunnot', desc: 'Kun kohteesta pitää tyhjentää kaikki.' },
      itemsOnly: { title: 'Tavaroiden poisvienti', desc: 'Kun tarvitset vain yksittäisten tavaroiden tai tilan tyhjennyksen.' },
      cleaning: { title: 'Siivous', desc: 'Kun asunto pitää saada luovutus- tai myyntikuntoon.' },
      business: { title: 'Yrityksille', desc: 'Toimitilat, varastot ja muut yritystilat.' },
    },
  },

  servicesPage: {
    metaTitle: 'Tyhjennys- ja siivouspalvelut | Kotityhjäksi',
    metaDescription:
      'Kaikki Kotityhjäksin palvelut yhdellä sivulla: kuolinpesän tyhjennys, muuttosiivous, asunnon ja varaston tyhjennys, huonekalujen poisvienti, loppusiivous ja yrityspalvelut. Tarjous 24 tunnin sisällä.',
    eyebrow: 'Palvelut',
    h1: 'Miten voimme auttaa?',
    intro:
      'Valitse tilanteeseesi sopiva palvelu. Voimme hoitaa koko kohteen tyhjennyksen tai auttaa yksittäisten tavaroiden, varaston, kierrätyksen tai loppusiivouksen kanssa.',
    ctaQuote: 'Pyydä tarjous',
    ctaPhotos: 'Lähetä kuvat kohteesta',

    needSelectorTitle: 'Mitä tarvitset?',
    needSelectorItems: [
      {
        title: 'Kuolinpesä',
        body: 'Läheisen koti tai asunto pitää tyhjentää.',
        cta: 'Kuolinpesän tyhjennys',
      },
      {
        title: 'Koko asunto tyhjäksi',
        body: 'Muutto, myynti tai muu tilanne.',
        cta: 'Asunnon tyhjennys',
      },
      {
        title: 'Asunto myyntiin',
        body: 'Kohde tyhjäksi ja tarvittaessa siistiksi ennen seuraavaa vaihetta.',
        cta: 'Asunto myyntikuntoon',
      },
      {
        title: 'Vain tavaraa pois',
        body: 'Sohva, sänky, kaapit tai muuta irtaimistoa.',
        cta: 'Huonekalujen poisvienti',
      },
      {
        title: 'Varasto tai kellari',
        body: 'Tila pitää saada tyhjäksi.',
        cta: 'Varaston tyhjennys',
      },
      {
        title: 'Siivous',
        body: 'Loppusiivous tai muuttosiivous.',
        cta: 'Siivouspalvelut',
      },
    ],

    primaryTitle: 'Kokonaispalvelut',
    secondaryTitle: 'Muita palveluita',

    chainTitle: 'Yksi toimeksianto. Sovittu kokonaisuus.',
    chainItems: ['Tyhjennys', 'Lajittelu', 'Kuljetus', 'Kierrätys / jätteenkäsittely', 'Tarvittaessa loppusiivous'],
    chainBody:
      'Sinun ei tarvitse järjestää jokaista vaihetta eri palveluntarjoajalta.',

    professionalsTitle: 'Ammattilaisille',
    professionalsBody:
      'Palvelemme pesänhoitajia, asianajajia ja kiinteistönvälittäjiä koko Suomessa.',

    finalCtaTitle: 'Etkö tiedä, mikä palvelu sopii tilanteeseesi?',
    finalCtaBody:
      'Lähetä muutama kuva tai kerro lyhyesti kohteesta. Autamme valitsemaan oikean kokonaisuuden.',
    finalCtaPrimary: 'Lähetä kuvat',
    finalCtaSecondary: 'Pyydä tarjous',
  },

  cleaningPage: {
    metaTitle: 'Loppusiivous ja muuttosiivous | Kotityhjäksi',
    metaDescription:
      'Siivouspalvelu asuntojen myyntiin, luovutukseen ja remontin jälkeen. Loppusiivous, muuttosiivous ja tyhjennyksen jälkeinen siivous. Tarjous 24 tunnissa.',
    eyebrow: 'Siivous',
    h1: 'Siivous, kun asunto pitää saada valmiiksi seuraavaan vaiheeseen',
    intro:
      'Tyhjennyksen yhteydessä tai erillisenä työnä hoidamme sovitun siivouksen esimerkiksi ennen asunnon myyntiä, luovutusta, remonttia tai uuden asukkaan muuttoa.',

    whenTitle: 'Milloin siivouspalvelua tarvitaan?',
    whenItems: [
      { title: 'Kuolinpesän tyhjennyksen jälkeen', desc: 'Asunto siistiksi myyntiä tai luovutusta varten.' },
      { title: 'Vuokralaisen poismuuton jälkeen', desc: 'Asunto luovutuskuntoon ennen uutta vuokralaista.' },
      { title: 'Ennen asunnon myyntiä', desc: 'Kohde siistiksi kuvausta ja näyttöä varten.' },
      { title: 'Ennen uuden vuokralaisen muuttoa', desc: 'Puhdas asunto odottamassa uutta asukasta.' },
      { title: 'Ennen luovutusta', desc: 'Myynti- tai vuokrasopimuksen mukainen loppusiivous.' },
      { title: 'Raivaustyhjennyksen jälkeen', desc: 'Perusteellinen siivous, kun tavarat on viety pois.' },
    ],

    servicesTitle: 'Siivouspalvelut',
    servicesIntro: 'Tarjoamme siivousta tilanteen mukaan - erillisenä tai osana kokonaistyhjennystä.',
    servicesItems: [
      {
        key: 'final-cleaning',
        title: 'Loppusiivous',
        desc: 'Perusteellinen puhdistus myyntiin, luovutukseen tai remontin jälkeen.',
      },
      {
        key: 'move-out-cleaning',
        title: 'Muuttosiivous',
        desc: 'Vuokra-asunto luovutuskuntoon ajallaan.',
      },
      {
        key: 'after-clearing',
        title: 'Tyhjennyksen jälkeinen siivous',
        desc: 'Kun tavarat on viety pois, asunto siivotaan seuraavaa vaihetta varten.',
      },
      {
        key: 'deep-clearing',
        title: 'Raivaussiivous',
        desc: 'Vaativampi siivous, kun tilassa on paljon jälkeenjäänyttä likaa, pölyä tai roskaa.',
      },
    ],

    combinedTitle: 'Tyhjäksi ja puhtaaksi samalla toimeksiannolla',
    combinedBody:
      'Kun asunto tai muu tila pitää saada tyhjäksi, voimme sopia samalla myös tarvittavasta loppu- tai raivaussiivouksesta. Sinun ei tarvitse järjestää tyhjennystä ja siivousta eri palveluntarjoajilta.',

    processTitle: 'Näin se toimii',
    processSteps: [
      { title: 'Kerro kohteesta', desc: 'Kerro lyhyesti tilanteesta ja toiveista.' },
      { title: 'Saat tarjouksen', desc: 'Sovittu siivous tai tyhjennys + siivous kirjallisena tarjouksena.' },
      { title: 'Sovitaan aikataulu', desc: 'Aikataulu räätälöidään tilanteesi mukaan.' },
      { title: 'Asunto valmiiksi', desc: 'Siivouksen jälkeen tila on valmis seuraavaan vaiheeseen.' },
    ],

    areasTitle: 'Palvelemme koko Suomea',
    areasBody:
      'Siivouspalvelu on saatavilla samoilla alueilla kuin tyhjennyspalvelumme. Tarkista omasi Palvelualueet-sivulta.',
    areasCta: 'Katso palvelualueet',

    faqTitle: 'Usein kysyttyä siivouksesta',
    faq: [
      {
        q: 'Sisältyykö siivous automaattisesti tyhjennykseen?',
        a: 'Ei. Siivous sovitaan erikseen ja sisällytetään tarjoukseen tarpeen mukaan.',
      },
      {
        q: 'Voiko tilata vain siivouksen ilman tyhjennystä?',
        a: 'Kyllä. Siivouksen voi tilata itsenäisenä palveluna, kun tila on jo tyhjä.',
      },
      {
        q: 'Mitä eroa on loppusiivouksella ja muuttosiivouksella?',
        a: 'Muuttosiivous on suunnattu vuokra-asunnon luovutukseen. Loppusiivous sopii myös myyntiä, remonttia ja muita tilanteita varten.',
      },
      {
        q: 'Kuinka nopeasti siivous saadaan tehtyä?',
        a: 'Aikataulu sovitaan tilanteen mukaan. Tarjouksen saat yleensä vuorokauden sisällä.',
      },
    ],

    finalCtaTitle: 'Tarvitsetko siivousta tai tyhjennystä ja siivousta?',
    finalCtaBody:
      'Kerro kohteesta ja toiveistasi, niin ehdotamme oikeaa kokonaisuutta ja kiinteää tarjousta.',
    finalCtaPrimary: 'Pyydä tarjous',
    finalCtaSecondary: 'Katso palvelualueet',
  },

  whyUs: {
    title: 'Miksi valita Kotityhjäksi',
    points: [
      {
        title: 'Renovim Oy, Y-tunnus {businessId}',
        desc: 'Rekisteröity suomalainen yritys, ei harmaata taloutta.',
      },
      {
        title: 'Vakuutettu toiminta',
        desc: 'Työmme on vakuutettu, joten voit luottaa siihen huoletta.',
      },
      {
        title: 'Vastuullinen kierrätys',
        desc: 'Kierrätämme ja ohjaamme uudelleenkäyttöön soveltuvia tavaroita mahdollisuuksien mukaan. Loput toimitetaan asianmukaiseen jätehuoltoon.',
      },
      {
        title: 'Palvelemme koko Suomea',
        desc: 'Teemme tyhjennyksiä ja siivouksia useilla paikkakunnilla ympäri Suomen.',
      },
    ],
  },

  areasPage: {
    metaTitle: 'Palvelualueet | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi palvelee useilla paikkakunnilla ympäri Suomen. Tarkista kaupunki tai postinumero, katso palvelut ja pyydä tarjous.',
    eyebrow: 'Palvelualueet',
    h1: 'Tyhjennyspalvelu lähelläsi',
    intro:
      'Valitse paikkakunta tai tarkista postinumerolla, palvelemmeko alueellasi.',

    searchTitle: 'Missä tarvitset palvelua?',
    searchLabel: 'Kaupunki tai postinumero',
    searchPlaceholder: 'esim. Tampere tai 33100',
    searchButton: 'Tarkista',
    searchInvalid: 'Anna kelvollinen kaupungin nimi tai 5-numeroinen postinumero.',
    searchMatchPrefix: '✓ Palvelemme ',
    searchMatchSuffix: ' ja lähialueilla.',
    searchNoMatch: 'Emme tunnistaneet aluetta suoraan. Ota yhteyttä, niin tarkistamme saatavuuden alueellesi.',
    searchContactCta: 'Kysy palvelusta',

    topCitiesTitle: 'Suurimmat palvelualueet',
    regionsTitle: 'Palvelualueet maakunnittain',

    promiseTitle: 'Sama selkeä palvelu paikkakunnasta riippumatta',
    promiseFeatures: [
      'Kirjallinen tarjous',
      'Sovittu kokonaisuus',
      'Tyhjennys ja kuljetus',
      'Kierrätys / jätteenkäsittely',
      'Loppusiivous tarvittaessa',
    ],

    finalCtaTitle: 'Etkö löytänyt omaa aluettasi?',
    finalCtaBody:
      'Ota yhteyttä ja kerro, missä tarvitset apua. Tarkistamme mielellämme, voimmme palvella alueellasi.',
    finalCtaPrimary: 'Pyydä tarjous',
    finalCtaSecondary: 'Soita meille',
  },

  areas: {
    title: 'Keskeisiä palvelualueitamme',
    subtitle: 'Palvelemme myös monilla muilla paikkakunnilla. Tarkista saatavuus postinumerolla tai pyydä tarjous.',
    viewCity: 'Katso {city}',
    serviceEyebrow: 'Palvelumme',
    serviceHeadline:
      'Saat meiltä kokonaisvaltaisen palvelun tilan tyhjennyksestä tavaroiden lajitteluun, kierrätykseen ja tarvittaessa loppusiivoukseen.',
    features: [
      {
        title: 'Aikaa ja mielenrauhaa',
        desc: 'Vapautamme aikaanne ja vähennämme stressiä - hoidamme irtaimiston poiston, lajittelun ja tarvittaessa siivouksen yhdellä sopimuksella.',
      },
      {
        title: 'Asiantuntevaa apua',
        desc: 'Käymme jokaisen kohteen huolellisesti läpi, olipa kyse henkilökohtaisista esineistä tai suurista huonekaluista.',
      },
      {
        title: 'Reilua hinnoittelua',
        desc: 'Ei yllätyksiä eikä piilokuluja. Saatte aina kiinteän tarjouksen etukäteen, ennen kuin sitoudutte mihinkään.',
      },
    ],
  },

  testimonials: {
    title: 'Asiakkaiden kokemuksia',
    // Used on a city page instead of the city-specific testimonialsTitle
    // when there aren't enough genuinely local reviews to back that claim
    // up (see Testimonials.astro's MIN_LOCAL threshold) - explicitly says
    // "around Finland" so it never implies these are local when they're
    // not.
    nationalFallbackTitle: 'Asiakkaidemme kokemuksia ympäri Suomen',
    seeMore: 'Lisää asiakkaiden kokemuksia',
    items: [
      {
        quote:
          'Isäni kodin tyhjennys hoitui kunnioittavasti ja ilman kiirettä. Sain tarjouksen jo seuraavana päivänä.',
        name: 'Anja',
        context: 'Helsinki',
        rating: 5,
      },
      {
        quote:
          'Pesänhoitajana arvostan sitä, että lasku ja aikataulu olivat selvät heti alusta. Suosittelen kollegoille.',
        name: 'Markku',
        context: 'asianajaja',
        rating: 5,
      },
      {
        quote:
          'Muuttosiivous oli huolellinen ja asunto luovutuskunnossa ajallaan. Kiitos avusta raskaana aikana.',
        name: 'Liisa',
        context: 'Tampere',
        rating: 5,
      },
      {
        quote: 'Kellarikomero oli täynnä vuosikymmenten tavaraa. Nyt se on tyhjä ja siisti, yhdessä päivässä.',
        name: 'Pekka',
        context: 'Espoo',
        rating: 5,
      },
      {
        quote:
          'Tilasin loppusiivouksen ennen asunnon myyntiä. Välittäjä kehui jälkeä, ja asunto meni nopeasti kaupaksi.',
        name: 'Sari',
        context: 'Turku',
        rating: 5,
      },
      {
        quote: 'Yksi vanha sohva piti saada pois, eikä mikään muuttofirma huolinut niin pientä keikkaa. Nämä ottivat.',
        name: 'Jussi',
        context: 'Oulu',
        rating: 5,
      },
      {
        quote:
          'Isäntäni jäi hoivakotiin ja asunto piti tyhjentää nopealla aikataululla. Homma hoitui viikossa alusta loppuun.',
        name: 'Minna',
        context: 'Vantaa',
        rating: 5,
      },
      {
        quote: 'Isännöitsijänä tilaan taloyhtiön kellaritalkoot heiltä joka vuosi. Aina samalla laadulla ja aikataulussa.',
        name: 'Antti',
        context: 'isännöitsijä',
        rating: 5,
      },
      {
        quote: 'Arvoesineet ja paperit käytiin läpi ennen muuta tavaraa, aivan kuten oli sovittu. Se toi rauhan.',
        name: 'Riitta',
        context: 'Jyväskylä',
        rating: 5,
      },
      {
        quote: 'Nopea nouto, reilu hinta. Ei tarvinnut selittää mitään kahdesti.',
        name: 'Timo',
        context: 'Lahti',
        rating: 5,
      },
      {
        quote:
          'Muutimme kiireellä toiselle paikkakunnalle. Siivous oli valmiina juuri silloin kun avaimet piti luovuttaa.',
        name: 'Hanna',
        context: 'Kuopio',
        rating: 5,
      },
      {
        quote: 'Vanhempieni ullakko oli täynnä laatikoita, joita kukaan ei ollut avannut vuosiin. Nyt tila on käytössä.',
        name: 'Olli',
        context: 'Pori',
        rating: 5,
      },
      {
        quote:
          'Teen paljon yhteistyötä eri palveluntarjoajien kanssa, ja tämä on ollut yksi luotettavimmista. Aikataulut pitävät.',
        name: 'Kaisa',
        context: 'pesänhoitaja',
        rating: 5,
      },
      {
        quote: 'Soitin yhdestä sohvasta, ja he tulivat samalla viikolla. Ei mitään ylimääräistä säätöä.',
        name: 'Ville',
        context: 'Raisio',
        rating: 5,
      },
      {
        quote: 'Remontin jälkeinen pöly oli joka raosta. Loppusiivouksen jälkeen asunto tuoksui ihan uudelta.',
        name: 'Elina',
        context: 'Nokia',
        rating: 5,
      },
      {
        quote: 'Tyhjensimme vanhan toimitilan yrityksen puolesta. Lasku meni suoraan yritykselle, kuten oli sovittu.',
        name: 'Matti',
        context: 'Kangasala',
        rating: 5,
      },
    ],
  },

  form: {
    title: 'Pyydä tarjous',
    subtitle: 'Täytä lomake, niin olemme yhteydessä 24 tunnin sisällä.',
    name: 'Nimi',
    phone: 'Puhelinnumero',
    email: 'Sähköposti',
    city: 'Paikkakunta',
    cityPlaceholder: 'Valitse paikkakunta',
    service: 'Palvelu',
    servicePlaceholder: 'Valitse palvelu',
    serviceOther: 'Muu / en ole varma',
    timeline: 'Millä aikataululla? (valinnainen)',
    timelinePlaceholder: 'Valitse, jos tiedät jo',
    message: 'Kerro lyhyesti tilanteesta',
    messagePlaceholder: 'Esim. asunnon koko, aikataulutoive tai muu tärkeä tieto',
    submit: 'Lähetä tarjouspyyntö',
    submitting: 'Lähetetään…',
    reassurance: ['Ei sitoumuksia', 'Vastaus 24 tunnin sisällä', 'Tietosi käsitellään turvallisesti'],
    privacyNote: 'Tietosi käsitellään luottamuksellisesti. Lue {privacyLink}.',
    privacyLinkText: 'tietosuojaseloste',
    successTitle: 'Kiitos yhteydenotostasi!',
    successBody: 'Olemme sinuun yhteydessä 24 tunnin sisällä.',
    errorTitle: 'Jotain meni pieleen',
    errorBody: 'Yritä hetken kuluttua uudelleen tai soita meille suoraan: {phone}.',
    errorRequired: 'Täytä tämä kenttä.',
    errorEmail: 'Tarkista sähköpostiosoite.',
    errorPhone: 'Tarkista puhelinnumero.',
    honeypotLabel: 'Jätä tämä kenttä tyhjäksi',
  },

  footer: {
    company: 'Kotityhjäksi · Renovim Oy',
    businessId: 'Y-tunnus',
    tagline: 'Kodin tyhjennys ja siivous kunnioittavasti eri puolilla Suomea.',
    contact: 'Yhteystiedot',
    links: 'Linkit',
    legal: 'Tietosuoja ja ehdot',
    privacy: 'Tietosuojaseloste',
    cookies: 'Evästekäytäntö',
    rights: 'Kaikki oikeudet pidätetään.',
  },

  professionals: {
    metaTitle: 'Kuolinpesän tyhjennys pesänhoitajille ja lakitoimistoille',
    metaDescription:
      'Kuolinpesien tyhjennys pesänhoitajille ja lakitoimistoille: kirjallinen tarjous, dokumentointi, etäjärjestelyt ja jopa 90 päivän maksuaika.',
    eyebrow: 'Pesänhoitajille ja lakitoimistoille',
    h1: 'Kuolinpesien tyhjennyspalvelu pesänhoitajille ja lakitoimistoille',
    intro:
      'Yksi kumppani tyhjennykseen, dokumentointiin, kierrätykseen ja asunnon luovutus- tai myyntikuntoon saattamiseen.',
    audience:
      'Palvelemme pesänselvittäjiä, pesänjakajia, asianajotoimistoja, testamentin toimeenpanijoita ja kuolinpesien osakkaita eri puolilla Suomea.',
    problem:
      'Kuolinpesän tyhjennys on usein vain yksi osa laajempaa kokonaisuutta. Asunto voidaan joutua saattamaan nopeasti myyntikuntoon, osakkaita voi olla useita ja eri paikkakunnilla, samalla kun kustannukset ja tavaroiden käsittely täytyy pystyä dokumentoimaan selkeästi.',
    ctaQuote: 'Pyydä kirjallinen tarjous',
    ctaPartnership: 'Kysy yhteistyömallista',

    // Four compact benefit cards right under the hero.
    trustCards: [
      { title: 'Tarjous nopeasti', desc: 'Kirjallinen ja eritelty tarjous.', icon: 'document-check' },
      { title: 'Jopa 90 pv maksuaikaa', desc: 'Sovitaan tapauskohtaisesti.', icon: 'calendar-check' },
      { title: 'Dokumentoitu työ', desc: 'Yhteenveto ja kuvallinen dokumentointi tarvittaessa.', icon: 'shield-check' },
      { title: 'Etänä hoidettavissa', desc: 'Osakkaiden ei tarvitse välttämättä olla paikalla.', icon: 'map-pin' },
    ],

    whyTitle: 'Miksi pesänhoitajat ja lakitoimistot käyttävät Kotityhjäksiä?',
    whyPoints: [
      {
        title: 'Kirjallinen tarjous',
        desc: 'Työn laajuus ja kustannukset sovitaan kirjallisesti ennen työn aloittamista, valmiina liitettäväksi pesän asiakirjoihin.',
      },
      {
        title: 'Selkeä laskutus',
        desc: 'Lasku voidaan osoittaa sovitun mukaisesti suoraan kuolinpesälle tai toimeksiantavalle taholle, eritellyin kustannuksin.',
      },
      {
        title: 'Joustava maksuaika',
        desc: 'Kuolinpesälle voidaan tapauskohtaisesti sopia pidempi maksuaika, enintään 90 päivää - ks. tarkemmin alla.',
      },
      {
        title: 'Dokumentointi',
        desc: 'Työn eteneminen ja lopputulos voidaan tarvittaessa dokumentoida sovitulla tavalla, esimerkiksi kuvin.',
      },
      {
        title: 'Etänä hoidettava toimeksianto',
        desc: 'Osakkaiden, pesänhoitajan tai asianajajan ei tarvitse välttämättä olla itse paikalla - avainten luovutus ja yhteydenpito voidaan sopia etänä.',
      },
      {
        title: 'Yksi yhteyshenkilö',
        desc: 'Viestintä voi kulkea pesänhoitajan tai asianajotoimiston kautta, tai sovittaessa suoraan osakkaiden kanssa.',
      },
    ],

    // Section 2 / 28: the 90-day payment term. Wording deliberately stays
    // within the brief's exact safety boundaries - "voimme sopia",
    // "tapauskohtaisesti", "enintään 90 päivää", always agreed in writing
    // before work starts. Never call it credit, financing, or a loan;
    // never say payment depends on the property being sold; never imply
    // automatic approval or that every estate qualifies.
    paymentTerm: {
      title: 'Joustava maksuaika kuolinpesille, jopa 90 päivää',
      body: 'Ymmärrämme, että kuolinpesän varat eivät aina ole heti käytettävissä, vaikka asunto pitäisi tyhjentää nopeasti esimerkiksi myyntiä tai luovutusta varten.',
      body2:
        'Siksi voimme sopia kuolinpesälle tapauskohtaisesti pidemmän maksuajan, enintään 90 päivää työn valmistumisesta.',
      body3:
        'Näin tyhjennystä ja asunnon myyntiin valmistelua ei tarvitse välttämättä siirtää vain siksi, että pesän varojen vapautuminen vie aikaa.',
      note: 'Pidennetystä maksuajasta sovitaan aina kirjallisesti ennen työn aloittamista.',
    },

    scopeTitle: 'Kuolinpesä voidaan hoitaa yhdellä toimeksiannolla',
    scopeIntro: 'Toimeksiannon laajuudesta sovitaan aina tapauskohtaisesti - kaikki kohdat eivät sisälly automaattisesti jokaiseen toimeksiantoon.',
    scopeItems: [
      { title: 'Kuolinpesän tyhjennys', desc: 'Irtaimiston lajittelu, kantaminen ja poisvienti.' },
      {
        title: 'Tärkeiden asiakirjojen ja arvoesineiden erottelu',
        desc: 'Sovitut tavarat jätetään koskematta tai erotellaan myöhempää käsittelyä varten.',
      },
      {
        title: 'Kierrätys ja jätehuolto',
        desc: 'Käyttökelpoiset tavarat ja materiaalit ohjataan mahdollisuuksien mukaan uudelleenkäyttöön tai kierrätykseen, ja jätteet asianmukaiseen jätehuoltoon.',
      },
      { title: 'Loppusiivous', desc: 'Tarvittaessa asunto siivotaan luovutus- tai myyntikuntoon.' },
      { title: 'Dokumentointi', desc: 'Kohde ja työn lopputulos voidaan tarvittaessa dokumentoida kuvilla.' },
    ],

    saleProcessTitle: 'Kun asunto pitää saada nopeasti myyntiin',
    saleProcessSteps: [
      'Kohteen tiedot tai kuvat toimitetaan Kotityhjäksille',
      'Kirjallinen tarjous toimitetaan',
      'Avainten luovutus ja työn rajaus sovitaan',
      'Säilytettävät tavarat tunnistetaan',
      'Tyhjennys, lajittelu ja poisvienti tehdään',
      'Tarvittaessa tehdään loppusiivous',
      'Sovittu dokumentaatio toimitetaan',
      'Kohde voidaan siirtää seuraavaan vaiheeseen, esimerkiksi välittäjälle',
    ],

    remoteTitle: 'Ettekö itse ole samalla paikkakunnalla?',
    remoteBody:
      'Ei haittaa. Kuolinpesän tyhjennys voidaan sopia myös silloin, kun pesänhoitaja, asianajaja tai osakkaat asuvat toisella paikkakunnalla tai ulkomailla.',
    remoteBody2:
      'Avainten luovutus, työn rajaus ja yhteydenpito voidaan sopia etänä. Tarvittaessa työn etenemistä ja lopputulosta voidaan dokumentoida kuvilla.',
    remoteCta: 'Pyydä tarjous etänä hoidettavaan kohteeseen',

    cooperationTitle: 'Hoidatteko useita kuolinpesiä?',
    cooperationBody:
      'Jos toimistonne tai organisaationne hoitaa säännöllisesti kuolinpesiä, voimme sopia yhtenäisestä yhteistyömallista.',
    cooperationBody2:
      'Tavoitteena on vähentää jokaisen uuden toimeksiannon hallinnollista työtä ja käyttää samaa sovittua toimintatapaa tarjouspyyntöihin, yhteydenpitoon, dokumentointiin ja laskutukseen.',
    cooperationBenefits: [
      'Yksi yhteydenottokanava',
      'Yhtenäinen tarjousprosessi',
      'Yhdenmukainen dokumentointi',
      'Sovittu laskutuskäytäntö',
      'Sovitut toimintatavat',
      'Kattavuus useilla paikkakunnilla saatavuuden mukaan',
    ],
    cooperationCta: 'Kysy yhteistyömallista',

    // Section 10: two simple customer paths.
    dualCta: {
      single: { title: 'Yksittäinen kuolinpesä', cta: 'Pyydä tarjous' },
      firm: { title: 'Lakitoimisto tai useita toimeksiantoja', cta: 'Kysy yhteistyömallista' },
    },

    processDiagram: [
      'Yhteydenotto',
      'Tarjous',
      'Ohjeistus ja avaimet',
      'Tyhjennys',
      'Dokumentointi / siivous',
      'Laskutus',
    ],

    // Compact fact panel on the hero's right side - every value here is
    // pulled from copy that already exists elsewhere on the page (24 h from
    // the FAQ/ctaBody, 90 days from paymentTerm, "etänä" from trustCards),
    // so this is a restructuring of existing claims, not a new one.
    heroPanel: {
      scopeLabel: 'Toimeksianto',
      offerLabel: 'Tarjous',
      offerValue: '24 h',
      paymentLabel: 'Maksuaika',
      paymentValue: 'Jopa 90 päivää',
      remoteLabel: 'Toimeksianto voidaan hoitaa',
      remoteValue: 'Etänä',
      daysUnit: 'päivää maksuaikaa',
    },

    ctaTitle: 'Pyydä tarjous pesänhoitoon',
    ctaBody: 'Kerro pesän osoite ja arvioitu laajuus, niin saatte kirjallisen tarjouksen 24 tunnin sisällä.',

    finalCtaTitle: 'Tarvitsetteko luotettavan kumppanin kuolinpesän tyhjennykseen?',
    finalCtaBody:
      'Lähettäkää kohteen perustiedot, paikkakunta ja mahdollisuuksien mukaan muutama kuva. Saatte kirjallisen tarjouksen ja ehdotuksen työn toteutuksesta.',

    faq: [
      {
        q: 'Voiko laskun osoittaa suoraan kuolinpesälle?',
        a: 'Laskutus sovitaan toimeksiannon yhteydessä. Lasku voidaan osoittaa sovitun mukaisesti kuolinpesälle tai muulle toimeksiantavalle taholle.',
      },
      {
        q: 'Voiko kuolinpesälle saada pidemmän maksuajan?',
        a: 'Kyllä. Voimme sopia tapauskohtaisesti enintään 90 päivän maksuajasta työn valmistumisesta. Pidennetystä maksuajasta sovitaan aina kirjallisesti ennen työn aloittamista.',
      },
      {
        q: 'Miten aikataulu sovitetaan perunkirjoituksen ja muiden määräaikojen kanssa?',
        a: 'Kerromme aina, kuinka nopeasti tyhjennys voidaan toteuttaa, ja sovimme ajankohdan niin, että se sopii perunkirjoitukseen ja muihin pesän aikatauluihin. Kirjallinen tarjous annetaan 24 tunnin sisällä.',
      },
      {
        q: 'Pitääkö osakkaiden olla paikalla?',
        a: 'Ei välttämättä. Avainten luovutus, työn rajaus ja yhteydenpito voidaan sopia etänä, myös silloin kun osakkaat asuvat toisella paikkakunnalla tai ulkomailla.',
      },
      {
        q: 'Mitä tapahtuu, jos löydätte tärkeitä asiakirjoja tai arvoesineitä?',
        a: 'Sovitut tavarat, kuten tärkeät asiakirjat ja arvoesineet, jätetään koskematta tai erotellaan myöhempää käsittelyä varten sovitun ohjeistuksen mukaisesti.',
      },
      {
        q: 'Voitteko dokumentoida työn?',
        a: 'Kyllä, kohde ja työn lopputulos voidaan tarvittaessa dokumentoida sovitulla tavalla, esimerkiksi kuvin.',
      },
      {
        q: 'Voitteko tehdä loppusiivouksen?',
        a: 'Kyllä, tarvittaessa asunto siivotaan luovutus- tai myyntikuntoon osana toimeksiantoa.',
      },
      {
        q: 'Voitteko olla yhteydessä suoraan osakkaisiin?',
        a: 'Voitte valita, hoidammeko yhteydenpidon suoraan osakkaiden kanssa vai kulkeeko kaikki pesänhoitajan tai asianajotoimiston kautta.',
      },
      {
        q: 'Palveletteko lakitoimistoja jatkuvana kumppanina?',
        a: 'Kyllä. Jos toimistonne hoitaa säännöllisesti kuolinpesiä, voimme sopia yhtenäisestä yhteistyömallista tarjouspyyntöihin, dokumentointiin ja laskutukseen.',
      },
    ],

    // Extra quote-form fields shown only on this page (see
    // FooterContactForm.astro's `professionalContext` prop).
    form: {
      intentQuestion: 'Miten voimme auttaa?',
      clientType: {
        label: 'Toimeksiantaja',
        placeholder: 'Valitse',
        options: [
          { value: 'heir', label: 'Kuolinpesän osakas' },
          { value: 'law-firm', label: 'Lakitoimisto' },
          { value: 'estate-administrator', label: 'Pesänselvittäjä / pesänjakaja' },
          { value: 'executor', label: 'Testamentin toimeenpanija' },
          { value: 'real-estate-agent', label: 'Kiinteistönvälittäjä' },
          { value: 'other', label: 'Muu' },
        ],
      },
      organisation: { label: 'Organisaatio / lakitoimisto (jos kyseessä)' },
      paymentInterest: {
        label: 'Tarvitaanko pidennettyä maksuaikaa?',
        options: [
          { value: 'no', label: 'Ei' },
          { value: 'maybe', label: 'Mahdollisesti' },
          { value: 'yes', label: 'Kyllä, haluamme keskustella asiasta' },
        ],
        note: 'Pidennetystä maksuajasta sovitaan tapauskohtaisesti ja kirjallisesti ennen työn aloittamista.',
      },
    },
  },

  // /kuolinpesan-tyhjennys-hinta - the canonical page for "kuolinpesän
  // tyhjennys hinta" search intent. Explains what shapes the agreed quote
  // without publishing fixed/fake euro figures (see docs/DOMAIN_MIGRATION.md
  // and the brief: no arbitrary price ranges, no fake calculator). The
  // existing blog post kuolinpesan-tyhjennyksen-hinta.md stays published
  // (real SEO value, different angle) but now links here as the
  // authoritative answer rather than competing for the same query.
  pricingGuide: {
    metaTitle: 'Kuolinpesän tyhjennys hinta | Mistä kokonaishinta muodostuu? | Kotityhjäksi',
    metaDescription:
      'Katso, mistä kuolinpesän tyhjennyksen hinta muodostuu. Saat selkeän kirjallisen tarjouksen, jossa sovittu työ, kuljetus, kierrätys ja muut kulut huomioidaan etukäteen.',
    eyebrow: 'Hinnoittelu',
    h1: 'Mitä kuolinpesän tyhjennys maksaa?',
    intro:
      'Jokainen kohde on erilainen, joten emme käytä keinotekoisia vakiohintoja. Tällä sivulla kerromme, mistä hinta muodostuu ja miten saatte selkeän, kilpailukykyisen tarjouksen ennen työn aloittamista.',
    ctaQuote: 'Pyydä kirjallinen tarjous',
    ctaPhoto: 'Lähetä kuvat kohteesta',
    footerLinkLabel: 'Kuolinpesän tyhjennys hinta',

    whyTitle: 'Miksi emme julkaise kiinteitä hintoja?',
    whyBody1:
      'Hintaan vaikuttavat asunnon koko, tavaramäärä, kerros ja hissin puuttuminen, tarvittavan lajittelun laajuus sekä se, tarvitaanko myös loppusiivousta. Kaksi näennäisesti samankokoista kohdetta voi vaatia hyvin erilaisen määrän työtä.',
    whyBody2:
      'Siksi emme julkaise verkkosivulla arvioita, jotka osoittautuisivat harhaanjohtaviksi useimmille kohteille. Sen sijaan annamme jokaiselle kohteelle oman, kirjallisen tarjouksen sovitusta kokonaisuudesta.',

    breakdownTitle: 'Mistä sovittu kokonaistarjous muodostuu?',
    breakdownIntro: 'Tarjoukseen voidaan sisällyttää kohteen tarpeen mukaan:',
    breakdownItems: [
      'Tyhjennystyö',
      'Lajittelu',
      'Kantaminen',
      'Kuljetus',
      'Kierrätys ja jätteenkäsittely',
      'Sovitut lisäpalvelut, esimerkiksi loppusiivous',
    ],
    breakdownResult: 'Sovittu kokonaistarjous',

    factorsTitle: 'Mikä vaikuttaa hintaan?',
    factors: [
      { title: 'Asunnon koko ja tavaramäärä', desc: 'Neliöt ja tavaran määrä ratkaisevat eniten työn keston.' },
      { title: 'Kerros ja hissi', desc: 'Hissitön kerrostalo tai ahdas porraskäytävä lisää kantamiseen kuluvaa aikaa.' },
      { title: 'Tarvittava lajittelu', desc: 'Säilytettävien, myytävien ja kierrätettävien tavaroiden erottelu vie enemmän aikaa kuin suora poisvienti.' },
      { title: 'Loppusiivous', desc: 'Jos kohde pitää saada myynti- tai luovutuskuntoon, siivous sovitaan osaksi samaa tarjousta.' },
      { title: 'Aikataulu', desc: 'Hyvin kiireellinen aikataulu voi vaikuttaa työn järjestelyyn.' },
    ],

    recyclingTitle: 'Kierrätys- ja jätteenkäsittelykulut osana tarjousta',
    recyclingBody1:
      'Tarjouksessa huomioidaan sovitun työn lisäksi kohteeseen liittyvät kuljetus-, kierrätys- ja jätteenkäsittelykulut mahdollisimman selkeästi etukäteen.',
    recyclingBody2:
      'Teidän ei tarvitse itse selvittää Sortti-aseman, jäteaseman tai muun vastaanottopisteen maksuja ja kuljetusjärjestelyjä - ne sisältyvät sovittuun kokonaisuuteen.',

    processTitle: 'Miten tarjous tehdään?',
    processSteps: [
      'Kerrotte kohteesta lyhyesti',
      'Saatte kirjallisen tarjouksen 24 tunnin sisällä',
      'Sovimme aikataulun',
      'Työ tehdään sovitun tarjouksen mukaisesti',
    ],

    photoTitle: 'Kuvat nopeuttavat tarjousta',
    photoBody:
      'Muutama kuva ja kohteen perustiedot auttavat arvioimaan työn laajuuden nopeasti ja tarkasti - usein jo ennen kuin olemme käyneet paikan päällä.',

    competitiveTitle: 'Selkeä ja kilpailukykyinen tarjous - ei halvin hinta -lupausta',
    competitiveBody:
      'Emme lupaa olevamme markkinoiden halvin. Lupaamme selkeän ja kilpailukykyisen tarjouksen sovitusta kokonaisuudesta, jonka näette kirjallisena ennen kuin sitoudutte mihinkään.',

    paymentTermNote: 'Kuolinpesille voimme tapauskohtaisesti sopia myös pidennetystä maksuajasta.',
    paymentTermLink: 'Katso lisää pesänhoitajille suunnatulta sivultamme',

    faq: [
      {
        q: 'Miksette kerro edes suuntaa-antavaa hintaa?',
        a: 'Kuolinpesien koko ja tavaramäärä vaihtelevat niin paljon, että yksi suuntaa-antava hinta johtaisi useimpia asiakkaita harhaan. Kerromme mieluummin tarkasti, mistä hinta muodostuu, ja annamme sen jälkeen kiinteän tarjouksen juuri teidän kohteestanne.',
      },
      {
        q: 'Voinko saada tarjouksen ilman käyntiä paikan päällä?',
        a: 'Usein kyllä. Kohteen tiedot ja muutama kuva riittävät monessa tapauksessa kirjallisen tarjouksen tekemiseen. Erityisen laajoissa tai poikkeuksellisissa kohteissa voimme ehdottaa lyhyttä katselmusta.',
      },
      {
        q: 'Sisältyykö loppusiivous hintaan?',
        a: 'Loppusiivous ei sisälly automaattisesti jokaiseen toimeksiantoon, mutta se voidaan sisällyttää tarjoukseen tarpeen mukaan - kertokaa vain, että kohde pitää saada myynti- tai luovutuskuntoon.',
      },
      {
        q: 'Voiko hinta muuttua kesken työn?',
        a: 'Sovittu tarjous kattaa etukäteen sovitun kokonaisuuden. Jos työn aikana ilmenee jotain merkittävästi tarjouksesta poikkeavaa, sovimme siitä aina kanssanne ennen kuin jatkamme.',
      },
      {
        q: 'Voiko kuolinpesälle saada pidemmän maksuajan?',
        a: 'Kyllä, kuolinpesille voimme tapauskohtaisesti sopia pidennetystä maksuajasta, enintään 90 päivää - aina kirjallisesti ennen työn aloittamista.',
      },
    ],
  },

  // /kiinteistonvalittajille - a distinct B2B register from /pesanhoitajille:
  // this audience is preparing a property for sale (photography, viewings,
  // handover), not administering an estate. Reuses the same premium
  // editorial component system (src/components/professionals/) with its own
  // copy - see src/components/pages/RealEstateAgentsPage.astro.
  realEstateAgents: {
    metaTitle: 'Tyhjennys ennen asunnon myyntiä – välittäjille | Kotityhjäksi',
    metaDescription:
      'Asunto valmiiksi kuvausta, näyttöä tai luovutusta varten. Tyhjennys, poisvienti, kierrätys ja loppusiivous yhdellä toimeksiannolla – tarjous 24 h.',
    eyebrow: 'Kiinteistönvälittäjille',
    h1: 'Tyhjennyspalvelu, joka auttaa saamaan kohteen valmiiksi myyntiin',
    intro:
      'Kun asunto, kuolinpesä tai muu kohde pitää tyhjentää ennen kuvausta, näyttöjä, myyntiä tai luovutusta, hoidamme sovitun kokonaisuuden yhdellä toimeksiannolla.',
    audience:
      'Tyhjennys, lajittelu, poisvienti, kierrätys ja tarvittaessa loppusiivous voidaan sopia samalla kertaa, jolloin teidän ei tarvitse koordinoida useita palveluntarjoajia.',
    ctaQuote: 'Pyydä tarjous asiakkaalle',
    ctaPartnership: 'Kysy yhteistyömallista',

    trustCards: [
      { title: 'Yksi kumppani', desc: 'Tyhjennys, kuljetus, kierrätys ja siivous.' },
      { title: 'Selkeä tarjous', desc: 'Sovittu kokonaisuus ennen työn aloittamista.' },
      { title: 'Etäjärjestelyt', desc: 'Myyjän ei tarvitse välttämättä olla paikalla.' },
      { title: 'Kohde seuraavaan vaiheeseen', desc: 'Valmiiksi esimerkiksi kuvausta, näyttöä tai luovutusta varten.' },
    ],

    whyTitle: 'Milloin Kotityhjäksistä on apua?',
    whyPoints: [
      { title: 'Kuolinpesä myyntiin', desc: 'Asunto pitää tyhjentää ennen kuvausta tai myynnin aloittamista.' },
      { title: 'Myyjä asuu toisella paikkakunnalla', desc: 'Avainten luovutus ja käytännön järjestelyt voidaan sopia etänä.' },
      { title: 'Asunto on täynnä irtaimistoa', desc: 'Huonekalut, varastot ja muu irtaimisto voidaan tyhjentää sovitusti.' },
      { title: 'Kohde pitää saada kuvauskuntoon', desc: 'Tyhjennyksen jälkeen voidaan sopia loppusiivouksesta.' },
      { title: 'Luovutus lähestyy', desc: 'Kohde voidaan saattaa sovittuun luovutuskuntoon ennen avainten siirtymistä.' },
    ],

    processDiagram: [
      'Kohteen tiedot',
      'Kirjallinen tarjous',
      'Tyhjennys ja lajittelu',
      'Poisvienti ja kierrätys',
      'Tarvittaessa loppusiivous',
      'Kohde seuraavaan vaiheeseen',
    ],

    scopeTitle: 'Yksi yhteydenotto, sovittu kokonaisuus',
    scopeIntro: 'Asiakkaan ei tarvitse itse kilpailuttaa erikseen kuljetusta, tyhjennystä, jätteenkäsittelyä ja siivousta.',
    scopeItems: [
      { title: 'Tyhjennys', desc: 'Irtaimiston lajittelu, kantaminen ja poisvienti.' },
      { title: 'Kuljetus', desc: 'Tavaroiden kuljetus eteenpäin sovitulla tavalla.' },
      { title: 'Kierrätys', desc: 'Käyttökelpoiset tavarat ohjataan uudelleenkäyttöön tai kierrätykseen.' },
      { title: 'Jätteenkäsittely', desc: 'Loput toimitetaan asianmukaiseen jätehuoltoon.' },
      { title: 'Loppusiivous', desc: 'Kohde saatetaan tarvittaessa myynti- tai luovutuskuntoon.' },
    ],

    saleProcessTitle: 'Kohde valmiiksi seuraavaan vaiheeseen',
    saleProcessSteps: [
      'Kohteen tiedot tai kuvat toimitetaan Kotityhjäksille',
      'Kirjallinen tarjous toimitetaan',
      'Aikataulu sovitaan kuvauksen, näytön tai luovutuksen mukaan',
      'Tyhjennys, lajittelu ja poisvienti tehdään',
      'Tarvittaessa tehdään loppusiivous',
      'Kohde on valmis seuraavaan vaiheeseen',
    ],

    remoteTitle: 'Myyjä tai kuolinpesän osakkaat toisella paikkakunnalla?',
    remoteBody:
      'Tyhjennyspalvelu voidaan järjestää myös silloin, kun myyjä tai kuolinpesän osakkaat eivät asu kohteen lähellä.',
    remoteBody2:
      'Avainten luovutus, työohjeet ja yhteydenpito voidaan sopia etukäteen. Tarvittaessa lopputulos voidaan dokumentoida kuvilla.',
    remoteCta: 'Kysy etänä hoidettavasta kohteesta',

    cooperationEyebrow: 'Yhteistyö',
    cooperationTitle: 'Kumppani, kun kohde tarvitsee enemmän kuin välityspalvelun',
    cooperationBody:
      'Kotityhjäksi täydentää välittäjän palvelua silloin, kun kohde ei ole vielä valmis markkinoille tai luovutukseen. Voitte ohjata asiakkaan suoraan meille, jolloin hoidamme tarjouspyynnön ja toimeksiannon suoraan asiakkaan kanssa - palvelun tilaaja ja laskutus sovitaan aina asiakkaan kanssa erikseen.',
    cooperationBody2:
      'Jos toimistonne kohtaa säännöllisesti tyhjennystä tarvitsevia kohteita, voimme sopia yhtenäisestä yhteydenotto- ja toimintatavasta.',
    cooperationBenefits: [
      'Yksi yhteyspiste',
      'Selkeä tarjousprosessi',
      'Etäjärjestelyt',
      'Sovittu kokonaisuus',
      'Palvelu useilla paikkakunnilla',
    ],
    cooperationCta: 'Kysy yhteistyömallista',

    estateTitle: 'Kuolinpesän asunto myyntiin',
    estateBody:
      'Kuolinpesän asunto voidaan joutua tyhjentämään ennen kuin kuvaus, arviointi tai myynti voidaan viedä eteenpäin. Kotityhjäksi voi hoitaa käytännön tyhjennyksen yhdessä kuolinpesän osakkaiden, pesänhoitajan tai muun nimetyn yhteyshenkilön kanssa.',

    finalCtaTitle: 'Autetaanko kohde valmiiksi seuraavaan vaiheeseen?',
    finalCtaBody:
      'Lähettäkää kohteen perustiedot, paikkakunta ja mahdollisuuksien mukaan muutama kuva. Saatte kirjallisen tarjouksen ja ehdotuksen työn toteutuksesta.',

    faq: [
      {
        q: 'Voiko välittäjä pyytää tarjouksen asiakkaan puolesta?',
        a: 'Kyllä. Tarjouspyynnön käytännön järjestely voidaan aloittaa välittäjän kautta, mutta palvelun tilaaja ja laskutus sovitaan aina asiakkaan kanssa erikseen.',
      },
      {
        q: 'Voiko asiakas tilata palvelun suoraan?',
        a: 'Kyllä. Voitte ohjata asiakkaan suoraan Kotityhjäksiin, jolloin hoidamme tarjouspyynnön ja toimeksiannon hänen kanssaan.',
      },
      {
        q: 'Voitteko tyhjentää asunnon ennen valokuvausta?',
        a: 'Kyllä, työn aikataulu voidaan sopia suhteessa kohteen suunniteltuun kuvaukseen tai muuhun myynnin valmisteluun.',
      },
      {
        q: 'Voitteko tehdä loppusiivouksen samalla?',
        a: 'Kyllä, loppusiivous voidaan sisällyttää toimeksiantoon tarpeen mukaan.',
      },
      {
        q: 'Voiko palvelun hoitaa, vaikka myyjä asuu muualla?',
        a: 'Kyllä. Avainten luovutus, työohjeet ja yhteydenpito voidaan sopia etänä, eikä myyjän tarvitse välttämättä olla itse paikalla.',
      },
      {
        q: 'Palveletteko kuolinpesien asuntoja?',
        a: 'Kyllä, katso myös kuolinpesän tyhjennys -palvelumme ja pesänhoitajille suunnattu sivumme.',
      },
      {
        q: 'Voiko välitysliike tehdä jatkuvaa yhteistyötä kanssanne?',
        a: 'Kyllä. Jos toimistonne kohtaa säännöllisesti tyhjennystä tarvitsevia kohteita, sovimme mielellämme yhtenäisestä yhteydenotto- ja toimintatavasta.',
      },
    ],
  },

  professionalsHub: {
    metaTitle: 'Ammattilaisille | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi on pesänhoitajien, asianajajien ja kiinteistönvälittäjien kumppani. Kirjallinen tarjous, dokumentointi ja etäjärjestelyt koko Suomessa.',
    eyebrow: 'Ammattilaisille',
    h1: 'Luotettava kumppani pesänhoitajille ja kiinteistönvälittäjille',
    intro:
      'Tarjoamme yhteistyökumppaneille selkeän prosessin, jolla kodit ja kuolinpesät saadaan tyhjennettyä, siivottua ja luovutuskuntoon sovitussa aikataulussa.',
    audience:
      'Palvelemme pesänhoitajia, asianajajia, boutredareita ja kiinteistönvälittäjiä koko Suomessa.',
    ctaQuote: 'Pyydä tarjous',
    ctaPartnership: 'Kysy yhteistyömallista',

    trustCards: [
      { title: 'Kirjallinen tarjous', desc: 'Saat tarjouksen yleensä 24 tunnin sisällä.' },
      { title: 'Dokumentointi', desc: 'Työn tulokset kuvataan tarvittaessa.' },
      { title: 'Etäjärjestelyt', desc: 'Toimeksianto voidaan sopia myös etänä.' },
      { title: 'Yksi kumppani', desc: 'Tyhjennys, kierrätys ja siivous samalla sopimuksella.' },
    ],

    hubCards: [
      {
        title: 'Pesänhoitajille ja asianajajille',
        desc: 'Kuolinpesän tyhjennys, jossa dokumentointi, eritelty laskutus ja tarvittaessa joustava maksuaika ovat osa palvelua.',
        cta: 'Tutustu pesänhoitajien palveluun',
      },
      {
        title: 'Kiinteistönvälittäjille',
        desc: 'Saa asunto kuvaus-, näyttö- tai luovutuskuntoon yhdellä toimeksiannolla.',
        cta: 'Tutustu välittäjien palveluun',
      },
    ],

    whyTitle: 'Miksi valita Kotityhjäksi yhteistyökumppaniksi?',
    whyPoints: [
      { title: 'Selkeä prosessi', desc: 'Jokainen vaihe sovitaan kirjallisesti etukäteen.' },
      { title: 'Nopea tarjous', desc: 'Tarjouspyyntöön vastataan yleensä vuorokauden sisällä.' },
      { title: 'Joustavuus', desc: 'Toimeksianto voidaan järjestää myös silloin, kun osapuolet ovat eri paikkakunnilla.' },
      { title: 'Vastuullinen kierrätys', desc: 'Käytetyt tavarat ohjataan uudelleenkäyttöön tai kierrätykseen.' },
      { title: 'Suomen kattavuus', desc: 'Palvelemme useilla paikkakunnilla koko Suomessa.' },
      { title: 'Yksi yhteyshenkilö', desc: 'Toimeksiannolle nimetään oma yhteyshenkilö.' },
    ],

    processTitle: 'Yhteistyön vaiheet',
    processSteps: ['Yhteydenotto', 'Tarjous', 'Aikataulu ja ohjeet', 'Toteutus', 'Dokumentointi ja laskutus'],

    finalCtaTitle: 'Aloitetaanko yhteistyö?',
    finalCtaBody:
      'Ota yhteyttä ja kerro, millaisia kohteita hoidat. Kerromme, miten Kotityhjäksi voi toimia apunasi.',

    faq: [
      {
        q: 'Voiko toimeksiannon sopia etänä?',
        a: 'Kyllä. Avainten luovutus, ohjeet ja yhteydenpito voidaan sopia etänä, ja kohteen voi hoitaa kirjallisten ohjeiden perusteella.',
      },
      {
        q: 'Sopiiko palvelu vain kuolinpesille?',
        a: 'Ei. Hoidamme myös myyntikuntoon laitettavia asuntoja, tyhjiä asuntoja ja muita kohteita, joissa tarvitaan luotettavaa kumppania.',
      },
      {
        q: 'Miten tarjouspyyntöön vastataan?',
        a: 'Vastaamme yleensä vuorokauden sisällä ja toimitamme kirjallisen tarjouksen, jossa työn sisältö ja aikataulu on määritelty.',
      },
    ],
  },

  saleReady: {
    metaTitle: 'Asunto myyntikuntoon | Kotityhjäksi',
    metaDescription:
      'Saa asunto myyntikuntoon yhdellä toimeksiannolla: tyhjennys, poisvienti, kierrätys ja loppusiivous. Pyydä tarjous 24 tunnin sisällä.',
    eyebrow: 'Myyntikuntoon',
    shortTitle: 'Asunto myyntikuntoon',
    h1: 'Asunto myyntikuntoon - tyhjennys, poisvienti ja loppusiivous',
    intro:
      'Kun asunto pitää saada valmiiksi kuvaukseen, näyttöön tai luovutukseen, hoidamme tyhjennyksen, tavaroiden poisviennin ja tarvittaessa loppusiivouksen yhdellä sopimuksella.',
    ctaQuote: 'Pyydä tarjous',

    whenUsefulTitle: 'Milloin palvelu on tarpeen?',
    whenUsefulItems: [
      { title: 'Kuolinpesä myyntiin', desc: 'Kuolinpesän asunto tyhjennetään ja siivotaan, jotta myynti voidaan aloittaa.' },
      { title: 'Myyjä asuu muualla', desc: 'Koko prosessi voidaan sopia etänä; myyjän ei tarvitse olla paikan päällä.' },
      { title: 'Asunto on tavaroita täynnä', desc: 'Kalusteet, varastot ja muu irtaimisto poistetaan sovitusti.' },
      { title: 'Kuvaus tai luovutus lähestyy', desc: 'Aikataulu sovitetaan valokuvauksen, näytön tai luovutuksen mukaan.' },
    ],

    processTitle: 'Miten asunto saadaan myyntikuntoon?',
    processSteps: [
      'Lähetä kohteen tiedot ja kuvat',
      'Saat kirjallisen tarjouksen',
      'Sovitaan aikataulu',
      'Tyhjennetään ja lajitellaan tavarat',
      'Tarvittaessa tehdään loppusiivous',
      'Kohde on valmis seuraavaan vaiheeseen',
    ],

    includedTitle: 'Mitä toimeksianto voi sisältää?',
    includedIntro: 'Uppaksumme sovitaan aina tapauskohtaisesti - kaikki alla olevat kohdat eivät kuulu automaattisesti jokaiseen tarjoukseen.',
    includedItems: [
      { title: 'Tavaroiden tyhjennys', desc: 'Kalusteet ja irtaimisto poistetaan huolellisesti.' },
      { title: 'Kierrätys ja poisvienti', desc: 'Tavarat lajitellaan kierrätettäväksi, lahjoitettavaksi tai hävitettäväksi.' },
      { title: 'Loppusiivous', desc: 'Asunto siivotaan kuvaus- tai luovutuskuntoon.' },
      { title: 'Dokumentointi', desc: 'Työn lopputulos kuvataan tarvittaessa.' },
    ],

    pricingTitle: 'Miten hinta muodostuu?',
    pricingBody:
      'Hinta riippuu asunnon koosta, tavaroiden määrästä, kerroksesta, hissin saatavuudesta ja siivouksen laajuudesta. Saat aina kirjallisen tarjouksen ennen työn aloittamista.',

    agentCrossTitle: 'Kiinteistönvälittäjälle',
    agentCrossBody:
      'Jos olet välittäjä, voit ohjata asiakkaan suoraan meille. Hoidamme tarjouspyynnön ja toimeksiannon yhteistyössä asiakkaan kanssa.',
    agentCrossCta: 'Katso välittäjien yhteistyömahdollisuudet',

    finalCtaTitle: 'Pyydä tarjous asunnon tyhjennyksestä',
    finalCtaBody:
      'Kerro asunnon sijainti, koko ja tilanne, ja liitä mukaan muutama kuva. Saat tarjouksen yleensä vuorokauden sisällä.',

    faq: [
      {
        q: 'Mitä tarkoittaa myyntikunto?',
        a: 'Asunto on siivottu ja tyhjennetty niin, että se on valmis valokuvaukseen, näyttöön tai luovutukseen.',
      },
      {
        q: 'Tarviiko myyjän olla paikan päällä?',
        a: 'Ei välttämättä. Kaikki voidaan sopia etänä kirjallisilla ohjeilla ja avainten luovutuksella.',
      },
      {
        q: 'Sisältyykö hintaan loppusiivous?',
        a: 'Loppusiivous voidaan sisällyttää tarjoukseen tarpeen mukaan.',
      },
      {
        q: 'Kuinka nopeasti työ saadaan tehtyä?',
        a: 'Aikataulu sovitetaan aina tilanteen mukaan. Tarjouspyyntöön vastataan yleensä vuorokauden sisällä.',
      },
    ],
  },

  remoteEstate: {
    metaTitle: 'Kuolinpesän tyhjennys etänä | Kotityhjäksi',
    metaDescription:
      'Kuolinpesän tyhjennys onnistuu myös etänä: avainten luovutus, kirjalliset ohjeet, kuvadokumentointi ja loppusiivous. Pyydä tarjous koko Suomessa.',
    eyebrow: 'Etäpalvelu',
    h1: 'Kuolinpesän tyhjennys etänä - kun et ole paikan päällä',
    intro:
      'Jos pesänhoitaja, osakas tai muu läheinen ei pääse paikan päälle, kuolinpesän tyhjennys voidaan hoitaa luotettavasti etänä kirjallisten ohjeiden ja avainten luovutuksen avulla.',

    keyHandoverTitle: 'Avainten luovutus',
    keyHandoverBody:
      'Avaimet voidaan toimittaa meille postitse, noutaa sovitusta paikasta tai luovuttaa paikallisen yhteyshenkilön kautta. Luovutustapa sovitaan kirjallisesti.',

    instructionsTitle: 'Kirjalliset ohjeet',
    instructionsBody:
      'Laadimme yhdessä selkeät ohjeet siitä, mitkä tavarat säilytetään, mitkä hävitetään ja miten asuntoa koskevat erityistoiveet huomioidaan.',

    keepItemsTitle: 'Säilytettävät tavarat',
    keepItemsBody:
      'Tärkeät asiakirjat, arvoesineet ja muistoesineet erotellaan huolellisesti ja toimitetaan sovitulle taholle tai säilytetään turvallisesti.',

    communicationTitle: 'Yhteydenpito',
    communicationBody:
      'Pidämme yhteyttä puhelimitse, sähköpostitse tai viestein koko prosessin ajan. Voit seurata etenemistä ja antaa lisäohjeita tarvittaessa.',

    photoDocTitle: 'Kuvadokumentointi',
    photoDocBody:
      'Tarvittaessa dokumentoimme työn eri vaiheet ja lopputuloksen kuvilla, jotta saat kuvan asunnon tilasta ilman paikan päällä käyntiä.',

    finalCleanTitle: 'Loppusiivous',
    finalCleanBody:
      'Asunto siivotaan tarvittaessa luovutus- tai myyntikuntoon, jotta se on valmis seuraavaan vaiheeseen.',

    crossLinksTitle: 'Katso myös',
    crossLinks: [
      { label: 'Pesänhoitajille', target: 'professionals' },
      { label: 'Kuolinpesän tyhjennys', target: 'estateClearing' },
    ],

    ctaQuote: 'Pyydä tarjous etätyhjennyksestä',

    finalCtaTitle: 'Haluatko tyhjentää kuolinpesän etänä?',
    finalCtaBody:
      'Kerro kohteen tiedot ja toiveet, niin laadimme tarjouksen ja ehdotamme turvallista etäjärjestelyä.',

    faq: [
      {
        q: 'Voiko avaimet lähettää postitse?',
        a: 'Kyllä, avainten turvallinen toimittaminen postitse tai sovitun yhteyshenkilön kautta on mahdollista.',
      },
      {
        q: 'Miten varmistan, että tärkeät tavarat eivät katoa?',
        a: 'Laadimme yhdessä yksityiskohtaiset ohjeet säilytettävistä tavaroista ja dokumentoimme työn vaiheet.',
      },
      {
        q: 'Sopiiko etätyhjennys ulkomailla asuvalle?',
        a: 'Kyllä. Yhteydenpito ja ohjeet toimivat sähköpostitse ja puhelimitse riippumatta sijainnista.',
      },
      {
        q: 'Saanko kuvia lopputuloksesta?',
        a: 'Kyllä, kuvadokumentointi voidaan sisällyttää toimeksiantoon.',
      },
    ],
  },

  quotePage: {
    metaTitle: 'Pyydä tarjous | Kotityhjäksi',
    metaDescription:
      'Täytä tarjouspyyntö ja liitä kuvia kohteesta. Vastaamme 24 tunnin sisällä ja toimitamme kirjallisen tarjouksen.',
    h1: 'Pyydä tarjous',
    intro:
      'Kerro lyhyesti kohteesta ja liitä halutessasi kuvia. Saat kirjallisen tarjouksen, jossa työn sisältö ja hinta on määritelty etukäteen.',

    stepLabelLocation: '1. Paikkakunta',
    stepLabelWhat: '2. Mitä tarvitset?',
    stepLabelPhotos: '3. Lisää kuvia',
    stepLabelContact: '4. Yhteystiedot',

    photoLabel: 'Lisää kuvia kohteesta',
    photoHelp: 'Voit lisätä useita kuvia. Kuvien nimet ja koot liitetään tarjouspyyntöön, jotta voimme arvioida kohteen tarkemmin.',
    photoNone: 'Ei vielä valittuja kuvia',
    photoSelected: 'Valitut kuvat:',
    photoRemove: 'Poista',

    stepNext: 'Jatka',
    stepBack: 'Takaisin',

    referralLabel: 'Mistä kuulit meistä? (valinnainen)',
    referralPlaceholder: 'Esim. Google, suosittelu, kiinteistönvälittäjä',

    reassurance: ['Ei sitoutumista', 'Vastaus 24 tunnin sisällä', 'Tietosi käsitellään turvallisesti'],
    privacyNote: 'Tietosi käsitellään luottamuksellisesti. Lue {privacyLink}.',
    privacyLinkText: 'tietosuojaseloste',

    submit: 'Lähetä tarjouspyyntö',
    submitting: 'Lähetetään…',
    successTitle: 'Kiitos tarjouspyynnöstä!',
    successBody: 'Vastaamme sinulle 24 tunnin sisällä.',
    errorTitle: 'Jotain meni vikaan',
    errorBody: 'Yritä hetken kuluttua uudelleen tai soita suoraan: {phone}.',
    errorRequired: 'Täytä tämä kenttä.',
    errorEmail: 'Tarkista sähköpostiosoite.',
    errorPhone: 'Tarkista puhelinnumero.',
    errorFileSize: 'Yksittäinen tiedosto saa olla enintään 10 Mt.',
  },

  references: {
    metaTitle: 'Referenssit | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksin referenssit. Julkaisemme tarkistettuja asiakaskokemuksia ja toimeksiantoesimerkkejä sitä mukaa, kun niitä kertyy.',
    h1: 'Referenssit',
    intro:
      'Tälle sivulle kokoamme tarkistettuja asiakaskokemuksia ja toimeksiantoesimerkkejä. Tällä hetkellä julkaistuja referenssejä ei ole vielä kertynyt.',

    placeholderTitle: 'Referensseja kerätään parhaillaan',
    placeholderBody:
      'Emme keksi asiakkaita tai tapausesimerkkejä. Julkaisemme täällä ainoastaan oikeiden asiakkaiden luvalla kerättyjä, tarkistettuja kokemuksia.',

    modelTitle: 'Miten referenssit toimivat?',
    modelBody:
      'Jokainen julkaistava referenssi varmennetaan, ja siihen sisältyy asiakkaan suostumus. Kerromme kohteen tyypin, palvelun ja yleisen kokemuksen ilman yksityiskohtia, jotka voisivat tunnistaa asiakkaan.',

    ctaTitle: 'Haluatko jakaa kokemuksesi?',
    ctaBody:
      'Jos olet käyttänyt palveluamme ja haluat antaa luvan referenssin julkaisemiseen, ota meihin yhteyttä.',
    ctaButton: 'Ota yhteyttä',
  },

  privacy: {
    metaTitle: 'Tietosuojaseloste | Kotityhjäksi',
    h1: 'Tietosuojaseloste',
    updated: 'Päivitetty',
    intro:
      'Tässä tietosuojaselosteessa kerromme, miten Renovim Oy käsittelee henkilötietoja EU:n yleisen tietosuoja-asetuksen (GDPR) mukaisesti.',
    sections: [
      {
        title: '1. Rekisterinpitäjä',
        body: 'Renovim Oy, Y-tunnus {businessId}. Yhteystiedot alla kohdassa "Yhteydenotot".',
      },
      {
        title: '2. Kerättävät tiedot',
        body: 'Keräämme tarjouspyynnön yhteydessä nimen, puhelinnumeron, sähköpostiosoitteen, paikkakunnan sekä viestin sisällön. Emme kerää tarpeetonta tietoa.',
      },
      {
        title: '3. Käyttötarkoitus',
        body: 'Tietoja käytetään ainoastaan tarjouksen laatimiseen, yhteydenpitoon ja palvelun toteuttamiseen. Emme myy tietoja kolmansille osapuolille.',
      },
      {
        title: '4. Säilytys ja tietoturva',
        body: 'Tiedot tallennetaan suojattuun Supabase-tietokantaan, ja niitä säilytetään vain niin kauan kuin on tarpeen. Pääsy tietoihin on rajattu.',
      },
      {
        title: '5. Rekisteröidyn oikeudet',
        body: 'Sinulla on oikeus tarkastaa, oikaista ja pyytää poistamaan tietosi. Ota yhteyttä: {email}.',
      },
      {
        title: '6. Yhteydenotot',
        body: 'Renovim Oy, {email}, {phone}.',
      },
    ],
  },

  cookies: {
    metaTitle: 'Evästekäytäntö | Kotityhjäksi',
    h1: 'Evästekäytäntö',
    intro:
      'Tämä sivusto käyttää evästeitä sivuston toiminnan varmistamiseksi ja käytön ymmärtämiseksi.',
    sections: [
      {
        title: 'Välttämättömät evästeet',
        body: 'Näitä tarvitaan sivuston perustoimintoihin, kuten kieliasetuksen muistamiseen. Niitä ei voi kytkeä pois.',
      },
      {
        title: 'Analytiikkaevästeet',
        body: 'Käytämme Google Analytics 4 -palvelua ymmärtääksemme, miten sivustoa käytetään. Google Analytics ladataan ja analytiikkaevästeet asetetaan vasta, kun hyväksyt ne.',
      },
      {
        title: 'Evästeiden hallinta',
        body: 'Voit muuttaa valintaasi milloin tahansa alla olevasta painikkeesta tai selaimesi asetuksista.',
      },
    ],
    banner: {
      text: 'Käytämme valinnaisia analytiikkaevästeitä sivuston käytön ymmärtämiseen. Lue lisää {cookiesLink}.',
      linkText: 'evästekäytännöstämme',
      accept: 'Hyväksy kaikki',
      necessaryOnly: 'Vain välttämättömät',
    },
    manageButton: 'Muuta evästeasetuksia',
  },

  about: {
    metaTitle: 'Meistä – tyhjennyspalvelu koko Suomessa | Kotityhjäksi',
    metaDescription:
      'Kotityhjäksi on Renovim Oy:n palvelu, joka tyhjentää ja siivoaa koteja kunnioittavasti useilla paikkakunnilla Suomessa. Lue lisää yrityksestämme.',
    h1: 'Meistä',
    intro:
      'Kotityhjäksi on osa Renovim Oy:tä. Autamme perheitä ja yrityksiä kotien, varastojen ja kuolinpesien tyhjennyksissä sekä siivouksissa useilla paikkakunnilla Suomessa - kunnioittavasti, luotettavasti ja aina kirjallisella tarjouksella.',
    missionTitle: 'Miksi teemme tätä työtä',
    missionBody:
      'Kodin tyhjentäminen liittyy usein isoon elämänmuutokseen - läheisen kuolemaan, muuttoon tai uuteen alkuun. Haluamme tehdä siitä prosessin, joka tuntuu turvalliselta ja helpolta, oli kyse sitten perheestä tai ammattilaisesta, kuten pesänhoitajasta.',
    valuesTitle: 'Arvomme',
    values: [
      { title: 'Kunnioitus', desc: 'Kohtelemme jokaista kotia ja sen tarinaa arvostavasti.' },
      { title: 'Luotettavuus', desc: 'Renovim Oy on rekisteröity, vakuutettu suomalainen yritys.' },
      { title: 'Vastuullisuus', desc: 'Kierrätämme ja ohjaamme soveltuvia tavaroita uudelleenkäyttöön mahdollisuuksien mukaan.' },
      { title: 'Selkeys', desc: 'Kiinteä tarjous ja selkeä aikataulu, ei yllätyksiä.' },
    ],
    teamNote:
      'Takanamme on kokenut tiimi, joka on tehnyt satoja tyhjennyksiä ympäri Suomen.',
  },

  contact: {
    metaTitle: 'Yhteystiedot | Kotityhjäksi',
    metaDescription: 'Ota yhteyttä Kotityhjäksiin - puhelin, sähköposti ja tarjouslomake. Vastaamme 24 tunnin sisällä.',
    h1: 'Ota yhteyttä',
    intro: 'Helpoin tapa on soittaa tai täyttää lomake alla - vastaamme 24 tunnin sisällä.',
    callTitle: 'Soita meille',
    callDesc: 'Nopein tapa - vastaamme arkisin ja annamme tarjouksen usein jo puhelun aikana.',
    emailTitle: 'Lähetä sähköpostia',
    emailDesc: 'Kerro tilanteesta lyhyesti, niin vastaamme 24 tunnin sisällä.',
    companyTitle: 'Yritystiedot',
  },

  faqPage: {
    metaTitle: 'Usein kysytyt kysymykset | Kotityhjäksi',
    metaDescription:
      'Vastauksia yleisimpiin kysymyksiin Kotityhjäksin palveluista, hinnoittelusta ja aikatauluista.',
    h1: 'Usein kysytyt kysymykset',
    intro:
      'Kokosimme tähän yleisimmät kysymykset. Palvelukohtaiset kysymykset löydät kunkin palvelun omalta sivulta.',
    items: [
      {
        q: 'Missä päin Suomea toimitte?',
        a: 'Palvelemme yli 20 paikkakunnalla ympäri Suomen, katso tarkempi lista Palvelualueet-osiosta etusivulla.',
      },
      {
        q: 'Kuinka nopeasti saan tarjouksen?',
        a: 'Annamme aina kirjallisen tarjouksen 24 tunnin sisällä yhteydenotosta.',
      },
      {
        q: 'Onko toimintanne vakuutettu?',
        a: 'Kyllä, Renovim Oy:n toiminta on vakuutettu.',
      },
      {
        q: 'Miten tietojani käsitellään?',
        a: 'Katso tietosuojaselosteemme - emme myy tietoja kolmansille osapuolille.',
      },
      {
        q: 'Voinko peruuttaa tai siirtää sovitun ajan?',
        a: 'Kyllä, ota yhteyttä mahdollisimman pian, niin sovimme uuden ajan.',
      },
      {
        q: 'Sitouduttaako tarjouksen pyytäminen mihinkään?',
        a: 'Ei. Tarjouksen pyytäminen on maksutonta eikä velvoita tilaamaan palvelua - päätätte rauhassa, sopiiko tarjous teille.',
      },
      {
        q: 'Mitä tavaroille tapahtuu tyhjennyksen jälkeen?',
        a: 'Lajittelemme tavarat säilytettäviin, myytäviin, lahjoitettaviin ja kierrätettäviin, jotta mahdollisimman vähän päätyy kaatopaikalle.',
      },
      {
        q: 'Onnistuuko työ myös iltaisin tai viikonloppuisin?',
        a: 'Kyllä, sovimme ajankohdan aina teidän aikataulunne mukaan, tarvittaessa myös iltaisin ja viikonloppuisin.',
      },
      {
        q: 'Entä jos asunnossa on poikkeuksellisen paljon tavaraa?',
        a: 'Ei haittaa - kertokaa tilanne etukäteen, niin varaamme riittävästi aikaa ja tarvittaessa useamman tekijän.',
      },
    ],
  },

  common: {
    readFaq: 'Usein kysyttyä',
    backHome: 'Etusivulle',
    phoneAria: 'Soita numeroon {phone}',
    callToAction: 'Pyydä tarjous 24 tunnissa',
    skipLink: 'Siirry pääsisältöön',
  },

  // ------------------ CITY PAGE TEMPLATES ------------------
  // {city} = nominative city name (SEO convention), {cityIn} = inessive form,
  // {neighborhoods} = comma list, {nearby} = comma list of nearby towns.
  cityPage: {
    metaTitle: 'Tyhjennyspalvelu {city} | Kuolinpesän & asunnon tyhjennys',
    metaDescription:
      'Tyhjennyspalvelu {city}: kuolinpesän, asunnon ja varaston tyhjennys {cityIn}{nearbyShortSuffix}. Kiinteä tarjous 24 tunnissa.',
    h1: 'Tyhjennyspalvelu {city} – asunnot, kuolinpesät ja varastot',
    introLead:
      'Kotityhjäksi palvelee {cityIn} ja koko {regionIn}. Hoidamme asuntojen, kuolinpesien, varastojen ja yksittäisten tavaroiden tyhjennykset sekä tarvittaessa loppusiivouksen.',
    introBody:
      'Palvelemme {cityIn} eri alueilla ja lähikunnissa. Hoidamme tyhjennykset ja siivoukset esimerkiksi {neighborhoods}-alueilla, sekä lähikunnissa kuten {nearby}.',
    servicesTitle: 'Palvelumme {cityIn}',
    areasTitle: 'Tyhjennyspalvelu {cityIn} ja lähialueilla',
    neighborhoodsLabel: 'Alueita {cityIn}',
    nearbyLabel: 'Lähikunnat',
    postcodeLine: 'Palvelemme kaikilla {cityGen} postinumeroalueilla {pcFrom}–{pcTo} sekä ympäröivissä kunnissa.',
    recyclingTitle: 'Kierrätys ja jätehuolto {cityIn}',
    recyclingBodyNamed:
      'Lajittelemme tavarat jo kohteessa: käyttökelpoiset huonekalut ja tavarat ohjataan uudelleenkäyttöön ja lahjoituksiin, metalli, elektroniikka ja muut kierrätettävät jakeet omiin keräyksiinsä. Loput toimitetaan {cityGen} seudun jätehuollon ({waste}) vastaanottoon. Kuljetukset ja jätemaksut sisältyvät aina tarjoukseen, joten teidän ei tarvitse itse ajaa jäteasemalle.',
    recyclingBody:
      'Lajittelemme tavarat jo kohteessa: käyttökelpoiset huonekalut ja tavarat ohjataan uudelleenkäyttöön ja lahjoituksiin, metalli, elektroniikka ja muut kierrätettävät jakeet omiin keräyksiinsä. Loput toimitetaan {cityGen} seudun jätehuollon vastaanottoon. Kuljetukset ja jätemaksut sisältyvät aina tarjoukseen, joten teidän ei tarvitse itse ajaa jäteasemalle.',
    otherCitiesTitle: 'Tyhjennyspalvelu muilla paikkakunnilla',
    otherCitiesLink: 'Tyhjennyspalvelu {city}',
    areasBody:
      'Emme rajoitu vain keskustaan - ajamme mielellämme myös {cityIn} lähialueille ja naapurikuntiin, kuten {nearby}.',
    operationalContextTitle: 'Tyhjennyksen käytännön järjestelyt {cityIn}',
    priceFactorsTitle: 'Mitkä asiat vaikuttavat hintaan {cityIn}?',
    faqTitle: 'Usein kysyttyä - {city}',
    faq: [
      {
        q: 'Kuinka nopeasti saan tarjouksen {cityIn}?',
        a: 'Annamme kirjallisen tarjouksen 24 tunnin sisällä yhteydenotosta, myös {cityIn} ja lähialueilla.',
      },
      {
        q: 'Palveletteko myös {nearbyFirst}?',
        a: 'Kyllä, palvelemme {cityIn} lisäksi myös lähikuntia, kuten {nearby}. Mahdolliset kuljetus- ja muut työhön liittyvät kulut sisällytetään aina etukäteen annettavaan tarjoukseen, joten tiedätte sovitun hinnan ennen työn aloittamista.',
      },
      {
        q: 'Mitä tavaroille tapahtuu tyhjennyksen jälkeen?',
        a: 'Kierrätämme ja ohjaamme uudelleenkäyttöön soveltuvia tavaroita mahdollisuuksien mukaan. Loput toimitetaan asianmukaiseen jätehuoltoon, ja voimme dokumentoida jätteenkäsittelyn pyydettäessä.',
      },
      {
        q: 'Voiko tyhjennyksen tilata kuolinpesän puolesta?',
        a: 'Kyllä, autamme sekä omaisia että pesänhoitajia ja asianajajia. Lasku voidaan osoittaa suoraan kuolinpesälle.',
      },
      {
        q: 'Paljonko tyhjennyspalvelu maksaa {cityIn}?',
        a: 'Hinta riippuu kohteen koosta, tavaramäärästä, kerroksesta ja hissistä sekä siitä, tarvitaanko loppusiivousta. Annamme {cityIn} aina kiinteän kirjallisen tarjouksen ennen työn aloittamista, ja kuljetus, kierrätys ja jätemaksut sisältyvät siihen.',
      },
      {
        q: 'Kuinka nopeasti tyhjennys voidaan tehdä {cityIn}?',
        a: 'Työn kesto riippuu kohteen koosta ja tavaramäärästä, ja kerromme arvioidun keston jo tarjouksessa. Aloitus onnistuu parhaimmillaan jo tarjouksen hyväksymistä seuraavana päivänä.',
      },
      {
        q: 'Voiko tyhjennyksen hoitaa {cityIn}, vaikka asun toisella paikkakunnalla?',
        a: 'Kyllä. Avainten luovutus, kuvat ja yhteydenpito sovitaan etänä, eikä teidän tarvitse olla paikalla {cityIn} työn aikana. Saatte kuvat kohteesta ennen ja jälkeen työn.',
      },
      {
        q: 'Sisältyykö loppusiivous tyhjennykseen {cityIn}?',
        a: 'Loppusiivous voidaan lisätä samaan tarjoukseen, jolloin asunto on tyhjennyksen jälkeen valmis myyntiin, vuokralle tai luovutukseen.',
      },
    ],
    testimonialsTitle: 'Asiakkaidemme kokemuksia {fromCity}',
    formTitle: 'Pyydä tarjous - {city}',
  },

  // ------------------ CITY + SERVICE COMBINATION PAGE TEMPLATE ------------------
  // /{city}/{service} - see src/lib/cityServiceContent.js for how this is
  // combined with the service's own already-real intro/included/pricingNote/
  // faq (src/data/services.js), not a duplicate of the plain city page.
  cityServicePage: {
    metaTitle: '{service} {city} | Kotityhjäksi',
    metaDescription: '{service} {cityIn}: kirjallinen tarjous 24 tunnin sisällä. Palvelemme myös {nearby}.',
    h1: '{service} {cityIn}',
    introLead: 'Kotityhjäksi palvelee {cityIn} ja koko {regionIn}.',
    includedTitle: 'Mitä palveluun kuuluu',
    areasTitle: 'Palvelualue {cityIn}',
    areasBody:
      '{service} onnistuu esimerkiksi alueilla {neighborhoods}. Palvelemme myös lähikuntia: {nearby}.',
    pricingTitle: 'Mikä vaikuttaa hintaan',
    faqTitle: 'Usein kysyttyä - {service} {cityIn}',
    faq: [
      {
        q: 'Kuinka nopeasti saan tarjouksen {cityIn}?',
        a: 'Annamme kirjallisen tarjouksen 24 tunnin sisällä yhteydenotosta, myös {cityIn} ja lähialueilla.',
      },
      {
        q: 'Palveletteko myös {nearbyFirst}?',
        a: 'Kyllä, palvelemme {cityIn} lisäksi myös lähikuntia, kuten {nearby}. Mahdolliset kuljetus- ja muut työhön liittyvät kulut sisällytetään aina etukäteen annettavaan tarjoukseen.',
      },
    ],
    testimonialsTitle: 'Asiakkaidemme kokemuksia {fromCity}',
    formTitle: 'Pyydä tarjous - {service} {cityIn}',
    cityLinkLabel: 'Katso kaikki palvelumme {cityIn}',
    serviceLinkLabel: 'Katso {service} koko Suomessa',
  },

  notFound: {
    metaTitle: 'Sivua ei löytynyt | Kotityhjäksi',
    eyebrow: '404',
    h1: 'Tätä sivua ei löytynyt',
    body: 'Linkki on saattanut vanhentua tai osoite on kirjoitettu väärin. Voit palata etusivulle tai jatkaa jonkin alla olevan linkin kautta.',
    linkHome: 'Etusivulle',
    linkServices: 'Kaikki palvelut',
    linkBlog: 'Blogi',
    linkContact: 'Ota yhteyttä',
  },
};
