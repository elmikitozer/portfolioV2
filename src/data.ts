// Everything the page says about the projects lives here.

export type Layout = 'split' | 'full' | 'center' | 'terre-libre'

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
  /** the small page drawn in pencil on the sketch side of the card window */
  page: {
    layout: Layout
    wordmark: string
    font: string
    nav: string[]
    sub?: string
    cta?: string
    photo?: string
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
      layout: 'full',
      wordmark: 'PV STUDIO',
      font: 'font-weight:600;letter-spacing:.16em',
      nav: ['Défilés', 'Studio', 'Contact'],
      photo: 'photo de défilé<br>plein cadre',
      note: 'les images d\'abord,<br>le texte après ↑',
    },
  },
  {
    name: 'Gil Anselmi',
    domain: 'gilanselmi.com',
    url: 'https://gilanselmi.com',
    description: 'Un portfolio où les images prennent tout l\'écran.',
    bg: '#101010',
    fg: '#F3EFE8',
    shot: 'gil-anselmi',
    page: {
      layout: 'full',
      wordmark: 'Gil Anselmi',
      font: SERIF + ';font-style:italic',
      nav: ['Photo', 'Film', 'Contact'],
      photo: 'une seule image,<br>très grande',
      note: 'rien autour<br>de la photo ↑',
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
      layout: 'center',
      wordmark: 'BAYLINC',
      font: SERIF + ';letter-spacing:.14em',
      nav: ['La maison', 'Les sirops', 'Contact'],
      sub: 'Sirops et spiritueux artisanaux',
      cta: 'Découvrir',
      note: 'la bouteille arrive<br>pendant le scroll ↑',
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
    page: { layout: 'terre-libre', wordmark: '', font: '', nav: [], note: '' },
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
      layout: 'center',
      wordmark: 'Hugo Daquin',
      font: 'font-family:Newsreader,Georgia,serif',
      nav: ['Le cabinet', 'Domaines', 'Contact'],
      sub: 'Avocat pénaliste',
      cta: 'Urgence pénale',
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
      layout: 'split',
      wordmark: 'LD Productions',
      font: 'font-weight:500',
      nav: ['Événements', 'L\'agence', 'Contact'],
      cta: 'Nos événements',
      photo: 'photo<br>d\'événement',
      note: 'Paris et Bruxelles<br>sur la même page ↑',
    },
  },
  {
    name: 'Dix-huit zéro cinq',
    domain: 'dixhuitzerocinq.com',
    url: 'https://www.dixhuitzerocinq.com',
    description: 'Une marque de cocktails à partager, un site qui a du caractère.',
    bg: '#17130D',
    fg: '#F5C52E',
    shot: 'dix-huit-zero-cinq',
    page: {
      layout: 'center',
      wordmark: 'Dix-huit zéro cinq',
      font: 'font-weight:700',
      nav: ['Les cocktails', 'La marque', 'Contact'],
      sub: 'Cocktails à partager',
      cta: 'La carte',
      note: 'du jaune sur du noir,<br>et rien d\'autre ↑',
    },
  },
]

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
