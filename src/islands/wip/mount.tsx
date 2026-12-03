import { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import '../../styles/tw.css'

// Each version is its own chunk: only the one shown is downloaded.
const VERSIONS = {
  bento: lazy(() => import('./Bento')),
  table: lazy(() => import('./Table')),
  dossiers: lazy(() => import('./Dossiers')),
}

export function mountWip(el: HTMLElement, v: string | null) {
  const Version = VERSIONS[(v && v in VERSIONS ? v : 'bento') as keyof typeof VERSIONS]
  createRoot(el).render(<Suspense fallback={null}><Version /></Suspense>)
}
