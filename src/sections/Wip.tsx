// Projects not public yet: a blurred glimpse of each (the real screenshot when there is one,
// a drawn window in its colours otherwise), with its status.

import type { CSSProperties } from 'react'
import { Badge, type BadgeColor } from '@/components/ui/badge'
import { WIP, type WipProject } from '@/data'
import { useLang } from '@/i18n'
import { Logo } from '@/logos'
import { Shot } from '@/sections/Croquis'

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

function Glimpse({ p }: { p: WipProject }) {
  const blur = 'absolute -inset-[6%] h-[112%] w-[112%] max-w-none blur-[13px] saturate-[1.15] transition-[filter] duration-500 group-hover:blur-[9px]'
  if (p.shot) return <Shot slug={p.shot} alt="" className={`${blur} object-cover object-top`} />
  return (
    <span className={`win ${blur}`} style={{ '--t': p.bg, '--f': p.fg } as CSSProperties}>
      <span className="bar"><i /><i /><i /></span>
      <span className="mark" style={css(p.font)}>{p.name}</span>
      <span className="lines"><b /><b /><b /></span>
    </span>
  )
}

export function Wip() {
  const { t, tr } = useLang()
  return (
    <section id="encours" className="wrap scroll-mt-16 py-[clamp(56px,8vw,120px)]">
      <h2 className="text-section mb-[clamp(24px,3vw,40px)] font-medium">{t('wipTitle')}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {WIP.map((p, i) => (
          <article key={p.name} className={`reveal-scroll group ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl" style={{ background: p.bg }}>
              <Glimpse p={p} />
              <Badge variant="dot" className="absolute top-3 left-3 border-transparent bg-background/85 backdrop-blur-md" color={STATUS_COLOR[p.status.fr] ?? 'gray'}>{tr(p.status)}</Badge>
            </div>
            <h3 className="mt-4 text-[clamp(20px,2vw,24px)] leading-tight font-medium tracking-[-0.02em] [&_.lgw.ng]:text-[#9c7b4a]"><Logo name={p.name} /></h3>
            <p className="mt-1 text-muted-foreground">{tr(p.description)}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
