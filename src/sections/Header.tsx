import { Tabs, TabsItem } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { FluidNav } from '@/components/fluid-nav'
import { LINKS } from '@/data'
import { useLang } from '@/i18n'

const LANGS = ['fr', 'en'] as const

export function Header() {
  const { t, lang, setLang } = useLang()
  return (
    <header className="sticky top-0 z-[var(--z-sticky)] border-b border-transparent bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="wrap flex h-16 items-center justify-between gap-4 text-[15px]">
        <a href="#top" className="-m-1 flex min-h-11 items-center gap-2.5 rounded-[14px] p-1 font-semibold tracking-[-0.01em]">
          <i aria-hidden="true" className="grid size-9 place-items-center rounded-[11px] bg-foreground text-[13px] not-italic tracking-[-0.04em] text-background">MY</i>
          <span className="hidden sm:inline">Mikaya Yevou</span>
        </a>
        <FluidNav
          className="hidden md:flex"
          links={[
            { href: '#sites', label: t('navSites') },
            { href: '#encours', label: t('navWip') },
            { href: '#apropos', label: t('navAbout') },
            { href: '#contact', label: t('navContact') },
          ]}
        />
        <div className="flex items-center gap-3">
          <Tabs
            aria-label={t('langLabel')}
            size="compact"
            selectedIndex={LANGS.indexOf(lang)}
            onSelect={(i) => setLang(LANGS[i])}
          >
            {LANGS.map((l, i) => <TabsItem key={l} index={i} label={l.toUpperCase()} lang={l} />)}
          </Tabs>
          <Button asChild size="compact" className="hidden sm:inline-flex">
            <a href={`mailto:${LINKS.email}`}>{t('contactMe')}</a>
          </Button>
        </div>
      </div>
    </header>
  )
}
