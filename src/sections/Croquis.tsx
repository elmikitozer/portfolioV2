// The browser window of the hero: each chosen site is drawn twice, as a pencil sketch and as
// the real screenshot. A blade of frosted glass follows the pointer and wipes from one to the
// other, and the sites take turns in the window. Ported from V4 (src/main.ts).

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { HERO_INTERVAL, type LiveSite } from '@/data'
import { useLang } from '@/i18n'
import { Lines } from '@/lib/html'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** A real screenshot from public/captures, in two widths (see scripts/capture.mjs). */
export function Shot({ slug, alt, className, eager = false, priority = false }: { slug: string; alt: string; className: string; eager?: boolean; priority?: boolean }) {
  return (
    <img
      className={className}
      src={`/captures/${slug}-800.webp`}
      srcSet={`/captures/${slug}-800.webp 800w, /captures/${slug}.webp 1600w`}
      sizes="(max-width:780px) 92vw, 640px"
      width={1600}
      height={1040}
      alt={alt}
      {...(priority ? { fetchPriority: 'high' as const } : { loading: eager ? ('eager' as const) : ('lazy' as const) })}
      decoding="async"
      draggable={false}
    />
  )
}

function Capture({ site, eager, priority = false }: { site: LiveSite; eager: boolean; priority?: boolean }) {
  const { t } = useLang()
  return (
    <div className="pg fin" style={{ '--pb': site.bg } as CSSProperties}>
      <Shot slug={site.shot} alt={t('shotAlt') + site.name} className="shot" eager={eager} priority={priority} />
    </div>
  )
}

// Atelier Terre Libre gets a hand-drawn sketch of its own.
function TerreLibreSketch() {
  const { t } = useLang()
  return (
    <div className="pg sk">
      <div className="ph1">
        <span className="lg"><b /><em>logo</em></span>
        <span className="nv"><u /><u /><u /><u /><s>cours d'essai</s></span>
      </div>
      <div className="mt"><u /><u /></div>
      <div className="bd">
        <div className="l">
          <p className="h">terre<br /><i>LIBRE</i></p>
          <p className="ct"><s>découvrir les cours</s><u /></p>
          <p className="q"><span><Lines text={t('tlQuote')} /></span></p>
        </div>
        <div className="r">
          <div className="im"><span><Lines text={t('tlPhoto')} /></span></div>
          <p className="cp"><u /></p>
        </div>
      </div>
      <span className="nt n2"><Lines text={t('tlNote')} /></span>
    </div>
  )
}

function Sketch({ site }: { site: LiveSite }) {
  const { tr } = useLang()
  const p = site.page
  if (p.layout === 'terre-libre') return <TerreLibreSketch />
  const label = p.photo ? tr(p.photo) : 'photo'
  const title = <p className="m-t"><Lines text={p.wordmark} /></p>
  const cta = p.cta ? <p className="m-c"><s>{p.cta.toLowerCase()}</s></p> : null
  const sub = p.sub ? <p className="m-s"><u /><u /></p> : null
  const photo = <div className="m-i"><span><Lines text={label} /></span></div>
  // a mosaic of photo boxes; the label goes in the tallest box of the second column (or of the only one)
  const grid = (p.grid ?? []).map((col, c, cols) => {
    const tall = c === Math.min(1, cols.length - 1) ? col.indexOf(Math.max(...col)) : -1
    return (
      <div className="m-col" key={c}>
        {col.map((h, i) => <div className="m-i" style={{ flex: h }} key={i}>{i === tall && <span><Lines text={label} /></span>}</div>)}
      </div>
    )
  })
  return (
    <div className={`pg mp m-${p.layout} sk`}>
      <div className="m-h"><em className="m-lg">logo</em><span className="m-nv">{p.nav.map((n) => <u key={n} />)}</span></div>
      <div className="m-b">
        {p.layout === 'split' ? <><div className="m-l">{title}{sub}{cta}</div>{photo}</> : p.layout === 'grid' ? grid : <>{title}{sub}{cta}</>}
      </div>
      <span className="nt n2"><Lines text={tr(p.note)} /></span>
    </div>
  )
}

const Bar = ({ domain }: { domain: string }) => (
  <div className="cq-bar"><i /><i /><i /><span>{domain}</span></div>
)

