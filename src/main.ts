import './style.css'
import { logo } from './logos'
import { LIVE, WIP, LINKS, HERO_ROTATION, HERO_INTERVAL, type LiveSite, type WipProject } from './data'
import { lang, t, tr, applyDocument } from './i18n'

applyDocument()

document.documentElement.classList.add('js')
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches
const app = document.getElementById('app')!
const clamp01 = (x: number) => Math.max(0, Math.min(1, x))

const GH_ICON = (s: number) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`

const lines = (a: string[]) => a.map((t, i) => `<span class="ln"><span style="--d:${i}">${t}</span></span>`).join('')

/* ── the card window: a pencil sketch of the page on one side, the real screenshot on the other ── */

// Screenshots live in public/captures, in two widths (see scripts/capture.mjs).
const shot = (slug: string, alt: string, cls: string, eager = false) =>
  `<img class="${cls}" src="/captures/${slug}-800.webp" srcset="/captures/${slug}-800.webp 800w, /captures/${slug}.webp 1600w" ` +
  `sizes="(max-width:780px) 92vw, 640px" width="1600" height="1040" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">`

const capture = (site: LiveSite, eager: boolean) =>
  `<div class="pg fin" style="--pb:${site.bg}">${shot(site.shot, t('shotAlt') + site.name, 'shot', eager)}</div>`

// Atelier Terre Libre gets a hand-drawn sketch of its own, it is also the one shown in the hero.
function terreLibreSketch(): string {
  return '<div class="pg sk" aria-hidden="true">'+
  '<div class="ph1"><span class="lg"><b></b><em>logo</em></span><span class="nv"><u></u><u></u><u></u><u></u><s>cours d\'essai</s></span></div>'+
  '<div class="mt"><u></u><u></u></div>'+
  '<div class="bd"><div class="l"><p class="h">terre<br><i>LIBRE</i></p><p class="ct"><s>découvrir les cours</s><u></u></p><p class="q"><span>'+t('tlQuote')+'</span></p></div>'+
  '<div class="r"><div class="im"><span>'+t('tlPhoto')+'</span></div><p class="cp"><u></u></p></div></div>'+
  '<span class="nt n2">'+t('tlNote')+'</span>'+
  '</div>';
}

function sketch(site: LiveSite): string {
  const p = site.page
  if (p.layout === 'terre-libre') return terreLibreSketch()
  const nav = p.nav.map(() => '<u></u>').join('')
  const title = `<p class="m-t">${p.wordmark}</p>`
  const cta = p.cta ? `<p class="m-c"><s>${p.cta.toLowerCase()}</s></p>` : ''
  const sub = p.sub ? '<p class="m-s"><u></u><u></u></p>' : ''
  const label = p.photo ? tr(p.photo) : 'photo'
  const photo = `<div class="m-i"><span>${label}</span></div>`
  // a mosaic of photo boxes; the label goes in the tallest box of the second column (or of the only one)
  const grid = () => (p.grid ?? []).map((col, c, cols) => {
    const tall = c === Math.min(1, cols.length - 1) ? col.indexOf(Math.max(...col)) : -1
    return `<div class="m-col">${col.map((h, i) => `<div class="m-i" style="flex:${h}">${i === tall ? `<span>${label}</span>` : ''}</div>`).join('')}</div>`
  }).join('')
  const body =
    p.layout === 'split' ? `<div class="m-l">${title}${sub}${cta}</div>${photo}`
    : p.layout === 'grid' ? grid()
    : `${title}${sub}${cta}`
  return `<div class="pg mp m-${p.layout} sk" aria-hidden="true"><div class="m-h"><em class="m-lg">logo</em><span class="m-nv">${nav}</span></div>` +
    `<div class="m-b">${body}</div><span class="nt n2">${tr(p.note)}</span></div>`
}

const bar = (domain: string) => `<div class="cq-bar"><i></i><i></i><i></i><span>${domain}</span></div>`

