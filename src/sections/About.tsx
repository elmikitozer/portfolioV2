import ScrollReveal from '@/components/react-bits/ScrollReveal'
import { useLang } from '@/i18n'

export function About() {
  const { t } = useLang()
  const facts = [
    ['xpLabel', 'xp'],
    ['eduLabel', 'edu'],
    ['toolsLabel', 'tools'],
    ['langsLabel', 'langs'],
  ] as const
  return (
    <section id="apropos" className="wrap scroll-mt-16 py-[clamp(56px,8vw,120px)]">
      <h2 className="text-section font-medium">{t('aboutTitle')}</h2>
      <div className="mt-[clamp(26px,4vw,52px)] grid gap-x-16 gap-y-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          {/* the words light up as the paragraph scrolls into view */}
          <ScrollReveal
            key={t('aboutSay')}
            baseOpacity={0.14}
            enableBlur={false}
            baseRotation={0}
            containerClassName="!m-0"
            textClassName="!text-[clamp(22px,2.7vw,34px)] !leading-[1.25] !font-normal tracking-[-0.02em]"
            wordAnimationEnd="center center"
          >
            {t('aboutSay')}
          </ScrollReveal>
          <p className="mt-5 max-w-[52ch] text-[17px] leading-normal text-muted-foreground">{t('aboutMore')}</p>
        </div>
        <dl className="reveal-scroll self-start">
          {facts.map(([label, value]) => (
            <div key={label} className="border-b py-3.5 text-[16px] first:pt-0">
              <dt className="font-medium">{t(label)}</dt>
              <dd className="text-muted-foreground">{t(value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
