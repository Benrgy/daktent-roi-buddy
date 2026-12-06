import { CHECKED, PRICE_PICKUP, PRICE_DELIVERED } from "../data/prijzen";

const euro = (n: number) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

export const SITE_URL = "https://daktentroicalculator.online";

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  canonical: string;
  h1: string;
  breadcrumbLabel?: string;
  summary: string;
  faq?: { q: string; a: string }[];
  staticSections?: { heading: string; text: string }[];
}

export const routesMeta: RouteMeta[] = [
  {
    path: "/",
    title: "Daktent ROI Calculator | Verdient Een Daktent Zich Terug?",
    description: "Bereken in 30 seconden of een daktent financieel slim is. Vergelijk kosten met hotels, Airbnb's, campers en caravans. Gratis, geen account nodig.",
    canonical: `${SITE_URL}/`,
    h1: "Verdient een daktent zich terug?",
    summary: "Ontdek in 30 seconden of een daktent financieel slim is. Vergelijk met hotels, Airbnb's, campers en caravans.",
  },
  {
    path: "/daktent-vs-hotel",
    title: "Daktent vs hotel: wat is goedkoper? Eerlijke vergelijking",
    description: "Is een daktent goedkoper dan een hotel? Vergelijk kosten, comfort en flexibiliteit in deze eerlijke vergelijking, en reken het uit met de calculator.",
    canonical: `${SITE_URL}/daktent-vs-hotel`,
    h1: "Daktent vs Hotel",
    summary: "Wanneer een daktent zich terugverdient, hangt af van jouw prijzen en hoe vaak je gaat. Reken het uit met de calculator. Vergelijk aanschaf, dakdragers, camping en onderhoud met hotelovernachtingen, eten, parkeren en toeristenbelasting.",
    staticSections: [
      {
        "heading": "Kostenvergelijking: Daktent vs Hotel per Jaar",
        "text": "Vergelijk de kosten met jouw eigen reisplannen en prijzen in de calculator. Vergelijk met jouw eigen prijzen in de calculator. Gebruik onze gratis calculator om jouw persoonlijke besparing te berekenen met jouw eigen reispatroon."
      }
    ],
  },
  {
    path: "/daktent-vs-camper",
    title: "Daktent vs camper: eerlijke vergelijking op kosten en gemak",
    description: "Daktent of camper? Vergelijk kosten, gemak en flexibiliteit en ontdek wat bij jou past, met een eerlijke analyse en de calculator.",
    canonical: `${SITE_URL}/daktent-vs-camper`,
    h1: "Daktent vs Camper",
    summary: "Wanneer een daktent zich terugverdient tegenover camperhuur, hangt af van jouw prijzen en hoe vaak je gaat. Reken het uit met de calculator. De keuze tussen een daktent en een camper gaat verder dan alleen geld. Het gaat om lifestyle, comfort, flexibiliteit en wat je belangrijk vindt op reis.",
    staticSections: [
      {
        "heading": "Daktent of camper: de grote vergelijking",
        "text": "In dit artikel vergelijken we beide opties eerlijk en uitgebreid. Of je nu overweegt om een camper te huren voor je volgende vakantie, of dat je twijfelt over de aanschaf van een daktent — na dit artikel weet je precies wat bij jou past."
      },
      {
        "heading": "Kostenvergelijking: Daktent vs Camper Huren",
        "text": "Vergelijk de kosten met jouw eigen reisplannen en prijzen in de calculator. Vergelijk met jouw eigen prijzen in de calculator. Overweeg je een eigen camper? Neem aanschaf, verzekering, wegenbelasting, onderhoud en stalling mee in je vergelijking. Bereken je eigen besparing →"
      }
    ],
  },
  {
    path: "/peter-penthouse-daktent",
    faq: [
  { q: "Wat kost de Peter Penthouse daktent?", a: `${euro(PRICE_PICKUP)} als je hem ophaalt in Soerendonk (Noord-Brabant), ${euro(PRICE_DELIVERED)} met bezorging in Nederland of België (${euro(150)} verzendkosten). Dat is inclusief zonnepaneel, powerbank, matras, ladder en luifel. Prijzen gecontroleerd op ${CHECKED}.` },
  { q: "Hoe zwaar is de Peter Penthouse?", a: "De tent weegt 62 kg, de ladder 3 kg. Tel daar het gewicht van je dakdragers bij op en vergelijk dat met de dynamische daklast van je auto (te vinden in het instructieboekje)." },
  { q: "Hoe groot is de Peter Penthouse?", a: "Uitgeklapt 190 × 230 × 130 cm, ingeklapt 190 × 115 × 25 cm. Uitgeklapt draagt hij volgens de maker 300 kg." },
  { q: "Kun je de Peter Penthouse huren?", a: "De maker verhuurt zelf niet. Daktrail (Helmond en Gilze) verhuurt hem vanaf €25 per dag, met lagere dagprijzen vanaf dag 11 en dag 16. In vakantieperiodes huur je minimaal 7 dagen, daarbuiten minimaal 4." },
  { q: "Zit er een binnentent of voortent bij?", a: "Nee. Er is één model met één pakket, zonder thermo-binnentent of ondertent. De aanritsbare luifel zit er wel bij. De tent is alleen in zwart verkrijgbaar." },
  { q: "Is de Peter Penthouse direct leverbaar?", a: `Niet direct: op ${CHECKED} meldt de maker dat de tenten van dit jaar verkocht zijn en dat een nieuwe bestelling in november of december geleverd wordt. Bezichtigen in Soerendonk kan op afspraak.` },
  { q: "Heb ik dakdragers nodig?", a: "Ja. De tent gaat op dakdragers, niet rechtstreeks op dakrails. De maker adviseert minimaal ongeveer 70 cm tussen de dragers en dragers met 100 kg draagvermogen voor marge." },
    ],
    title: "Peter Penthouse daktent: review, prijs en kosten per nacht",
    description: "Peter Penthouse daktent: €1.750 ophalen, €1.900 bezorgd. Specificaties, wat erbij zit, huren of kopen en wat hij per nacht kost, uitgerekend met onze calculator.",
    canonical: `${SITE_URL}/peter-penthouse-daktent`,
    h1: "Peter Penthouse daktent",
    summary: "De Peter Penthouse is een semi-hardshell daktent van een kleine Nederlandse verkoper uit Soerendonk. Hij kost € 1.750 opgehaald of € 1.900 bezorgd, en dat is inclusief 60W zonnepaneel, powerbank, 6 cm matras, ladder en luifel. Bij 20 nachten per jaar kost de tent je, met dakdragers en onderhoud erbij, ongeveer € 25,50 per nacht over vijf jaar. Eerlijk vooraf: wij hebben deze tent niet zelf getest.",
    staticSections: [
      {
        "heading": "Peter Penthouse daktent in het kort",
        "text": "De Peter Penthouse is een semi-hardshell daktent van een kleine Nederlandse verkoper uit Soerendonk. Hij kost € 1.750 opgehaald of € 1.900 bezorgd, en dat is inclusief 60W zonnepaneel, powerbank, 6 cm matras, ladder en luifel. Bij 20 nachten per jaar kost de tent je, met dakdragers en onderhoud erbij, ongeveer € 25,00 per nacht over vijf jaar. Eerlijk vooraf: wij hebben deze tent niet zelf getest. Dit is een review op papier. Alle prijzen en specificaties komen van de maker (peter-penthouse.com) en van verhuurder Daktrail, gecontroleerd op 5 december 2026. De kosten per nacht rekenen we uit met de calculator van deze site. De foto bovenaan is een sfeerbeeld; de Peter Penthouse zelf is zwart."
      },
      {
        "heading": "Peter Penthouse huren of kopen?",
        "text": "De maker verhuurt zelf niet, maar Daktrail in Helmond en Gilze wel. Prijzen op 5 december 2026: Dag 1 tot en met 10: €25,00 per dag Dag 11 tot en met 15: €22,50 per dag Vanaf dag 16: €20,00 per dag Minimale huur: 7 dagen in vakantieperiodes, 4 dagen daarbuiten. Dakdragers huur je er los bij. Vuistregel: bij ongeveer 20 nachten per jaar, vijf jaar lang, kost kopen per nacht (€ 25,00 inclusief dakdragers) ongeveer hetzelfde als huren (€25 per dag zonder dakdragers). Ga je minder vaak, dan is huren goedkoper; ga je vaker, dan wint kopen. Huren is ook een goede manier om te testen of een daktent bij je past voordat je € 1.900 uitgeeft. Een huurkoopregeling is er niet. Bereken met jouw eigen reisplannen en kosten wanneer een daktent kopen goedkoper is dan huren."
      }
    ],
  },
  {
    path: "/daktent-huren-of-kopen",
    faq: [
  { q: "Wanneer is kopen goedkoper dan huren?", a: "Als je totale huurkosten hoger worden dan aanschaf en dakdragers plus stalling, verminderd met je verwachte verkoopwaarde. Het omslagpunt hangt af van jouw invoer." },
  { q: "Welke huurprijs vul ik in?", a: "Vraag je verhuurder de totaalprijs voor jouw reis, inclusief eventuele dakdragers. Vul die totaalprijs in, niet alleen de dagprijs van de tent." },
  { q: "Hoe neem ik verkoopwaarde mee?", a: "Vul alleen een bedrag in als je een reëel verkoopbedrag weet. De rekenhulp trekt dit aan het einde van de gebruiksperiode af van de koopkosten." },
  { q: "Moet ik dakdragers kopen als ik al dakrails heb?", a: "Controleer welke dakdragers geschikt zijn voor jouw auto en de gekozen tent. Dakrails zijn niet hetzelfde als dakdragers. Vraag bij twijfel je leverancier of verhuurder welke bevestiging nodig is." },
    ],
    title: "Daktent huren of kopen? Rekenhulp: wanneer is kopen goedkoper",
    description: "Vergelijk daktent huren en kopen met je eigen reisplannen, huurprijs, aanschaf, dakdragers, stalling en verkoopwaarde. Bereken jouw omslagpunt.",
    canonical: `${SITE_URL}/daktent-huren-of-kopen`,
    h1: "Daktent huren of kopen? Reken uit wanneer kopen goedkoper is",
    summary: "Huren is goedkoper als je weinig gaat. Kopen wint vanaf een bepaald aantal reizen. De rekenhulp hieronder rekent jouw omslagpunt uit.",
    staticSections: [
      {
        "heading": "Wanneer is huren slim",
        "text": "Huren past bij onzekere reisplannen of als je eerst wilt testen of een daktent bij je past. Testen of een daktent bij je past Geen opslagruimte thuis nodig Geen aanschaf voordat je reisplannen vaststaan Beschikbaarheid hangt af van de verhuurder Voor elke reis ophalen en terugbrengen Dakdragers voor jouw auto vooraf afstemmen"
      },
      {
        "heading": "Wanneer is kopen slim",
        "text": "Kopen past bij vaste reisplannen en als je thuis ruimte hebt om de tent op te slaan. Je eigen tent beschikbaar voor je reisplannen Een vertrouwde uitrusting voor terugkerende reizen Dakdragers passend bij jouw auto uitzoeken Opslagruimte thuis of betaalde stalling nodig De aanschaf betaal je vooraf Zelf verantwoordelijk voor onderhoud en verkoop"
      },
      {
        "heading": "Past een daktent op jouw auto?",
        "text": "Controleer de maximale dakbelasting in het instructieboekje van je auto en tel het gewicht van tent en dakdragers op."
      },
      {
        "heading": "Wanneer is kopen goedkoper dan huren?",
        "text": "Als je totale huurkosten hoger worden dan aanschaf en dakdragers plus stalling, verminderd met je verwachte verkoopwaarde. Het omslagpunt hangt af van jouw invoer."
      },
      {
        "heading": "Welke huurprijs vul ik in?",
        "text": "Vraag je verhuurder de totaalprijs voor jouw reis, inclusief eventuele dakdragers. Vul die totaalprijs in, niet alleen de dagprijs van de tent."
      },
      {
        "heading": "Hoe neem ik verkoopwaarde mee?",
        "text": "Vul alleen een bedrag in als je een reëel verkoopbedrag weet. De rekenhulp trekt dit aan het einde van de gebruiksperiode af van de koopkosten."
      },
      {
        "heading": "Moet ik dakdragers kopen als ik al dakrails heb?",
        "text": "Controleer welke dakdragers geschikt zijn voor jouw auto en de gekozen tent. Dakrails zijn niet hetzelfde als dakdragers. Vraag bij twijfel je leverancier of verhuurder welke bevestiging nodig is."
      }
    ],
  },
  {
    path: "/tweedehands-daktent",
    title: "Tweedehands daktent kopen: wanneer is het goedkoper? | Rekenhulp",
    description: "Is een gebruikte daktent echt voordeliger dan een nieuwe? Reken het uit met je eigen prijzen, restwaarde en reparaties, en zie waar je op let bij het bezichtigen.",
    canonical: `${SITE_URL}/tweedehands-daktent`,
    h1: "Tweedehands daktent: goedkoper dan nieuw?",
    breadcrumbLabel: "Tweedehands daktent",
    summary: "Een tweedehands daktent is goedkoper in aanschaf, maar niet altijd goedkoper per nacht. Het hangt af van hoe lang hij nog meegaat, wat je er later nog voor krijgt en wat je moet repareren of bijkopen. Met de rekenhulp hieronder zie je met je eigen bedragen welke keuze per nacht het minst kost.",
    staticSections: [
      { heading: "Wanneer is tweedehands slim?", text: "Als je nog niet zeker weet of kamperen met een daktent bij je past, beperk je met een gebruikte tent je risico: je betaalt minder en kunt hem later weer verkopen. Ook als je maar een paar jaar of een paar nachten per jaar gaat, telt een lage aankoopprijs zwaarder dan een lange levensduur." },
      { heading: "Wanneer is nieuw slim?", text: "Ga je veel nachten per jaar en wil je de tent lang houden, dan verdeel je de hogere prijs over meer nachten. Je krijgt garantie, alle onderdelen zijn compleet en je weet hoe de tent is gebruikt en opgeslagen." },
      { heading: "Waar let je op bij het bezichtigen?", text: "Doek: scheuren, vlekken, schimmel of een muffe geur, en vervaging door zon op de buitenhoes.\nNaden en waterdichtheid: vraag of de tent recent in de regen heeft gestaan zonder te lekken.\nRitsen en horren: laten ze soepel open en dicht en zitten er geen gaten in de horren?\nScharnieren, frame en bevestiging: geen verbogen delen, roest of ontbrekende bouten; let extra op roest als de tent aan zee is gebruikt.\nLadder: vergrendelingen werken en er ontbreekt niets.\nGasveren (bij een hardshell): blijft het deksel vanzelf open staan en gaat het soepel open en dicht?\nOnder het matras: til het matras op en kijk op de onderkant en op de tentbodem of je schimmelplekken ziet. Schimmel begint vaak waar het matras de bodem raakt.\nSchoonmaken: vraag hoe de tent is schoongemaakt. Een hogedrukreiniger of bleekmiddel beschadigt de coating en de naden.\nCompleetheid: matras, hoes, montagebeugels en handleiding aanwezig; losse onderdelen zijn soms lastig te krijgen.\nGeschiedenis: vraag hoe vaak de tent is gebruikt en hoe hij is opgeslagen. Bij een particuliere verkoop heb je meestal geen garantie." },
    ],
    faq: [
      { q: "Is een tweedehands daktent altijd goedkoper?", a: "Nee. De aanschaf is lager, maar als de tent minder lang meegaat, je er minder voor terugkrijgt of je moet repareren, kan hij per nacht duurder uitvallen dan een nieuwe. Reken het uit met je eigen bedragen." },
      { q: "Waar koop je een gebruikte daktent?", a: "Gebruikte daktenten worden aangeboden op marktplaatsen zoals Marktplaats, en sommige winkels verkopen showmodellen of demotenten. Let bij elke aankoop op de punten uit de controlelijst hierboven." },
      { q: "Kan ik een daktent eerst huren?", a: "Ja, veel verhuurders bieden daktenten per week aan. Zo merk je of het bij je past voordat je koopt." },
    ],
  },
  {
    path: "/daktent-op-aanhanger",
    title: "Daktent op aanhanger: kosten, rijbewijs en wanneer het slim is",
    description: "Daktent op je auto, op een eigen aanhanger of op een kant-en-klare trailer? Reken uit wat elke route kost, welk rijbewijs je nodig hebt en waar je op let.",
    canonical: `${SITE_URL}/daktent-op-aanhanger`,
    h1: "Daktent op een aanhanger: slim of duur?",
    breadcrumbLabel: "Daktent op aanhanger",
    summary: "Een daktent op een aanhanger geeft je een vaste slaapplek op de camping, terwijl je overdag met de auto weg kunt zonder de tent in te klappen. Dat gemak kost wel geld: naast de tent betaal je voor een aanhanger of een speciale trailer. Met een aanhanger tot en met 750 kg mag je altijd rijden met rijbewijs B. Bij een zwaardere aanhanger hangt het af van het gewicht van auto en aanhanger samen. Reken hieronder beide uit.",
    staticSections: [
      { heading: "Wanneer is een aanhanger slim?", text: "Als je vaak meerdere dagen op dezelfde plek staat en overdag met de auto op pad wilt. Ook als je auto geen of te weinig daklast heeft, of als je het dak vrij wilt houden voor fietsen of een dakkoffer. Gebruikers die de overstap maakten noemen vooral het gemak: kamp blijft staan, auto is vrij." },
      { heading: "Wanneer blijft de tent beter op de auto?", text: "Als je vooral rondtrekt en elke dag naar een nieuwe plek rijdt. Dan moet de tent toch elke ochtend dicht, en betaal je met een aanhanger extra voor iets wat je weinig gebruikt. Met een aanhanger rijd je bovendien maximaal 90 km per uur, op kleine campings is manoeuvreren lastiger en je auto verbruikt meer." },
      { heading: "Waar let je op bij een eigen aanhanger?", text: "Draagvermogen: deksel of frame moet de tent plus de mensen erin kunnen dragen.\nDwarsdragers: monteer de tent op stevige dragers, net als op een autodak.\nSteunpoten: zet minstens twee uitdraaipoten, zodat de aanhanger niet kantelt als je instapt.\nHoogte en ladder: let op de totale hoogte en of de ladder past.\nTrekhaak: de toegestane kogeldruk en het trekgewicht van je auto bepalen wat je mag trekken." },
    ],
    faq: [
      { q: "Welk rijbewijs heb ik nodig voor een aanhanger met daktent?", a: "Met rijbewijs B mag je een aanhanger tot en met 750 kg toegestane maximummassa trekken. Is de aanhanger zwaarder, dan mag het ook met B zolang auto en aanhanger samen niet boven 3.500 kg komen. Tot 4.250 kg samen heb je B+ (code 96) nodig, daarboven BE. Het gaat om de toegestane maximummassa op de kentekenbewijzen, niet om het werkelijke gewicht." },
      { q: "Heeft een aanhanger met daktent een eigen kenteken nodig?", a: "Alleen als de toegestane maximummassa van de aanhanger meer dan 750 kg is. Dan krijgt hij een eigen gele kentekenplaat. Tot en met 750 kg hangt er een witte plaat met het kenteken van je auto aan." },
      { q: "Hoe hard mag ik rijden met een daktentaanhanger?", a: "Met een personenauto en een aanhanger tot 3.500 kg geldt in Nederland een maximum van 90 km per uur. Waar een lagere snelheid geldt, zoals 80 km per uur op wegen buiten de bebouwde kom die geen autoweg of autosnelweg zijn, houd je je daaraan." },
      { q: "Kan ik mijn eigen bagagewagen ombouwen?", a: "Vaak wel, als de deksel of het frame stevig genoeg is. Vraag de fabrikant hoeveel gewicht de deksel mag dragen en monteer dwarsdragers en steunpoten. Twijfel je, laat een daktentleverancier meekijken." },
    ],
  },
];

export function getRouteMeta(path: string): RouteMeta {
  const meta = routesMeta.find(route => route.path === path);
  if (!meta) throw new Error(`Missing SEO metadata for ${path}`);
  return meta;
}
export function getFaqSchema(route: RouteMeta) {
  if (!route.faq?.length) return null;
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: route.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
}
