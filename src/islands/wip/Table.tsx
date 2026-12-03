// "En cours", version Table: the projects lie on the table like the Uiverse "Hold Me" card
// (uiverse.io, htwarriors108, MIT): tilted in 3D, with a blurred glow of their colours underneath.
// Animation: Motion springs. Point at, tap or focus a card and it stands up; its details show below.

import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { tr } from '../../i18n'
import { WIP, Face, Logo, colours, reducedMotion } from './shared'

const RM = reducedMotion()
const flat = { rotateX: 52, rotateZ: -34, y: 0, scale: 1, opacity: 1 }
const up = { rotateX: 0, rotateZ: 0, y: -26, scale: 1.1, opacity: 1 }
const away = { rotateX: 52, rotateZ: -34, y: -110, scale: 1, opacity: 0 }
const spring = RM ? { duration: 0 } : { type: 'spring' as const, stiffness: 170, damping: 17, mass: 0.9 }

export default function Table() {
  const [on, setOn] = useState(0)
  const row = useRef<HTMLDivElement>(null)
  // the cards drop onto the table, one after the other, the first time the row comes into view
  const seen = useInView(row, { once: true, amount: 0.35 })
  const [landed, setLanded] = useState(RM)
  const p = WIP[on]
  return (
    <div className="tb">
      <div ref={row} className="tb-row">
        {WIP.map((w, i) => (
          <motion.button
            key={w.name}
            type="button"
            className="tb-card"
            style={colours(w)}
            aria-pressed={i === on}
            aria-label={w.name}
            initial={RM ? false : away}
            animate={!seen && !RM ? away : i === on ? up : flat}
            transition={{ ...spring, delay: landed ? 0 : i * 0.09 }}
            onAnimationComplete={() => { if (seen && i === WIP.length - 1) setLanded(true) }}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOn(i) }}
            onFocus={() => setOn(i)}
            onClick={() => setOn(i)}
          >
            <span className="tb-glow" aria-hidden="true" />
            <span className="tb-face"><Face p={w} blur={i === on ? 7 : 11} /></span>
          </motion.button>
        ))}
      </div>
      <div className="tb-info" style={colours(p)} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={p.name}
            className="tb-txt"
            initial={RM ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={RM ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="tb-name"><Logo name={p.name} /></h3>
            <span className="tag">{tr(p.status)}</span>
            <p>{tr(p.description)}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
