// Client logos, shown in place of the plain name. Sites without a logo file get a
// wordmark in their own typeface; the rest fall back to the name as text.
// `w` is the width the logo takes in a card title, in px (it shrinks on narrow screens).

import type { ReactNode } from 'react'

const Img = ({ file, name, w }: { file: string; name: string; w: number }) => (
  <img className="logo-img block h-auto" style={{ width: `min(100%, ${w}px)` }} src={`/logos/${file}`} alt={name} loading="lazy" decoding="async" />
)

// LD Productions: only a small bitmap exists, so the monogram is redrawn here as a vector.
const LD = (
  <svg viewBox="125 81 324 288" fill="currentColor" aria-hidden="true">
    <path d="M125 81h36v252h109v36H125z" />
    <path d="M197 81h108a144 144 0 0 1 0 288v-36a108 108 0 0 0 0-216h-71v180h-37z" />
  </svg>
)

const LOGOS: Record<string, (name: string) => ReactNode> = {
  'PV Studio': (n) => <Img file="pv-studio.webp" name={n} w={330} />,
  'Gil Anselmi': (n) => <Img file="gil-anselmi.webp" name={n} w={310} />,
  Baylinc: (n) => <Img file="baylinc.webp" name={n} w={360} />,
  'Atelier Terre Libre': (n) => <Img file="atelier-terre-libre.svg" name={n} w={132} />,
  'Maître Hugo Daquin': () => <span className="lgw hd">Hugo Daquin</span>,
  'LD Productions': () => <span className="lgw ld" aria-label="LD Productions">{LD}<i aria-hidden="true">Productions</i></span>,
  'Dix-huit zéro cinq': (n) => <Img file="dix-huit-zero-cinq.webp" name={n} w={270} />,
  'Chérubins Productions': () => <span className="lgw ch" aria-label="Chérubins"><i aria-hidden="true">CHERUBINS</i>CHERUBINS</span>,
  'Natacha Goudchaux': (n) => <span className="lgw ng">{n}</span>,
  "Jeu de l'Entraîneur": (n) => <span className="lgw je"><i aria-hidden="true">JE</i>{n}</span>,
}

export const Logo = ({ name }: { name: string }) => <>{LOGOS[name]?.(name) ?? name}</>
