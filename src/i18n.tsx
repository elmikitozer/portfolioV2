// French and English. The page is French by default; ?lang=en (or ?lang=fr) picks one and the
// choice is remembered for the next visit. A first visit from a browser that is not set to French
// gets English. The FR/EN switch in the header changes it in place, without a reload.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'fr' | 'en'
/** A piece of copy in both languages. */
export type Text = { fr: string; en: string }

const KEY = 'lang'
const isLang = (v: unknown): v is Lang => v === 'fr' || v === 'en'

function pick(): Lang {
  const fromUrl = new URLSearchParams(location.search).get('lang')
  if (isLang(fromUrl)) {
    try { localStorage.setItem(KEY, fromUrl) } catch { /* private mode */ }
    return fromUrl
  }
  try { const saved = localStorage.getItem(KEY); if (isLang(saved)) return saved } catch { /* private mode */ }
  return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

/** Interface copy. Project texts live with the projects in data.ts. */
const UI = {
  title: { fr: 'Mikaya Yevou, développeur full stack à Paris', en: 'Mikaya Yevou, full stack developer in Paris' },
  metaDesc: {
    fr: 'Je conçois et développe des sites sur-mesure, du design au code jusqu\'à la mise en ligne. Ouvert à un CDI à partir de janvier 2027.',
    en: 'I design and build custom websites, from design to code to launch. Open to a permanent role from January 2027.',
  },
  navSites: { fr: 'Sites', en: 'Work' },
  navWip: { fr: 'En cours', en: 'In progress' },
  navAbout: { fr: 'À propos', en: 'About' },
  navContact: { fr: 'Contact', en: 'Contact' },
  avail: { fr: 'Paris, disponible en janvier 2027', en: 'Paris, available from January 2027' },
  langLabel: { fr: 'Langue', en: 'Language' },
  heroBig: {
    fr: 'Je conçois et développe des sites sur-mesure pour des marques, des créatifs et des indépendants.',
    en: 'I design and build custom websites for brands, creatives and independents.',
  },
  heroSmall: {
    fr: 'Développeur full stack à Paris. Je prends un site de A à Z, du design au code jusqu\'à la mise en ligne, et je me sers de l\'IA quand elle sert vraiment.',
    en: 'Full stack developer based in Paris. I take a site from start to finish, from design and code all the way to launch, and I use AI where it genuinely helps.',
  },
  cdi: { fr: 'Ouvert à un CDI à partir de janvier 2027.', en: 'Open to a permanent role from January 2027.' },
  contactMe: { fr: 'Me contacter', en: 'Get in touch' },
  sketch: { fr: 'Le croquis', en: 'The sketch' },
  live: { fr: 'Le site en ligne', en: 'The live site' },
  sliderLabel: { fr: 'Du croquis au site en ligne, ', en: 'From sketch to live site, ' },
  shotAlt: { fr: 'Page d\'accueil du site ', en: 'Home page of the website ' },
  sitesTitle: { fr: 'Sites en ligne', en: 'Live sites' },
  visit: { fr: 'Voir le site', en: 'Visit the site' },
  ringLabel: { fr: 'Sites en ligne, en cercle. Flèches gauche et droite pour tourner', en: 'Live sites, in a ring. Left and right arrows to turn' },
  ringOf: { fr: 'sur', en: 'of' },
  ringPrev: { fr: 'Site précédent', en: 'Previous site' },
  ringNext: { fr: 'Site suivant', en: 'Next site' },
  wipTitle: { fr: 'En cours', en: 'In progress' },
  aboutTitle: { fr: 'À propos', en: 'About' },
  aboutSay: {
    fr: 'Un parcours entre la finance, l\'ingénierie et le design. Je m\'occupe de tout le site : la forme, le code, et ce qui se passe après la mise en ligne.',
    en: 'A path through finance, engineering and design. I look after the whole site: how it looks, the code, and what happens once it is live.',
  },
  aboutMore: {
    fr: 'Je sais mener un projet seul de A à Z, de la maquette à la mise en production, comme m\'intégrer à une équipe produit. Je me sers de l\'IA au quotidien, pour aller plus vite sur le code et pour construire des fonctionnalités qui en ont vraiment besoin.',
    en: 'I can run a project on my own from start to finish, from the first mockup to production, and I am just as at home in a product team. I use AI every day, to move faster on code and to build features that really call for it.',
  },
  xpLabel: { fr: 'Expérience', en: 'Experience' },
  xp: { fr: 'Ingénieur full stack et IA chez Market Pay. Analyste chez Thales.', en: 'Full stack and AI engineer at Market Pay. Analyst at Thales.' },
  eduLabel: { fr: 'Formation', en: 'Education' },
  edu: {
    fr: 'École 42 Paris. ESCP, Option E (entrepreneuriat). Master 2 Finance.',
    en: 'École 42 Paris. ESCP, Option E (entrepreneurship). Master\'s degree in Finance.',
  },
  toolsLabel: { fr: 'Outils', en: 'Tools' },
  tools: { fr: 'Next.js, React, TypeScript, Sanity, Java, Python, APIs d\'IA', en: 'Next.js, React, TypeScript, Sanity, Java, Python, AI APIs' },
  langsLabel: { fr: 'Langues', en: 'Languages' },
  langs: { fr: 'Français, anglais. Basé à Paris.', en: 'French and English. Based in Paris.' },
  footTitle: { fr: 'Travaillons|ensemble.', en: 'Let\'s work|together.' },
  footSub: {
    fr: 'Un site à créer ou un poste à pourvoir, écrivez-moi.',
    en: 'A site to build or a role to fill? Write to me.',
  },
  // the Atelier Terre Libre sketch
  tlQuote: { fr: 'ici, une phrase<br>des fondatrices', en: 'a line from<br>the founders here' },
  tlPhoto: { fr: 'photo<br>mère &amp; fille', en: 'mother &amp;<br>daughter photo' },
  tlNote: { fr: 'leur vraie photo,<br>pas une banque d\'images ↑', en: 'their real photo,<br>not a stock image ↑' },
} satisfies Record<string, Text>

type Key = keyof typeof UI

interface LangValue {
  lang: Lang
  setLang: (l: Lang) => void
  /** interface copy */
  t: (k: Key) => string
  /** a project text from data.ts */
  tr: (x: Text) => string
}

const LangContext = createContext<LangValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(pick)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch { /* private mode */ }
    const url = new URL(location.href)
    url.searchParams.set('lang', l)
    history.replaceState(null, '', url)
  }, [])

  // the document itself: lang attribute, title and descriptions
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = UI.title[lang]
    const set = (sel: string, v: string) => document.querySelector(sel)?.setAttribute('content', v)
    set('meta[name="description"]', UI.metaDesc[lang])
    set('meta[property="og:title"]', UI.title[lang])
  }, [lang])

  const value = useMemo<LangValue>(() => ({
    lang,
    setLang,
    t: (k) => UI[k][lang],
    tr: (x) => x[lang],
  }), [lang, setLang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang(): LangValue {
  const v = useContext(LangContext)
  if (!v) throw new Error('useLang outside LangProvider')
  return v
}
