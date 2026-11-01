// src/components/tourguide/guideTheme.js
//
// A palette per city, and a motif per page type.
//
// WHY PER CITY RATHER THAN ONE THEME
// ----------------------------------
// This family is 88 pages over eight cities, and eighty of them are the same
// eight cities crossed with ten languages. If every page wore the same colours
// a reader moving from the Jaipur page to the Udaipur page would see one
// template with the nouns swapped — which is exactly the complaint the Week 53
// template-fingerprint audit made about the rest of the site, and it is a
// visual complaint as much as a textual one.
//
// So each city carries its own ground, accent and tint, taken from the thing
// the city actually looks like: Jaipur terracotta-pink, Jodhpur indigo, Udaipur
// lake-blue, Amritsar gold on deep teal, Varanasi saffron-ochre, Rishikesh
// river-green, Agra marble-ivory on Mughal red, Delhi sandstone. Eight genuinely
// different pages, one system.
//
// HOW IT IS APPLIED
// -----------------
// As CSS custom properties on a wrapper element, not as Tailwind class strings.
// Tailwind's JIT only emits classes it can see as complete literals, so a
// per-city class name has to be either enumerated in full or safelisted, and
// both go stale the moment a city is added. Custom properties are values, so
// the ninth city is a data change and nothing else.

/** The eight city palettes. Every value is a plain colour, usable in a style attribute. */
export const CITY_PALETTES = {
  delhi: {
    name: 'Sandstone',
    ink: '#2A1310',          // deep ground for heroes and dark bands
    inkSoft: '#3D1E19',
    accent: '#E2873C',       // sandstone orange
    accentWarm: '#F6C177',
    accentInk: '#2A1310',    // text that sits on the accent
    tint: '#FDF6F0',         // page background
    tintAlt: '#F8EADF',      // alternating band
    line: '#E8D3C2',
    glowA: 'rgba(226,135,60,0.42)',
    glowB: 'rgba(120,42,30,0.55)',
  },
  agra: {
    name: 'Marble and Mughal red',
    ink: '#3A0F14',
    inkSoft: '#511820',
    accent: '#C9A227',       // gilt
    accentWarm: '#F0DFA0',
    accentInk: '#3A0F14',
    tint: '#FBF7F1',
    tintAlt: '#F4EBE0',
    line: '#E6D8C6',
    glowA: 'rgba(201,162,39,0.40)',
    glowB: 'rgba(122,26,36,0.55)',
  },
  jaipur: {
    name: 'Pink City',
    ink: '#4A1220',
    inkSoft: '#651A2B',
    accent: '#F2714E',       // terracotta
    accentWarm: '#FFC2A3',
    accentInk: '#4A1220',
    tint: '#FFF5F1',
    tintAlt: '#FCE7DE',
    line: '#F3D3C6',
    glowA: 'rgba(242,113,78,0.42)',
    glowB: 'rgba(120,26,48,0.55)',
  },
  udaipur: {
    name: 'Lake Pichola',
    ink: '#0B2340',
    inkSoft: '#123255',
    accent: '#3FA7D6',       // lake blue
    accentWarm: '#A9DCF2',
    accentInk: '#06192E',
    tint: '#F2F8FC',
    tintAlt: '#E2EFF7',
    line: '#CBE1EE',
    glowA: 'rgba(63,167,214,0.42)',
    glowB: 'rgba(11,35,64,0.6)',
  },
  varanasi: {
    name: 'Saffron and river',
    ink: '#31180A',
    inkSoft: '#46240F',
    accent: '#E8862A',       // saffron
    accentWarm: '#FBD08A',
    accentInk: '#31180A',
    tint: '#FDF7EE',
    tintAlt: '#F6EBD9',
    line: '#EBD9BE',
    glowA: 'rgba(232,134,42,0.44)',
    glowB: 'rgba(49,24,10,0.6)',
  },
  amritsar: {
    name: 'Gold on deep teal',
    ink: '#06251F',
    inkSoft: '#0C372E',
    accent: '#D9A72C',       // gold leaf
    accentWarm: '#F4DC97',
    accentInk: '#06251F',
    tint: '#F4FAF7',
    tintAlt: '#E3F1EB',
    line: '#CBE3D9',
    glowA: 'rgba(217,167,44,0.44)',
    glowB: 'rgba(6,37,31,0.6)',
  },
  jodhpur: {
    name: 'Blue City',
    ink: '#111C44',
    inkSoft: '#1B2A62',
    accent: '#5B7FE4',       // indigo wash
    accentWarm: '#B6C6F7',
    accentInk: '#0B1332',
    tint: '#F4F6FD',
    tintAlt: '#E4E9FA',
    line: '#CDD6F3',
    glowA: 'rgba(91,127,228,0.42)',
    glowB: 'rgba(17,28,68,0.6)',
  },
  rishikesh: {
    name: 'River green',
    ink: '#0A2A26',
    inkSoft: '#113E36',
    accent: '#2FB08C',       // Ganges green
    accentWarm: '#A6E6D2',
    accentInk: '#06201C',
    tint: '#F1FAF6',
    tintAlt: '#DFF2EB',
    line: '#C6E6DA',
    glowA: 'rgba(47,176,140,0.42)',
    glowB: 'rgba(10,42,38,0.6)',
  },
};

