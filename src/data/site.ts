// Menu mirrors ever.no exactly. Only "Våre tjenester" and "Kundehistorier" are built as pages;
// the rest stay as unlinked items (href: null) for this proposal.
export const services = [
  { id: 'regnskap', num: '01', title: 'Regnskap og lønn', short: 'Din komplette samarbeidspartner.', img: 'leaders-sofa' },
  { id: 'ai-assistent', num: '02', title: 'AI-assistent', short: 'Vi har utviklet en egen robotløsning.', img: 'mug' },
  { id: 'radgivning', num: '03', title: 'Rådgivning', short: 'Vi jobber ikke bare med tall.', img: 'advisors-sofa' },
  { id: 'systemlosninger', num: '04', title: 'Systemløsninger', short: 'De beste løsningene for din bedrift.', img: 'enter-office' },
  { id: 'bransjer', num: '05', title: 'Bransjer', short: 'Velg din bransje og utforsk våre løsninger.', img: 'annas-kitchen' },
];

export const nav = [
  { label: 'Våre tjenester', href: '/tjenester', mega: true },
  { label: 'Kundehistorier', href: '/kundehistorier' },
  { label: 'Om oss', href: null },
  { label: 'FAQ', href: null },
  { label: 'Pris', href: null },
  { label: 'Nyheter', href: null },
];

export const offices = [
  { city: 'Trondheim', street: 'Klæbuveien 196 B', zip: '7037 Trondheim', phone: '73 80 76 80', tel: '+4773808780', email: 'trondheim@ever.no', org: '994 056 689' },
  { city: 'Bodø', street: 'Gidsken Jakobsens vei 12', zip: '8008 Bodø', phone: '75 50 69 70', tel: '+4775506970', email: 'bodo@ever.no', org: '979 491 611' },
];

export const img = (name: string, w: 900 | 1800 = 1800) => `/img/${name}-${w}.webp`;
export const srcset = (name: string) => `/img/${name}-900.webp 900w, /img/${name}-1800.webp 1800w`;
