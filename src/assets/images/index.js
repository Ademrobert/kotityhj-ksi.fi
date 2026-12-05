// ---------------------------------------------------------------------------
// Placeholder photography — free-license stock photos (Pexels License: free
// for commercial use, no attribution required) standing in for real
// Kotityhjäksi photography until the business supplies its own. Swap these
// imports for real photos before launch — see docs/BUILD_CHECKLIST.md.
// Imported (not referenced by URL) so Astro's build pipeline optimizes,
// resizes, and converts them to modern formats automatically.
// ---------------------------------------------------------------------------
import heroBoxes from './asunnon-varaston-tai-kuolinpesan-nopea-tyhjennys.jpg';
import moversSofa from './huonekalujen-ja-isojen-esineiden-poisvienti.jpg';
import moversCarrying from './kuolinpesan-tyhjennys-nopeasti-ja-kunnioittavasti.webp';
import cleanEmptyRoom from './clean-empty-room.jpg';
import declutterBoxes from './varaston-kellarin-ullakon-tyhjennys.jpg';
import recyclingHands from './recycling-hands.jpg';
import cleaningService from './cleaning-service.jpg';
import officeCleaning from './office-cleaning.jpg';
// Real, license-verified landmark photos (Wikimedia Commons — see
// src/data/cityPhotoCredits.js for author/license/source per city), one per
// city page's hero background — not placeholder stock, and not shared/
// cycled between cities like the generic photos above.
import helsinkiLandmark from './cities/helsinki.jpg';
import espooLandmark from './cities/espoo.jpg';
import tampereLandmark from './cities/tampere.jpg';
import vantaaLandmark from './cities/vantaa.jpg';
import ouluLandmark from './cities/oulu.jpg';
import turkuLandmark from './cities/turku.jpg';
import jyvaskylaLandmark from './cities/jyvaskyla.jpg';
import lahtiLandmark from './cities/lahti.jpg';
import kuopioLandmark from './cities/kuopio.jpg';
import poriLandmark from './cities/pori.jpg';
import porvooLandmark from './cities/porvoo.jpg';
import vaasaLandmark from './cities/vaasa.jpg';
// The real Renovim Oy logo (not a placeholder like the
// photography above) — supplied directly by the business.
import logo from './logo.png';
// Icon-only crop of the same logo (hexagon mark, no "Kotityhjäksi Renovim
// Oy" wordmark) — the full logo's baked-in text is illegible at the header's
// small mobile size, so the header uses this mark there instead.
import logoIcon from './logo-icon.png';

export const images = {
  heroBoxes,
  moversSofa,
  moversCarrying,
  cleanEmptyRoom,
  declutterBoxes,
  recyclingHands,
  cleaningService,
  officeCleaning,
  logo,
  logoIcon,
};

// One representative image per service, reused across that service's page.
export const serviceImages = {
  'estate-clearing': moversCarrying,
  'move-out-cleaning': cleaningService,
  'apartment-clearing': moversSofa,
  'storage-clearing': declutterBoxes,
  'removal-recycling': recyclingHands,
  'furniture-removal': moversSofa,
  'final-cleaning': cleanEmptyRoom,
  'business-services': officeCleaning,
  'summer-cottage-clearing': declutterBoxes,
};

// One real, distinct landmark photo per city — see src/data/cityPhotoCredits.js
// for what each shows and its required attribution.
// Note: new cities use placeholder stock images until real landmark photos are supplied.
export const cityImages = {
  helsinki: helsinkiLandmark,
  espoo: espooLandmark,
  tampere: tampereLandmark,
  vantaa: vantaaLandmark,
  oulu: ouluLandmark,
  turku: turkuLandmark,
  jyvaskyla: jyvaskylaLandmark,
  lahti: lahtiLandmark,
  kuopio: kuopioLandmark,
  pori: poriLandmark,
  porvoo: porvooLandmark,
  vaasa: vaasaLandmark,
  // Placeholder images for new cities — replace with real landmark photos
  joensuu: heroBoxes,
  savonlinna: heroBoxes,
  kuusamo: heroBoxes,
  lappeenranta: heroBoxes,
  hanko: heroBoxes,
  salo: heroBoxes,
  kotka: heroBoxes,
  seinajoki: heroBoxes,
  kokkola: heroBoxes,
  pietarsaari: heroBoxes,
};

// One representative cover image per blog category (reused across every
// post in that category, the same "cycle a small real photo set" approach
// already used for city pages above) rather than one fabricated-distinct
// photo per article — keyed by the category slugs in src/data/pageSlugs.js.
export const blogCategoryImages = {
  kuolinpesa: moversCarrying,
  'muutto-ja-myynti': moversSofa,
  siivous: cleaningService,
  'kierratys-ja-ymparisto': recyclingHands,
  'vinkit-ja-oppaat': declutterBoxes,
};