/** For the pages that belong to no single city: the rate card, the hub, the trust pages. */
export const BRAND_PALETTE = {
  name: 'Brass on ink',
  ink: '#161412',
  inkSoft: '#252119',
  accent: '#FACF2D',
  accentWarm: '#FFE9A0',
  accentInk: '#161412',
  tint: '#FBF9F4',
  tintAlt: '#F2EEE3',
  line: '#E6DFCD',
  glowA: 'rgba(250,207,45,0.40)',
  glowB: 'rgba(22,20,18,0.6)',
};

/**
 * The three page types in this family wear the same palette differently, so
 * that a city page, a city-and-language page and a monument page are
 * recognisably siblings and not the same page.
 *
 *   city      — the widest hero, the city gallery as a 3D mosaic, warm ground
 *   language  — the credential motif: a tilting licence card, the native script
 *               set large, a tighter hero
 *   monument  — the verdict motif: the yes/no answer carried as the first thing
 *               on the page, stone-cool overlay on the hero
 */
export const PAGE_MOTIFS = {
  city: {
    key: 'city',
    eyebrow: 'Guide hire',
    heroHeight: 'tall',
    scrim: 'bottom',
    showMosaic: true,
    showLicenceCard: false,
    showVerdict: false,
  },
  language: {
    key: 'language',
    eyebrow: 'Guide by language',
    heroHeight: 'mid',
    scrim: 'side',
    showMosaic: true,
    showLicenceCard: true,
    showVerdict: false,
  },
  monument: {
    key: 'monument',
    eyebrow: 'Monument guide',
    heroHeight: 'mid',
    scrim: 'bottom',
    showMosaic: true,
    showLicenceCard: false,
    showVerdict: true,
  },
  brand: {
    key: 'brand',
    eyebrow: 'Tour guides',
    heroHeight: 'mid',
    scrim: 'bottom',
    showMosaic: false,
    showLicenceCard: true,
    showVerdict: false,
  },
};

export function getPalette(cityKey) {
  return CITY_PALETTES[cityKey] || BRAND_PALETTE;
}

export function getMotif(type) {
  return PAGE_MOTIFS[type] || PAGE_MOTIFS.city;
}

/**
 * The palette as a style object of custom properties. Spread onto the outermost
 * element of a page; every block below reads the variables rather than props.
 */
export function paletteVars(palette) {
  return {
    '--tg-ink': palette.ink,
    '--tg-ink-soft': palette.inkSoft,
    '--tg-accent': palette.accent,
    '--tg-accent-warm': palette.accentWarm,
    '--tg-accent-ink': palette.accentInk,
    '--tg-tint': palette.tint,
    '--tg-tint-alt': palette.tintAlt,
    '--tg-line': palette.line,
    '--tg-glow-a': palette.glowA,
    '--tg-glow-b': palette.glowB,
  };
}

export default getPalette;
