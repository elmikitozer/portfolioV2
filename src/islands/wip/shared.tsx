// Pieces the three "En cours" versions share: the blurred capture (or the drawn stand-in) and the logo.

import type { CSSProperties } from 'react'
import { WIP, type WipProject } from '../../data'
import { logo } from '../../logos'

export { WIP, type WipProject }

/** the project's own colours, as the CSS variables style.css already uses (--t background, --f text) */
export const colours = (p: WipProject) => ({ '--t': p.bg, '--f': p.fg }) as CSSProperties

const standIn = (p: WipProject) =>
  `<span class="win" style="--t:${p.bg};--f:${p.fg}"><span class="bar"><i></i><i></i><i></i></span><span class="mark" style="${p.font}">${p.name}</span><span class="lines"><b></b><b></b><b></b></span></span>`

/** What the project looks like so far: its capture when there is one, otherwise a window drawn in its colours. */
export function Face({ p, blur = 13, className = '' }: { p: WipProject; blur?: number; className?: string }) {
  const style = { filter: blur ? `blur(${blur}px) saturate(1.15)` : undefined, transform: blur ? 'scale(1.08)' : undefined }
  return p.shot ? (
    <img className={`win ${className}`} src={`/captures/${p.shot}-800.webp`} alt="" loading="lazy" decoding="async" style={style} />
  ) : (
    <span className={`block ${className}`} style={style} dangerouslySetInnerHTML={{ __html: standIn(p) }} />
  )
}

/** Client logo (or wordmark). The markup comes from our own logos.ts. */
export const Logo = ({ name, className = '' }: { name: string; className?: string }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: logo(name) }} />
)

export const reducedMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches
