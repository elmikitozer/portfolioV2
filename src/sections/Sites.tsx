// Live sites: the section pins and the cards come in one after the other, from the left, then the
// right, and so on, each settling over the one before. GSAP ScrollTrigger drives it from the
// scroll; the stage itself sticks with plain CSS. Small screens and reduced motion get a plain list.

import { useRef, type CSSProperties } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { LIVE } from '@/data'
import { useLang } from '@/i18n'
import { Logo } from '@/logos'
import { SiteWindow } from '@/sections/Croquis'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Scroll distance per card, as a share of the viewport height. */
const STEP = 0.62

export function Sites() {
  const { t, tr } = useLang()
  const pin = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const el = pin.current!
    const stage = el.querySelector<HTMLElement>('[data-stage]')!
    const cards = gsap.utils.toArray<HTMLElement>('[data-card]', el)
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference) and (min-height: 560px) and (min-width: 780px)', () => {
      el.dataset.pinned = ''
      const size = () => {
        stage.style.height = `${innerHeight}px`
        el.style.height = `${innerHeight + (cards.length - 1) * innerHeight * STEP}px`
      }
      size()
      // each card flies in from alternate sides, tilted, and the ones below sink a little
      cards.forEach((c, i) => { if (i) gsap.set(c, { xPercent: (i % 2 ? -1 : 1) * 130, rotate: (i % 2 ? -1 : 1) * 7 }) })
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 1 },
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true, onRefreshInit: size },
      })
      cards.forEach((c, i) => {
        if (!i) return
        tl.to(c, { xPercent: 0, rotate: 0 }, i - 1)
        cards.slice(0, i).forEach((under, j) => tl.to(under, { y: -(i - j) * 12, scale: 1 - Math.min(3, i - j) * 0.035, ease: 'none' }, i - 1))
      })
      return () => {
        delete el.dataset.pinned
        stage.style.height = ''
        el.style.height = ''
        gsap.set(cards, { clearProps: 'all' })
      }
    })
    return () => mm.revert()
  }, { scope: pin })

  return (
    <section id="sites" className="scroll-mt-16">
      <div ref={pin} className="group/pin">
        <div data-stage className="group-data-[pinned]/pin:sticky group-data-[pinned]/pin:top-0 group-data-[pinned]/pin:flex group-data-[pinned]/pin:flex-col group-data-[pinned]/pin:justify-center group-data-[pinned]/pin:overflow-x-clip">
          <div className="wrap w-full">
            <h2 className="text-section mb-[clamp(28px,5vh,56px)] font-medium">{t('sitesTitle')}</h2>
            <div className="grid gap-6 group-data-[pinned]/pin:gap-0">
              {LIVE.map((s) => (
                <article
                  key={s.name}
                  data-card
                  style={{ '--t': s.bg, '--f': s.fg } as CSSProperties}
                  className="grid items-center gap-x-10 gap-y-5 rounded-[28px] bg-(--t) p-[clamp(22px,4vw,52px)] text-(--f) shadow-[0_24px_60px_-30px_rgba(15,23,42,.55)] will-change-transform group-data-[pinned]/pin:[grid-area:1/1] md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]"
                >
                  <div>
                    <h3 className="min-h-[1em] text-[clamp(28px,4.4vw,60px)] leading-none font-medium tracking-[-0.035em]"><Logo name={s.name} /></h3>
                    <p className="mt-3 max-w-[30ch] text-[17px] opacity-80">{tr(s.description)}</p>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener"
                      className="mt-6 inline-flex h-10 items-center gap-1.5 rounded-full border border-current px-4.5 text-[15px] transition-colors duration-150 hover:bg-(--f) hover:text-(--t)"
                    >
                      {t('visit')}<ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                  <SiteWindow site={s} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
