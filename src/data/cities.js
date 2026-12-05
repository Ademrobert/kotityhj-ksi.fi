// ---------------------------------------------------------------------------
// Raw per-city facts. This file is language-neutral where possible; natural
// per-language sentences are composed in src/lib/cityContent.js so that every
// /{city}, /sv/{city}, /en/{city} page gets genuinely unique, grammatically
// correct copy instead of a templated doorway page.
//
// `nearby` = neighboring municipalities also served from this city (real
// local-SEO value: captures searches from smaller towns around each hub).
// `region` = the real Finnish maakunta (administrative region) the city
// belongs to — used to open each city page with operational framing
// ("we serve X and Y region") instead of tourism/history trivia. A prior
// `fact` field held one-line city-history/geography trivia ("Tampere grew
// up between two lakes...") — removed per direct feedback: a resident
// already knows their own city, and that kind of content doesn't help
// someone decide whether to request a quote. Genuine city-to-city
// differentiation now comes from the real, varying data below
// (neighborhoods, nearby municipalities, local FAQ, testimonials when
// available) rather than invented "local color" — see cityContent.js.
//
// `postcodeRange` = [min, max] real 5-digit postinumero (postal code)
// range covering each city's own core postal codes — cross-checked
// directly against postinumero.org's per-municipality listing for all 11
// cities (not assumed from memory) before use in PostcodeChecker.astro's
// "do you serve my area?" tool. Deliberately just the city's own core
// range, not its nearby municipalities' separate postal codes — an
// unmatched postcode falls through to the honest "we'll check for you"
// fallback rather than a guess.
// ---------------------------------------------------------------------------

