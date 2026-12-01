// Captures the home page of every site shown in the portfolio and writes
// public/captures/<slug>.webp (1600 px wide) and <slug>-800.webp.
//   npm i --no-save playwright sharp && npx playwright install chromium && node scripts/capture.mjs
// To refresh only some sites: ONLY=baylinc,gil-anselmi node scripts/capture.mjs
import { chromium } from 'playwright'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

// slug (the `shot` field in src/data.ts) → page to capture; `wait` overrides the settle time in ms
const SITES = [
  { slug: 'pv-studio', url: 'https://www.perrinevaelroquerestudio.com/' },
  { slug: 'gil-anselmi', url: 'https://gilanselmi.com' },
  { slug: 'baylinc', url: 'https://baylinc.fr' },
  { slug: 'atelier-terre-libre', url: 'https://www.atelier-terre-libre.fr' },
  { slug: 'hugo-daquin', url: 'https://daquin-avocat.fr' },
  { slug: 'ld-productions', url: 'https://www.ld.productions' },
  { slug: 'dix-huit-zero-cinq', url: 'https://www.dixhuitzerocinq.com' },
  { slug: 'cherubins', url: 'https://cherubins.vercel.app' },
  { slug: 'natacha-goudchaux', url: 'https://natachagoudchaux.vercel.app' },
]

const OUT = 'public/captures'
// same proportions as the card window (16 / 10.4), captured at 2x then reduced
const VIEW = { width: 1440, height: 936 }
const only = (process.env.ONLY ?? '').split(',').filter(Boolean)
const todo = only.length ? SITES.filter((s) => only.includes(s.slug)) : SITES

await mkdir(OUT, { recursive: true })
const browser = await chromium.launch()
const context = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 2, locale: 'fr-FR', timezoneId: 'Europe/Paris' })
let failed = 0

for (const site of todo) {
  const page = await context.newPage()
  try {
    await page.goto(site.url, { waitUntil: 'networkidle', timeout: 45_000 })
      .catch((e) => console.warn(site.slug, 'did not go idle:', e.message.split('\n')[0]))
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(site.wait ?? 6000) // intro animations, lazy images
    const png = await page.screenshot({ type: 'png' })
    await sharp(png).resize(1600).webp({ quality: 84 }).toFile(`${OUT}/${site.slug}.webp`)
    await sharp(png).resize(800).webp({ quality: 80 }).toFile(`${OUT}/${site.slug}-800.webp`)
    console.log('ok  ', site.slug, '|', await page.title())
  } catch (e) {
    failed++
    console.error('FAIL', site.slug, e.message.split('\n')[0])
  }
  await page.close()
}

await browser.close()
if (failed) process.exit(1)
