// ---------------------------------------------------------------------------
// The 9 services, each a dedicated page in fi/sv/en. Slugs are NOT localized
// per language (unlike cities) — the brief specifies one canonical slug per
// service used under /, /sv/, /en/. Content per language is written directly
// (native adaptation, not machine translation) rather than composed from
// templates, since each service needs genuinely distinct scope/pricing/FAQ
// content — see docs/TRANSLATION_GLOSSARY.md for the human-review checklist.
//
// `pesanhoitajille` (estate administrators & lawyers) is the 9th service in
// the brief but already exists as its own richer B2B page — see
// src/components/pages/ProfessionalsPage.astro — so it's referenced here
// only for cross-linking (icon/slug/title), not duplicated with its own
// full service-page content.
// ---------------------------------------------------------------------------

export const services = [
  {
    key: 'estate-clearing',
    slug: 'kuolinpesan-tyhjennys',
    icon: '🏠',
    isFlagship: true,
    fi: {
      title: 'Kuolinpesän tyhjennys',
      blurb: 'Edesmenneen läheisen koti tyhjäksi rauhassa ja huolella.',
      h1: 'Kuolinpesän tyhjennys – me hoidamme raskaan työn',
      metaTitle: 'Kuolinpesän tyhjennys | Kotityhjäksi | Hinta 24 h',
      metaDescription: 'Kuolinpesän tyhjennys kiinteällä hinnalla: arvoesineet ja paperit talteen, lajittelu, kierrätys ja loppusiivous. Onnistuu myös etänä. Hinta 24 tunnissa.',
      intro: 'Kun läheinen kuolee, kodin tyhjentäminen on usein viimeinen asia, jota jaksaa ajatella. Me teemme sen puolestasi: käymme kodin läpi rauhassa, otamme tärkeät tavarat talteen ja viemme loput eteenpäin – sinun ei tarvitse kantaa yhtään laatikkoa.',
      included: [
        'Huonekalujen ja kaiken irtaimiston poisvienti',
        'Lajittelu: mitä säästetään, myydään, lahjoitetaan ja kierrätetään',
        'Arvoesineet, korut ja asiakirjat ensin talteen ja omaisille',
        'Kierrätys ja jätehuolto – selvitys pyydettäessä',
        'Loppusiivous, jotta asunto on valmis myyntiin tai luovutukseen',
        'Yhteydenpito myös pesänhoitajan tai asianajajan kanssa',
      ],
      pricingNote: 'Hintaan vaikuttavat asunnon koko, tavaramäärä ja se, haluatko myös siivouksen. Saat kiinteän hinnan kirjallisena ennen kuin työ alkaa.',
      faq: [
        {
          q: 'Voitteko tyhjentää kodin, vaikka emme pääse paikalle?',
          a: 'Voimme. Monet omaiset asuvat kaukana. Avaimet ja ohjeet sovitaan etänä, ja saat kuvat ennen ja jälkeen työn.',
        },
        {
          q: 'Miten arvoesineet ja paperit käsitellään?',
          a: 'Ne kerätään talteen ensimmäiseksi ja luovutetaan sovitulle omaiselle tai pesänhoitajalle ennen kuin muuta tavaraa viedään.',
        },
        {
          q: 'Kuinka nopeasti pääsette aloittamaan?',
          a: 'Hinnan saat vuorokauden sisällä. Itse työ sovitaan sinulle sopivaan aikaan – usein jo samalla viikolla.',
        },
        {
          q: 'Paljonko kuolinpesän tyhjennys maksaa?',
          a: 'Se riippuu kodin koosta ja tavaramäärästä. Lähetä kuvat tai kerro tilanteesta, niin saat kiinteän hinnan ilman sitoumuksia.',
        },
        {
          q: 'Voiko myyntikelpoiset tavarat myydä?',
          a: 'Voi. Arvokkaammat tavarat myydään tai ohjataan eteenpäin sovitusti, ja tuotto hyvitetään hinnasta tai tilitetään kuolinpesälle.',
        },
      ],
    },
    sv: {
      title: 'Dödsbotömning',
      blurb: 'Vi tömmer en närståendes hem från början till slut, med respekt.',
      h1: 'Dödsbotömning – snabbt och med respekt',
      metaTitle: 'Dödsbotömning | Kotityhjäksi | Offert 24h',
      metaDescription:
        'Dödsbotömning i hela Finland: sortering, varsam hantering av värdeföremål och dokument, ansvarsfull återvinning och slutstädning. Offert inom 24 timmar.',
      intro:
        'Efter en närståendes bortgång kan det kännas övermäktigt att tömma hemmet. Vi sköter dödsbotömningen från början till slut – lugnt, respektfullt och enligt er tidsplan, så att ni inte behöver göra det ensamma.',
      included: [
        'Bortforsling av möbler, saker och kvarvarande lösöre',
        'Noggrann sortering: det som ska sparas, säljas, skänkas och återvinnas',
        'Separat tillvaratagande av värdeföremål, smycken och viktiga dokument, som överlämnas till anhöriga',
        'Ansvarsfull återvinning och avfallshantering, dokumenterad vid behov',
        'Slutstädning så att bostaden är redo för överlämning eller försäljning',
        'Vid behov direkt kontakt med boutredningsman eller jurist',
      ],
      pricingNote:
        'Priset beror på bostadens storlek, mängden lösöre och om även slutstädning behövs. Ni får alltid en fast, skriftlig offert innan arbetet påbörjas.',
      faq: [
        {
          q: 'Kan ni tömma boet även om vi inte kan vara på plats?',
          a: 'Ja. Många anhöriga bor långt bort eller kan av olika skäl inte delta på plats. Vi kommer överens om detaljerna per telefon eller e-post och skickar vid behov bilder före och efter arbetet.',
        },
        {
          q: 'Hur hanteras värdeföremål och dokument?',
          a: 'Vi tar alltid tillvara värdeföremål, smycken och viktiga dokument separat och överlämnar dem till den anhöriga eller boutredningsmannen ni utser, innan vi fortsätter med övrigt lösöre.',
        },
        {
          q: 'Hur snabbt kan ni komma igång?',
          a: 'Ni får en skriftlig offert inom 24 timmar från kontakt, och vi avtalar en tidpunkt för tömningen som passar er tidsplan – ofta redan samma vecka.',
        },
        {
          q: 'Vad kostar det?',
          a: 'Priset beror på bostadens storlek och mängden lösöre. Berätta kort om situationen så får ni en fast offert innan ni förbinder er till något.',
        },
        {
          q: 'Tar ni hand om saker som kan säljas?',
          a: 'Ja, värdefulla och säljbara saker kan säljas eller föras vidare enligt överenskommelse, och intäkten kan krediteras offerten eller redovisas till dödsboet.',
        },
      ],
    },
    en: {
      title: 'Estate clearing',
      blurb: 'Clearing a loved one’s home from start to finish, with care.',
      h1: 'Estate clearing – fast and handled with care',
      metaTitle: 'Estate Clearing | Kotityhjäksi | Quote 24h',
      metaDescription:
        'Estate clearing across Finland: sorting, careful handling of valuables and documents, responsible recycling and final cleaning. A quote within 24 hours.',
      intro:
        'After the death of a loved one, clearing their home can feel overwhelming. We handle estate clearing from start to finish — calmly, respectfully, and on your schedule, so you don’t have to do it alone.',
      included: [
        'Removal of furniture, belongings and remaining possessions',
        'Careful sorting: what to keep, sell, donate and recycle',
        'Valuables, jewellery and important documents set aside separately and handed to family',
        'Responsible recycling and disposal, documented on request',
        'Final cleaning so the home is ready for handover or sale',
        'Direct contact with an estate administrator or lawyer where needed',
      ],
      pricingNote:
        'Price depends on the size of the home, the amount of belongings, and whether a final clean is also needed. You always receive a fixed, written quote before work begins.',
      faq: [
        {
          q: 'Can you clear the home if we can’t be there in person?',
          a: 'Yes. Many family members live far away or aren’t able to attend in person. We agree on the details by phone or email, and can send photos before and after the work if needed.',
        },
        {
          q: 'How are valuables and documents handled?',
          a: 'We always set valuables, jewellery and important documents aside separately and hand them to the family member or estate administrator you designate, before continuing with the rest of the belongings.',
        },
        {
          q: 'How quickly can you get started?',
          a: 'We provide a written quote within 24 hours of contact, and agree on a clearing date that suits your schedule — often within the same week.',
        },
        {
          q: 'What does it cost?',
          a: 'The cost depends on the size of the home and the amount of belongings. Tell us briefly about the situation and you’ll get a fixed quote before committing to anything.',
        },
        {
          q: 'Do you handle items that could be sold?',
          a: 'Yes — valuable, sellable items can be sold or passed on as agreed, with proceeds credited against the quote or accounted for to the estate.',
        },
      ],
    },
  },

  {
    key: 'move-out-cleaning',
    slug: 'muuttosiivous',
    icon: '🧽',
    fi: {
      title: 'Muuttosiivous',
      blurb: 'Vuokra-asunto luovutuskuntoon juuri ajallaan.',
      h1: 'Muuttosiivous – avaimet luovutukseen ilman stressiä',
      metaTitle: 'Muuttosiivous | Kotityhjäksi | Hinta 24 h',
      metaDescription: 'Muuttosiivous vuokranantajan ja isännöitsijän vaatimaan kuntoon. Keittiö, kylpyhuone, kaapit ja lattiat puhtaaksi. Kiinteä hinta 24 tunnissa.',
      intro: 'Muuttopäivänä riittää muutakin tehtävää kuin kaappien pyyhkiminen. Siivoamme vanhan asunnon perusteellisesti, jotta saat takuuvuokran takaisin ja voit keskittyä uuteen kotiin.',
      included: [
        'Kaikki huoneet, keittiö ja kylpyhuone perusteellisesti',
        'Kaapit ja laatikot sisältä ja ulkoa',
        'Ikkunanpesu halutessasi',
        'Lattiat, listat, ovet ja katkaisijat',
        'Parveke tai terassi mukaan, jos sovitaan',
        'Lopputulos vuokranantajan tarkastusta silmällä pitäen',
      ],
      pricingNote: 'Hinta riippuu asunnon koosta ja kunnosta. Kerro neliöt ja toivottu päivä, niin saat kiinteän hinnan.',
      faq: [
        {
          q: 'Kelpaako jälki vuokranantajalle?',
          a: 'Siivoamme tavallisten luovutusvaatimusten mukaan. Jos tarkastuksessa löytyy huomautettavaa, korjaamme sen sovitusti.',
        },
        {
          q: 'Voitteko siivota muuttopäivänä?',
          a: 'Voimme. Sovitaan aika niin, että se sopii sekä muuttoon että avainten luovutukseen.',
        },
        {
          q: 'Täytyykö minun olla paikalla?',
          a: 'Ei tarvitse. Avainten nouto ja palautus voidaan sopia suoraan.',
        },
        {
          q: 'Mitä eroa on muuttosiivouksella ja loppusiivouksella?',
          a: 'Muuttosiivous on tehty vuokra-asunnon luovutukseen. Loppusiivous on laajempi ja sopii myös myyntiin ja remontin jälkeen.',
        },
      ],
    },
    sv: {
      title: 'Flyttstädning',
      blurb: 'Bostaden i överlämningsskick i tid, precis när det behövs.',
      h1: 'Flyttstädning – bostaden klar för överlämning i tid',
      metaTitle: 'Flyttstädning | Kotityhjäksi | Offert 24h',
      metaDescription:
        'Grundlig flyttstädning i hela Finland. Bostaden i det skick hyresvärden eller disponenten godkänner, offert inom 24 timmar.',
      intro:
        'En flytt är redan i sig en stressig tid. Vi utför en grundlig flyttstädning så att bostaden är ren och klar för överlämning precis när den ska vara det – utan att ni behöver stressa med städningen mitt i flytten.',
      included: [
        'Grundlig städning av alla rum, kök och badrum',
        'Rengöring in- och utvändigt av skåp, lådor och förvaringsutrymmen',
        'Fönstertvätt vid behov',
        'Rengöring av golv, golvlister och strömbrytare',
        'Balkong eller terrass inkluderas vid behov',
        'Städningen utförs med tanke på hyresvärdens eller disponentens besiktning',
      ],
      pricingNote:
        'Priset beror på bostadens storlek och skick. Uppge bostadens yta och önskad tidpunkt så får ni en fast offert.',
      faq: [
        {
          q: 'Godkänner hyresvärden städningens resultat?',
          a: 'Vi städar enligt sedvanliga krav för överlämning. Om något anmärks vid besiktningen åtgärdar vi det enligt överenskommelse.',
        },
        {
          q: 'Kan ni städa på själva flyttdagen?',
          a: 'Ja, vi avtalar en tidpunkt som passar både flytten och nyckelöverlämningen.',
        },
        {
          q: 'Behöver jag vara på plats under städningen?',
          a: 'Inte nödvändigtvis – många kunder avtalar om nyckelhämtning och överlämning direkt, så att ni inte behöver vara på plats.',
        },
        {
          q: 'Är flyttstädning samma sak som slutstädning?',
          a: 'Flyttstädning är särskilt anpassad för överlämning av en hyresbostad. Se även vår slutstädning, som passar till exempel efter renovering eller inför försäljning.',
        },
      ],
    },
    en: {
      title: 'Move-out cleaning',
      blurb: 'The home ready for handover on time, exactly when it needs to be.',
      h1: 'Move-out cleaning – ready for handover on time',
      metaTitle: 'Move-Out Cleaning | Kotityhjäksi | Quote 24h',
      metaDescription:
        'Thorough move-out cleaning across Finland. The home in the condition your landlord or property manager expects — a quote within 24 hours.',
      intro:
        'Moving is a busy time on its own. We do a thorough move-out clean so the home is spotless and ready for handover exactly when it needs to be — without you having to stress about cleaning in the middle of a move.',
      included: [
        'Thorough cleaning of every room, the kitchen and the bathroom',
        'Cleaning inside and outside cabinets, drawers and storage spaces',
        'Window cleaning where needed',
        'Cleaning of floors, skirting boards and light switches',
        'Balcony or terrace included where relevant',
        'Cleaned with the landlord’s or property manager’s handover inspection in mind',
      ],
      pricingNote:
        'Price depends on the size and condition of the home. Tell us the floor area and preferred date and you’ll get a fixed quote.',
      faq: [
        {
          q: 'Will the landlord accept the standard of cleaning?',
          a: 'We clean to the usual handover standard. If anything is flagged at inspection, we’ll fix it as agreed.',
        },
        {
          q: 'Can you clean on the actual moving day?',
          a: 'Yes, we’ll agree on a time that works for both the move and the key handover.',
        },
        {
          q: 'Do I need to be present during the cleaning?',
          a: 'Not necessarily — many customers arrange key collection and handover directly, so you don’t need to be there.',
        },
        {
          q: 'Is this the same as your final cleaning service?',
          a: 'Move-out cleaning is specifically aimed at handing over a rental home. See also our final cleaning service, which suits things like post-renovation or pre-sale cleaning.',
        },
      ],
    },
  },

  {
    key: 'apartment-clearing',
    slug: 'asunnon-tyhjennys',
    icon: '📦',
    fi: {
      title: 'Asunnon tyhjennys',
      blurb: 'Koko asunto tyhjäksi kerralla – muutto, myynti tai vuokralaisen jäljet.',
      h1: 'Asunnon tyhjennys – koko koti tyhjäksi yhdellä kertaa',
      metaTitle: 'Asunnon tyhjennys | Kotityhjäksi | Hinta 24 h',
      metaDescription: 'Asunnon tyhjennys muuton, myynnin tai vuokralaisen jälkeen. Kannamme, lajittelemme, kuljetamme ja kierrätämme – kiinteä hinta 24 tunnissa.',
      intro: 'Muutto pienempään, läheisen siirtyminen hoivakotiin tai vuokralaisen jättämät tavarat – syitä on monta, ratkaisu yksi. Tyhjennämme koko asunnon yhdellä kertaa ja sovitulla aikataululla.',
      included: [
        'Kaikki tilat tyhjäksi: huoneet, keittiö, kylpyhuone ja varastot',
        'Lajittelu säästettäviin, lahjoitettaviin ja kierrätettäviin',
        'Raskaiden huonekalujen kantaminen ja poisvienti',
        'Siivous tyhjennyksen päätteeksi',
        'Halutessasi säästettävien tavaroiden kuljetus uuteen osoitteeseen',
      ],
      pricingNote: 'Hinta riippuu asunnon koosta ja tavaramäärästä. Kerro tilanteesta tai lähetä kuvat, niin saat kiinteän hinnan.',
      faq: [
        {
          q: 'Onnistuuko tyhjennys nopealla aikataululla?',
          a: 'Usein kyllä – monesti pääsemme aloittamaan muutaman päivän sisällä yhteydenotosta.',
        },
        {
          q: 'Entä jos osa tavaroista pitää säästää?',
          a: 'Merkitse tai kerro säästettävät etukäteen, niin siirrämme ne erikseen sovittuun paikkaan.',
        },
        {
          q: 'Voitteko kuljettaa osan tavaroista uuteen kotiin?',
          a: 'Voimme. Tyhjennys ja kuljetus uuteen osoitteeseen hoituvat samalla tilauksella.',
        },
        {
          q: 'Onko tämä sama kuin kuolinpesän tyhjennys?',
          a: 'Ei aina. Tämä palvelu sopii mihin tahansa asunnon tyhjennykseen. Jos kyse on edesmenneen läheisen kodista, katso kuolinpesän tyhjennys.',
        },
      ],
    },
    sv: {
      title: 'Bostadstömning',
      blurb: 'Snabb, prydlig tömning vid flytt eller andra behov.',
      h1: 'Bostadstömning – snabbt och prydligt',
      metaTitle: 'Bostadstömning | Kotityhjäksi | Offert 24h',
      metaDescription:
        'Bostadstömning i hela Finland: flytt, byte till mindre bostad eller tömning av kvarlämnat lösöre. Offert inom 24 timmar.',
      intro:
        'Ibland behöver en bostad tömmas snabbt av olika skäl – flytt till en mindre bostad, en anhörig som flyttar till vårdhem, eller lösöre som en hyresgäst lämnat kvar. Vi sköter tömningen smidigt, enligt er tidsplan.',
      included: [
        'Tömning av alla utrymmen: rum, kök, badrum, förvaringsutrymmen',
        'Sortering av saker som ska sparas, skänkas och återvinnas',
        'Flytt och bortforsling av stora och tunga föremål, som möbler',
        'Städning av bostaden efter tömningen',
        'Möjlighet att även avtala om transport till en ny adress',
      ],
      pricingNote:
        'Priset beror på bostadens storlek och mängden lösöre. Berätta kort om situationen så får ni en fast offert.',
      faq: [
        {
          q: 'Kan ni tömma bostaden med kort varsel?',
          a: 'Ja, vi kan ofta ordna tömningen inom några dagar från kontakt.',
        },
        {
          q: 'Tänk om en del saker ska sparas?',
          a: 'Berätta i förväg vilka saker som ska sparas – vi flyttar dem separat till en avtalad plats.',
        },
        {
          q: 'Hjälper ni även till med flytten till den nya bostaden?',
          a: 'Ja, vi kan avtala om både tömning och transport av sakerna till den nya adressen vid samma tillfälle.',
        },
        {
          q: 'Är detta samma sak som dödsbotömning?',
          a: 'Inte alltid – den här tjänsten passar alla typer av bostadstömning. Se dödsbotömning om det handlar om tömning efter en närståendes bortgång.',
        },
      ],
    },
    en: {
      title: 'Apartment clearing',
      blurb: 'A fast, tidy clearing for moves or other needs.',
      h1: 'Apartment clearing – fast and thorough',
      metaTitle: 'Apartment Clearing | Kotityhjäksi | Quote 24h',
      metaDescription:
        'Apartment and home clearing across Finland: moving, downsizing, or clearing belongings left behind. A quote within 24 hours.',
      intro:
        'Sometimes a home needs clearing quickly for all sorts of reasons — downsizing, a family member moving into care, or belongings a tenant left behind. We handle the clearing smoothly, on your schedule.',
      included: [
        'Clearing of every space: rooms, kitchen, bathroom, storage areas',
        'Sorting items to keep, donate and recycle',
        'Moving and removing large, heavy items such as furniture',
        'Cleaning the home after clearing',
        'Transport to a new address can be arranged too',
      ],
      pricingNote:
        'Price depends on the size of the home being cleared and the amount of belongings. Tell us briefly about the situation and you’ll get a fixed quote.',
      faq: [
        {
          q: 'Can you clear a home on short notice?',
          a: 'Yes, we can often arrange clearing within a few days of contact.',
        },
        {
          q: 'What if some items need to be kept?',
          a: 'Let us know in advance which items should be kept — we’ll move those separately to an agreed location.',
        },
        {
          q: 'Do you help with the move to a new home too?',
          a: 'Yes, we can arrange both the clearing and transport of belongings to a new address at the same time.',
        },
        {
          q: 'Is this the same as estate clearing?',
          a: 'Not always — this service suits any home-clearing need. See our estate clearing service if it’s specifically after a loved one’s death.',
        },
      ],
    },
  },

  {
    key: 'storage-clearing',
    slug: 'varaston-tyhjennys',
    icon: '📚',
    fi: {
      title: 'Varaston tyhjennys',
      blurb: 'Kellari, vintti tai varasto tyhjäksi – vuosien tavarat kerralla.',
      h1: 'Varaston, kellarin ja vintin tyhjennys',
      metaTitle: 'Varaston tyhjennys | Kellari ja vintti | Kotityhjäksi',
      metaDescription: 'Varaston, kellarikomeron ja vintin tyhjennys. Vuosien aikana kertyneet tavarat pois, kierrätys ja jätemaksut mukana. Kiinteä hinta 24 tunnissa.',
      intro: 'Kellarikomero, vintti tai pihavarasto täyttyy huomaamatta. Tyhjennämme tilan kerralla, viemme tavarat oikeisiin paikkoihin ja jätämme jälkeen siistin, käyttökelpoisen tilan.',
      included: [
        'Varaston, kellarin tai vintin tyhjennys kokonaan',
        'Raskaiden ja hankalien esineiden kantaminen',
        'Lajittelu kierrätykseen, uusiokäyttöön ja jätehuoltoon',
        'Lakaisu ja siistiminen lopuksi',
        'Yksityisille ja taloyhtiöille',
      ],
      pricingNote: 'Hintaan vaikuttavat tilan koko, tavaramäärä ja kulkureitti, esimerkiksi portaat tai hissi. Kerro lisää tai lähetä kuvat, niin saat kiinteän hinnan.',
      faq: [
        {
          q: 'Tyhjennättekö taloyhtiön yhteisiä kellaritiloja?',
          a: 'Kyllä. Teemme myös taloyhtiöiden tilaamia yhteisten varastojen ja kellarikäytävien tyhjennyksiä.',
        },
        {
          q: 'En tiedä, mitä varastossa on – haittaako?',
          a: 'Ei lainkaan. Käymme tilan läpi kanssasi tai itsenäisesti ja kerromme löydöistä ennen kuin mitään viedään pois.',
        },
        {
          q: 'Pääsettekö ahtaisiin tiloihin?',
          a: 'Pääsemme. Matalat vintit ja ahtaat kellarit ovat meille tuttuja.',
        },
        {
          q: 'Mihin tavarat viedään?',
          a: 'Ehjät tavarat kierrätykseen ja uusiokäyttöön, loput asianmukaiseen jätehuoltoon.',
        },
      ],
    },
    sv: {
      title: 'Förrådstömning',
      blurb: 'Förråd, källare och vindar tömda och prydliga.',
      h1: 'Tömning av förråd, källare och vind',
      metaTitle: 'Förrådstömning | Källare och vind | Kotityhjäksi',
      metaDescription:
        'Tömning av förråd, källare och vind i hela Finland. Bortforsling och återvinning av saker som samlats under åren, offert inom 24 timmar.',
      intro:
        'Förråd, källarutrymmen och vindar fylls lätt med åren. Vi tömmer dem effektivt, för sakerna vidare på rätt sätt och lämnar utrymmet prydligt och användbart.',
      included: [
        'Fullständig tömning av förråds-, källar- eller vindsutrymme',
        'Flytt och bortforsling av tunga och svårhanterliga föremål',
        'Sortering av saker för återvinning, återanvändning och avfallshantering',
        'Utrymmet sopas och städas efter tömningen',
        'Passar både privatpersoner och bostadsbolag',
      ],
      pricingNote:
        'Priset beror på utrymmets storlek, mängden saker och hur lätt utrymmet är att komma åt (t.ex. trapphus, hiss). Berätta mer så får ni en fast offert.',
      faq: [
        {
          q: 'Tömmer ni även gemensamma källarutrymmen i bostadsbolag?',
          a: 'Ja, vi utför även tömningar av gemensamma förråds- och källarutrymmen på uppdrag av bostadsbolag.',
        },
        {
          q: 'Tänk om jag inte vet vad som finns i förrådet?',
          a: 'Inga problem – vi går igenom utrymmet tillsammans eller enligt överenskommelse på egen hand, och berättar vad vi hittade innan vi kasserar något.',
        },
        {
          q: 'Kan ni tömma trånga eller svårtillgängliga utrymmen?',
          a: 'Ja, vi har erfarenhet även av svårtillgängliga utrymmen, som låga vindar.',
        },
        {
          q: 'Vad händer med sakerna?',
          a: 'Vi sorterar för återvinning och styr lämpliga föremål till återanvändning när det är möjligt. Resten lämnas till rätt avfallshantering.',
        },
      ],
    },
    en: {
      title: 'Storage clearing',
      blurb: 'Storage units, cellars and attics cleared and tidy.',
      h1: 'Storage, cellar and attic clearing',
      metaTitle: 'Storage Clearing | Cellar & Attic | Kotityhjäksi',
      metaDescription:
        'Clearing storage units, cellars and attics across Finland. Removal and recycling of items accumulated over the years — a quote within 24 hours.',
      intro:
        'Storage units, cellar rooms and attics fill up easily over the years. We clear them efficiently, take items onward the right way, and leave the space tidy and usable again.',
      included: [
        'Complete clearing of a storage unit, cellar or attic space',
        'Moving and removing heavy, awkward items',
        'Sorting items for recycling, reuse and waste disposal',
        'The space swept and cleaned after clearing',
        'Suits both private individuals and housing companies',
      ],
      pricingNote:
        'Price depends on the size of the space, the amount of items, and how easy the space is to access (e.g. stairwell, lift). Tell us more and you’ll get a fixed quote.',
      faq: [
        {
          q: 'Do you clear shared cellar spaces in housing companies too?',
          a: 'Yes, we also carry out clearing of shared storage and cellar spaces commissioned by housing companies.',
        },
        {
          q: 'What if I don’t know what’s in the storage unit?',
          a: 'That’s fine — we go through the space together, or independently as agreed, and tell you what we found before disposing of anything.',
        },
        {
          q: 'Can you clear a cramped or hard-to-reach space?',
          a: 'Yes, we have experience with hard-to-reach spaces too, such as low attics.',
        },
        {
          q: 'What happens to the items?',
          a: 'We recycle and direct suitable items for reuse where practical. The rest goes to proper waste disposal.',
        },
      ],
    },
  },

  {
    key: 'removal-recycling',
    slug: 'poisvienti-ja-kierratys',
    icon: '♻️',
    fi: {
      title: 'Poisvienti ja kierrätys',
      blurb: 'Tavarat pois ja kierrätykseen – ilman koko asunnon tyhjennystä.',
      h1: 'Tavaroiden poisvienti ja kierrätys',
      metaTitle: 'Poisvienti ja kierrätys | Kotityhjäksi | Hinta 24 h',
      metaDescription: 'Tavaroiden nouto ja vastuullinen kierrätys sovittuna päivänä. Huonekalut, kodinkoneet ja remonttijäte pois – selvitys kierrätyksestä pyydettäessä.',
      intro: 'Aina ei tarvita koko asunnon tyhjennystä – joskus riittää, että ylimääräiset tavarat lähtevät. Noudamme ne sovittuna päivänä ja huolehdimme, että mahdollisimman vähän päätyy kaatopaikalle.',
      included: [
        'Nouto sovitusta osoitteesta',
        'Kierrätettävien lajittelu ja toimitus oikeaan paikkaan',
        'Seka- ja vaarallisen jätteen asianmukainen käsittely',
        'Isommat erät ja useampi nouto sopimuksen mukaan',
        'Selvitys kierrätyksestä pyydettäessä',
      ],
      pricingNote: 'Hinta riippuu tavaramäärästä ja noutokertojen määrästä. Kerro, mitä ja mistä haetaan, niin saat kiinteän hinnan.',
      faq: [
        {
          q: 'Mitä eroa tällä on asunnon tyhjennykseen?',
          a: 'Tässä noudetaan vain osa tavaroista. Asunnon tyhjennyksessä tyhjennämme koko kodin ja siivoamme halutessasi perään.',
        },
        {
          q: 'Mitä kaikkea voitte viedä?',
          a: 'Huonekaluja, kodinkoneita, remonttijätettä ja muuta irtaimistoa. Vaarallisesta jätteestä kannattaa kysyä erikseen.',
        },
        {
          q: 'Saanko selvityksen kierrätyksestä?',
          a: 'Saat. Kokoamme yhteenvedon siitä, minne tavarat päätyivät – esimerkiksi taloyhtiön tarpeisiin.',
        },
        {
          q: 'Kuinka nopeasti nouto onnistuu?',
          a: 'Usein muutaman päivän sisällä yhteydenotosta.',
        },
      ],
    },
    sv: {
      title: 'Bortforsling och återvinning',
      blurb: 'Snabb hämtning och ansvarsfull återvinning, utan full tömning.',
      h1: 'Bortforsling och återvinning – snabbt och ansvarsfullt',
      metaTitle: 'Bortforsling och återvinning | Kotityhjäksi | Offert 24h',
      metaDescription:
        'Bortforsling och ansvarsfull återvinning i hela Finland. Hämtning vid avtalad tidpunkt, dokumenterad avfallshantering. Offert inom 24 timmar.',
      intro:
        'Ibland behöver ni bara få saker bortforslade – inte en hel bostadstömning. Vi hämtar sakerna vid avtalad tidpunkt och ser till att så mycket som möjligt går till återvinning eller återanvändning i stället för soptippen.',
      included: [
        'Hämtning av saker från avtalad adress',
        'Sortering och leverans av återvinningsbart material till rätt plats',
        'Korrekt hantering av blandavfall och farligt avfall',
        'Större partier och flera hämtningstillfällen kan avtalas vid behov',
        'Dokumenterad avfallsrapport på begäran',
      ],
      pricingNote:
        'Priset beror på mängden saker och om det behövs en eller flera hämtningar. Uppge mängd och adress så får ni en fast offert.',
      faq: [
        {
          q: 'Är detta samma sak som bostadstömning?',
          a: 'Nej, den här tjänsten är till för när ni bara behöver få saker bortforslade utan övrig tömning eller städning.',
        },
        {
          q: 'Vilka saker kan ni forsla bort?',
          a: 'Vi forslar bort möbler, vitvaror, byggavfall och annat lösöre. Fråga separat om farligt avfall.',
        },
        {
          q: 'Får jag ett intyg på återvinningen?',
          a: 'Ja, vi kan lämna en sammanställning över vart sakerna tog vägen, till exempel för bostadsbolagets eller beställarens behov.',
        },
        {
          q: 'Hur snabbt kan hämtningen ske?',
          a: 'Vi kan ofta ordna hämtningen inom några dagar från kontakt.',
        },
      ],
    },
    en: {
      title: 'Removal and recycling',
      blurb: 'Fast pickup and responsible recycling, without a full clearing.',
      h1: 'Removal and recycling – fast and responsible',
      metaTitle: 'Removal & Recycling | Kotityhjäksi | Quote 24h',
      metaDescription:
        'Removal and responsible recycling across Finland. Pickup at an agreed time, documented disposal. A quote within 24 hours.',
      intro:
        'Sometimes you just need items removed — not a full home clearing. We pick up items at an agreed time and make sure as much as possible goes to recycling or reuse instead of landfill.',
      included: [
        'Pickup of items from an agreed address',
        'Sorting recyclable items and delivering them to the right place',
        'Proper handling of mixed and hazardous waste',
        'Larger volumes and multiple pickups can be arranged if needed',
        'A documented disposal report on request',
      ],
      pricingNote:
        'Price depends on the amount of items and whether one or several pickups are needed. Tell us the volume and address and you’ll get a fixed quote.',
      faq: [
        {
          q: 'Is this the same as apartment clearing?',
          a: 'No, this service is for when you only need items removed, without any other clearing or cleaning.',
        },
        {
          q: 'What items can you take?',
          a: 'We remove furniture, appliances, renovation waste and other belongings. Ask us separately about hazardous waste.',
        },
        {
          q: 'Can I get proof of recycling?',
          a: 'Yes, we can provide a summary of where the items ended up, for example for a housing company’s or client’s records.',
        },
        {
          q: 'How quickly can pickup happen?',
          a: 'We can often arrange pickup within a few days of contact.',
        },
      ],
    },
  },

  {
    key: 'furniture-removal',
    slug: 'huonekalujen-poisvienti',
    icon: '🛋️',
    fi: {
      title: 'Huonekalujen poisvienti',
      blurb: 'Sohva, sänky tai kaappi pois – yksikin esine riittää.',
      h1: 'Huonekalujen poisvienti – yhdestä sohvasta koko kalustukseen',
      metaTitle: 'Huonekalujen poisvienti | Kotityhjäksi | Hinta 24 h',
      metaDescription: 'Vanha sohva, sänky tai kaappi pois nopeasti. Kannamme myös portaissa, kierrätämme ehjät kalusteet. Kiinteä hinta vuorokauden sisällä.',
      intro: 'Uusi sohva tulee, vanha ei mahdu mihinkään? Haemme yksittäiset huonekalut ja isot esineet nopeasti – et tarvitse koko kodin tyhjennystä etkä peräkärryä.',
      included: [
        'Yhden tai useamman huonekalun nouto sisältä, rapusta tai pihalta',
        'Raskaiden esineiden kantaminen myös portaissa',
        'Ehjät kalusteet kierrätykseen tai uusiokäyttöön',
        'Nouto sovittuna päivänä, usein nopeasti',
        'Sopii yhdelle esineelle tai isommalle erälle',
      ],
      pricingNote: 'Hintaan vaikuttavat esineiden määrä ja koko sekä kulkureitti, kuten hissitön kerrostalo. Kerro mitä ja mistä, niin saat kiinteän hinnan.',
      faq: [
        {
          q: 'Haetteko pelkän yhden sohvan?',
          a: 'Haemme. Yksikin esine riittää tilaukseksi.',
        },
        {
          q: 'Kannatteko portaissa, jos hissiä ei ole?',
          a: 'Kannamme. Meillä on siihen kokemusta ja välineet.',
        },
        {
          q: 'Kuinka nopeasti nouto onnistuu?',
          a: 'Usein muutaman päivän sisällä – kerro aikataulustasi, niin etsitään sopiva päivä.',
        },
        {
          q: 'Otatteko rikkinäiset huonekalut?',
          a: 'Otamme. Ne ohjataan materiaalikierrätykseen tai jätehuoltoon kunnon mukaan.',
        },
      ],
    },
    sv: {
      title: 'Möbelbortforsling',
      blurb: 'Snabb hämtning av ett enda stort föremål, utan full tömning.',
      h1: 'Bortforsling av möbler och stora föremål',
      metaTitle: 'Möbelbortforsling | Kotityhjäksi | Offert 24h',
      metaDescription:
        'Bortforsling av möbler och andra stora föremål i hela Finland. Snabb hämtning, rimligt pris, ansvarsfull återvinning.',
      intro:
        'Har en soffa, säng eller garderob tjänat ut? Ni behöver inte en hel bostadstömning – vi hämtar enskilda möbler och stora föremål snabbt och enkelt.',
      included: [
        'Hämtning av en eller några möbler hemifrån, trapphuset eller gården',
        'Bärning och flytt av tunga och otympliga föremål',
        'Användbara möbler går vidare till återvinning eller återanvändning',
        'Hämtning på avtalad dag, ofta med kort varsel',
        'Passar både för ett enda föremål och flera på en gång',
      ],
      pricingNote:
        'Priset beror på antalet föremål, storleken och hur lätt de är att komma åt (t.ex. flerbostadshus utan hiss). Berätta vad och varifrån så får ni en fast offert.',
      faq: [
        {
          q: 'Räcker det med en enda soffa som beställning?',
          a: 'Ja, vi hämtar även enstaka föremål – det behöver inte vara en stor tömning.',
        },
        {
          q: 'Bär ni föremål i trappor utan hiss?',
          a: 'Ja, vi har erfarenhet och utrustning även för hämtningar i flerbostadshus utan hiss.',
        },
        {
          q: 'Hur snabbt kan hämtningen ordnas?',
          a: 'Ofta redan inom några dagar – berätta hur bråttom det är, så hittar vi en passande tid.',
        },
        {
          q: 'Tänk om möbeln är trasig?',
          a: 'Vi tar även trasiga möbler, de går vidare till återvinning enligt det.',
        },
      ],
    },
    en: {
      title: 'Furniture removal',
      blurb: 'Fast pickup of even a single large item, no full clearing needed.',
      h1: 'Furniture and bulky-item removal',
      metaTitle: 'Furniture Removal | Kotityhjäksi | Quote 24h',
      metaDescription:
        'Removal of furniture and other large items across Finland. Fast pickup, fair price, responsible recycling.',
      intro:
        'Is a sofa, bed or wardrobe past its best? You don’t need a full home clearing — we pick up individual pieces of furniture and large items quickly and easily.',
      included: [
        'Pickup of one or a few pieces of furniture from home, a stairwell or the yard',
        'Carrying and moving heavy, awkward items',
        'Usable furniture directed to recycling or reuse',
        'Pickup on an agreed day, often on short notice',
        'Suits a single item or several at once',
      ],
      pricingNote:
        'Price depends on the number and size of items and how easy they are to access (e.g. a block of flats with no lift). Tell us what and where, and you’ll get a fixed quote.',
      faq: [
        {
          q: 'Is one sofa enough to book a pickup?',
          a: 'Yes, we also do single-item pickups — it doesn’t need to be a big clearing job.',
        },
        {
          q: 'Do you carry items down stairs with no lift?',
          a: 'Yes, we have the experience and equipment for pickups from walk-up buildings too.',
        },
        {
          q: 'How quickly can a pickup be arranged?',
          a: 'Often within a few days — tell us how urgent it is and we’ll find a suitable time.',
        },
        {
          q: 'What if the piece of furniture is broken?',
          a: 'We take broken furniture too — it’s directed to recycling accordingly.',
        },
      ],
    },
  },

  {
    key: 'final-cleaning',
    slug: 'loppusiivous',
    icon: '🧹',
    fi: {
      title: 'Loppusiivous',
      blurb: 'Perusteellinen siivous myyntiin, luovutukseen tai remontin jälkeen.',
      h1: 'Loppusiivous – asunto puhtaaksi myyntiä tai luovutusta varten',
      metaTitle: 'Loppusiivous | Kotityhjäksi | Hinta 24 h',
      metaDescription: 'Loppusiivous ennen myyntiä, luovutusta tai remontin jälkeen: pinnat, kaapit, keittiö, kylpyhuone ja ikkunat. Kiinteä hinta vuorokauden sisällä.',
      intro: 'Tyhjä asunto näyttää vasta siivottuna parhaalta. Teemme perusteellisen loppusiivouksen ennen myyntiä, luovutusta tai remontin jälkeen – jälki näkyy kuvissa ja näytöllä.',
      included: [
        'Pinnat, kaapit ja lattiat perusteellisesti',
        'Remonttipöly ja rakennusroskat tarvittaessa',
        'Keittiön ja kylpyhuoneen tarkka puhdistus',
        'Ikkunat sisältä ja tarvittaessa ulkoa',
        'Ajoitus näytön, muuton tai remontin valmistumisen mukaan',
      ],
      pricingNote: 'Hinta riippuu tilan koosta ja siitä, kuinka paljon siivottavaa on – remontin jälkeen työtä on yleensä enemmän. Kerro tilanteesta, niin saat kiinteän hinnan.',
      faq: [
        {
          q: 'Sopiiko loppusiivous remontin jälkeen?',
          a: 'Sopii. Poistamme myös rakennuspölyn ja remontin jäljet.',
        },
        {
          q: 'Onko tämä sama kuin muuttosiivous?',
          a: 'Ei ihan. Muuttosiivous on vuokra-asunnon luovutusta varten, loppusiivous sopii myös myyntiin ja remontin jälkeen.',
        },
        {
          q: 'Voitteko siivota juuri ennen näyttöä?',
          a: 'Voimme. Ajoitetaan siivous niin, että asunto on puhdas näyttöpäivänä.',
        },
        {
          q: 'Asunnossa on vielä tavaraa – mitä teen?',
          a: 'Tilaa samalla asunnon tyhjennys, niin tyhjennämme ensin ja siivoamme perään.',
        },
      ],
    },
    sv: {
      title: 'Slutstädning',
      blurb: 'Grundlig städning inför försäljning, efter renovering eller vid annan förändring.',
      h1: 'Slutstädning – grundlig städning för varje situation',
      metaTitle: 'Slutstädning | Kotityhjäksi | Offert 24h',
      metaDescription:
        'Grundlig slutstädning i hela Finland – inför försäljning, efter renovering eller vid annan större förändring. Offert inom 24 timmar.',
      intro:
        'Slutstädning passar många situationer: bostaden inför försäljning, bortstädning av damm och skräp efter renovering, eller annan grundlig rengöring. Vi lämnar ett resultat som syns.',
      included: [
        'Grundlig rengöring av alla ytor, skåp och golv',
        'Bortforsling av renoveringsdamm och byggavfall vid behov',
        'Noggrann rengöring av kök och badrum',
        'Fönstertvätt invändigt (och utvändigt vid behov)',
        'Städningen anpassas för visning, flytt eller när renoveringen är klar',
      ],
      pricingNote:
        'Priset beror på utrymmets storlek och städbehovets omfattning – till exempel städning efter renovering kräver mer arbete än en vanlig slutstädning. Berätta om situationen så får ni en fast offert.',
      faq: [
        {
          q: 'Passar detta för städning efter renovering?',
          a: 'Ja, vi utför även den mer krävande slutstädningen med byggdamm och byggavfall efter en renovering.',
        },
        {
          q: 'Är detta samma sak som flyttstädning?',
          a: 'Inte nödvändigtvis – flyttstädning är särskilt anpassad för överlämning av en hyresbostad, medan slutstädning passar till exempel inför försäljning eller renovering.',
        },
        {
          q: 'Kan ni städa inför en visning?',
          a: 'Ja, vi avtalar en tidpunkt så att bostaden är prydlig precis inför visningen.',
        },
        {
          q: 'Tänk om det finns mycket kvarlämnade saker i bostaden?',
          a: 'Se även vår bostadstömning om ni behöver tömning innan städningen.',
        },
      ],
    },
    en: {
      title: 'Final cleaning',
      blurb: 'A thorough clean for a sale, after renovation, or any big change.',
      h1: 'Final cleaning – a thorough clean for every situation',
      metaTitle: 'Final Cleaning | Kotityhjäksi | Quote 24h',
      metaDescription:
        'Thorough final cleaning across Finland — before a sale, after renovation, or for any other major change. A quote within 24 hours.',
      intro:
        'Final cleaning suits many situations: getting a home ready for sale, clearing dust and debris after a renovation, or any other thorough clean. We leave a result that shows.',
      included: [
        'Thorough cleaning of every surface, cabinet and floor',
        'Removal of renovation dust and construction debris where needed',
        'Detailed cleaning of the kitchen and bathroom',
        'Window cleaning inside (and outside where needed)',
        'Timed to suit a viewing, a move, or the completion of a renovation',
      ],
      pricingNote:
        'Price depends on the size of the space and the scope of cleaning needed — for example, post-renovation cleaning takes more work than a standard final clean. Tell us about the situation and you’ll get a fixed quote.',
      faq: [
        {
          q: 'Does this suit cleaning after a renovation?',
          a: 'Yes, we also do the more demanding final clean involving construction dust and debris once a renovation is finished.',
        },
        {
          q: 'Is this the same as your move-out cleaning?',
          a: 'Not necessarily — move-out cleaning is specifically aimed at handing over a rental home, while final cleaning suits things like a sale or renovation.',
        },
        {
          q: 'Can you clean before a viewing?',
          a: 'Yes, we’ll agree on a time so the home is spotless right before the viewing.',
        },
        {
          q: 'What if there’s a lot of stuff left in the home?',
          a: 'See also our apartment clearing service if you need clearing done before the cleaning.',
        },
      ],
    },
  },

  {
    key: 'business-services',
    slug: 'yrityksille',
    icon: '🏢',
    fi: {
      title: 'Yrityksille ja taloyhtiöille',
      blurb: 'Toimitilat, yhteiset varastot ja tyhjät asunnot tyhjäksi ja puhtaaksi.',
      h1: 'Tyhjennys ja siivous yrityksille ja taloyhtiöille',
      metaTitle: 'Tyhjennys yrityksille ja taloyhtiöille | Kotityhjäksi',
      metaDescription: 'Toimistojen, liiketilojen ja taloyhtiöiden yhteisten tilojen tyhjennys ja siivous. Lasku yritykselle tai taloyhtiölle, hinta vuorokauden sisällä.',
      intro: 'Muuttava toimisto, taloyhtiön täyttynyt kellari tai tyhjäksi jäänyt vuokra-asunto – hoidamme tyhjennyksen ja siivouksen yrityksille, taloyhtiöille ja isännöitsijöille kertaluonteisesti tai toistuvasti.',
      included: [
        'Toimistojen ja liiketilojen tyhjennys ja loppusiivous',
        'Taloyhtiön kellareiden, vinttien ja yhteisten varastojen tyhjennys',
        'Tyhjien vuokra-asuntojen tyhjennys ja siivous omistajan tai isännöitsijän pyynnöstä',
        'Sopimus, aikataulu ja lasku suoraan yritykselle tai taloyhtiölle',
        'Toistuva palvelu sopimuksen mukaan',
      ],
      pricingNote: 'Hinta sovitaan kohteen laajuuden mukaan. Toistuvaan tarpeeseen teemme myös kiinteähintaisia sopimuksia.',
      faq: [
        {
          q: 'Voiko laskun osoittaa yritykselle tai taloyhtiölle?',
          a: 'Voi. Laskutamme sovitusti yritystä, taloyhtiötä tai isännöitsijätoimistoa.',
        },
        {
          q: 'Teettekö toistuvaa yhteistyötä?',
          a: 'Teemme – esimerkiksi tyhjien vuokra-asuntojen kiertoon tai taloyhtiön vuosittaisiin varastotyhjennyksiin.',
        },
        {
          q: 'Kuinka nopeasti saamme hinnan isosta kohteesta?',
          a: 'Alustavan arvion vuorokauden sisällä ja tarkan tarjouksen kohteeseen tutustumisen jälkeen.',
        },
        {
          q: 'Onko työ vakuutettu myös yrityskohteissa?',
          a: 'On. Vakuutus kattaa myös yritys- ja taloyhtiökohteet.',
        },
      ],
    },
    sv: {
      title: 'För företag och bostadsbolag',
      blurb: 'Tömnings- och städtjänster för företag och bostadsbolag.',
      h1: 'Tömnings- och städtjänster för företag och bostadsbolag',
      metaTitle: 'Tömning för företag och bostadsbolag | Kotityhjäksi',
      metaDescription:
        'Tömnings- och städtjänster för företag, bostadsbolag och affärslokaler i hela Finland. Tydligt avtal och fakturering, offert inom 24 timmar.',
      intro:
        'Vi hjälper företag, bostadsbolag och disponenter med tömning och städning av lokaler, gemensamma utrymmen och tomma lägenheter – som engångsuppdrag eller avtalad löpande tjänst.',
      included: [
        'Tömning och slutstädning av kontors- och affärslokaler',
        'Tömning av bostadsbolagets gemensamma utrymmen (källare, vindar, förråd)',
        'Tömning och iordningställande städning av tomma hyreslägenheter på uppdrag av ägare eller disponent',
        'Tydligt avtal, tidsplan och fakturering direkt till företaget eller bostadsbolaget',
        'Möjlighet att avtala om återkommande eller löpande samarbete',
      ],
      pricingNote:
        'Prissättningen avtalas enligt uppdragets omfattning, och vi erbjuder även fastprisavtal för löpande behov.',
      faq: [
        {
          q: 'Kan fakturan ställas direkt till företaget eller bostadsbolaget?',
          a: 'Ja, fakturan ställs enligt överenskommelse till företaget, bostadsbolaget eller disponentbyrån.',
        },
        {
          q: 'Erbjuder ni även löpande samarbete?',
          a: 'Ja, vi avtalar gärna om återkommande tjänster, till exempel för omsättning av tomma lägenheter.',
        },
        {
          q: 'Hur snabbt får vi en offert för ett större objekt?',
          a: 'Vi ger en preliminär uppskattning inom 24 timmar och en mer detaljerad offert efter besiktning av objektet.',
        },
        {
          q: 'Är verksamheten försäkrad även för företagsuppdrag?',
          a: 'Ja, vår verksamhet är försäkrad även vid uppdrag för företag och bostadsbolag.',
        },
      ],
    },
    en: {
      title: 'For businesses & housing companies',
      blurb: 'Clearing and cleaning services for businesses and housing companies.',
      h1: 'Clearing and cleaning services for businesses and housing companies',
      metaTitle: 'Clearing for Businesses & Housing Companies | Kotityhjäksi',
      metaDescription:
        'Clearing and cleaning services for businesses, housing companies and commercial premises across Finland. Clear contracts and invoicing — a quote within 24 hours.',
      intro:
        'We help businesses, housing companies and property managers with clearing and cleaning of premises, shared spaces and vacant flats — as a one-off job or an agreed ongoing service.',
      included: [
        'Clearing and final cleaning of office and commercial premises',
        'Clearing shared spaces in housing companies (cellars, attics, storage rooms)',
        'Clearing and refresh-cleaning of vacant rental flats, commissioned by an owner or property manager',
        'A clear contract, schedule and invoicing directly to the business or housing company',
        'Recurring or ongoing collaboration can be arranged',
      ],
      pricingNote:
        'Pricing is agreed based on the scope of the job, and we also offer fixed-price ongoing contracts for recurring needs.',
      faq: [
        {
          q: 'Can the invoice go directly to the business or housing company?',
          a: 'Yes, the invoice is addressed as agreed to the business, the housing company, or the property management firm.',
        },
        {
          q: 'Do you offer ongoing collaboration?',
          a: 'Yes, we’re happy to agree on a recurring service, for example for turnover of vacant flats.',
        },
        {
          q: 'How quickly can we get a quote for a larger site?',
          a: 'We give a preliminary estimate within 24 hours and a more detailed quote after visiting the site.',
        },
        {
          q: 'Is your work insured for business jobs too?',
          a: 'Yes, our work is insured for business and housing-company jobs as well.',
        },
      ],
    },
  },
  {
    key: 'summer-cottage-clearing',
    slug: 'kesamokin-tyhjennys',
    icon: '🏘️',
    fi: {
      title: 'Kesämökin tyhjennys ja siivous',
      blurb: 'Mökki ja sen ulkorakennukset tyhjäksi – myös silloin, kun et pääse paikalle.',
      h1: 'Kesämökin tyhjennys ja siivous',
      metaTitle: 'Kesämökin tyhjennys ja siivous | Kotityhjäksi | Hinta 24 h',
      metaDescription: 'Kesämökin, saunan, liiterin ja aitan tyhjennys, kierrätys ja siivous yhdellä tilauksella. Onnistuu myös etänä – kiinteä hinta 24 tunnissa.',
      intro: 'Mökille kertyy vuosikymmenissä huonekalujen lisäksi työkaluja, astioita, tekstiilejä, veneilyvarusteita ja vanhoja laitteita – usein myös saunaan, liiteriin ja aittaan. Kun mökki myydään, vaihtaa omistajaa tai jää kuolinpesälle, tyhjennämme sen ulkorakennuksineen ja siivoamme lopuksi. Sinun ei tarvitse uhrata siihen yhtään viikonloppua.',
      included: [
        'Mökin irtaimiston lajittelu ja poisvienti',
        'Liiterin, aitan, saunan, kellarin ja muiden ulkorakennusten tyhjennys',
        'Huonekalujen ja raskaiden esineiden kantaminen',
        'Kierrätettävien ja jätteiksi menevien erottelu',
        'Säästettävien tavaroiden erottaminen ja merkitseminen',
        'Siivous tyhjennyksen jälkeen',
        'Kuvat lopputuloksesta, jos et ole paikalla',
      ],
      pricingNote: 'Hintaan vaikuttavat mökin ja ulkorakennusten koko, tavaramäärä ja se, haluatko myös siivouksen. Saat kiinteän hinnan kirjallisena ennen aloitusta.',
      faq: [
        {
          q: 'Voiko mökin tyhjennyksen hoitaa etänä?',
          a: 'Voi. Sovitaan yhteyshenkilö, avainten luovutus, mitkä rakennukset tyhjennetään, mitä ei saa viedä ja millaiset kuvat haluat lopuksi.',
        },
        {
          q: 'Mitä rakennuksia tyhjennykseen voi kuulua?',
          a: 'Päärakennuksen lisäksi esimerkiksi sauna, liiteri, aitta, varasto, autotalli ja venevaja – sovitaan etukäteen.',
        },
        {
          q: 'Mihin mökin tavarat päätyvät?',
          a: 'Ehjät tavarat kierrätykseen ja uusiokäyttöön, loput asianmukaiseen jätehuoltoon. Saat halutessasi selvityksen.',
        },
        {
          q: 'Kuinka nopeasti pääsette mökille?',
          a: 'Hinnan saat vuorokauden sisällä, ja työn ajankohta sovitaan mökin sijainnin ja aikataulusi mukaan.',
        },
      ],
    },
    sv: {
      title: 'Tömning och städning av sommarstuga',
      blurb: 'Tömning av sommarstuga, sortering, bortforsling, återvinning och städning i en tjänst.',
      h1: 'Tömning och städning av sommarstuga',
      metaTitle: 'Tömning och städning av sommarstuga | Kotityhjäksi | Offert 24h',
      metaDescription:
        'Tömning av sommarstuga, sortering, bortforsling, återvinning och städning i en och samma tjänst. Kan även ordnas när du själv inte kan vara på plats.',
      intro:
        'Under årens lopp samlas det ofta mycket mer än möbler i en sommarstuga. Förråd kan vara fyllda med verktyg, kärl, textilier, båttillbehör, gamla hushållsmaskiner och föremål vars värde eller betydelse inte går att avgöra vid första anblicken. När stugan byter ägare, ska säljas eller hör till ett dödsbo behöver allt inte lösas under en enda helg. Vi kan sköta tömningen av stugan och dess biutrymmen i den omfattning ni kommer överens om och vid behov även slutstädningen.',
      included: [
        'Sortering och bortforsling av lösöre',
        'Tömning av förråd, lider, bod, källare eller andra biutrymmen',
        'Bärhjälp för möbler och stora föremål',
        'Sortering för återvinning och korrekt avfallshantering',
        'Avskiljning av sådant kunden vill spara',
        'Slutstädning',
        'Fotografier eller annan överenskommen dokumentation',
      ],
      pricingNote:
        'Priset bestäms av stugan och biutrymmenas storlek, mängden föremål och om städning ingår. Ni får alltid ett fast, skriftligt avtal innan arbetet påbörjas.',
      faq: [
        {
          q: 'Kan arbetet skötas på distans?',
          a: 'Ja, när behörigheter och praktiska arrangemang är klara. Kom överens om kontaktperson, nyckelöverlämnande, vilka byggnader och utrymmen som ingår, föremål som inte får tas bort, dokumentation och slutbesiktning.',
        },
        {
          q: 'Vad ingår i en stugatomning?',
          a: 'Stugan själv och vid behov bastu, lider, bod, förråd, garage, båtbod och andra byggnader eller utrymmen som ni kommer överens om.',
        },
        {
          q: 'Vad händer med föremålen efter tömningen?',
          a: 'Vi återvinner och donerar så mycket som möjligt. Det övriga går till korrekt avfallshantering, och vi kan dokumentera detta vid behov.',
        },
        {
          q: 'Hur snabbt kan ni komma?',
          a: 'Vi lämnar en skriftlig offert inom 24 timmar från kontakt, och vi kommer överens om en tid som passar er.',
        },
      ],
    },
    en: {
      title: 'Summer cottage clearing and cleaning',
      blurb: 'Summer cottage clearing, sorting, removal, recycling and cleaning in one service.',
      h1: 'Summer cottage clearing and cleaning',
      metaTitle: 'Summer Cottage Clearing & Cleaning | Kotityhjäksi | Quote 24h',
      metaDescription:
        'Summer cottage clearing, sorting, removal, recycling and cleaning in one service. Can also be arranged when you cannot be present at the property.',
      intro:
        'Over the years, a summer cottage accumulates much more than furniture. Storage areas can be filled with tools, dishes, textiles, boating equipment, old appliances and items whose value or significance is unclear at first glance. When a cottage changes hands, is sold or becomes part of an estate, everything doesn\'t need to be sorted in a single weekend. We can handle the clearing of the cottage and its outbuildings as agreed and add final cleaning where needed.',
      included: [
        'Sorting and removal of personal property',
        'Clearing of storage spaces, sheds, stores, cellars or other outbuildings',
        'Assistance moving furniture and large items',
        'Sorting for recycling and proper waste handling',
        'Separation of items the owner wishes to keep',
        'Final cleaning',
        'Photographs or other agreed documentation',
      ],
      pricingNote:
        'Price is determined by the cottage and outbuildings size, quantity of items and whether cleaning is included. You always receive a fixed, written agreement before work begins.',
      faq: [
        {
          q: 'Can the work be done remotely?',
          a: 'Yes, when authorization and practical arrangements are in place. Agree on a contact person, key handover, which buildings and spaces are included, items that must remain, documentation and final inspection.',
        },
        {
          q: 'What is included in a cottage clearing?',
          a: 'The cottage itself and as needed: sauna, shed, storage, garage, boathouse and other buildings or spaces you agree upon.',
        },
        {
          q: 'What happens to items after clearing?',
          a: 'We recycle and donate as much as possible. The rest goes to proper waste disposal, and we can document this if needed.',
        },
        {
          q: 'How quickly can you come?',
          a: 'We provide a written quote within 24 hours of contact, and we agree on a time that works for you.',
        },
      ],
    },
  },
];