export const cities = [
  {
    key: 'helsinki',
    slug: { fi: 'helsinki', sv: 'helsingfors', en: 'helsinki' },
    name: { fi: 'Helsinki', sv: 'Helsingfors', en: 'Helsinki' },
    // grammatical forms for natural Finnish copy
    fi_inessive: 'Helsingissä',
    fi_genitive: 'Helsingin',
    fi_illative: 'Helsinkiin',
    fi_elative: 'Helsingistä',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'HSY',
    region: { fi: 'Uusimaa', sv: 'Nyland', en: 'the Uusimaa region' },
    fi_regionInessive: 'Uudellamaalla',
    postcodeRange: [100, 990],
    nearby: ['Sipoo', 'Kerava', 'Kauniainen', 'Vantaa'],
    neighborhoods: [
      'Kallio', 'Töölö', 'Punavuori', 'Kamppi', 'Lauttasaari', 'Munkkiniemi',
      'Herttoniemi', 'Malmi', 'Vuosaari', 'Itäkeskus', 'Kontula', 'Pasila', 'Laajasalo',
    ],
    // Finnish-only city copy (sv/en sections stay hidden until written).
    enrichment: {
      operationalContext: {
        fi: 'Helsingissä tyhjennettävä koti on useimmiten kerrostaloasunto – Kalliossa, Töölössä ja Punavuoressa usein ilman hissiä, Vuosaaressa ja Itäkeskuksessa pihan perällä. Kantoreitti ja pysäköinti sovitaan etukäteen, jotta työ sujuu ripeästi.',
      },
      priceFactors: {
        fi: 'Helsingissä hintaan vaikuttavat eniten tavaramäärä, kerros ja hissi sekä se, saadaanko auto oven eteen. Kaikki lasketaan yhteen kiinteäksi hinnaksi ennen aloitusta.',
      },
      nearbyAreasContext: {
        fi: 'Helsingin lisäksi tyhjennämme koteja Vantaalla, Keravalla, Kauniaisissa ja Sipoossa.',
      },
    },
  },
  {
    key: 'espoo',
    slug: { fi: 'espoo', sv: 'esbo', en: 'espoo' },
    name: { fi: 'Espoo', sv: 'Esbo', en: 'Espoo' },
    fi_inessive: 'Espoossa',
    fi_genitive: 'Espoon',
    fi_illative: 'Espooseen',
    fi_elative: 'Espoosta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'HSY',
    region: { fi: 'Uusimaa', sv: 'Nyland', en: 'the Uusimaa region' },
    fi_regionInessive: 'Uudellamaalla',
    postcodeRange: [2100, 2980],
    nearby: ['Kauniainen', 'Kirkkonummi', 'Vihti'],
    neighborhoods: [
      'Tapiola', 'Leppävaara', 'Matinkylä', 'Espoonlahti', 'Otaniemi',
      'Niittykumpu', 'Kivenlahti', 'Kauklahti', 'Suvela', 'Soukka', 'Kilo', 'Karakallio',
    ],
    // Finnish-only city copy (sv/en sections stay hidden until written).
    enrichment: {
      operationalContext: {
        fi: 'Espoossa tyhjennämme sekä Tapiolan ja Leppävaaran kerrostaloja että Espoonlahden, Kauklahden ja Soukan omakoti- ja rivitaloja. Pientaloissa tavaraa on usein myös autotallissa, kellarissa ja pihavarastossa.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, kodin koosta ja siitä, montako varastoa ja ulkorakennusta tyhjennetään. Saat kiinteän hinnan ennen aloitusta.',
      },
      nearbyAreasContext: {
        fi: 'Espoon lisäksi tyhjennämme koteja Kauniaisissa, Kirkkonummella ja Vihdissä.',
      },
    },
  },
  {
    key: 'tampere',
    slug: { fi: 'tampere', sv: 'tammerfors', en: 'tampere' },
    name: { fi: 'Tampere', sv: 'Tammerfors', en: 'Tampere' },
    fi_inessive: 'Tampereella',
    fi_genitive: 'Tampereen',
    fi_illative: 'Tampereelle',
    fi_elative: 'Tampereelta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Pirkanmaan Jätehuolto',
    region: { fi: 'Pirkanmaa', sv: 'Birkaland', en: 'the Pirkanmaa region' },
    fi_regionInessive: 'Pirkanmaalla',
    postcodeRange: [33100, 33901],
    nearby: ['Ylöjärvi', 'Nokia', 'Kangasala', 'Pirkkala'],
    neighborhoods: [
      'Hervanta', 'Kaleva', 'Tammela', 'Pyynikki', 'Lielahti', 'Tesoma',
      'Hatanpää', 'Nekala', 'Kaukajärvi', 'Härmälä', 'Amuri',
    ],
    // Enrichment content for SEO (language-specific templates in i18n files)
    enrichment: {
      operationalContext: {
        fi: 'Tampereella tyhjennämme kaikkea keskustan ja Kalevan kerrostaloista Hervannan vuokra-asuntoihin ja Tesoman omakotitaloihin. Kerrostaloissa ratkaisevat hissi ja auton pysäköinti oven eteen, omakotitaloissa autotallit, kellarit ja pihavarastot.',
        sv: 'I centrum bostadshusen påverkar arbetets omfattning ofta gångvägen, hissanvändningen och möjligheten att parkera bilen nära entrén. I fristående hus kan det finnas möbler och saker i flera våningar, garaget eller ett separat förråd.',
        en: 'In central apartment buildings, the work scope is often affected by the access route, elevator availability, and parking distance. In detached houses, items may be spread across multiple floors, a garage, or a separate storage building.',
      },
      storageDetails: {
        fi: 'Monessa tamperelaisessa taloyhtiössä on kellari- tai vinttikomeroita, jotka unohtuvat helposti. Kerro niistä tarjousvaiheessa, niin ne tyhjennetään samalla kertaa.',
        sv: 'Bostäder har ofta källarförråd eller vind-utrymmen med separata möbler eller objekt som ska bevaras. Hanteringen av dessa avtalas i förväg i offerten.',
        en: 'Apartments often have basement storage or attic spaces with separate items or belongings to preserve. These are handled according to the quote.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Tampereella?',
        sv: 'Bor du på annan ort eller utomlands?',
        en: 'Living elsewhere in Finland or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'Lokalens tömning kan ofta genomföras utan att uppdragsgivaren behöver närvara under arbetets gång. Nyckkelöverlämnande, arbetets omfattning, föremål att spara och nödvändig dokumentation avtals i förväg. Detta passar särskilt väl för dödsbodelägare som bor på annan ort eller utomlands.',
        en: 'Property clearing can often be arranged without you needing to be present during the work. Key handover, work scope, items to preserve, and necessary documentation are agreed in advance. This is especially suitable for estate shareholders living in other cities or abroad.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat tavaramäärä, asunnon koko, kerros, hissi ja varastojen määrä sekä se, kuinka paljon tavarasta menee kierrätykseen. Kaikki lasketaan yhteen kiinteäksi hinnaksi ennen aloitusta.',
        sv: 'Det exakta priset beror alltid på objektet. Faktorer som påverkar priset inkluderar lägenhetens eller lokalens storlek, mängden möbler, antal våningar, tillgång till hiss, vikt och mängd möbler att bära, förekomsten av förrådsytor, samt nödvändig avfallshantering och återvinning. Stora möbler och svåra transportvägar kan också påverka priset.',
        en: 'The exact price always depends on the property. Factors include the size of the apartment or space, amount of contents, number of floors, elevator availability, weight and quantity of items to move, storage rooms, and required waste handling and recycling. Large furniture and difficult access can also affect the price.',
      },
      nearbyAreasContext: {
        fi: 'Tampereen lisäksi tyhjennämme koteja säännöllisesti Ylöjärvellä, Nokialla, Kangasalla ja Pirkkalassa. Matkat sisältyvät hintaan.',
        sv: 'Vi betjänar Tammerfors och närliggande områden. I närliggande kommuner som Ylöjärvi, Nokia och Kangasala utför vi regelbundna uppdrag. Avstånd är inget hinder - eventuella transport- och andra arbetskostnader ingår alltid i det klara erbjudandet.',
        en: 'We serve Tampere and surrounding areas. In nearby municipalities like Ylöjärvi, Nokia, and Kangasala, we regularly carry out jobs. Distance is not a barrier - any transportation and other work costs are always included in the clear quote.',
      },
    },
  },
  {
    key: 'vantaa',
    slug: { fi: 'vantaa', sv: 'vanda', en: 'vantaa' },
    name: { fi: 'Vantaa', sv: 'Vanda', en: 'Vantaa' },
    fi_inessive: 'Vantaalla',
    fi_genitive: 'Vantaan',
    fi_illative: 'Vantaalle',
    fi_elative: 'Vantaalta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'HSY',
    region: { fi: 'Uusimaa', sv: 'Nyland', en: 'the Uusimaa region' },
    fi_regionInessive: 'Uudellamaalla',
    postcodeRange: [1200, 1770],
    nearby: ['Kerava', 'Tuusula', 'Sipoo'],
    neighborhoods: [
      'Tikkurila', 'Myyrmäki', 'Koivukylä', 'Hakunila', 'Martinlaakso', 'Korso',
      'Aviapolis', 'Länsimäki', 'Kivistö', 'Rekola',
    ],
    // Finnish-only city copy (sv/en sections stay hidden until written).
    enrichment: {
      operationalContext: {
        fi: 'Vantaalla kohteet ovat usein Tikkurilan ja Myyrmäen kerrostaloja sekä Hakunilan, Korson ja Martinlaakson rivi- ja omakotitaloja. Pientaloissa tyhjennettävää on yleensä myös autotallissa ja varastossa.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat tavaramäärä, kodin koko, kerros ja hissi sekä varastojen määrä. Kiinteä hinta sisältää kuljetukset ja jätemaksut.',
      },
      nearbyAreasContext: {
        fi: 'Vantaan lisäksi tyhjennämme koteja Keravalla, Tuusulassa ja Sipoossa.',
      },
    },
  },
  {
    key: 'oulu',
    slug: { fi: 'oulu', sv: 'uleaborg', en: 'oulu' },
    name: { fi: 'Oulu', sv: 'Uleåborg', en: 'Oulu' },
    fi_inessive: 'Oulussa',
    fi_genitive: 'Oulun',
    fi_illative: 'Ouluun',
    fi_elative: 'Oulusta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Kiertokaari',
    region: { fi: 'Pohjois-Pohjanmaa', sv: 'Norra Österbotten', en: 'the North Ostrobothnia region' },
    fi_regionInessive: 'Pohjois-Pohjanmaalla',
    postcodeRange: [90100, 90800],
    nearby: ['Kempele', 'Kiiminki', 'Liminka', 'Muhos'],
    neighborhoods: [
      'Tuira', 'Kaijonharju', 'Höyhtyä', 'Kaukovainio', 'Rajakylä', 'Haukipudas',
      'Kiiminki', 'Oulunsalo', 'Puolivälinkangas', 'Myllyoja',
    ],
    // Finnish-only city copy (sv/en sections stay hidden until written).
    enrichment: {
      operationalContext: {
        fi: 'Oulussa tyhjennämme keskustan kerrostaloja sekä Kaakkurin, Kaukovainion ja Haukiputaan omakotitaloja. Omakotitaloissa tavaraa on usein myös autotallissa, saunassa ja pihavarastossa.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, kodin koosta ja ulkorakennuksista. Matkat Oulun sisällä ja lähikuntiin sisältyvät kiinteään hintaan.',
      },
      nearbyAreasContext: {
        fi: 'Oulun lisäksi tyhjennämme koteja Kempeleessä, Kiimingissä, Limingassa ja Muhoksella.',
      },
    },
  },
  {
    key: 'turku',
    slug: { fi: 'turku', sv: 'abo', en: 'turku' },
    name: { fi: 'Turku', sv: 'Åbo', en: 'Turku' },
    fi_inessive: 'Turussa',
    fi_genitive: 'Turun',
    fi_illative: 'Turkuun',
    fi_elative: 'Turusta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Lounais-Suomen Jätehuolto',
    region: { fi: 'Varsinais-Suomi', sv: 'Egentliga Finland', en: 'the Southwest Finland region' },
    fi_regionInessive: 'Varsinais-Suomessa',
    postcodeRange: [20100, 20960],
    nearby: ['Naantali', 'Parainen', 'Masku'],
    neighborhoods: [
      'Keskusta', 'Runosmäki', 'Varissuo', 'Nummi', 'Hirvensalo', 'Martti',
      'Pansio', 'Kaarina', 'Raisio', 'Lieto',
    ],
    enrichment: {
      operationalContext: {
        fi: 'Turun keskustan ja Port Arthurin vanhoissa kerrostaloissa hissiä ei aina ole ja portaikot ovat kapeita, joten kantoreitti suunnitellaan etukäteen. Uudemmissa taloissa ja Varissuon, Runosmäen tai Hirvensalon pientaloissa tavaraa on usein myös autotallissa ja varastoissa.',
        sv: 'I gamla Åbo centrum kan trapporna, frånvaro av hiss och avstånd till lastningsplats påverka arbetsarrangemangen. I andra objekt påverkar gångvägen, förrådsutrymmena och möjligheten att komma nära entrén med bil det praktiska genomförandet.',
        en: 'In older Turku downtown buildings, stairs, lack of elevators, and distance to loading areas can affect work arrangements. In other properties, access routes, storage spaces, and parking near entrances affect practical implementation.',
      },
      storageDetails: {
        fi: 'Vanhoissa taloissa kellaritilat ovat usein pieniä, uudemmissa taloyhtiöissä on erilliset varastokopit. Kaikki tilat käydään läpi samalla tyhjennyksellä.',
        sv: 'Många gamla objekt har ett litet källarförråd eller ingen alls. Nyare flerfamiljshus kan ha så kallade förrådsandelar eller gemensamma förrådsytor. Deras plats och tillgänglighet påverkar arbetsplaneringen.',
        en: 'Many older buildings have minimal basement storage or none at all. Newer apartment buildings may have dedicated storage units or shared storage spaces. Their location and accessibility affect job planning.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Turussa?',
        sv: 'Bor du utanför Åbo eller utomlands?',
        en: 'Living outside Turku or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'En dödsbo eller lägenhetstömning kan också ordnas på distans. Det är viktigt med avtalad dokumentation, bildrapportering under arbetets olika stadier och arrangemang för nyckelöverlämnande. Vi är lämpliga partners för dödsboförvaltare och juridiska firmor.',
        en: 'Estate or apartment clearing can also be arranged remotely. What matters is agreed documentation, photo reports at different stages, and key handover arrangements. We are a suitable partner for estate administrators and law firms.',
      },
      priceFactors: {
        fi: 'Hinta muodostuu tavaramäärästä, kodin koosta, kantomatkasta ja kierrätyksen määrästä. Saat kiinteän kokonaishinnan, johon kuljetukset ja jätemaksut on laskettu mukaan.',
        sv: 'Priset beräknas utifrån objektets storlek, mängden innehål, transportavståndet, nödvändiga förrådsytor och avfallshantering. Varierande transportavstånd inom Åbo kan påverka prissättningen. Ett tydligt erbjudande ges innan arbetet börjar.',
        en: 'Pricing is based on property size, contents volume, transport distance, required storage, and waste management. Varying transport distances within Turku can affect pricing. A clear quote is provided before work begins.',
      },
      nearbyAreasContext: {
        fi: 'Turun lisäksi tyhjennämme koteja Naantalissa, Paraisilla ja Maskussa. Saaristokohteiden aikataulu sovitaan yhteysalusten ja lauttojen mukaan.',
        sv: 'Vi betjänar Åbo och omkringliggande kommuner. Nådendal, Pargas och Masku är regelbundna objekt. För objekt på öar krävs färjeanslutningar som beaktas i tidsplaner och kostnader.',
        en: 'We serve Turku and surrounding municipalities. Naantali, Parainen, and Masku are regular jobs. For island properties, ferry connections are factored into schedules and costs.',
      },
    },
  },
  {
    key: 'jyvaskyla',
    slug: { fi: 'jyvaskyla', sv: 'jyvaskyla', en: 'jyvaskyla' },
    name: { fi: 'Jyväskylä', sv: 'Jyväskylä', en: 'Jyväskylä' },
    fi_inessive: 'Jyväskylässä',
    fi_genitive: 'Jyväskylän',
    fi_illative: 'Jyväskylään',
    fi_elative: 'Jyväskylästä',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Mustankorkea',
    region: { fi: 'Keski-Suomi', sv: 'Mellersta Finland', en: 'the Central Finland region' },
    fi_regionInessive: 'Keski-Suomessa',
    postcodeRange: [40100, 40800],
    nearby: ['Muurame', 'Laukaa', 'Uurainen'],
    neighborhoods: [
      'Kuokkala', 'Kortepohja', 'Palokka', 'Vaajakoski', 'Säynätsalo',
      'Keljo', 'Lohikoski', 'Kypärämäki', 'Halssila',
    ],
    // Finnish-only city copy (sv/en sections stay hidden until written).
    enrichment: {
      operationalContext: {
        fi: 'Jyväskylässä tyhjennämme keskustan ja Kortepohjan kerrostaloja sekä Palokan, Vaajakosken ja Keljon omakotitaloja. Mäkinen maasto ja rinneportaat vaikuttavat joskus kantoreittiin.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat tavaramäärä, kerros, hissi ja kantomatka sekä kierrätyksen määrä. Kiinteä hinta sovitaan ennen aloitusta.',
      },
      nearbyAreasContext: {
        fi: 'Jyväskylän lisäksi tyhjennämme koteja Muuramessa, Laukaassa ja Uuraisilla.',
      },
    },
  },
  {
    key: 'lahti',
    slug: { fi: 'lahti', sv: 'lahtis', en: 'lahti' },
    name: { fi: 'Lahti', sv: 'Lahtis', en: 'Lahti' },
    fi_inessive: 'Lahdessa',
    fi_genitive: 'Lahden',
    fi_illative: 'Lahteen',
    fi_elative: 'Lahdesta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Salpakierto',
    region: { fi: 'Päijät-Häme', sv: 'Päijänne-Tavastland', en: 'the Päijänne Tavastia region' },
    fi_regionInessive: 'Päijät-Hämeessä',
    postcodeRange: [15100, 15950],
    nearby: ['Hollola', 'Nastola', 'Orimattila'],
    neighborhoods: [
      'Laune', 'Ahtiala', 'Mukkula', 'Jalkaranta', 'Kariniemi', 'Metsäkangas',
      'Nastola', 'Kivimaa', 'Möysä',
    ],
    // Finnish-only city copy (sv/en sections stay hidden until written).
    enrichment: {
      operationalContext: {
        fi: 'Lahdessa tyhjennämme keskustan ja Kiveriön kerrostaloja sekä Mukkulan, Jalkarannan ja Renkomäen omakotitaloja. Pientaloissa tavaraa on usein useassa kerroksessa ja autotallissa.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, kodin koosta, kerroksesta ja varastoista. Kiinteä hinta sisältää kuljetukset ja kierrätyksen.',
      },
      nearbyAreasContext: {
        fi: 'Lahden lisäksi tyhjennämme koteja Hollolassa, Nastolassa ja Orimattilassa.',
      },
    },
  },
  {
    key: 'kuopio',
    slug: { fi: 'kuopio', sv: 'kuopio', en: 'kuopio' },
    name: { fi: 'Kuopio', sv: 'Kuopio', en: 'Kuopio' },
    fi_inessive: 'Kuopiossa',
    fi_genitive: 'Kuopion',
    fi_illative: 'Kuopioon',
    fi_elative: 'Kuopiosta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Jätekukko',
    region: { fi: 'Pohjois-Savo', sv: 'Norra Savolax', en: 'the North Savo region' },
    fi_regionInessive: 'Pohjois-Savossa',
    postcodeRange: [70100, 70840],
    nearby: ['Siilinjärvi', 'Suonenjoki'],
    neighborhoods: [
      'Puijonlaakso', 'Petonen', 'Männistö', 'Julkula', 'Neulamäki', 'Levänen',
      'Saarijärvi', 'Siilinjärvi', 'Rypysuo',
    ],
    enrichment: {
      operationalContext: {
        fi: 'Kuopiossa kohteet vaihtelevat keskustan ja Niiralan kerrostaloista Petosen ja Saaristokaupungin omakotitaloihin. Järvenrantakohteissa kulkureitti ja pihan koko vaikuttavat siihen, kuinka lähelle autolla pääsee.',
        sv: 'I Kuopio flerfamiljshus påverkar arbetets omfattning ofta gångvägen, hissanvändningen och möjligheten att parkera bilen nära entrén. I fristående hus kan möbler och saker finnas i flera våningar, garaget eller ett separat förråd. I objekt vid sjöstranden kan tillträde och logistik kräva särskild planering.',
        en: 'In Kuopio apartment buildings, the work scope is often affected by access routes, elevator availability, and parking proximity. In detached houses, items may be in multiple floors, garages, or separate storage. Properties on lakefront may require special access and logistics planning.',
      },
      storageDetails: {
        fi: 'Kerrostaloissa on yleensä kellari- tai vinttivarasto, omakotitaloissa lisäksi autotalli ja pihavarasto. Kerro kaikista tiloista etukäteen, niin ne huomioidaan hinnassa.',
        sv: 'Lägenheter i Kuopio har ofta källarförråd eller förrådsandelar för hyresgäster. Fristående hus kan ha separata förråd, garage eller uthusförråd. Deras plats och tillgänglighet beaktas vid arbetsplaneringen.',
        en: 'Apartments in Kuopio often have basement storage or tenant storage units. Detached houses may have separate storage, garages, or yard storage. Their location and accessibility are considered in job planning.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Kuopiossa?',
        sv: 'Bor du utanför Kuopio eller utomlands?',
        en: 'Living outside Kuopio or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'En dödsbo eller lägenhetstömning kan också ordnas på distans. Det är viktigt med avtalad dokumentation, fotodokumentation under arbetets olika stadier och arrangemang för nyckelöverlämnande. Vi är lämpliga partners för dödsboförvaltare och juridiska firmor.',
        en: 'Estate or apartment clearing can also be arranged remotely. What matters is agreed documentation, photo reports at different stages, and key handover arrangements. We are a suitable partner for estate administrators and law firms.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat tavaramäärä, kerros ja hissi, varastojen määrä ja se, kuinka paljon tavarasta kierrätetään. Kiinteä hinta sovitaan aina ennen aloitusta.',
        sv: 'Det exakta priset beror på objektets storlek, innehållets mängd, antal våningar, tillgång till hiss och omfattningen av avfallshantering. Varierande transportavstånden inom Kuopio kan påverka prissättningen. Ett tydligt erbjudande ges innan arbetet börjar.',
        en: 'The exact price depends on property size, contents volume, number of floors, elevator availability, and waste management scope. Varying transport distances within Kuopio can affect pricing. A clear quote is provided before work begins.',
      },
      nearbyAreasContext: {
        fi: 'Kuopion lisäksi tyhjennämme koteja Siilinjärvellä ja Suonenjoella. Matkat sisältyvät kiinteään hintaan.',
        sv: 'Vi betjänar Kuopio och närliggande områden. I Siilinjärvi och Suonenjoki-området utför vi regelbundna uppdrag. Avstånd är inget hinder - eventuella transport- och andra arbetskostnader ingår alltid i det klara erbjudandet.',
        en: 'We serve Kuopio and surrounding areas. In Siilinjärvi and the Suonenjoki area, we regularly carry out jobs. Distance is not a barrier - any transportation and other work costs are always included in the clear quote.',
      },
    },
  },
  {
    key: 'joensuu',
    slug: { fi: 'joensuu', sv: 'joensuu', en: 'joensuu' },
    name: { fi: 'Joensuu', sv: 'Joensuu', en: 'Joensuu' },
    fi_inessive: 'Joensuussa',
    fi_genitive: 'Joensuun',
    fi_illative: 'Joensuuhun',
    fi_elative: 'Joensuusta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Puhas',
    region: { fi: 'Pohjois-Karjala', sv: 'Norra Karelen', en: 'the North Karelia region' },
    fi_regionInessive: 'Pohjois-Karjalassa',
    postcodeRange: [80100, 80840],
    nearby: ['Kontiolahti', 'Liperi', 'Outokumpu', 'Polvijärvi', 'Ilomantsi'],
    neighborhoods: [
      'Keskusta', 'Penttilä', 'Siilainen', 'Noljakka', 'Joensuun pitäjä', 'Tuupovaara',
      'Uimaharju', 'Eno', 'Rääkkylä',
    ],
    hasServicePages: false,
    enrichment: {
      operationalContext: {
        fi: 'Joensuussa tyhjennämme keskustan kerrostaloja, Niinivaaran ja Rantakylän asuntoja sekä ympäristön omakotitaloja ja mökkejä. Omakotitaloissa tavaraa on usein useassa kerroksessa ja ulkorakennuksissa.',
        sv: 'I Joensuus flerfamiljshus påverkar arbetets omfattning ofta gångvägen, hissanvändningen och möjligheten att parkera bilen nära entrén. I fristående hus och fritidsbostäder kan möbler och saker finnas i flera våningar, garaget eller ett separat förråd.',
        en: 'In Joensuu apartment buildings, the work scope is often affected by access routes, elevator availability, and parking proximity. In detached houses and cottages, items may be spread across multiple floors, garages, or separate storage buildings.',
      },
      storageDetails: {
        fi: 'Kerrostaloasunnoissa on tavallisesti kellarikomero, omakotitaloissa lisäksi autotalli ja liiteri. Ne tyhjennetään samalla käynnillä.',
        sv: 'Bostäder har ofta källarförråd eller mindre förrådsytor med föremål som ska bevaras. Hanteringen av dessa avtalas på förhand i offerten.',
        en: 'Apartments often have basement storage or smaller storage spaces with items to preserve. These are handled according to the agreed quote.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Joensuussa?',
        sv: 'Bor du på annan ort eller utomlands?',
        en: 'Living elsewhere or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'Lokalens tömning kan ofta genomföras utan att uppdragsgivaren behöver närvara under arbetets gång. Nyckelöverlämnande, arbetets omfattning, föremål att spara och nödvändig dokumentation avtals på förhand.',
        en: 'Property clearing can often be arranged without you needing to be present during the work. Key handover, work scope, items to preserve, and necessary documentation are agreed in advance.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, kodin koosta, ulkorakennuksista ja kierrätyksen määrästä. Saat yhden kiinteän hinnan ennen työn alkua.',
        sv: 'Det exakta priset beror alltid på objektet. Faktorer som påverkar priset inkluderar lägenhetens eller lokalens storlek, mängden möbler, antal våningar, tillgång till hiss, vikt och mängd möbler att bära, förekomsten av förrådsytor, samt nödvändig avfallshantering och återvinning.',
        en: 'The exact price always depends on the property. Factors include the size of the apartment or space, amount of contents, number of floors, elevator availability, weight and quantity of items to move, storage rooms, and required waste handling and recycling.',
      },
      nearbyAreasContext: {
        fi: 'Joensuun lisäksi teemme töitä Kontiolahdella, Liperissä, Outokummussa ja muissa lähikunnissa. Matkat lasketaan mukaan hintaan.',
        sv: 'Vi betjänar Joensuu och närliggande områden. I närliggande kommuner som Kontiolahti, Liperi och Outokumpu utför vi regelbundna uppdrag. Avstånd är inget hinder - eventuella transport- och andra arbetskostnader ingår alltid i det klara erbjudandet.',
        en: 'We serve Joensuu and surrounding areas. In nearby municipalities like Kontiolahti, Liperi, and Outokumpu, we regularly carry out jobs. Distance is not a barrier - any transportation and other work costs are always included in the clear quote.',
      },
    },
  },
  {
    key: 'savonlinna',
    slug: { fi: 'savonlinna', sv: 'savonlinna', en: 'savonlinna' },
    name: { fi: 'Savonlinna', sv: 'Savonlinna', en: 'Savonlinna' },
    fi_inessive: 'Savonlinnassa',
    fi_genitive: 'Savonlinnan',
    fi_illative: 'Savonlinnaan',
    fi_elative: 'Savonlinnasta',
    region: { fi: 'Etelä-Savo', sv: 'Södra Savolax', en: 'the South Savo region' },
    fi_regionInessive: 'Etelä-Savossa',
    postcodeRange: [57100, 57840],
    nearby: ['Kerimäki', 'Punkaharju', 'Enonkoski'],
    neighborhoods: [
      'Keskusta', 'Läntinen', 'Itäinen', 'Pihlavaniemi', 'Kalliokoski', 'Oravilta',
      'Sorsakoski', 'Karvio', 'Laulukoski',
    ],
    hasServicePages: false,
    enrichment: {
      operationalContext: {
        fi: 'Savonlinnassa tyhjennettävänä on usein keskustan asuntoja, omakotitaloja ja rantamökkejä. Vanhoissa taloissa portaikot ovat kapeita, ja rantatonteilla tavaraa on usein saunassa, aitassa ja venevajassa.',
        sv: 'I Savonlinnas objekt varierar byggnationsstadium och ägandeförhållanden. I gamla centrumhus kan trappor och avstånd påverka logistiken. På strandtomter och fritidsbostäder är särskilt tillträde och möjliga tömningar av separata byggnader väsentliga faktorer.',
        en: 'In Savonlinna properties, building stages and ownership structures vary. In older downtown buildings, stairs and distances can affect logistics. On waterfront properties and cottages, access routes and clearing of separate buildings are particularly important factors.',
      },
      storageDetails: {
        fi: 'Ulkorakennukset, kuten liiterit ja aitat, sisältävät usein vuosikymmenten tavarat. Sovitaan etukäteen, mitkä rakennukset tyhjennetään.',
        sv: 'Savonlinnas bostäder och fritidsfastigheter kan ha källar-, vind- eller separat förrådsyta. Även uthus som gamla magasin eller förråd kan innehålla föremål som ska sparas eller avlägsnas.',
        en: 'Savonlinna homes and cottages may have basement, attic, or separate storage spaces. Outbuildings such as old storage sheds may also contain items to preserve or remove.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Savonlinnassa?',
        sv: 'Bor du på annan ort eller utomlands?',
        en: 'Living elsewhere or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'Lokalens tömning kan ofta ordnas utan att beställaren behöver närvara. Bilder, objektuppgifter och på förhand avtalade instruktioner hjälper till med arbetsplanering. Detta passar väl för dödsbodelägare som bor på andra orter.',
        en: 'Property clearing can often be arranged without you being present. Photos, property details, and pre-agreed instructions help with work planning. This is ideal for estate shareholders living elsewhere.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat tavaramäärä, ulkorakennukset, kulkureitti ja mahdollinen vesitse kulkeminen saarikohteisiin. Kiinteä hinta sovitaan ennen aloitusta.',
        sv: 'Priset bildas utifrån objektets storlek, innehållets mängd och särskilda karakteristika. Tömning av uthus, distanser och möjlig åtkomst till ösaker kan påverka kostnaderna. Offert ges alltid på förhand tydligt.',
        en: 'Pricing is based on property size, contents volume, and special characteristics. Clearing outbuildings, distances, and possible access considerations can affect costs. A clear quote is always provided in advance.',
      },
      nearbyAreasContext: {
        fi: 'Savonlinnan lisäksi tyhjennämme koteja ja mökkejä Kerimäellä, Punkaharjulla ja Enonkoskella.',
        sv: 'Vi betjänar Savonlinna och närliggande områden. I närliggande kommuner som Kerimäki och Punkaharju utför vi uppdrag efter behov. Särskilt på öar och strandtomter planeras transportlogistiken tillsammans med arbetet.',
        en: 'We serve Savonlinna and surrounding areas. In nearby municipalities like Kerimäki and Punkaharju, we carry out jobs as needed. Transport logistics for island and waterfront properties are planned together with the work.',
      },
    },
  },
  {
    key: 'kuusamo',
    slug: { fi: 'kuusamo', sv: 'kuusamo', en: 'kuusamo' },
    name: { fi: 'Kuusamo', sv: 'Kuusamo', en: 'Kuusamo' },
    fi_inessive: 'Kuusamossa',
    fi_genitive: 'Kuusamon',
    fi_illative: 'Kuusamoon',
    fi_elative: 'Kuusamosta',
    region: { fi: 'Pohjois-Pohjanmaa', sv: 'Norra Österbotten', en: 'the North Ostrobothnia region' },
    fi_regionInessive: 'Pohjois-Pohjanmaalla',
    postcodeRange: [93600, 93840],
    nearby: [],
    neighborhoods: [
      'Keskusta', 'Loukela', 'Riekonvaara', 'Kiutaköngäs', 'Rukasenvaara', 'Hirvas',
    ],
    hasServicePages: false,
    enrichment: {
      operationalContext: {
        fi: 'Kuusamossa tyhjennämme pääasiassa omakotitaloja ja loma-asuntoja. Välimatkat ovat pitkiä, joten suunnittelemme työn niin, että se hoituu mahdollisimman harvalla ajokerralla.',
        sv: 'I Kuusamo är fristående hus och fritidsfastigheter vanliga. Arbetets arrangemang påverkas av tillträdesvägar, avstånd från centralorten och möjliga separata byggnader. Långa avstånd och tillgången till lokala tjänster beaktas vid planeringen.',
        en: 'In Kuusamo, detached houses and properties are common. Work arrangements are affected by access routes, distances from town, and separate buildings. Long distances and local service availability are considered in planning.',
      },
      storageDetails: {
        fi: 'Omakotitaloissa on yleensä kellari, autotalli ja ulkovarasto, loma-asunnoissa usein myös sauna ja liiteri. Kaikki sovitut tilat tyhjennetään samalla.',
        sv: 'Fristående hus har ofta källare, garage eller separat förrådsyta. Uthus som förråd kan innehålla föremål som ska sparas eller avlägsnas.',
        en: 'Detached houses typically have basement, garage, or separate storage spaces. Outbuildings may contain items to preserve or remove.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Kuusamossa?',
        sv: 'Bor du på annan ort eller utomlands?',
        en: 'Living elsewhere or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'Lokalens tömning kan ofta ordnas på distans. Nyckelöverlämnande, objektuppgifter och på förhand avtalade instruktioner möjliggör arbetsplanering och genomförande utan att beställaren är närvarande.',
        en: 'Property clearing can often be arranged remotely. Key handover, property details, and pre-agreed instructions enable work planning and execution without your presence.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, rakennusten määrästä ja ajomatkoista. Saat kiinteän hinnan, johon matkat on laskettu valmiiksi.',
        sv: 'Det exakta priset beror på objektets storlek, innehållets mängd, avstånd och särskilda karakteristika. I Kuusamo kan distanser påverka logistikkostnaderna. Offert presenteras alltid tydligt innan arbetet börjar.',
        en: 'The exact price depends on property size, contents volume, distances, and special characteristics. In Kuusamo, distances can affect logistics costs. A clear quote is always provided before work begins.',
      },
      nearbyAreasContext: {
        fi: 'Kuusamon ulkopuolisista kohteista sovitaan tapauskohtaisesti – kysy rohkeasti.',
        sv: 'Vi betjänar Kuusamo. Ett större serviceområde avtalas vid behov från fall till fall.',
        en: 'We serve Kuusamo. Broader service areas are agreed on a case-by-case basis as needed.',
      },
    },
  },
  {
    key: 'lappeenranta',
    slug: { fi: 'lappeenranta', sv: 'lappeenranta', en: 'lappeenranta' },
    name: { fi: 'Lappeenranta', sv: 'Lappeenranta', en: 'Lappeenranta' },
    fi_inessive: 'Lappeenrannassa',
    fi_genitive: 'Lappeenrannan',
    fi_illative: 'Lappeenrantaan',
    fi_elative: 'Lappeenrannasta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Etelä-Karjalan Jätehuolto',
    region: { fi: 'Etelä-Karjala', sv: 'Södra Karelen', en: 'the South Karelia region' },
    fi_regionInessive: 'Etelä-Karjalassa',
    postcodeRange: [53100, 53840],
    nearby: ['Imatra', 'Taipalsaari', 'Lemi', 'Luumäki', 'Savitaipale', 'Ruokolahti'],
    neighborhoods: [
      'Keskusta', 'Lappee', 'Lauritsala', 'Tikka', 'Ranta-Kylä', 'Neljäkylä',
      'Lavansaari', 'Nuijamaa', 'Joutseno',
    ],
    hasServicePages: false,
    enrichment: {
      operationalContext: {
        fi: 'Lappeenrannassa tyhjennämme keskustan ja Sammonlahden kerrostaloja sekä Lauritsalan ja Pontuksen omakotitaloja. Rantakohteissa kulkureitit ja pihat vaikuttavat siihen, miten tavarat saadaan autoon.',
        sv: 'I Lappeenrantas flerfamiljshus påverkar trappor, hissens tillgänglighet och parkeringsfaktorer arbetsarrangemangen. I fristående hus kan möbler och saker finnas i flera våningar, garaget och ett separat förråd. På strandtomter kan byggnadernas särskilda egenskaper påverka logistiken.',
        en: 'In Lappeenranta apartment buildings, stairs, elevator availability, and parking factors affect work arrangements. In detached houses, items may be in multiple floors, garages, and separate storage. On waterfront properties, building characteristics can affect logistics.',
      },
      storageDetails: {
        fi: 'Taloyhtiöissä on yleensä kellarivarastot, omakotitaloissa lisäksi autotallit ja ulkovarastot. Ne käydään läpi samalla käynnillä.',
        sv: 'Lägenheter har ofta källarförråd eller förrådsandelar som tillhör hyresgästerna. Fristående hus kan ha separata förråd, uthusförråd eller andra förvaringsutrymmen som kräver särskild hantering.',
        en: 'Apartments often have basement storage or tenant storage units. Detached houses may have separate storage buildings, yard storage, or other storage spaces requiring special handling.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Lappeenrannassa?',
        sv: 'Bor du utanför Lappeenranta eller utomlands?',
        en: 'Living outside Lappeenranta or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'En dödsbo eller lägenhetstömning kan också ordnas på distans. Det är viktigt med avtalad dokumentation, fotodokumentation under arbetets olika stadier och arrangemang för nyckelöverlämnande. Vi är lämpliga partners för dödsboförvaltare och juridiska firmor.',
        en: 'Estate or apartment clearing can also be arranged remotely. What matters is agreed documentation, photo reports at different stages, and key handover arrangements. We are a suitable partner for estate administrators and law firms.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, kodin koosta, kerroksesta ja kierrätyksen määrästä. Kiinteä hinta sisältää kuljetukset ja jätemaksut.',
        sv: 'Priset beräknas utifrån objektets storlek, mängden innehål, transportavståndet och avfallshantering. Varierande transportavstånd inom Lappeenranta kan påverka prissättningen. Ett tydligt erbjudande ges innan arbetet börjar.',
        en: 'Pricing is based on property size, contents volume, transport distance, and waste management. Varying transport distances within Lappeenranta can affect pricing. A clear quote is provided before work begins.',
      },
      nearbyAreasContext: {
        fi: 'Lappeenrannan lisäksi tyhjennämme koteja Imatralla, Taipalsaarella, Lemillä ja Luumäellä.',
        sv: 'Vi betjänar Lappeenranta och omkringliggande kommuner. I Imatra, Taipalsaari och andra närliggande kommuner som Lemi och Luumäki utför vi regelbundna uppdrag. Avstånd beaktas i offerten.',
        en: 'We serve Lappeenranta and surrounding municipalities. In Imatra, Taipalsaari, and other nearby municipalities like Lemi and Luumäki, we regularly carry out jobs. Distances are factored into the quote.',
      },
    },
  },
  {
    key: 'hanko',
    slug: { fi: 'hanko', sv: 'hanko', en: 'hanko' },
    name: { fi: 'Hanko', sv: 'Hangö', en: 'Hanko' },
    fi_inessive: 'Hangossa',
    fi_genitive: 'Hangon',
    fi_illative: 'Hankoon',
    fi_elative: 'Hangosta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: "Rosk'n Roll",
    region: { fi: 'Uusimaa', sv: 'Nyland', en: 'the Uusimaa region' },
    fi_regionInessive: 'Uudellamaalla',
    postcodeRange: [10900, 10940],
    nearby: [],
    neighborhoods: [
      'Keskusta', 'Pohjoinen', 'Läntinen', 'Itäinen', 'Eteläinen', 'Satama',
      'Tallbacka', 'Klobba', 'Lappvik',
    ],
    hasServicePages: false,
    enrichment: {
      operationalContext: {
        fi: 'Hangossa kohteina on keskustan vanhoja puutaloja, kerrostaloasuntoja ja kesähuviloita. Rannan läheisyys ja kapeat kadut vaikuttavat siihen, miten auto saadaan lähelle ovea.',
        sv: 'Hangös bostäder och fastigheter ligger ofta nära stranden, vilket kan påverka arbetets logistik. I gamla centrumbyggnader kan trappor och avstånd påverka arrangemangen. I fristående hus och fritidsbostäder kan det finnas separata förråd och uthus.',
        en: 'Hanko properties are often located near the coast, which can affect work logistics. In older downtown buildings, stairs and distances can impact arrangements. In detached houses and cottages, there may be separate storage and outbuildings.',
      },
      storageDetails: {
        fi: 'Huviloissa ja omakotitaloissa on usein useita pihavarastoja ja ulkorakennuksia. Sovitaan etukäteen, mitkä niistä tyhjennetään.',
        sv: 'Hangös lägenheter kan ha källaryta, vind eller små förråd. I fritidsbostäder och på strandtomter kan det finnas flera separata byggnader eller gårdsförråd.',
        en: 'Hanko properties may have basement storage, attic space, or small storage rooms. Cottages and waterfront properties may have several outbuildings or yard storage units.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Hangossa?',
        sv: 'Bor du utanför Hangö eller utomlands?',
        en: 'Living outside Hanko or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'Lokalens tömning kan ofta ordnas utan att beställaren behöver närvara. Nyckelöverlämnande, objektuppgifter och på förhand avtalade instruktioner möjliggör fjärrhantering. Passar väl för dödsbodelägare och personer som säljer bostäder.',
        en: 'Property clearing can often be arranged without you being present. Key handover, property details, and pre-agreed instructions enable remote arrangement. Ideal for estate shareholders and those selling properties.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat tavaramäärä, rakennusten määrä ja kulkureitti. Saat kiinteän hinnan ennen työn alkua.',
        sv: 'Det exakta priset beror på objektets storlek, innehållets mängd, platsen och särskilda karakteristika. Speciell logistik för strandtomter kan beaktas i prissättningen. Offert ges alltid på förhand tydligt.',
        en: 'The exact price depends on property size, contents volume, location factors, and special characteristics. Special logistics for waterfront properties can be considered in pricing. A clear quote is always provided in advance.',
      },
      nearbyAreasContext: {
        fi: 'Hangossa työ voidaan hoitaa joko paikan päällä kanssasi tai kokonaan etänä – kumpi sinulle sopii.',
        sv: 'Vi betjänar Hangö. Tömningstjänsten ordnas på distans eller på plats beroende på vad som passar kunden bäst.',
        en: 'We serve Hanko. Clearing service is arranged remotely or on-site, depending on what works best for you.',
      },
    },
  },
  {
    key: 'salo',
    slug: { fi: 'salo', sv: 'salo', en: 'salo' },
    name: { fi: 'Salo', sv: 'Salo', en: 'Salo' },
    fi_inessive: 'Salossa',
    fi_genitive: 'Salon',
    fi_illative: 'Saloon',
    fi_elative: 'Salosta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Rouskis',
    region: { fi: 'Varsinais-Suomi', sv: 'Egentliga Finland', en: 'the Southwest Finland region' },
    fi_regionInessive: 'Varsinais-Suomessa',
    postcodeRange: [24100, 24840],
    nearby: ['Halikko', 'Perniö', 'Muurla', 'Kisko'],
    neighborhoods: [
      'Keskusta', 'Sipilä', 'Koski', 'Jäätilä', 'Kemiö', 'Pyhällys',
      'Honkanen', 'Metsätalo', 'Varala',
    ],
    hasServicePages: false,
    enrichment: {
      operationalContext: {
        fi: 'Salossa tyhjennämme keskustan kerrostaloja sekä Halikon, Perniön ja ympäristön omakotitaloja. Pientaloissa tavaraa on usein useassa kerroksessa, autotallissa ja ulkovarastossa.',
        sv: 'I Salos objekt varierar byggnadernas storlek och typ. I flerfamiljshus kan hissens tillgänglighet och trappors praktikalitet påverka arbetsarrangemangen. I fristående hus kan möbler och saker finnas i flera våningar, garaget eller ett separat förråd.',
        en: 'In Salo, properties vary in size and type. In apartment buildings, elevator availability and stair practicality can affect work arrangements. In detached houses, items may be in multiple floors, garages, and separate storage.',
      },
      storageDetails: {
        fi: 'Kerrostaloissa on tavallisesti kellarikomerot, omakotitaloissa myös autotalli ja ulkovarasto. Ne tyhjennetään samalla.',
        sv: 'Lägenheter i Salo har ofta källaryta eller förrådsandelar. Fristående hus kan ha separata förråd eller uthusförråd. Deras särskilda hantering beaktas vid arbetsplaneringen.',
        en: 'Apartments in Salo often have basement storage or storage unit shares. Detached houses may have separate storage or yard storage. Their special handling is considered in work planning.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Salossa?',
        sv: 'Bor du utanför Salo eller utomlands?',
        en: 'Living outside Salo or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'Lokalens tömning kan ofta genomföras utan att uppdragsgivaren behöver närvara under arbetets gång. Nyckelöverlämnande, arbetets omfattning, föremål att spara och dokumentation avtals på förhand.',
        en: 'Property clearing can often be arranged without you needing to be present during work. Key handover, work scope, items to preserve, and documentation are agreed in advance.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, kodin koosta, varastoista ja kierrätyksen määrästä. Kiinteä hinta kirjallisena ennen aloitusta.',
        sv: 'Det exakta priset beror på objektets storlek, mängden innehål, förrådsytorna och omfattningen av avfallshantering. Transportavstånden inom Salo kan påverka prissättningen. Ett erbjudande presenteras alltid skriftligt på förhand.',
        en: 'The exact price depends on property size, contents volume, storage availability, and waste management scope. Transport distances within Salo can affect pricing. A quote is always provided in writing in advance.',
      },
      nearbyAreasContext: {
        fi: 'Salon keskustan lisäksi tyhjennämme koteja Halikossa, Perniössä, Kiskossa ja muualla Salon seudulla.',
        sv: 'Vi betjänar Salo och närliggande kommuner. I Halikko, Perniö och andra närområden som Muurla och Kisko utför vi uppdrag efter behov. Transportavstånden beaktas i offerten.',
        en: 'We serve Salo and nearby municipalities. In Halikko, Perniö, and other nearby areas like Muurla and Kisko, we carry out jobs as needed. Transport distances are factored into the quote.',
      },
    },
  },
  {
    key: 'kotka',
    slug: { fi: 'kotka', sv: 'kotka', en: 'kotka' },
    name: { fi: 'Kotka', sv: 'Kotka', en: 'Kotka' },
    fi_inessive: 'Kotkassa',
    fi_genitive: 'Kotkan',
    fi_illative: 'Kotkaan',
    fi_elative: 'Kotkasta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Kymenlaakson Jäte',
    region: { fi: 'Kymenlaakso', sv: 'Kymmenedalen', en: 'the Kymi region' },
    fi_regionInessive: 'Kymenlaaksossa',
    postcodeRange: [48100, 48840],
    nearby: ['Hamina', 'Pyhtää', 'Virolahti', 'Miehikkälä'],
    neighborhoods: [
      'Keskusta', 'Kantakaupunki', 'Langinkoski', 'Hirviniemi', 'Metsäkylä', 'Karhula',
      'Haapasaari', 'Sunila', 'Utti',
    ],
    hasServicePages: false,
    enrichment: {
      operationalContext: {
        fi: 'Kotkassa tyhjennämme Kotkansaaren ja Karhulan kerrostaloja sekä ympäristön omakotitaloja. Kerrostaloissa hissi ja lastauspaikka ratkaisevat, pientaloissa autotallit ja varastot.',
        sv: 'I Kotkas flerfamiljshus kan trappor, hissens tillgänglighet och lastningsavståndet påverka arbetsarrangemangen. I fristående hus kan möbler och saker finnas i flera våningar, garaget och ett separat förråd. I industrimrådets fastigheter är lagringsytor och lastningsalternativ viktiga faktorer.',
        en: 'In Kotka apartment buildings, stairs, elevator availability, and loading distance can affect work arrangements. In detached houses, items may be in multiple floors, garages, and separate storage. For industrial area properties, storage spaces and loading options are important factors.',
      },
      storageDetails: {
        fi: 'Taloyhtiöissä on kellarivarastot, omakotitaloissa lisäksi autotallit ja pihavarastot. Kerro kaikista tiloista etukäteen.',
        sv: 'Lägenheter har ofta källarförråd eller förrådsandelar för hyresgäster. Fristående hus kan ha separata förråd, garage eller uthusförråd. I industribyggnader kan förrådsytor vara mer omfattande.',
        en: 'Apartments often have basement storage or tenant storage units. Detached houses may have separate storage, garages, or yard storage. Industrial buildings may have larger storage areas.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Kotkassa?',
        sv: 'Bor du utanför Kotka eller utomlands?',
        en: 'Living outside Kotka or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'En dödsbo eller lägenhetstömning kan också ordnas på distans. Det är viktigt med avtalad dokumentation, fotodokumentation under arbetets olika stadier och arrangemang för nyckelöverlämnande. Vi är lämpliga partners för dödsboförvaltare och juridiska firmor.',
        en: 'Estate or apartment clearing can also be arranged remotely. What matters is agreed documentation, photo reports at different stages, and key handover arrangements. We are a suitable partner for estate administrators and law firms.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, kodin koosta, kerroksesta ja kierrätyksen määrästä. Kiinteä hinta sisältää kuljetukset ja jätemaksut.',
        sv: 'Priset beräknas utifrån objektets storlek, mängden innehål, transportavståndet och avfallshantering. Varierande transportavståndet inom Kotka kan påverka prissättningen. Ett tydligt erbjudande ges innan arbetet börjar.',
        en: 'Pricing is based on property size, contents volume, transport distance, and waste management. Varying transport distances within Kotka can affect pricing. A clear quote is provided before work begins.',
      },
      nearbyAreasContext: {
        fi: 'Kotkan lisäksi tyhjennämme koteja Haminassa, Pyhtäällä, Virolahdella ja Miehikkälässä.',
        sv: 'Vi betjänar Kotka och omkringliggande kommuner. I Hamina, Pyhtää och andra närliggande kommuner som Virolahti och Miehikkälä utför vi regelbundna uppdrag. Transportavstånden beaktas i schemat och kostnaderna.',
        en: 'We serve Kotka and surrounding municipalities. In Hamina, Pyhtää, and other nearby municipalities like Virolahti and Miehikkälä, we regularly carry out jobs. Transport distances are factored into schedules and costs.',
      },
    },
  },
  {
    key: 'pori',
    slug: { fi: 'pori', sv: 'bjorneborg', en: 'pori' },
    name: { fi: 'Pori', sv: 'Björneborg', en: 'Pori' },
    fi_inessive: 'Porissa',
    fi_genitive: 'Porin',
    fi_illative: 'Poriin',
    fi_elative: 'Porista',
    region: { fi: 'Satakunta', sv: 'Satakunta', en: 'the Satakunta region' },
    fi_regionInessive: 'Satakunnassa',
    postcodeRange: [28100, 28900],
    nearby: ['Ulvila', 'Nakkila', 'Harjavalta'],
    neighborhoods: [
      'Keskusta', 'Meri-Pori', 'Noormarkku', 'Pihlava', 'Väinölä', 'Sampola',
      'Ulvila', 'Vähärauma', 'Toejoki',
    ],
    // Finnish-only city copy (sv/en sections stay hidden until written).
    enrichment: {
      operationalContext: {
        fi: 'Porissa kohteina on keskustan kerrostaloja sekä Pormestarinluodon, Ruosniemen ja Noormarkun omakotitaloja. Yyterin ja Reposaaren suunnalla tyhjennämme myös kesäasuntoja ulkorakennuksineen.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat tavaramäärä, kodin koko, ulkorakennukset ja kierrätyksen määrä. Saat kiinteän hinnan ennen aloitusta.',
      },
      nearbyAreasContext: {
        fi: 'Porin keskustan lisäksi tyhjennämme koteja koko Porin seudulla, myös Noormarkussa ja Ahlaisissa.',
      },
    },
  },
  {
    key: 'porvoo',
    slug: { fi: 'porvoo', sv: 'borga', en: 'porvoo' },
    name: { fi: 'Porvoo', sv: 'Borgå', en: 'Porvoo' },
    fi_inessive: 'Porvoossa',
    fi_genitive: 'Porvoon',
    fi_illative: 'Porvooseen',
    fi_elative: 'Porvoosta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Itä-Uudenmaan Jätehuolto',
    region: { fi: 'Uusimaa', sv: 'Nyland', en: 'the Uusimaa region' },
    fi_regionInessive: 'Uudellamaalla',
    postcodeRange: [6100, 6200],
    nearby: ['Sipoo', 'Askola', 'Myrskylä', 'Pukkila'],
    neighborhoods: [
      'Keskusta', 'Vanha kaupunki', 'Näsi', 'Kevätkumpu', 'Tarmola',
      'Gammelbacka', 'Saksankylä', 'Hamari', 'Emäsalo', 'Haikkoo',
    ],
    // Finnish-only city copy (sv/en sections stay hidden until written).
    enrichment: {
      operationalContext: {
        fi: 'Porvoossa tyhjennämme Vanhan kaupungin puutaloja, keskustan ja Kevätkummun kerrostaloja sekä Hamarin ja Emäsalon omakotitaloja. Vanhassa kaupungissa kapeat kadut ja portaikot suunnitellaan etukäteen.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, kodin koosta ja kantoreitistä. Kiinteä hinta sisältää kuljetukset ja jätemaksut.',
      },
      nearbyAreasContext: {
        fi: 'Porvoon lisäksi tyhjennämme koteja Sipoossa, Askolassa, Myrskylässä ja Pukkilassa.',
      },
    },
  },
  {
    key: 'vaasa',
    slug: { fi: 'vaasa', sv: 'vasa', en: 'vaasa' },
    name: { fi: 'Vaasa', sv: 'Vasa', en: 'Vaasa' },
    fi_inessive: 'Vaasassa',
    fi_genitive: 'Vaasan',
    fi_illative: 'Vaasaan',
    fi_elative: 'Vaasasta',
    // Regional municipal waste operator (the destination for non-reusable
    // items). Verify before launch if the region's operator changes.
    waste: 'Stormossen',
    region: { fi: 'Pohjanmaa', sv: 'Österbotten', en: 'the Ostrobothnia region' },
    fi_regionInessive: 'Pohjanmaalla',
    postcodeRange: [65100, 65380],
    nearby: ['Mustasaari', 'Laihia', 'Vöyri', 'Maalahti'],
    neighborhoods: [
      'Palosaari', 'Vöyrinkaupunki', 'Gerby', 'Sundom', 'Huutoniemi',
      'Ristinummi', 'Suvilahti', 'Isolahti',
    ],
    enrichment: {
      operationalContext: {
        fi: 'Vaasassa tyhjennämme keskustan kerrostaloja, Palosaaren puutaloja ja Gerbyn, Sundomin ja Ristinummen pientaloja. Kerrostaloissa ratkaisevat hissi ja kantomatka, pientaloissa autotallit ja pihavarastot.',
        sv: 'Objekten i Vasa varierar från höghuslägenheter i centrum till egnahemshus och radhus i närområdena. Det praktiska genomförandet kan påverkas av exempelvis tillträde, våningsplan, hiss, förråd och möjligheten att komma nära entrén med bil.',
        en: 'Vaasa housing varies greatly - apartment buildings downtown, detached and row houses in surrounding areas. Access routes, floors, elevators and parking near the entrance affect how the work is arranged.',
      },
      storageDetails: {
        fi: 'Kerrostaloissa on yleensä oma varastokoppi tai yhteinen kellari, pientaloissa usein myös erillinen pihavarasto. Kaikki tilat tyhjennetään samalla kertaa.',
        sv: 'Lägenheter i Vasa har ofta privata förråd eller gemensamma källarutrymmen. Vissa områden, särskilt i Sundom och Huutoniemi, kan ha separata gårdsförråd. Deras plats och tillgänglighet beaktas vid arbetsplaneringen.',
        en: 'Vaasa apartments typically have private storage or shared basement areas. Some areas, particularly in Sundom and Huutoniemi, may have separate yard storage. Location and accessibility are considered in job planning.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Vaasassa?',
        sv: 'Bor du någonstans annars eller utomlands?',
        en: 'Living elsewhere or abroad?',
      },
      remoteServiceBody: {
        fi: 'Avaimet voi lähettää postitse tai jättää sovittuun paikkaan, ja säästettävät tavarat kirjataan etukäteen. Saat kuvat ennen ja jälkeen – sinun ei tarvitse matkustaa paikalle.',
        sv: 'Tömningen kan ordnas på distans. Nyckelöverlämnande, arbetets omfattning och dokumentation avtals. Denna tjänst är väl lämpad för dödsbodelägare och dödsboförvaltare för vilka avstånd kan vara ett hinder.',
        en: 'Clearing can be arranged remotely. Key handover, work scope, and documentation are agreed. This service is ideal for estate shareholders and administrators for whom distance is a barrier.',
      },
      priceFactors: {
        fi: 'Hinta riippuu tavaramäärästä, varastoista ja kierrätyksen määrästä. Kuljetukset Vaasan sisällä ja lähikuntiin sisältyvät kiinteään hintaan.',
        sv: 'Priset beror på objektets storlek, mängden möbler, förekomsten av förrådsytor och omfattningen av avfallshantering. Transportavstånd inom och omkring Vasa kan påverka priset. Ett erbjudande presenteras alltid skriftligt i förväg.',
        en: 'Pricing depends on property size, contents volume, storage availability, and waste management scope. Transport distances within and around Vaasa can affect the price. A quote is always provided in writing beforehand.',
      },
      nearbyAreasContext: {
        fi: 'Vaasan lisäksi tyhjennämme koteja Mustasaaressa, Laihialla, Vöyrillä ja Maalahdessa.',
        sv: 'Vi betjänar Vasa och närliggande kommuner som Mustasaari, Laihia, Vörå och Malax. Tjänsten till dessa kommuner är regelbunden. Transportavstånden beaktas i schemat och kostnaderna.',
        en: 'We serve Vaasa and nearby municipalities including Mustasaari, Laihia, Vörå, and Malax. Service to these municipalities is regular. Transport distances are factored into schedules and costs.',
      },
    },
  },

  {
    key: 'seinajoki',
    slug: { fi: 'seinajoki', sv: 'seinajoki', en: 'seinajoki' },
    name: { fi: 'Seinäjoki', sv: 'Seinäjoki', en: 'Seinäjoki' },
    fi_inessive: 'Seinäjoella',
    fi_genitive: 'Seinäjoen',
    fi_illative: 'Seinäjoelle',
    fi_elative: 'Seinäjoelta',
    waste: 'Lakeuden Etappi',
    region: { fi: 'Etelä-Pohjanmaa', sv: 'Södra Österbotten', en: 'the South Ostrobothnia region' },
    fi_regionInessive: 'Etelä-Pohjanmaalla',
    // Core Seinäjoki range incl. Nurmo/Peräseinäjoki areas — verify against
    // postinumero listings before relying on it for edge postcodes.
    postcodeRange: [60100, 60800],
    nearby: ['Lapua', 'Ilmajoki', 'Kurikka', 'Kauhava'],
    neighborhoods: [
      'Keskusta', 'Törnävä', 'Kasperi', 'Jouppi', 'Hyllykallio', 'Pajuluoma',
      'Kärjenkoski', 'Nurmo', 'Ylistaro', 'Peräseinäjoki',
    ],
    enrichment: {
      operationalContext: {
        fi: 'Seinäjoella kohteet ovat usein omakoti- ja rivitaloja sekä keskustan ja Kasperin kerrostaloja. Omakotitaloissa tavaraa on tyypillisesti myös autotallissa, ulkorakennuksissa ja vintillä, mikä otetaan huomioon jo tarjousvaiheessa. Kerrostaloissa työhön vaikuttavat kerros, hissi ja pysäköinti lähelle porrasta.',
        sv: 'I Seinäjoki är objekten ofta egnahems- och radhus samt höghus i centrum och Kasperi. I egnahemshus finns det ofta saker även i garage, uthus och på vinden, vilket beaktas redan i offerten. I höghus påverkas arbetet av våning, hiss och parkering nära trappan.',
        en: 'In Seinäjoki, jobs are often detached and terraced houses as well as apartment buildings in the centre and Kasperi. Detached houses typically also have items in garages, outbuildings and attics, which we account for in the quote. In apartment buildings, the floor, lift and parking near the stairwell affect the work.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Seinäjoella?',
        sv: 'Bor du inte i Seinäjoki?',
        en: 'Not living in Seinäjoki?',
      },
      remoteServiceBody: {
        fi: 'Moni Etelä-Pohjanmaan kuolinpesän osakas asuu pääkaupunkiseudulla tai ulkomailla. Hoidamme tyhjennyksen etänä: avainten luovutus, työn rajaus ja kuvat ennen ja jälkeen sovitaan etukäteen.',
        sv: 'Många delägare i dödsbon i Södra Österbotten bor i huvudstadsregionen eller utomlands. Vi sköter tömningen på distans: nyckelöverlämning, arbetets omfattning och bilder före och efter avtalas i förväg.',
        en: 'Many estate shareholders in South Ostrobothnia live in the capital region or abroad. We handle the clearing remotely: key handover, scope of work and before-and-after photos are agreed in advance.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat kohteen koko, tavaramäärä, ulkorakennukset ja varastot sekä kierrätyksen ja jätehuollon määrä. Kuljetukset Seinäjoelta lähikuntiin sisältyvät tarjoukseen, ja hinta sovitaan aina kirjallisesti ennen työn aloittamista.',
        sv: 'Priset påverkas av objektets storlek, mängden saker, uthus och förråd samt mängden återvinning och avfallshantering. Transporter från Seinäjoki till grannkommunerna ingår i offerten, och priset avtalas alltid skriftligt innan arbetet börjar.',
        en: 'The price depends on the size of the property, the amount of contents, outbuildings and storage, and the volume of recycling and waste handling. Transport between Seinäjoki and nearby municipalities is included in the quote, and the price is always agreed in writing before work starts.',
      },
      nearbyAreasContext: {
        fi: 'Palvelemme Seinäjoen lisäksi lähikuntia, kuten Lapuaa, Ilmajokea, Kurikkaa ja Kauhavaa.',
        sv: 'Utöver Seinäjoki betjänar vi grannkommuner som Lappo, Ilmola, Kurikka och Kauhava.',
        en: 'Besides Seinäjoki we serve nearby municipalities such as Lapua, Ilmajoki, Kurikka and Kauhava.',
      },
    },
  },
  {
    key: 'kokkola',
    slug: { fi: 'kokkola', sv: 'karleby', en: 'kokkola' },
    name: { fi: 'Kokkola', sv: 'Karleby', en: 'Kokkola' },
    fi_inessive: 'Kokkolassa',
    fi_genitive: 'Kokkolan',
    fi_illative: 'Kokkolaan',
    fi_elative: 'Kokkolasta',
    waste: 'Ekorosk',
    region: { fi: 'Keski-Pohjanmaa', sv: 'Mellersta Österbotten', en: 'the Central Ostrobothnia region' },
    fi_regionInessive: 'Keski-Pohjanmaalla',
    postcodeRange: [67100, 67900],
    nearby: ['Kruunupyy', 'Kannus', 'Kaustinen', 'Kalajoki'],
    neighborhoods: [
      'Keskusta', 'Neristan', 'Hakalahti', 'Koivuhaka', 'Mäntykangas', 'Rytikari',
      'Ykspihlaja', 'Halkokari', 'Kaarlela', 'Kälviä', 'Lohtaja',
    ],
    enrichment: {
      operationalContext: {
        fi: 'Kokkolassa tyhjennettävät kohteet vaihtelevat Neristanin vanhoista puutaloista keskustan kerrostaloihin ja Kälviän ja Lohtajan omakotitaloihin. Vanhoissa puutaloissa kapeat portaat ja vintit vaikuttavat kantamiseen, maaseudun kohteissa taas ulkorakennukset ja pitkät pihamatkat.',
        sv: 'I Karleby varierar objekten från de gamla trähusen i Neristan till höghus i centrum och egnahemshus i Kelviå och Lochteå. I gamla trähus påverkar smala trappor och vindar bärandet, på landsbygden i stället uthus och långa gårdsavstånd.',
        en: 'In Kokkola, properties range from the old wooden houses of Neristan to apartment buildings in the centre and detached houses in Kälviä and Lohtaja. In old wooden houses, narrow stairs and attics affect the carrying; in rural properties, outbuildings and long yard distances do.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Kokkolassa?',
        sv: 'Bor du inte i Karleby?',
        en: 'Not living in Kokkola?',
      },
      remoteServiceBody: {
        fi: 'Hoidamme Kokkolan kohteen tyhjennyksen myös silloin, kun omaiset asuvat muualla Suomessa tai ulkomailla. Avainten luovutus, työn rajaus ja valokuvat sovitaan etukäteen, ja palvelemme sekä suomeksi että ruotsiksi.',
        sv: 'Vi tömmer objekt i Karleby även när de anhöriga bor på annat håll i Finland eller utomlands. Nyckelöverlämning, arbetets omfattning och fotografier avtalas i förväg, och vi betjänar både på svenska och finska.',
        en: 'We clear properties in Kokkola even when relatives live elsewhere in Finland or abroad. Key handover, scope of work and photos are agreed in advance, and we serve customers in both Finnish and Swedish.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat kohteen koko, tavaramäärä, portaat ja ulkorakennukset sekä kierrätyksen määrä. Kuljetukset Kokkolan sisällä ja lähikuntiin sisältyvät kirjalliseen tarjoukseen.',
        sv: 'Priset påverkas av objektets storlek, mängden saker, trappor och uthus samt mängden återvinning. Transporter inom Karleby och till grannkommunerna ingår i den skriftliga offerten.',
        en: 'The price depends on the size of the property, the amount of contents, stairs and outbuildings, and the volume of recycling. Transport within Kokkola and to nearby municipalities is included in the written quote.',
      },
      nearbyAreasContext: {
        fi: 'Palvelemme Kokkolan lisäksi lähikuntia, kuten Kruunupyytä, Kannusta, Kaustista ja Kalajokea.',
        sv: 'Utöver Karleby betjänar vi grannkommuner som Kronoby, Kannus, Kaustby och Kalajoki.',
        en: 'Besides Kokkola we serve nearby municipalities such as Kruunupyy, Kannus, Kaustinen and Kalajoki.',
      },
    },
  },
  {
    key: 'pietarsaari',
    slug: { fi: 'pietarsaari', sv: 'jakobstad', en: 'pietarsaari' },
    name: { fi: 'Pietarsaari', sv: 'Jakobstad', en: 'Pietarsaari' },
    fi_inessive: 'Pietarsaaressa',
    fi_genitive: 'Pietarsaaren',
    fi_illative: 'Pietarsaareen',
    fi_elative: 'Pietarsaaresta',
    waste: 'Ekorosk',
    region: { fi: 'Pohjanmaa', sv: 'Österbotten', en: 'the Ostrobothnia region' },
    fi_regionInessive: 'Pohjanmaalla',
    postcodeRange: [68600, 68690],
    nearby: ['Pedersöre', 'Uusikaarlepyy', 'Luoto', 'Kruunupyy'],
    neighborhoods: [
      'Keskusta', 'Skata', 'Västermalm', 'Östermalm', 'Pirilö', 'Alholma',
      'Mjölnarbacken', 'Fäboda',
    ],
    enrichment: {
      operationalContext: {
        fi: 'Pietarsaaren kohteet ovat usein Skatan ja keskustan vanhoja puutaloja, kerrostaloja sekä lähialueiden omakotitaloja ja kesämökkejä. Puutaloissa kapeat portaat, vintit ja pihapiirin ulkorakennukset vaikuttavat työn järjestelyihin. Palvelemme Pietarsaaressa sekä suomeksi että ruotsiksi.',
        sv: 'Objekten i Jakobstad är ofta gamla trähus i Skata och centrum, höghus samt egnahemshus och sommarstugor i närområdet. I trähusen påverkar smala trappor, vindar och uthus på gården hur arbetet ordnas. Vi betjänar i Jakobstad både på svenska och finska.',
        en: 'Properties in Pietarsaari (Jakobstad) are often old wooden houses in Skata and the centre, apartment buildings, and detached houses and summer cottages nearby. In wooden houses, narrow stairs, attics and outbuildings affect how the work is arranged. We serve customers in Pietarsaari in both Finnish and Swedish.',
      },
      remoteServiceIntro: {
        fi: 'Asutko muualla kuin Pietarsaaressa?',
        sv: 'Bor du inte i Jakobstad?',
        en: 'Not living in Pietarsaari?',
      },
      remoteServiceBody: {
        fi: 'Moni pietarsaarelaisen kuolinpesän osakas asuu Ruotsissa tai muualla Suomessa. Hoidamme tyhjennyksen etänä: avaimet, työn rajaus ja kuvat ennen ja jälkeen sovitaan etukäteen.',
        sv: 'Många delägare i dödsbon i Jakobstad bor i Sverige eller på annat håll i Finland. Vi sköter tömningen på distans: nycklar, arbetets omfattning och bilder före och efter avtalas i förväg.',
        en: 'Many estate shareholders in Pietarsaari live in Sweden or elsewhere in Finland. We handle the clearing remotely: keys, scope of work and before-and-after photos are agreed in advance.',
      },
      priceFactors: {
        fi: 'Hintaan vaikuttavat kohteen koko, tavaramäärä, portaat ja ulkorakennukset sekä kierrätyksen ja jätehuollon määrä. Kuljetukset Pietarsaaresta lähikuntiin sisältyvät kirjalliseen tarjoukseen.',
        sv: 'Priset påverkas av objektets storlek, mängden saker, trappor och uthus samt mängden återvinning och avfallshantering. Transporter från Jakobstad till grannkommunerna ingår i den skriftliga offerten.',
        en: 'The price depends on the size of the property, the amount of contents, stairs and outbuildings, and the volume of recycling and waste handling. Transport between Pietarsaari and nearby municipalities is included in the written quote.',
      },
      nearbyAreasContext: {
        fi: 'Palvelemme Pietarsaaren lisäksi lähikuntia, kuten Pedersöreä, Uuttakaarlepyytä, Luotoa ja Kruunupyytä.',
        sv: 'Utöver Jakobstad betjänar vi grannkommuner som Pedersöre, Nykarleby, Larsmo och Kronoby.',
        en: 'Besides Pietarsaari we serve nearby municipalities such as Pedersöre, Uusikaarlepyy (Nykarleby), Luoto (Larsmo) and Kruunupyy (Kronoby).',
      },
    },
  },
];

export function getCityByKey(key) {
  return cities.find((c) => c.key === key);
}

export function getCityBySlug(lang, slug) {
  return cities.find((c) => c.slug[lang] === slug);
}
