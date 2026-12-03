// "En cours", version Bento: Magic UI pieces (Safari window, progressive blur, border beam) in a bento grid.
// Animation: GSAP ScrollTrigger, tied to the scroll. As a big tile crosses the screen, the blur over its capture
// draws back a little, as if the site were developing; it never clears, the project is not out yet.
// Nothing is hidden before it plays, and with "reduce motion" the tiles simply stay as they are.

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Safari } from '@/components/magicui/safari'
import { ProgressiveBlur } from '@/components/magicui/progressive-blur'
import { BorderBeam } from '@/components/magicui/border-beam'
import { tr } from '../../i18n'
import { WIP, Face, Logo, colours, reducedMotion, type WipProject } from './shared'

gsap.registerPlugin(ScrollTrigger)
const RM = reducedMotion()

// Projects with a real capture get the big tiles, shown in a browser window and blurred from the top down.
function Big({ p }: { p: WipProject }) {
  return (
    <article className="bt bt-big" style={colours(p)}>
      <div className="relative">
        <Safari imageSrc={`/captures/${p.shot}-800.webp`} mode="simple" className="bt-safari" />
        <div className="bt-veil absolute inset-x-0 bottom-0 h-[var(--veil,82%)]">
          <ProgressiveBlur position="bottom" height="100%" className="rounded-b-[10px]" />
        </div>
      </div>
      <Info p={p} />
      {!RM && <BorderBeam size={120} duration={4} colorFrom={p.fg} colorTo={p.bg} borderWidth={2} />}
    </article>
  )
}

function Small({ p }: { p: WipProject }) {
  return (
    <article className="bt bt-small" style={colours(p)}>
      <div className="bt-face"><Face p={p} blur={9} /></div>
      <Info p={p} />
    </article>
  )
}

const Info = ({ p }: { p: WipProject }) => (
  <div className="bt-info">
    <h3 className="bt-name"><Logo name={p.name} /></h3>
    <span className="tag">{tr(p.status)}</span>
    <p>{tr(p.description)}</p>
  </div>
)

export default function Bento() {
  const grid = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (RM || !grid.current) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.bt-big').forEach((tile) => {
        gsap.fromTo(tile, { '--veil': '82%' }, {
          '--veil': '46%',
          ease: 'none',
          scrollTrigger: { trigger: tile, start: 'top 85%', end: 'center 40%', scrub: 0.6 },
        })
      })
    }, grid)
    return () => ctx.revert()
  }, [])
  const withShot = WIP.filter((p) => p.shot)
  const rest = WIP.filter((p) => !p.shot)
  return (
    <div ref={grid} className="bento">
      {withShot.map((p) => <Big key={p.name} p={p} />)}
      {rest.map((p) => <Small key={p.name} p={p} />)}
    </div>
  )
}
