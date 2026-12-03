import { HeroName } from '@/components/hero-name'
import { Highlighter } from '@/components/magicui/highlighter'
import { Button } from '@/components/ui/button'
import { HeroCroquis } from '@/sections/Croquis'
import { HERO_ROTATION, LIVE, LINKS, type LiveSite } from '@/data'
import { useLang } from '@/i18n'

/** The word of the lede that gets a pencil underline, in each language. */
const MARK = { fr: 'sur-mesure', en: 'custom' } as const

export function Hero() {
  const { t, lang } = useLang()
  const picks = HERO_ROTATION.map((n) => LIVE.find((s) => s.name === n)).filter((s): s is LiveSite => !!s)
  const big = t('heroBig')
  const [before, after] = big.split(MARK[lang])

  return (
    <section className="wrap pt-[clamp(28px,5vw,64px)] pb-[clamp(40px,6vw,88px)]">
      <div className="grid items-end gap-x-12 gap-y-8 md:grid-cols-2">
        <HeroName className="text-hero font-semibold md:mb-[2.4rem]" lines={['Mikaya', 'Yevou']} indents={[0.057, 0]} />
        <HeroCroquis sites={picks.length ? picks : LIVE.slice(0, 1)} />
      </div>

      <div className="mt-[clamp(28px,3.5vw,48px)] grid items-start gap-x-12 gap-y-6 md:grid-cols-2">
        <p className="text-lede max-w-[24ch]">
          {after !== undefined ? (
            <>
              {before}
              <Highlighter action="underline" color="#c0462c" strokeWidth={2} padding={1} animationDuration={900} isView>
                {MARK[lang]}
              </Highlighter>
              {after}
            </>
          ) : big}
        </p>
        <div>
          <p className="mb-3.5 max-w-[44ch] text-[17px] leading-normal text-muted-foreground">{t('heroSmall')}</p>
          <p className="mb-6 max-w-[44ch] text-[17px] font-medium">{t('cdi')}</p>
          <Button asChild className="h-11 px-5 text-[16px]">
            <a href={`mailto:${LINKS.email}`}>{t('contactMe')}</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