// Hero only: the sketch and the finished page of each chosen site, stacked, one visible at a time.
function croquis(list: LiveSite[]): string {
  const slides = list.map((s, i) =>
    `<div class="cq-s${i ? '' : ' on'}" data-domain="${s.domain}" data-name="${s.name}">${sketch(s)}${capture(s, !i)}</div>`).join('')
  return `<div class="cq rv"><div class="cq-w">${bar(list[0].domain)}` +
    `<div class="cq-v">${slides}` +
    `<div class="cq-d" role="slider" tabindex="0" aria-label="${t('sliderLabel')}${list[0].name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="48">` +
    `<b><svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 1 1 6l5 5M14 1l5 5-5 5"/></svg></b></div></div></div>` +
    `<p class="cq-c"><span>${t('sketch')}</span><span>${t('live')}</span></p></div>`
}

// Site cards: the finished page only, in the same browser window.
const pageShot = (site: LiveSite) =>
  `<div class="cq st"><div class="cq-w">${bar(site.domain)}<div class="cq-v">${capture(site, false)}</div></div></div>`

// A blade of glass follows the pointer and wipes from the sketch to the finished site.
function bindCroquis(cq: HTMLElement, intro: boolean) {
  const v = cq.querySelector<HTMLElement>('.cq-v')!
  const d = cq.querySelector<HTMLElement>('.cq-d')!
  let x = intro && !RM ? 97 : 48, tx = 48, raf = 0, drag = false
  const paint = () => {
    cq.style.setProperty('--x', x.toFixed(2))
    d.setAttribute('aria-valuenow', String(Math.round(x)))
    d.setAttribute('aria-valuetext', t('valueText').replace('{n}', String(100 - Math.round(x))))
  }
  const loop = () => { raf = 0; x += (tx - x) * 0.14; if (Math.abs(tx - x) < 0.05) x = tx; paint(); if (x !== tx) raf = requestAnimationFrame(loop) }
  const go = (t: number) => { tx = Math.max(3, Math.min(97, t)); if (RM) { x = tx; paint() } else if (!raf) raf = requestAnimationFrame(loop) }
  const at = (e: PointerEvent) => { const r = v.getBoundingClientRect(); go(((e.clientX - r.left) / r.width) * 100) }
  paint()
  if (intro) setTimeout(() => go(48), RM ? 0 : 900)
  v.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || drag) at(e) })
  v.addEventListener('pointerdown', (e) => { drag = true; at(e); if (e.pointerType !== 'mouse') v.setPointerCapture?.(e.pointerId) })
  window.addEventListener('pointerup', () => { drag = false })
  window.addEventListener('pointercancel', () => { drag = false })
  d.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { go(tx - 6); e.preventDefault() }
    if (e.key === 'ArrowRight') { go(tx + 6); e.preventDefault() }
    if (e.key === 'Home') { go(3); e.preventDefault() }
    if (e.key === 'End') { go(97); e.preventDefault() }
  })
}

/* ── sections ── */

const blurWin = (p: WipProject) =>
  p.shot ? shot(p.shot, '', 'win') :
  `<span class="win" style="--t:${p.bg};--f:${p.fg}"><span class="bar"><i></i><i></i><i></i></span><span class="mark" style="${p.font}">${p.name}</span><span class="lines"><b></b><b></b><b></b></span></span>`

// FR/EN switch: plain links, so it also works without JavaScript and an English link can be shared.
const langSwitch = () =>
  `<div class="lang" role="group" aria-label="${t('langLabel')}">` +
  (['fr', 'en'] as const).map((l) => `<a href="?lang=${l}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`).join('') +
  '</div>'

function header(): string {
  return `<header class="wrap hdr"><a class="me" href="#top"><i aria-hidden="true">MY</i>Mikaya Yevou</a>` +
    `<nav><a href="#sites">${t('navSites')}</a><a href="#encours">${t('navWip')}</a><a href="#apropos">${t('navAbout')}</a><a href="#contact">${t('navContact')}</a></nav>` +
    `<div class="rt"><div class="avail"><span>${t('avail')}</span></div>${langSwitch()}</div></header>`
}

