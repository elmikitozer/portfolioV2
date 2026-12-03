// A row of links with Fluid Functionalism's gliding hover: one highlight that slides from
// link to link under the pointer instead of blinking on each one.

import { useRef } from 'react'
import { useFluidHover, useRegisterFluidHoverItem } from '@/hooks/use-fluid-hover'
import { FluidHoverHighlight } from '@/components/ui/fluid-hover-highlight'
import { cn } from '@/lib/utils'

export interface NavLink { href: string; label: string }

function Item({ link, index, register }: { link: NavLink; index: number; register: (i: number, el: HTMLElement | null) => void }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useRegisterFluidHoverItem(register, index, ref)
  return (
    <a ref={ref} href={link.href} className="relative z-[1] inline-flex h-9 items-center px-3 text-muted-foreground transition-colors duration-80 hover:text-foreground">
      {link.label}
    </a>
  )
}

export function FluidNav({ links, className }: { links: NavLink[]; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const hover = useFluidHover(ref, { axis: 'x' })
  return (
    <nav ref={ref} {...hover.handlers} className={cn('relative flex items-center', className)}>
      <FluidHoverHighlight hover={hover} className="rounded-lg" />
      {links.map((l, i) => <Item key={l.href} link={l} index={i} register={hover.registerItem} />)}
    </nav>
  )
}
