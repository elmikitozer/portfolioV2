// "En cours", version Dossiers: one row per project on a Magic UI MagicCard (a light that follows the pointer,
// in the project's colours). Animation: Motion shared layout. Open a row and its preview and logo
// grow into a large card; close it and they fly back into the row.

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, MotionConfig } from 'motion/react'
import { MagicCard } from '@/components/magicui/magic-card'
import { t, tr } from '../../i18n'
import { WIP, Face, Logo, colours, reducedMotion } from './shared'

const RM = reducedMotion()

const Plus = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M9 2v14M2 9h14" /></svg>
)

export default function Dossiers() {
  const [open, setOpen] = useState<number | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (open === null) { opener.current?.focus(); return }
    closeBtn.current?.focus()
    // the dialog holds one control, so Tab stays on it until the card is closed
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'Tab') { e.preventDefault(); closeBtn.current?.focus() } }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])

  const p = open === null ? null : WIP[open]
  return (
    <MotionConfig transition={RM ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 30 }}>
      <LayoutGroup>
        <ul className="ds">
          {WIP.map((w, i) => (
            <li key={w.name}>
              <MagicCard className="ds-card" gradientSize={260} gradientColor={w.bg} gradientOpacity={0.35} gradientFrom={w.fg} gradientTo={w.bg}>
                <button
                  type="button"
                  className="ds-row"
                  aria-haspopup="dialog"
                  aria-expanded={open === i}
                  onClick={(e) => { opener.current = e.currentTarget; setOpen(i) }}
                >
                  {/* while a project is open, its preview and logo live in the large card; the boxes keep the row in shape */}
                  <span className="ds-thumbbox">
                    {open !== i && <motion.span layoutId={`face-${i}`} className="ds-thumb" style={colours(w)}><Face p={w} blur={6} /></motion.span>}
                  </span>
                  <span className="ds-namebox">
                    {open !== i && <motion.span layoutId={`name-${i}`} className="ds-name"><Logo name={w.name} /></motion.span>}
                  </span>
                  <span className="ds-desc">{tr(w.description)}</span>
                  <span className="ds-status">{tr(w.status)}</span>
                  <span className="ds-plus"><Plus /></span>
                </button>
              </MagicCard>
            </li>
          ))}
        </ul>

        <AnimatePresence>
          {p && open !== null && (
            <motion.div key="ov" className="ds-ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
              <div
                className="ds-big"
                style={colours(p)}
                role="dialog"
                aria-modal="true"
                aria-label={p.name}
                onClick={(e) => e.stopPropagation()}
              >
                <motion.div layoutId={`face-${open}`} className="ds-bigface"><Face p={p} blur={14} /></motion.div>
                <div className="ds-bigtxt">
                  <motion.h3 layoutId={`name-${open}`} className="ds-bigname"><Logo name={p.name} /></motion.h3>
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, transition: { delay: RM ? 0 : 0.15 } }} exit={{ opacity: 0 }}>
                    <span className="tag">{tr(p.status)}</span>
                    <p>{tr(p.description)}</p>
                  </motion.div>
                </div>
                <button ref={closeBtn} type="button" className="ds-close" aria-label={t('close')} onClick={() => setOpen(null)}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" /></svg>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </MotionConfig>
  )
}