function hero(): string {
  const picks = HERO_ROTATION.map((n) => LIVE.find((s) => s.name === n)).filter((s): s is LiveSite => !!s)
  return `<section class="wrap hero"><div class="top"><h1>${lines(['Mikaya', 'Yevou'])}</h1>${croquis(picks.length ? picks : LIVE.slice(0, 1))}</div>` +
    `<div class="lede"><p class="big rv" style="--d:3">${t('heroBig')}</p>` +
    `<div class="rv" style="--d:4"><p class="small">${t('heroSmall')}</p>` +
    `<p class="cdi">${t('cdi')}</p>` +
    `<a class="btn" href="mailto:${LINKS.email}">${t('contactMe')}</a></div></div></section>`
}

function sites(): string {
  const cards = LIVE.map((s) =>
    `<article class="stk" style="--t:${s.bg};--f:${s.fg}"><div><h3>${logo(s.name)}</h3><p>${tr(s.description)}</p>` +
    `<a class="go" href="${s.url}" target="_blank" rel="noopener">${t('visit')}</a></div>${pageShot(s)}</article>`).join('')
  return `<section id="sites"><div class="pin"><div class="stage"><div class="wrap"><h2 class="t">${t('sitesTitle')}</h2><div class="cards">${cards}</div></div></div></div></section>`
}

function enCours(): string {
  const slices = WIP.map((p, i) =>
    `<button class="ap blur${i ? '' : ' on'}" style="--t:${p.bg};--f:${p.fg}" aria-expanded="${!i}" aria-label="${p.name}, ${tr(p.status)}. ${tr(p.description)}">${blurWin(p)}<span class="tag" aria-hidden="true">${tr(p.status)}</span>` +
    `<span class="vn" aria-hidden="true">${logo(p.name)}</span><span class="inf" aria-hidden="true"><span class="wn" style="display:block">${logo(p.name)}</span><span class="wd2" style="display:block">${tr(p.description)}</span></span></button>`).join('')
  return `<section class="sec" id="encours"><div class="wrap"><div class="wip-h"><h2 class="t">${t('wipTitle')}</h2></div><div class="acc">${slices}</div></div></section>`
}

function aPropos(): string {
  return `<section class="sec" id="apropos"><div class="wrap"><h2 class="t">${t('aboutTitle')}</h2><div class="abw"><div class="abt">` +
    `<div><p class="say">${t('aboutSay')}</p>` +
    `<p class="more">${t('aboutMore')}</p></div>` +
    `<ul><li><b>${t('xpLabel')}</b><span>${t('xp')}</span></li>` +
    `<li><b>${t('eduLabel')}</b><span>${t('edu')}</span></li>` +
    `<li><b>${t('toolsLabel')}</b><span>${t('tools')}</span></li>` +
    `<li><b>${t('langsLabel')}</b><span>${t('langs')}</span></li></ul></div></div></div></section>`
}

function contact(): string {
  return `<footer class="foot" id="contact"><div class="wrap"><h2>${lines(t('footTitle').split('|'))}</h2>` +
    `<p class="sub">${t('footSub')}</p>` +
    `<a class="mail" href="mailto:${LINKS.email}">${LINKS.email}</a><nav class="acts" aria-label="${t('elsewhere')}">` +
    `<a href="${LINKS.github}" target="_blank" rel="noopener">${GH_ICON(16)}GitHub</a>` +
    `<a href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` +
    `<a href="${LINKS.malt}" target="_blank" rel="noopener">Malt</a></nav></div></footer>`
}

app.innerHTML = `${header()}<main id="top">${hero()}${sites()}${enCours()}${aPropos()}</main>${contact()}`

/* ── behaviour ── */

// scroll reveals: content is visible without JS, the class only plays it in
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
app.querySelectorAll('.rv').forEach((el) => io.observe(el))

const heroCq = app.querySelector<HTMLElement>('.hero .cq')!
bindCroquis(heroCq, true)

