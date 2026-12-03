// Client logos, shown in place of the plain name. Sites without a logo file get a
// wordmark in their own typeface; the rest fall back to the name as text.
// `w` is the width the logo takes in a card title, in px (it shrinks on narrow screens).
const img = (file: string, name: string, w: number, ratio = 0) =>
  `<img class="lg" style="--lw:${w}px" src="/logos/${file}" alt="${name}"${ratio ? ` width="720" height="${Math.round(720 / ratio)}"` : ''} loading="lazy" decoding="async">`

// LD Productions: only a small bitmap exists, so the monogram is redrawn here as a vector.
const LD = '<svg viewBox="125 81 324 288" fill="currentColor" aria-hidden="true"><path d="M125 81h36v252h109v36H125z"/>' +
  '<path d="M197 81h108a144 144 0 0 1 0 288v-36a108 108 0 0 0 0-216h-71v180h-37z"/></svg>'

const LOGOS: Record<string, (name: string) => string> = {
  'PV Studio': (n) => img('pv-studio.webp', n, 330, 720 / 204),
  'Gil Anselmi': (n) => img('gil-anselmi.webp', n, 310, 720 / 214),
  Baylinc: (n) => img('baylinc.webp', n, 360, 720 / 222),
  'Atelier Terre Libre': (n) => img('atelier-terre-libre.svg', n, 132),
  'Maître Hugo Daquin': () => `<span class="lgw hd">Hugo Daquin</span>`,
  'LD Productions': () => `<span class="lgw ld" aria-label="LD Productions">${LD}<i aria-hidden="true">Productions</i></span>`,
  'Dix-huit zéro cinq': (n) => img('dix-huit-zero-cinq.webp', n, 270, 720 / 337),
  'Chérubins Productions': () => `<span class="lgw ch" aria-label="Chérubins"><i aria-hidden="true">CHERUBINS</i>CHERUBINS</span>`,
  'Natacha Goudchaux': (n) => `<span class="lgw ng">${n}</span>`,
  "Jeu de l'Entraîneur": (n) => `<span class="lgw je"><i aria-hidden="true">JE</i>${n}</span>`,
}

export const logo = (name: string): string => LOGOS[name]?.(name) ?? name
