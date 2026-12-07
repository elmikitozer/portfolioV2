// The name in the hero: each line rises out of its own mask, the second just after the first,
// coming in brick red and settling to ink (GSAP). The lines are animated whole, never cut into
// letters: a split word loses the font's kerning, so the name would change width the moment the
// split is undone. Here nothing reflows, before, during or after.

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

/**
 * `indents` pulls a line left by its first letter's side bearing, in em, so the ink of every line
 * starts on the page edge: Inter's M carries about 0.057em of space before its stem, the Y none.
 */
export function HeroName({ lines, indents = [], className }: { lines: string[]; indents?: number[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // wait for Inter: showing the fallback font first would make the name jump in width when it swaps
      let tween: gsap.core.Tween | null = null
      // (fonts.ready alone can resolve before the stylesheet has even asked for Inter)
      const font = Promise.race([document.fonts.load('600 1em Inter'), new Promise((r) => setTimeout(r, 2500))])
      font.then(() => {
        gsap.set(ref.current, { visibility: 'visible' })
        tween = gsap.from('[data-line] > span', {
          yPercent: 105,
          color: '#c0462c',
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
          delay: 0.15,
          clearProps: 'color',
        })
      })
      return () => tween?.revert()
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <h1 ref={ref} className={className} data-hero-name>
      {lines.map((l, i) => (
        // the mask: tall enough for the y's tail, clipped only top and bottom so nothing is cut sideways
        <span key={l} data-line className="block pb-[0.08em] [clip-path:inset(-0.1em_-1em_0_-1em)]" style={indents[i] ? { marginLeft: `${-indents[i]}em` } : undefined}>
          <span className="block">{l}</span>
        </span>
      ))}
    </h1>
  )
}
