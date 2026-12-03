// The name in the hero, letter by letter (GSAP SplitText). Once the letters have landed the split is
// undone, so the name goes back to plain text: the font's kerning comes back (Y and e sit close again)
// and nothing is left clipped by the masks (the tail of the y, the arms of the Y).

import { useRef } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(SplitText, useGSAP)

export function HeroName({ lines, className }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useGSAP(() => {
    const el = ref.current!
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let split: SplitText | null = null
      document.fonts.ready.then(() => {
        split = SplitText.create(el.querySelectorAll('[data-line]'), { type: 'chars' })
        gsap.set(el, { visibility: 'visible' })
        gsap.from(split.chars, {
          yPercent: 60,
          opacity: 0,
          filter: 'blur(8px)',
          color: '#c0462c',
          duration: 1,
          ease: 'power3.out',
          stagger: 0.045,
          delay: 0.15,
          onComplete: () => { split?.revert(); split = null },
        })
      })
      return () => split?.revert()
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <h1 ref={ref} className={className} data-hero-name>
      {lines.map((l) => <span key={l} data-line className="block pb-[0.06em]">{l}</span>)}
    </h1>
  )
}
