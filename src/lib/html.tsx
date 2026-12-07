import { Fragment } from 'react'

/** Copy in data.ts and i18n.tsx marks line breaks with <br> and ampersands with &amp;. */
export function Lines({ text }: { text: string }) {
  const parts = text.replace(/&amp;/g, '&').split('<br>')
  return <>{parts.map((p, i) => <Fragment key={i}>{i > 0 && <br />}{p}</Fragment>)}</>
}