/** Hero: the sketch and the finished page of each chosen site, stacked, one visible at a time. */
export function HeroCroquis({ sites }: { sites: LiveSite[] }) {
  const { t } = useLang()
  const root = useRef<HTMLDivElement>(null)
  const view = useRef<HTMLDivElement>(null)
  const blade = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const busy = useRef(false)
  /** moves the blade; set by the blade effect */
  const sweep = useRef<(to: number) => void>(() => {})

  // the blade: eases towards the pointer, starts wide open and slides to the middle on load
  useEffect(() => {
    const cq = root.current!, v = view.current!, d = blade.current!
    const rm = reduced()
    let x = rm ? 48 : 97, tx = 48, raf = 0, drag = false
    const paint = () => { cq.style.setProperty('--x', x.toFixed(2)); d.setAttribute('aria-valuenow', String(Math.round(x))) }
    const loop = () => { raf = 0; x += (tx - x) * 0.14; if (Math.abs(tx - x) < 0.05) x = tx; paint(); if (x !== tx) raf = requestAnimationFrame(loop) }
    const go = (to: number) => { tx = Math.max(3, Math.min(97, to)); if (rm) { x = tx; paint() } else if (!raf) raf = requestAnimationFrame(loop) }
    const at = (e: PointerEvent) => { const r = v.getBoundingClientRect(); go(((e.clientX - r.left) / r.width) * 100) }
    sweep.current = go
    paint()
    const intro = setTimeout(() => go(48), rm ? 0 : 900)
    const move = (e: PointerEvent) => { if (e.pointerType === 'mouse' || drag) at(e) }
    const down = (e: PointerEvent) => { drag = true; at(e); if (e.pointerType !== 'mouse') v.setPointerCapture?.(e.pointerId) }
    const up = () => { drag = false }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { go(tx - 6); e.preventDefault() }
      if (e.key === 'ArrowRight') { go(tx + 6); e.preventDefault() }
    }
    v.addEventListener('pointermove', move)
    v.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    d.addEventListener('keydown', key)
    return () => {
      clearTimeout(intro); cancelAnimationFrame(raf)
      v.removeEventListener('pointermove', move)
      v.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      d.removeEventListener('keydown', key)
    }
  }, [])

  // the chosen sites take turns, each fading into the next; never while someone plays with the blade
  useEffect(() => {
    if (sites.length < 2 || reduced()) return
    let later = 0, back = 0
    const id = setInterval(() => {
      if (busy.current || document.hidden) return
      // the blade closes over the sketch while the next site fades in, then opens again on its live page
      sweep.current(97)
      later = window.setTimeout(() => setIndex((i) => (i + 1) % sites.length), 450)
      back = window.setTimeout(() => sweep.current(48), 1500)
    }, HERO_INTERVAL)
    return () => { clearInterval(id); clearTimeout(later); clearTimeout(back) }
  }, [sites.length])

  const hold = (v: boolean) => () => { busy.current = v }
  const current = sites[index]

  return (
    <div className="cq" ref={root} onPointerEnter={hold(true)} onPointerLeave={hold(false)} onFocus={hold(true)} onBlur={hold(false)}>
      <div className="cq-w">
        <Bar domain={current.domain} />
        <div className="cq-v" ref={view}>
          {sites.map((s, i) => (
            <div className={`cq-s${i === index ? ' on' : ''}`} key={s.name} aria-hidden={i !== index}>
              <Sketch site={s} />
              <Capture site={s} eager priority={i === 0} />
            </div>
          ))}
          <div
            className="cq-d"
            ref={blade}
            role="slider"
            tabIndex={0}
            aria-label={t('sliderLabel') + current.name}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={48}
          >
            <b>
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 1 1 6l5 5M14 1l5 5-5 5" /></svg>
            </b>
          </div>
        </div>
      </div>
      <p className="cq-c"><span>{t('sketch')}</span><span>{t('live')}</span></p>
    </div>
  )
}

/** Site cards: the finished page alone, in the same browser window. */
export function SiteWindow({ site }: { site: LiveSite }) {
  return (
    <div className="cq st">
      <div className="cq-w">
        <Bar domain={site.domain} />
        <div className="cq-v"><Capture site={site} eager={false} /></div>
      </div>
    </div>
  )
}
