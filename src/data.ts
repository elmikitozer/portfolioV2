// Everything the page says about the projects lives here, in French and English.

import type { Text } from './i18n'

export type Layout = 'split' | 'grid' | 'center' | 'terre-libre'

export interface LiveSite {
  name: string
  domain: string
  url: string
  description: Text
  /** card colours, taken from the site itself */
  bg: string
  fg: string
  /** file name of the real screenshot in public/captures (see scripts/capture.mjs) */
  shot: string
  /** the page drawn in pencil on the sketch side of the card window; it follows the real home page */
  page: {
    layout: Layout
    wordmark: string
    /** menu entries, drawn as strokes */
    nav: string[]
    sub?: string
    cta?: string
    /** label written in the photo box */
    photo?: Text
    /** for the grid layout: one list per column, each number is the relative height of a photo */
    grid?: number[][]
    /** handwritten remark on the sketch side */
    note: Text
  }
}

export interface WipProject {
  name: string
  status: Text
  description: Text
  /** colours of the real project, used for the blurred preview */
  bg: string
  fg: string
  font: string
  /** screenshot in public/captures, shown blurred; without one a drawn window stands in */
  shot?: string
}

const SERIF = 'font-family:Georgia,serif'

export const LIVE: LiveSite[] = [
  {
    name: 'PV Studio',
    domain: 'perrinevaelroquerestudio.com',
    url: 'https://www.perrinevaelroquerestudio.com/',
    description: { fr: 'Direction artistique et coordination de défilés, à Paris.', en: 'Art direction and runway show coordination in Paris.' },
    bg: '#F4F2EE',
    fg: '#1C1C1C',
    shot: 'pv-studio',
    page: {
      layout: 'grid',
      wordmark: 'PV STUDIO',
      nav: ['Work', 'About'],
      grid: [[5, 4, 5, 3], [8, 3, 5], [3, 9, 4], [7, 7]],
      photo: { fr: 'photos<br>de défilés', en: 'runway<br>photos' },
      note: { fr: 'une mosaïque de défilés,<br>presque pas de texte ↑', en: 'a mosaic of runway shows,<br>hardly any text ↑' },
    },
  },
  {
    name: 'Gil Anselmi',
    domain: 'gilanselmi.com',
    url: 'https://gilanselmi.com',
    description: { fr: 'Un portfolio en mosaïque, où les images passent avant tout.', en: 'A mosaic portfolio where the images come first.' },
    bg: '#F7F6F5',
    fg: '#C2386F',
    shot: 'gil-anselmi',
    page: {
      layout: 'grid',
      wordmark: 'Gil Anselmi',
      nav: ['Information', 'Instagram'],
      grid: [[4, 5, 6], [8, 4, 3], [4, 4, 6], [4, 8, 3]],
      photo: { fr: 'ses images', en: 'the images' },
      note: { fr: 'ses images d\'abord,<br>le logo en rose ↑', en: 'images first,<br>the logo in pink ↑' },
    },
  },
  {
    name: 'Baylinc',
    domain: 'baylinc.fr',
    url: 'https://baylinc.fr',
    description: { fr: 'Le site d\'une maison artisanale, animé au fil du scroll.', en: 'A site for an artisan drinks house, brought to life as you scroll.' },
    bg: '#1D1A14',
    fg: '#E8D49A',
    shot: 'baylinc',
    page: {
      layout: 'grid',
      wordmark: 'BAYLINC',
      nav: ['La Gastrologie', 'Sirops', 'Évènements', 'Cocktails', 'Spiritueux', 'Contact'],
      grid: [[1]],
      photo: { fr: 'la bouteille,<br>en plein écran', en: 'the bottle,<br>full screen' },
      note: { fr: 'une seule grande photo<br>pour ouvrir ↑', en: 'one big photo<br>to open with ↑' },
    },
  },
  {
    name: 'Atelier Terre Libre',
    domain: 'atelier-terre-libre.fr',
    url: 'https://www.atelier-terre-libre.fr',
    description: { fr: 'Cours de poterie à Paris 9e. L\'atelier met à jour son planning seul.', en: 'Pottery classes in Paris\'s 9th arrondissement. The studio updates its own schedule.' },
    bg: '#F1E3A6',
    fg: '#3B3418',
    shot: 'atelier-terre-libre',
    page: { layout: 'terre-libre', wordmark: '', nav: [], note: { fr: '', en: '' } },
  },
  {
    name: 'Maître Hugo Daquin',
    domain: 'daquin-avocat.fr',
    url: 'https://daquin-avocat.fr',
    description: { fr: 'Sobre et lisible, avec un contact d\'urgence à portée de pouce.', en: 'Clean and easy to read, with an emergency contact always within thumb\'s reach.' },
    bg: '#E7E5DF',
    fg: '#151515',
    shot: 'hugo-daquin',
    page: {
      layout: 'split',
      wordmark: 'Hugo Daquin',
      nav: ['Accueil', 'La procédure', 'Honoraires', 'Contact'],
      sub: 'Avocat pénaliste',
      cta: 'Me contacter',
      photo: { fr: 'son portrait', en: 'portrait' },
      note: { fr: 'le numéro d\'urgence<br>toujours visible ↑', en: 'the emergency number<br>always in view ↑' },
    },
  },
  {
    name: 'LD Productions',
    domain: 'ld.productions',
    url: 'https://www.ld.productions',
    description: { fr: 'Une agence de production entre Paris et Bruxelles.', en: 'A production agency between Paris and Brussels.' },
    bg: '#22332B',
    fg: '#DDEBE2',
    shot: 'ld-productions',
    page: {
      layout: 'grid',
      wordmark: 'LD Productions',
      nav: ['About'],
      grid: [[5, 5, 5], [5, 5, 5], [5, 5, 5]],
      photo: { fr: 'photo<br>d\'événement', en: 'event<br>photo' },
      note: { fr: 'les événements en images,<br>sans long discours ↑', en: 'events told in pictures,<br>no long speeches ↑' },
    },
  },
  {
    name: 'Dix-huit zéro cinq',
    domain: 'dixhuitzerocinq.com',
    url: 'https://www.dixhuitzerocinq.com',
    description: { fr: 'Une marque de cocktails à partager, un site qui a du caractère.', en: 'A brand of cocktails made for sharing, with a site full of character.' },
    bg: '#FFE500',
    fg: '#C8102E',
    shot: 'dix-huit-zero-cinq',
    page: {
      layout: 'center',
      wordmark: 'Dix-huit<br>zéro cinq',
      nav: ['Accueil', 'Contact', 'Instagram'],
      sub: 'Un cocktail à partager',
      cta: 'Découvrir',
      note: { fr: 'le nom en énorme,<br>du jaune partout ↑', en: 'the name, huge,<br>yellow everywhere ↑' },
    },
  },
]

