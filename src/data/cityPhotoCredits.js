// ---------------------------------------------------------------------------
// Attribution for the real landmark photos used as each city page's hero
// background (src/assets/images/cities/*.jpg). All 11 are sourced from
// Wikimedia Commons and license-verified individually (checked directly on
// each file's own page — not assumed from a search snippet). Ten of the
// eleven are CC BY-SA / CC BY, which legally REQUIRE attribution wherever
// the image is used — that's what `caption` (rendered as a small credit
// line over the hero photo, see CityPage.astro) is for. Do not remove a
// caption without switching that city's photo to a CC0/public-domain one.
//
// landmarkName: what the photo actually shows, per language — used for the
// image's alt text so it describes real content, not decoration.
// ---------------------------------------------------------------------------
export const cityPhotoCredits = {
  helsinki: {
    landmarkName: {
      fi: 'Helsingin tuomiokirkko ja Senaatintori',
      sv: 'Helsingfors domkyrka och Senatstorget',
      en: 'Helsinki Cathedral and Senate Square',
    },
    author: 'Infrogmation',
    license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Helsinki_July_1996_-_Cathedral_and_Statue.jpg',
  },
  espoo: {
    landmarkName: {
      fi: 'Espoon tuomiokirkko',
      sv: 'Esbo domkyrka',
      en: 'Espoo Cathedral',
    },
    author: 'JKorpimies',
    license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tuomiokirkko_Espoo.jpg',
  },
  tampere: {
    landmarkName: {
      fi: 'Näsinneula ja Särkänniemi',
      sv: 'Näsinneula-tornet och Särkänniemi',
      en: 'The Näsinneula tower and Särkänniemi',
    },
    author: 'Cryonic07',
    license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:S%C3%A4rk%C3%A4nniemi_20150804.jpg',
  },
  vantaa: {
    landmarkName: {
      fi: 'Tiedekeskus Heureka Tikkurilassa',
      sv: 'Vetenskapscentret Heureka i Dickursby',
      en: 'The Heureka science centre in Tikkurila',
    },
    author: 'Simo Räsänen (Ximonic)',
    license: { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Science_centre_Heureka_in_Tikkurila,_Vantaa,_Finland,_2022_June.jpg',
  },
  oulu: {
    landmarkName: {
      fi: 'Oulun tuomiokirkko',
      sv: 'Uleåborgs domkyrka',
      en: 'Oulu Cathedral',
    },
    author: 'TeuvoSalmenjoki',
    license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Oulu_Cathedral_2020-07-03.jpg',
  },
  turku: {
    landmarkName: {
      fi: 'Turun linna',
      sv: 'Åbo slott',
      en: 'Turku Castle',
    },
    author: 'Superchilum',
    license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Turku_Castle_July_2024_92.jpg',
  },
  jyvaskyla: {
    landmarkName: {
      fi: 'Jyväskylän yliopiston Alvar Aallon suunnittelema päärakennus',
      sv: 'Jyväskylä universitets huvudbyggnad, ritad av Alvar Aalto',
      en: 'The University of Jyväskylä main building, designed by Alvar Aalto',
    },
    author: 'Yaamboo',
    license: { name: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jyu_main_building_2011-01-26.jpg',
  },
  lahti: {
    landmarkName: {
      fi: 'Lahden hyppyrimäet Salpausselällä',
      sv: 'Lahtis backhoppningsbackar vid Salpausselkä',
      en: 'The Lahti ski jumping hills at Salpausselkä',
    },
    author: 'Tiia Monto',
    license: { name: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lahti_-_ski_jumps4.jpg',
  },
  kuopio: {
    landmarkName: {
      fi: 'Puijon torni talvella',
      sv: 'Puijo-tornet på vintern',
      en: 'The Puijo Tower in winter',
    },
    author: 'Onkivesj',
    license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Puijon_torni_talvella.jpg',
  },
  pori: {
    landmarkName: {
      fi: 'Keski-Porin kirkko',
      sv: 'Björneborgs centralkyrka',
      en: 'Central Pori Church',
    },
    author: 'Joe K.',
    license: { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Keski-Porin_kirkko_(001).jpg',
  },
  porvoo: {
    landmarkName: {
      fi: 'Porvoon tuomiokirkko',
      sv: 'Borgå domkyrka',
      en: 'Porvoo Cathedral',
    },
    author: 'kallerna',
    license: { name: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Porvoo_Cathedral.jpg',
  },
  vaasa: {
    landmarkName: {
      fi: 'Vaasan kauppatori ja Rewell Center',
      sv: 'Vasa salutorg och Rewell Center',
      en: 'Vaasa market square and the Rewell Center',
    },
    author: 'Ypsilon from Finland',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vaasa_Market_Square_and_Rewell_Center.jpg',
  },
  joensuu: {
    landmarkName: {
      fi: 'Joensuun kaupunki',
      sv: 'Joensuu stad',
      en: 'Joensuu city',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
  savonlinna: {
    landmarkName: {
      fi: 'Savonlinnan kaupunki',
      sv: 'Savonlinna stad',
      en: 'Savonlinna city',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
  kuusamo: {
    landmarkName: {
      fi: 'Kuusamon kaupunki',
      sv: 'Kuusamo stad',
      en: 'Kuusamo city',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
  lappeenranta: {
    landmarkName: {
      fi: 'Lappeenrannan kaupunki',
      sv: 'Lappeenranta stad',
      en: 'Lappeenranta city',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
  hanko: {
    landmarkName: {
      fi: 'Hangon kaupunki',
      sv: 'Hangö stad',
      en: 'Hanko city',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
  salo: {
    landmarkName: {
      fi: 'Salon kaupunki',
      sv: 'Salo stad',
      en: 'Salo city',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
  kotka: {
    landmarkName: {
      fi: 'Kotkan kaupunki',
      sv: 'Kotka stad',
      en: 'Kotka city',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
  seinajoki: {
    // Placeholder (our own stock photo, not a landmark) until a real
    // seinajoki photo is supplied — alt text describes what the photo shows.
    landmarkName: {
      fi: 'Muuttolaatikoita tyhjennettävässä asunnossa',
      sv: 'Flyttlådor i en bostad som töms',
      en: 'Moving boxes in a home being cleared',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
  kokkola: {
    // Placeholder (our own stock photo, not a landmark) until a real
    // kokkola photo is supplied — alt text describes what the photo shows.
    landmarkName: {
      fi: 'Muuttolaatikoita tyhjennettävässä asunnossa',
      sv: 'Flyttlådor i en bostad som töms',
      en: 'Moving boxes in a home being cleared',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
  pietarsaari: {
    // Placeholder (our own stock photo, not a landmark) until a real
    // pietarsaari photo is supplied — alt text describes what the photo shows.
    landmarkName: {
      fi: 'Muuttolaatikoita tyhjennettävässä asunnossa',
      sv: 'Flyttlådor i en bostad som töms',
      en: 'Moving boxes in a home being cleared',
    },
    author: 'Kotityhjäksi',
    license: { name: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    sourceUrl: '',
  },
};