// hero: the chosen sites take turns in the window, each fading into the next
function rotateHero(cq: HTMLElement) {
  const slides = [...cq.querySelectorAll<HTMLElement>('.cq-s')]
  if (slides.length < 2 || RM) return
  const domain = cq.querySelector<HTMLElement>('.cq-bar span')!
  const blade = cq.querySelector<HTMLElement>('.cq-d')!
  let i = 0, busy = false, seen = true
  new IntersectionObserver(([e]) => { seen = e.isIntersecting }).observe(cq)
  cq.addEventListener('pointerenter', () => { busy = true })
  cq.addEventListener('pointerleave', () => { busy = false })
  cq.addEventListener('focusin', () => { busy = true })
  cq.addEventListener('focusout', () => { busy = false })
  setInterval(() => {
    // not while someone is playing with the blade, nor in a hidden tab
    if (busy || !seen || document.hidden) return
    slides[i].classList.remove('on')
    i = (i + 1) % slides.length
    slides[i].classList.add('on')
    domain.textContent = slides[i].dataset.domain!
    blade.setAttribute('aria-label', t('sliderLabel') + slides[i].dataset.name)
  }, HERO_INTERVAL)
}
rotateHero(heroCq)

// sites: the section pins and the cards come in from the left, then the right, and so on
function pinSites() {
  const pin = app.querySelector<HTMLElement>('.pin')!
  const stage = pin.querySelector<HTMLElement>('.stage')!
  const cards = [...pin.querySelectorAll<HTMLElement>('.stk')]
  const n = cards.length
  let vh = 0
  const layout = () => {
    vh = window.innerHeight
    const ok = !RM && vh >= 680
    pin.classList.toggle('on', ok)
    stage.style.height = ok ? vh + 'px' : ''
    pin.style.height = ok ? vh + (n - 1) * vh * 0.62 + 'px' : ''
    if (!ok) cards.forEach((c) => { c.style.transform = '' })
    scroll()
  }
  const scroll = () => {
    if (!pin.classList.contains('on')) return
    const r = pin.getBoundingClientRect()
    const p = clamp01(-r.top / (r.height - vh)) * (n - 1)
    const w = window.innerWidth
    cards.forEach((c, i) => {
      const t = i ? 1 - Math.pow(1 - clamp01(p - (i - 1)), 3) : 1
      const dir = i % 2 ? -1 : 1
      const depth = Math.max(0, Math.min(3, p - i))
      c.style.transform = `translate(${(dir * (1 - t) * w).toFixed(1)}px,${(-depth * 12).toFixed(1)}px) rotate(${(dir * (1 - t) * 7).toFixed(2)}deg) scale(${(1 - depth * 0.035).toFixed(3)})`
    })
  }
  window.addEventListener('scroll', scroll, { passive: true })
  window.addEventListener('resize', layout)
  // keyboard: tabbing to a card that has not slid in yet scrolls to the moment it is in place
  cards.forEach((c, i) => c.addEventListener('focusin', () => {
    if (!pin.classList.contains('on')) return
    const top = pin.getBoundingClientRect().top + window.scrollY + i * vh * 0.62
    window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
    scroll()
  }))
  layout()
}
pinSites()

// en cours: the slice you point at, tap or focus opens
const slices = [...app.querySelectorAll<HTMLElement>('.ap')]
const open = (a: HTMLElement) => slices.forEach((x) => { x.classList.toggle('on', x === a); x.setAttribute('aria-expanded', String(x === a)) })
slices.forEach((a) => {
  a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') open(a) })
  a.addEventListener('click', () => open(a))
  a.addEventListener('focus', () => open(a))
})

// floating contact button: shows once past the hero, hides over the contact block
const fab = document.querySelector<HTMLAnchorElement>('.fab')!
fab.textContent = t('contactMe')
fab.href = `mailto:${LINKS.email}`
const foot = app.querySelector<HTMLElement>('.foot')!
const fabState = () => fab.classList.toggle('on', window.scrollY > 500 && foot.getBoundingClientRect().top > window.innerHeight * 0.75)
window.addEventListener('scroll', fabState, { passive: true })
fabState()
