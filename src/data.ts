// Everything the page says about the projects lives here.

export type Layout = 'split' | 'grid' | 'center' | 'terre-libre'

export interface LiveSite {
  name: string
  domain: string
  url: string
  description: string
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
    photo?: string
    /** for the grid layout: one list per column, each number is the relative height of a photo */
    grid?: number[][]
    /** handwritten remark on the sketch side */
    note: string
  }
}

export interface WipProject {
  name: string
  status: string
  description: string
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
    description: 'Direction artistique et coordination de défilés, à Paris.',
    bg: '#F4F2EE',
    fg: '#1C1C1C',
    shot: 'pv-studio',
    page: {
      layout: 'grid',
      wordmark: 'PV STUDIO',
      nav: ['Work', 'About'],
      grid: [[5, 4, 5, 3], [8, 3, 5], [3, 9, 4], [7, 7]],
      photo: 'photos<br>de défilés',
      note: 'une mosaïque de défilés,<br>presque pas de texte ↑',
    },
  },
  {
    name: 'Gil Anselmi',
    domain: 'gilanselmi.com',
    url: 'https://gilanselmi.com',
    description: 'Un portfolio en mosaïque, où les images passent avant tout.',
    bg: '#F7F6F5',
    fg: '#C2386F',
    shot: 'gil-anselmi',
    page: {
      layout: 'grid',
      wordmark: 'Gil Anselmi',
      nav: ['Information', 'Instagram'],
      grid: [[4, 5, 6], [8, 4, 3], [4, 4, 6], [4, 8, 3]],
      photo: 'ses images',
      note: 'ses images d\'abord,<br>le logo en rose ↑',
    },
  },
  {
    name: 'Baylinc',
    domain: 'baylinc.fr',
    url: 'https://baylinc.fr',
    description: 'Le site d\'une maison artisanale, animé au fil du scroll.',
    bg: '#1D1A14',
    fg: '#E8D49A',
    shot: 'baylinc',
    page: {
      layout: 'grid',
      wordmark: 'BAYLINC',
      nav: ['La Gastrologie', 'Sirops', 'Évènements', 'Cocktails', 'Spiritueux', 'Contact'],
      grid: [[1]],
      photo: 'la bouteille,<br>en plein écran',
      note: 'une seule grande photo<br>pour ouvrir ↑',
    },
  },
  {
    name: 'Atelier Terre Libre',
    domain: 'atelier-terre-libre.fr',
    url: 'https://www.atelier-terre-libre.fr',
    description: 'Cours de poterie à Paris 9e. L\'atelier met à jour son planning seul.',
    bg: '#F1E3A6',
    fg: '#3B3418',
    shot: 'atelier-terre-libre',
    page: { layout: 'terre-libre', wordmark: '', nav: [], note: '' },
  },
  {
    name: 'Maître Hugo Daquin',
    domain: 'daquin-avocat.fr',
    url: 'https://daquin-avocat.fr',
    description: 'Sobre et lisible, avec un contact d\'urgence à portée de pouce.',
    bg: '#E7E5DF',
    fg: '#151515',
    shot: 'hugo-daquin',
    page: {
      layout: 'split',
      wordmark: 'Hugo Daquin',
      nav: ['Accueil', 'La procédure', 'Honoraires', 'Contact'],
      sub: 'Avocat pénaliste',
      cta: 'Me contacter',
      photo: 'son portrait',
      note: 'le numéro d\'urgence<br>toujours visible ↑',
    },
  },
  {
    name: 'LD Productions',
    domain: 'ld.productions',
    url: 'https://www.ld.productions',
    description: 'Une agence de production entre Paris et Bruxelles.',
    bg: '#22332B',
    fg: '#DDEBE2',
    shot: 'ld-productions',
    page: {
      layout: 'grid',
      wordmark: 'LD Productions',
      nav: ['About'],
      grid: [[5, 5, 5], [5, 5, 5], [5, 5, 5]],
      photo: 'photo<br>d\'événement',
      note: 'les événements en images,<br>sans long discours ↑',
    },
  },
  {
    name: 'Dix-huit zéro cinq',
    domain: 'dixhuitzerocinq.com',
    url: 'https://www.dixhuitzerocinq.com',
    description: 'Une marque de cocktails à partager, un site qui a du caractère.',
    bg: '#FFE500',
    fg: '#C8102E',
    shot: 'dix-huit-zero-cinq',
    page: {
      layout: 'center',
      wordmark: 'Dix-huit<br>zéro cinq',
      nav: ['Accueil', 'Contact', 'Instagram'],
      sub: 'Un cocktail à partager',
      cta: 'Découvrir',
      note: 'le nom en énorme,<br>du jaune partout ↑',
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
  { name: 'Chérubins Productions', status: 'Bientôt en ligne', description: 'Production de cinéma indépendante.', bg: '#0A0A0A', fg: '#E3120B', font: 'font-weight:700', shot: 'cherubins' },
  { name: 'Natacha Goudchaux', status: 'Bientôt en ligne', description: 'Architecte d\'intérieur à Paris.', bg: '#F5F1E8', fg: '#1A1814', font: SERIF, shot: 'natacha-goudchaux' },
  { name: 'Atelier Napoli', status: 'Prototype', description: 'Commander au restaurant, de la table à la cuisine.', bg: '#1F3D2E', fg: '#F6E7C8', font: 'font-weight:600' },
  { name: 'Sully', status: 'Projet d\'école', description: 'Un copilote pour se repérer dans l\'aéroport d\'Orly.', bg: '#14161A', fg: '#FFD21F', font: 'font-weight:700' },
  { name: 'Jeu de l\'Entraîneur', status: 'Projet personnel', description: 'Des pronostics entre amis pour la Coupe du monde 2026.', bg: '#0D4A30', fg: '#C8F542', font: 'font-weight:600' },
]

export const LINKS = {
  email: 'mikayay@icloud.com',
  github: 'https://github.com/elmikitozer',
  linkedin: 'https://linkedin.com/in/mikaya-yevou',
  malt: 'https://www.malt.fr/profile/mikayayevou',
}
