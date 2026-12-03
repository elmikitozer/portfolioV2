import { FluidProvider } from '@/lib/fluid-provider'
import { TooltipProvider } from '@/components/ui/tooltip'
import { LangProvider } from '@/i18n'
import { Header } from '@/sections/Header'
import { Hero } from '@/sections/Hero'
import { Sites } from '@/sections/Sites'
import { Wip } from '@/sections/Wip'
import { About } from '@/sections/About'
import { Contact, Fab } from '@/sections/Contact'

export function App() {
  return (
    <LangProvider>
      <FluidProvider shape="rounded">
        <TooltipProvider>
          <Header />
          {/* Fluid Functionalism's landing reveal: the hero plays on load, later blocks with the scroll */}
          <main id="top" className="reveal-landing-subtle">
            <Hero />
            <Sites />
            <Wip />
            <About />
          </main>
          <Contact />
          <Fab />
        </TooltipProvider>
      </FluidProvider>
    </LangProvider>
  )
}