// Cross-linked from the "all services" grid but not duplicated as its own
// service-page template — see src/components/pages/ProfessionalsPage.astro
// for the full page. Unlike the services above, this page's slug IS
// localized per language (see src/data/pageSlugs.js → professionals), so it
// has no single `slug` field here — resolve its href via pageSlugs instead.
export const professionalsService = {
  key: 'estate-professionals',
  icon: '⚖️',
};

// Groups the services by customer situation ("what do you need?") rather
// than internal taxonomy — ServiceCards.astro's `groupBySituation` prop
// renders sub-headings from this instead of one flat grid, per direct
// feedback that customers think in terms of their situation, not a service
// catalog. Group i18n strings live in src/i18n/*.js under services.groups;
// this file only holds the language-neutral key→serviceKeys mapping.
export const serviceGroups = [
  { key: 'wholeProperty', serviceKeys: ['estate-clearing', 'apartment-clearing', 'summer-cottage-clearing'] },
  { key: 'itemsOnly', serviceKeys: ['furniture-removal', 'removal-recycling', 'storage-clearing'] },
  { key: 'cleaning', serviceKeys: ['move-out-cleaning', 'final-cleaning'] },
  { key: 'business', serviceKeys: ['business-services'] },
];

// The 4 highest-intent services for the /{city}/{service} combination pages
// (11 cities × 4 services × 3 languages = 132 pages) — deliberately not all
// 8 services × 11 cities: the brief explicitly warns against mass-generating
// thin combination pages, so this starts with the services most likely to
// carry real local search demand (estate/apartment clearing, furniture
// removal, storage clearing) rather than every combination that technically
// could exist. See src/lib/cityServiceContent.js for how each page's content
// is composed (genuinely combined city + service data, not a copy-paste
// template) and src/pages/[city]/[service].astro for the route.
export const priorityServiceKeys = [
  'estate-clearing',
  'apartment-clearing',
  'furniture-removal',
  'storage-clearing',
];
export const priorityServices = services.filter((s) => priorityServiceKeys.includes(s.key));
