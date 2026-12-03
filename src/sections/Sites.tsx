// Live sites: the home-page captures turn in a ring (React Bits Circular Carousel), and the card of
// the site facing you sits under it, in the site's own colours. This is the main section of the page,
// so the ring gets the room: finished sites count more than the ones in progress.

import { useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import CircularCarousel, { type CircularCarouselHandle } from '@/components/react-bits/CircularCarousel/CircularCarousel'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipGroup } from '@/components/ui/tooltip'
import { spring } from '@/lib/springs'
import { LIVE, RING_ORDER, type LiveSite } from '@/data'
import { useLang } from '@/i18n'
import { Logo } from '@/logos'

// Sites in the order Mike chose (PV Studio, LD Productions and Gil Anselmi never side by side), then any site not listed yet.
const SITES = [
  ...RING_ORDER.map((n) => LIVE.find((s) => s.name === n)).filter((s): s is LiveSite => !!s),
  ...LIVE.filter((s) => !RING_ORDER.includes(s.name)),
]
// Sharp on large screens, light on phones: both widths come from scripts/capture.mjs.
const big = typeof window !== 'undefined' && window.innerWidth * (window.devicePixelRatio || 1) > 1400

export function Sites() {
  const { t, tr } = useLang()
  const [active, setActive] = useState(0)
  const ring = useRef<CircularCarouselHandle>(null)
  const site = SITES[active]
  const items = SITES.map((s) => ({ src: `/captures/${s.shot}${big ? '' : '-800'}.webp`, alt: t('shotAlt') + s.name, title: s.name }))

  return (
    <section id="sites" className="scroll-mt-16 py-[clamp(40px,6vw,96px)]">
      <div className="wrap">
        <h2 className="text-section font-medium">{t('sitesTitle')}</h2>
      </div>

      {/* on phones a full ring would shrink the front capture to a stamp: it runs off both sides instead */}
      <div className="overflow-hidden">
        <div className="mx-auto h-[clamp(300px,72vw,480px)] w-[230%] -ml-[65%] max-w-[1600px] md:ml-auto md:h-[clamp(360px,40vw,560px)] md:w-auto">
          <CircularCarousel
            items={items}
            controlRef={ring}
            ariaLabel={t('ringLabel')}
            ofWord={t('ringOf')}
            preset="cylinder"
            intro="rise"
            cardWidth={640}
            aspectRatio={800 / 520}
            gap={48}
            tilt={-4}
            autoplay="step"
            interval={4.5}
            parallax={0.15}
            depthFade={0.45}
            fadeColor="#fbfaf7"
            innerShade={0.5}
            cornerRadius={14}
            onChange={setActive}
          />
        </div>
      </div>

      <div className="wrap mt-2 grid grid-cols-2 items-center gap-3 md:-mt-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-5">
        <TooltipGroup>
          <Tooltip content={t('ringPrev')}>
            <Button variant="tertiary" size="icon" aria-label={t('ringPrev')} onClick={() => ring.current?.prev()} className="row-start-2 w-full md:row-start-1 md:w-9">
              <ArrowLeft size={16} aria-hidden="true" />
            </Button>
          </Tooltip>
          <article
            style={{ '--t': site.bg, '--f': site.fg } as CSSProperties}
            className="col-span-2 flex min-h-[150px] flex-col items-start justify-between gap-x-10 gap-y-4 rounded-[28px] bg-(--t) px-[clamp(22px,3.4vw,44px)] py-[clamp(20px,3vw,36px)] text-(--f) shadow-[0_24px_60px_-30px_rgba(15,23,42,.55)] transition-[background-color,color] duration-500 md:col-span-1 md:flex-row md:items-center"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={site.name}
                className="flex min-w-0 flex-col items-start gap-x-10 gap-y-3 lg:flex-row lg:items-center"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4, transition: spring.moderate.exit }}
                transition={spring.slow}
              >
                <h3 className="min-h-[1em] min-w-0 text-[clamp(26px,3.2vw,44px)] leading-none font-medium tracking-[-0.035em] [&_.lgw.ld]:text-[clamp(36px,3.4vw,48px)] [&_.logo-img]:max-w-[280px]">
                  <Logo name={site.name} />
                </h3>
                <p className="max-w-[34ch] text-[16px] opacity-80 md:text-[17px]">{tr(site.description)}</p>
              </motion.div>
            </AnimatePresence>
            <a
              href={site.url}
              target="_blank"
              rel="noopener"
              className="inline-flex h-10 flex-none items-center gap-1.5 rounded-full border border-current px-4.5 text-[15px] whitespace-nowrap transition-colors duration-150 hover:bg-(--f) hover:text-(--t)"
            >
              {t('visit')}<ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </article>
          <Tooltip content={t('ringNext')}>
            <Button variant="tertiary" size="icon" aria-label={t('ringNext')} onClick={() => ring.current?.next()} className="row-start-2 w-full md:row-start-1 md:w-9">
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </Tooltip>
        </TooltipGroup>
      </div>
    </section>
  )
}
