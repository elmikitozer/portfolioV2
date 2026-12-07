// "En cours" in a bento (Magic UI: Safari window, progressive blur, border beam). Kept compact on
// purpose: the finished sites above get the room. Projects with a real capture get the larger tiles,
// shown in a browser window and blurred from the bottom up; as a tile crosses the screen the blur
// draws back a little (GSAP ScrollTrigger), as if the site were developing. It never clears: the
// project is not out yet. With "reduce motion" the tiles simply stay as they are.

import { useRef, type CSSProperties } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Safari } from '@/components/magicui/safari'
import { ProgressiveBlur } from '@/components/magicui/progressive-blur'
import { BorderBeam } from '@/components/magicui/border-beam'
import { Badge, type BadgeColor } from '@/components/ui/badge'
import { WIP, type WipProject } from '@/data'
import { useLang } from '@/i18n'
import { Logo } from '@/logos'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const STATUS_COLOR: Record<string, BadgeColor> = {
  'Bientôt en ligne': 'green',
  Prototype: 'amber',
  "Projet d'école": 'blue',
  'Projet personnel': 'violet',
}

/** data.ts keeps each project's typeface as a CSS declaration, like 'font-weight:700'. */
const css = (decl: string): CSSProperties =>
  Object.fromEntries(decl.split(';').filter(Boolean).map((d) => {
    const [k, v] = d.split(':')
    return [k.trim().replace(/-([a-z])/g, (_, c: string) => c.toUpperCase()), v.trim()]
  }))

const colours = (p: WipProject) => ({ '--t': p.bg, '--f': p.fg }) as CSSProperties

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function Status({ p }: { p: WipProject }) {
  const { tr } = useLang()
  return (
    <Badge variant="dot" size="compact" className="absolute bottom-2.5 left-2.5 z-10 border-transparent bg-white/85 text-[#1b1b1b] backdrop-blur-md" color={STATUS_COLOR[p.status.fr] ?? 'gray'}>
      {tr(p.status)}
    </Badge>
  )
}

function Info({ p }: { p: WipProject }) {
  const { tr } = useLang()
  return (
    <div className="mt-auto grid gap-y-1">
      <h3 className="min-w-0 text-[clamp(18px,1.5vw,21px)] leading-tight font-medium tracking-[-0.02em] [&_.logo-img]:h-[1.15em] [&_.logo-img]:w-auto"><Logo name={p.name} /></h3>
      <p className="text-[15px] leading-snug">{tr(p.description)}</p>
    </div>
  )
}

// Projects with a real capture: a browser window, blurred from the bottom up.
function Big({ p }: { p: WipProject }) {
  return (
    <article data-big className="relative flex flex-col gap-4 overflow-hidden rounded-3xl bg-(--t) p-4 text-(--f) md:col-span-6 lg:col-span-3" style={colours(p)}>
      <div className="relative">
        <Safari imageSrc={`/captures/${p.shot}-800.webp`} mode="simple" className="drop-shadow-[0_14px_24px_rgba(0,0,0,.28)]" />
        <div data-veil className="absolute inset-x-0 bottom-0 h-[var(--veil,82%)]">
          <ProgressiveBlur position="bottom" height="100%" className="rounded-b-[10px]" />
        </div>
        <Status p={p} />
      </div>
      <Info p={p} />
      {!reduced() && <BorderBeam size={110} duration={5} colorFrom={p.fg} colorTo={p.bg} borderWidth={2} />}
    </article>
  )
}

// The others: a window drawn in the project's colours, blurred.
function Small({ p }: { p: WipProject }) {
  return (
    <article className="relative flex flex-col gap-4 overflow-hidden rounded-3xl bg-(--t) p-4 text-(--f) md:col-span-4 lg:col-span-2" style={colours(p)}>
      <div className="relative h-[120px] overflow-hidden rounded-xl lg:h-auto lg:flex-1">
        <Status p={p} />
        <span className="win h-full scale-[1.08] blur-[9px] saturate-[1.15]" style={colours(p)}>
          <span className="bar"><i /><i /><i /></span>
          <span className="mark" style={css(p.font)}>{p.name}</span>
          <span className="lines"><b /><b /><b /></span>
        </span>
      </div>
      <Info p={p} />
    </article>
  )
}

export function Wip() {
  const { t } = useLang()
  const grid = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-big]').forEach((tile) => {
        gsap.fromTo(tile.querySelector('[data-veil]'), { '--veil': '82%' }, {
          '--veil': '46%',
          ease: 'none',
          scrollTrigger: { trigger: tile, start: 'top 85%', end: 'center 40%', scrub: 0.6 },
        })
      })
    })
    return () => mm.revert()
  }, { scope: grid })

  const withShot = WIP.filter((p) => p.shot)
  const rest = WIP.filter((p) => !p.shot)

  return (
    <section id="encours" className="wrap scroll-mt-16 pt-[clamp(32px,4vw,56px)] pb-[clamp(32px,4vw,56px)]">
      <h2 className="text-section mb-[clamp(20px,2.6vw,34px)] font-medium">{t('wipTitle')}</h2>
      {/* one row on large screens: the two captures take a quarter each, the three others a sixth */}
      <div ref={grid} className={cn('grid gap-3 md:grid-cols-12', 'reveal-scroll')}>
        {withShot.map((p) => <Big key={p.name} p={p} />)}
        {rest.map((p) => <Small key={p.name} p={p} />)}
      </div>
    </section>
  )
}
