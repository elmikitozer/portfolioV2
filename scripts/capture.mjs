// Captures the home page of every site shown in the portfolio and writes
// public/captures/<slug>.webp (1600 px wide) and <slug>-800.webp.
//   npm i --no-save playwright sharp && npx playwright install chromium && node scripts/capture.mjs
// To refresh only some sites: ONLY=baylinc,gil-anselmi node scripts/capture.mjs
import { chromium } from 'playwright'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

// slug (the `shot` field in src/data.ts) → page to capture; `wait` overrides the settle time in ms.
// `cookies` and `session` (sessionStorage) are set before the page loads: the two drinks sites keep their
// age check in a cookie, so setting it shows the home page a returning visitor sees instead of the gate.
// `click` is the label of a button to press once the page is loaded (declining a cookie banner).
const SITES = [
  { slug: 'pv-studio', url: 'https://www.perrinevaelroquerestudio.com/' },
  { slug: 'gil-anselmi', url: 'https://gilanselmi.com' },
  { slug: 'baylinc', url: 'https://baylinc.fr', cookies: { 'baylinc-age': '1' }, session: { 'baylinc-splash': '1' }, click: 'Tout refuser' },
  { slug: 'atelier-terre-libre', url: 'https://www.atelier-terre-libre.fr' },
  { slug: 'hugo-daquin', url: 'https://daquin-avocat.fr' },
  { slug: 'ld-productions', url: 'https://www.ld.productions' },
  { slug: 'dix-huit-zero-cinq', url: 'https://www.dixhuitzerocinq.com', cookies: { age_verified: 'true' } },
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
    if (site.cookies) await context.addCookies(Object.entries(site.cookies).map(([name, value]) => ({ name, value, url: site.url })))
    if (site.session) {
      await page.addInitScript((items) => {
        try { for (const [k, v] of Object.entries(items)) sessionStorage.setItem(k, v) } catch {}
      }, site.session)
    }
    await page.goto(site.url, { waitUntil: 'networkidle', timeout: 45_000 })
      .catch((e) => console.warn(site.slug, 'did not go idle:', e.message.split('\n')[0]))
    await page.evaluate(() => document.fonts.ready)
    if (site.click) {
      await page.getByRole('button', { name: site.click }).first().click({ timeout: 8000 })
        .catch((e) => console.warn(site.slug, 'button not found:', site.click, e.message.split('\n')[0]))
    }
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
