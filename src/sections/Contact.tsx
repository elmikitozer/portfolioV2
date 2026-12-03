import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Magnet from '@/components/react-bits/Magnet'
import { Tooltip, TooltipGroup } from '@/components/ui/tooltip'
import { Button } from '@/components/ui/button'
import { spring } from '@/lib/springs'
import { LINKS } from '@/data'
import { useLang } from '@/i18n'

const GitHub = () => (
  <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" /></svg>
)

const SOCIALS = [
  { href: LINKS.github, label: 'GitHub', icon: <GitHub /> },
  { href: LINKS.linkedin, label: 'LinkedIn', icon: <b className="font-[Arial,sans-serif] text-[22px] font-bold tracking-[-0.04em]">in</b> },
  { href: LINKS.malt, label: 'Malt', icon: <b className="font-[Arial,sans-serif] text-[15px] font-bold tracking-[-0.02em]">malt</b> },
]

export function Contact() {
  const { t } = useLang()
  const [first, second] = t('footTitle').split('|')
  return (
    <footer id="contact" className="relative overflow-hidden bg-foreground text-background">
      <div className="wrap py-[clamp(72px,10vw,150px)] text-center">
        <h2 className="text-[clamp(44px,9vw,136px)] leading-[.92] font-semibold tracking-[-0.04em]">
          {first}<br /><span className="font-hand font-bold tracking-normal text-[#e8836b]">{second}</span>
        </h2>
        <p className="mt-6 text-[clamp(18px,2vw,24px)] opacity-80">{t('footSub')}</p>
        <Magnet padding={80} magnetStrength={4} wrapperClassName="mt-8">
          <a className="inline-block border-b border-background/50 pb-1 text-[clamp(20px,2.6vw,32px)] font-medium transition-colors hover:border-background" href={`mailto:${LINKS.email}`}>
            {LINKS.email}
          </a>
        </Magnet>
        <TooltipGroup>
          <div className="mt-10 flex justify-center gap-3">
            {SOCIALS.map((s) => (
              <Tooltip key={s.label} content={s.label} side="bottom">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  className="grid size-14 place-items-center rounded-full border border-background/30 transition-[background-color,color,border-color] duration-150 hover:border-background hover:bg-background hover:text-foreground"
                >
                  {s.icon}
                </a>
              </Tooltip>
            ))}
          </div>
        </TooltipGroup>
      </div>
    </footer>
  )
}

/** Floating contact button: shows once past the hero, hides over the contact block. */
export function Fab() {
  const { t } = useLang()
  const [on, setOn] = useState(false)
  const raf = useRef(0)
  useEffect(() => {
    const check = () => {
      raf.current = 0
      const foot = document.getElementById('contact')
      setOn(scrollY > 500 && !!foot && foot.getBoundingClientRect().top > innerHeight * 0.75)
    }
    const onScroll = () => { if (!raf.current) raf.current = requestAnimationFrame(check) }
    check()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          className="fixed sm:hidden right-[max(16px,env(safe-area-inset-right,0px))] bottom-[calc(16px+env(safe-area-inset-bottom,0px))] z-[var(--z-overlay)] rounded-lg shadow-[0_14px_30px_-12px_rgba(0,0,0,.5)]"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96, transition: spring.slow.exit }}
          transition={spring.slow}
        >
          <Button asChild>
            <a href={`mailto:${LINKS.email}`}>{t('contactMe')}</a>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
