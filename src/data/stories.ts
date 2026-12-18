// Customer stories — text taken from ever.no/kundehistorier
export type Story = {
  id: string; title: string; date: string; year: number; category: string; company: string;
  img: string; gallery: string[]; lead: string; quote: string; who: string; facts: { k: string; v: string }[];
  body: string[];
};

export const stories: Story[] = [
  {
    id: 'arctic-aviation', title: 'Flyr høyt og lavt med EVER', date: '7. mai 2025', year: 2025,
    category: 'Luftfart', company: 'Arctic Aviation', img: 'arctic-hangar', gallery: ['arctic-meeting', 'arctic-heli'],
    lead: 'Da fremtiden skulle besluttes, var det rådene fra fagfolkene hos EVER som ble avgjørende for Arctic Aviation.',
    quote: 'Vi hadde aldri våget å gjennomføre dette hvis vi ikke var trygge på at alle regnskap og forhold var grundig analysert og vurdert.',
    who: 'Audun Bækø, daglig leder i Arctic Aviation',
    facts: [{ k: 'Helikoptre', v: '9 → 18' }, { k: 'Medarbeidere', v: '40 → 70' }],
    body: [
      'Skulle de kjøpe opp Fonnafly Helifly AS eller ikke? Skulle de gå fra å drifte 9 til 18 helikoptre, og utvide fra 40 til 70 medarbeidere fordelt på baser i hele landet?',
      '– Dette ble en voldsom og komplisert beslutning. Det var tusen brikker i et viktig puslespill. Da må man ha gode rådgivere.',
      '– Hvorfor vi valgte nettopp dem? EVER ble anbefalt av kunder som stolte hundre prosent på dem.',
    ],
  },
  {
    id: 'enter-service', title: 'En digital port til et enklere liv', date: '23. desember 2022', year: 2022,
    category: 'Service', company: 'Enter Service', img: 'enter-service', gallery: ['enter-phone', 'enter-office'],
    lead: 'De lever av å skape trygg og effektiv adkomst for kundene. Nå har Jøran Nohr og Enter Service funnet sin egen digitale inngang til et sømløst regnskap.',
    quote: 'Fra dag én har vi følt oss særdeles godt ivaretatt. Vi blir sett og fulgt tett opp.',
    who: 'Jøran Nohr, Enter Service',
    facts: [{ k: 'System', v: 'PowerOffice Go' }, { k: 'Tilgang', v: 'Døgnet rundt' }],
    body: [
      '– Vi hadde ikke klart å håndtere den veksten vi har vært gjennom uten et skybasert regnskapsprogram som til en hver tid gir oss tilgang til tall og rapporter – døgnet rundt, sier Nohr.',
      '– De har alltid tid og de forklarer hvordan ting fungerer – gang på gang. Selv om jeg har en lei tendens til å operere med korte frister, så leverer EVER hver gang.',
    ],
  },
  {
    id: 'annas-gatekjokken', title: 'Rask mat trenger et raskt regnskap', date: '21. desember 2021', year: 2021,
    category: 'Restaurant', company: 'Annas Gatekjøkken', img: 'annas-burger', gallery: ['annas-kitchen', 'annas-counter'],
    lead: 'Når du steker rundt 2.000 hamburgere i uka, trenger du et regnskapsprogram som kan holde det samme tempoet.',
    quote: 'Det var som natt og dag. Plutselig hadde vi full kontroll og alt av informasjon var bare et tastetrykk unna.',
    who: 'Blend Horori, Annas Gatekjøkken',
    facts: [{ k: 'Hamburgere i uka', v: '≈ 2 000' }, { k: 'Ringpermer i kjelleren', v: '0' }],
    body: [
      '– Skulle du finne frem til et gammelt bilag, måtte du ned i kjelleren og lete i hyllene. Ikke en spesielt effektiv arbeidsmetode, medgår Horori.',
      'Bare en oppgave som kjøring av lønn ble fullstendig revolusjonert. Det samme med registrering av utlegg og administrasjon av reiseregninger.',
    ],
  },
  {
    id: 'studio-sigdal', title: '– Nå har regnskap blitt gøy', date: '13. januar 2021', year: 2021,
    category: 'Handel', company: 'Studio Sigdal', img: 'sigdal-meeting', gallery: ['sigdal-kitchen'],
    lead: 'Han ble stresset og fortvilte over at regnskap og budsjett bare ble en bunke forvirrende tall.',
    quote: 'Nå kan jeg stille alle de dumme spørsmålene og få fornuftige svar. Jeg har fått nattesøvnen tilbake.',
    who: 'Per Ivar Robertsen, daglig leder i Studio Sigdal',
    facts: [{ k: 'Tid for en rapport før', v: '3–4 dager' }, { k: 'Nå', v: 'Sanntid' }],
    body: [
      '– Det er som natt og dag. Det kan rett og slett ikke beskrives.',
      'Hos EVER sørget Lars Moe og Håkon Engelund for at Studio Sigdal fikk en skreddersydd versjon av PowerOffice Go, med regnskapsrådgiver Kristine Fjeld som personlig kontakt.',
    ],
  },
  {
    id: 'designa', title: 'Et system du virkelig kan regne med', date: '2. januar 2020', year: 2020,
    category: 'Handel', company: 'DESIGNA Bodø', img: 'designa-award', gallery: ['designa-kitchen', 'designa-screen'],
    lead: 'De har skapt den beste DESIGNA-butikken i Norge og et nytt regnskapssystem har gjort hverdagen langt mer effektiv.',
    quote: 'For å si det rett ut, det var som natt og dag.',
    who: 'Inger Kristin Taraldsen, DESIGNA',
    facts: [{ k: 'Regnskap', v: 'Per prosjekt' }, { k: 'Rapporter', v: 'I sanntid' }],
    body: [
      '– Hvert salg må organiseres som et prosjekt og da er det viktig at alle inntekter og utgifter blir ført riktig, slik at de havner på samme sted.',
      '– Dette er timer og dager vi nå kan bruke til å følge opp kunder, drive med salg og rendyrke butikk-konseptet, sier Janne Arntzen.',
    ],
  },
  {
    id: 'luftfartsmuseum', title: 'Klar for take-off med helt nytt system', date: '2. januar 2019', year: 2019,
    category: 'Luftfart', company: 'Norsk Luftfartsmuseum', img: 'museum', gallery: [],
    lead: 'Når du først driver et luftfartsmuseum, er du bare nødt til å skaffe deg et skybasert regnskapssystem.',
    quote: 'Det er greit at vi driver et museum, men det trenger ikke å bety at vi skal ha et musealt regnskapssystem.',
    who: 'Åse Grønvik Strand, administrasjonssjef',
    facts: [{ k: 'Bilag i året', v: '≈ 8 000' }, { k: 'Ringpermer før', v: '30' }],
    body: [
      'Rådgiver Jonas Engen Knedal fra EVER bisto i overgangen til PowerOffice Go.',
      '– Vi ble nesten litt sjokkert over hvor enkelt og intuitivt systemet fungerer. Så var det en velsignelse å bli kvitt ringpermene.',
    ],
  },
  {
    id: 'visit-bodo', title: '– Endelig fri fra ringpermenes tyranni!', date: '18. mai 2018', year: 2018,
    category: 'Reiseliv', company: 'Visit Bodø', img: 'visit-bodo', gallery: [],
    lead: 'Visit Bodø sparte inn et månedsverk da de byttet til PowerOffice Go.',
    quote: 'Nå er alt bare et tastetrykk unna. Og jeg må ikke en gang være på kontoret.',
    who: 'Ann-Kristin Rønning Nilsen, reiselivssjef',
    facts: [{ k: 'Medlemsbedrifter', v: '110' }, { k: 'Opplæring', v: '≈ 3 timer' }],
    body: [
      '– Det er som natt og dag, sier reiselivssjef Ann-Kristin Rønning Nilsen.',
      '– Når du har alle funksjoner på ett sted – regnskap, faktura, timeregistrering, reiseregninger og lønn – blir sluttgevinsten veldig merkbar.',
    ],
  },
];

export const categories = ['Alle', ...Array.from(new Set(stories.map((s) => s.category)))];
