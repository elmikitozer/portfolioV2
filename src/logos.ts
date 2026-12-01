// Client logos, shown in place of the plain name. Sites without a logo file get a
// wordmark in their own typeface; the rest fall back to the name as text.
const img = (file: string, name: string, cls = '') =>
  `<img class="lg ${cls}" src="/logos/${file}" alt="${name}" loading="lazy" decoding="async">`

const LOGOS: Record<string, (name: string) => string> = {
  'PV Studio': (n) => img('pv-studio.webp', n, 'wide'),
  'Gil Anselmi': (n) => img('gil-anselmi.webp', n, 'tall'),
  Baylinc: (n) => img('baylinc.webp', n, 'wide'),
  'Atelier Terre Libre': (n) => `<span class="lgw tl"><i aria-hidden="true">tL</i>${n}</span>`,
  'Maître Hugo Daquin': () => `<span class="lgw hd">Hugo Daquin</span>`,
  'LD Productions': (n) => img('ld-productions.svg', n, 'tall inv'),
  'Dix-huit zéro cinq': (n) => img('dix-huit-zero-cinq.webp', n, 'tall'),
  'Chérubins Productions': () => `<span class="lgw ch" aria-label="Chérubins"><i aria-hidden="true">CHERUBINS</i>CHERUBINS</span>`,
  'Natacha Goudchaux': (n) => `<span class="lgw ng">${n}</span>`,
  "Jeu de l'Entraîneur": (n) => `<span class="lgw je"><i aria-hidden="true">JE</i>${n}</span>`,
}

export const logo = (name: string): string => LOGOS[name]?.(name) ?? name
