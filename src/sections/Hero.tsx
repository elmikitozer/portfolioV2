import SplitText from '@/components/react-bits/SplitText'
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
      <div className="grid items-center gap-x-10 gap-y-8 md:grid-cols-2">
        <h1 className="text-hero font-semibold" aria-label="Mikaya Yevou">
          {['Mikaya', 'Yevou'].map((w, i) => (
            <span className="block" key={w} aria-hidden="true">
              <SplitText
                tag="span"
                text={w}
                textAlign="left"
                splitType="chars"
                effect="rise"
                mask
                trigger="load"
                delay={45 + i * 10}
                duration={1.1}
                accentColor="var(--brick)"
                className="pb-[0.08em]"
              />
            </span>
          ))}
        </h1>
        <HeroCroquis sites={picks.length ? picks : LIVE.slice(0, 1)} />
      </div>

      <div className="mt-[clamp(32px,4.5vw,64px)] grid items-end gap-x-12 gap-y-6 md:grid-cols-2">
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
          <Button asChild>
            <a href={`mailto:${LINKS.email}`}>{t('contactMe')}</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
