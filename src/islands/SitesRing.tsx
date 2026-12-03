// The "Sites en ligne" section: the home-page captures turn in a ring (React Bits Circular Carousel),
// and the card of the site facing you sits under it, in the site's own colours.
// This is the only part of the page written in React; main.ts loads it on its own (see mountSitesRing).

import { useRef, useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import CircularCarousel, { type CircularCarouselHandle } from '../components/react-bits/CircularCarousel/CircularCarousel'
import { LIVE, RING_ORDER, type LiveSite } from '../data'
import { t, tr } from '../i18n'
import { logo } from '../logos'

// Sharp on large screens, light on phones: both widths come from scripts/capture.mjs.
const big = window.innerWidth * (window.devicePixelRatio || 1) > 1400
// Sites in the order Mike chose, then any site not listed there yet.
const SITES = [...RING_ORDER.map((n) => LIVE.find((s) => s.name === n)).filter((s): s is LiveSite => !!s), ...LIVE.filter((s) => !RING_ORDER.includes(s.name))]
const ITEMS = SITES.map((s) => ({ src: `/captures/${s.shot}${big ? '' : '-800'}.webp`, alt: t('shotAlt') + s.name, title: s.name }))

const Arrow = ({ back }: { back?: boolean }) => (
  <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? 'M19 7H1m6-6L1 7l6 6' : 'M1 7h18m-6-6 6 6-6 6'} />
  </svg>
)

function SitesRing() {
  const [active, setActive] = useState(0)
  const ring = useRef<CircularCarouselHandle>(null)
  const site = SITES[active]
  return (
    <>
      <div className="ring">
        <div className="ring-in">
          <CircularCarousel
            items={ITEMS}
            controlRef={ring}
            ariaLabel={t('ringLabel')}
            ofWord={t('ringOf')}
            preset="cylinder"
            intro="rise"
            cardWidth={520}
            aspectRatio={800 / 520}
            gap={44}
            tilt={-4}
            autoplay="step"
            interval={4.5}
            parallax={0.15}
            depthFade={0.45}
            fadeColor="#FFFAF5"
            innerShade={0.5}
            cornerRadius={14}
            onChange={setActive}
          />
        </div>
      </div>
      <div className="wrap ring-bar">
        <button type="button" className="ring-arw" aria-label={t('ringPrev')} onClick={() => ring.current?.prev()}><Arrow back /></button>
        <article className="ring-card" style={{ '--t': site.bg, '--f': site.fg } as CSSProperties}>
          <div key={active} className="ring-txt">
            <h3 dangerouslySetInnerHTML={{ __html: logo(site.name) }} />
            <p>{tr(site.description)}</p>
          </div>
          <a className="go" href={site.url} target="_blank" rel="noopener">{t('visit')}</a>
        </article>
        <button type="button" className="ring-arw" aria-label={t('ringNext')} onClick={() => ring.current?.next()}><Arrow /></button>
      </div>
    </>
  )
}

export function mountSitesRing(el: HTMLElement) {
  createRoot(el).render(<SitesRing />)
}