/**
 * Sites shown in the hero window, in this order, one after the other.
 * Add, remove or reorder names here (they must match a `name` in LIVE). The rest stay in "Sites en ligne".
 */
export const HERO_ROTATION = ['Atelier Terre Libre', 'Maître Hugo Daquin', 'Baylinc', 'Gil Anselmi']
/** Time each site stays on screen, in milliseconds. */
export const HERO_INTERVAL = 7000

export const WIP: WipProject[] = [
  { name: 'Chérubins Productions', status: { fr: 'Bientôt en ligne', en: 'Coming soon' }, description: { fr: 'Production de cinéma indépendante.', en: 'Independent film production.' }, bg: '#0A0A0A', fg: '#E3120B', font: 'font-weight:700', shot: 'cherubins' },
  { name: 'Natacha Goudchaux', status: { fr: 'Bientôt en ligne', en: 'Coming soon' }, description: { fr: 'Architecte d\'intérieur à Paris.', en: 'Interior architect in Paris.' }, bg: '#F5F1E8', fg: '#1A1814', font: SERIF, shot: 'natacha-goudchaux' },
  { name: 'Atelier Napoli', status: { fr: 'Prototype', en: 'Prototype' }, description: { fr: 'Commander au restaurant, de la table à la cuisine.', en: 'Restaurant ordering, from the table to the kitchen.' }, bg: '#1F3D2E', fg: '#F6E7C8', font: 'font-weight:600' },
  { name: 'Sully', status: { fr: 'Projet d\'école', en: 'School project' }, description: { fr: 'Un copilote pour se repérer dans l\'aéroport d\'Orly.', en: 'A copilot to find your way around Orly airport.' }, bg: '#14161A', fg: '#FFD21F', font: 'font-weight:700' },
  { name: 'Jeu de l\'Entraîneur', status: { fr: 'Projet personnel', en: 'Personal project' }, description: { fr: 'Des pronostics entre amis pour la Coupe du monde 2026.', en: 'Football predictions with friends for the 2026 World Cup.' }, bg: '#0D4A30', fg: '#C8F542', font: 'font-weight:600' },
]

export const LINKS = {
  email: 'mikayay@icloud.com',
  github: 'https://github.com/elmikitozer',
  linkedin: 'https://linkedin.com/in/mikaya-yevou',
  malt: 'https://www.malt.fr/profile/mikayayevou',
}

/**
 * Order of the sites in the "Sites en ligne" ring (chosen by Mike). The ring closes on itself, so the last
 * site also touches the first: PV Studio, LD Productions and Gil Anselmi look alike and never sit side by side,
 * and Dix-huit zéro cinq is third from last.
 */
export const RING_ORDER = ['Maître Hugo Daquin', 'Gil Anselmi', 'Baylinc', 'PV Studio', 'Dix-huit zéro cinq', 'Atelier Terre Libre', 'LD Productions']
