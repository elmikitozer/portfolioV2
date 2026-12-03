---
name: Mikaya Yevou, portfolio V4
description: One page where the client sites lead, framed by warm paper tones and a pencil sketch that turns into the live site.
colors:
  paper: "#FFFAF5"
  paper-deep: "#FFF0E6"
  ink: "#3A241E"
  mute: "#75594F"
  line: "#F5DFD1"
  peach-light: "#FFD9C4"
  peach: "#FFBBA3"
  clay: "#C4705A"
  terracotta: "#B9513B"
  brick: "#8A4636"
  sketch-paper: "#FFFDF9"
  pencil: "#6B5148"
typography:
  display:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(56px, 10.5vw, 9.5rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(30px, 4.6vw, 60px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.03em"
  lede:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(22px, 2.5vw, 32px)"
    fontWeight: 400
    lineHeight: 1.22
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  hand:
    fontFamily: "Caveat, cursive"
    fontWeight: 700
rounded:
  window: "12px"
  card: "16px"
  pill: "999px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "15px 26px"
  button-primary-hover:
    backgroundColor: "{colors.terracotta}"
  site-card:
    rounded: "{rounded.card}"
    padding: "clamp(22px, 4vw, 52px)"
---

# Design System: Mikaya Yevou, portfolio V4

## Overview

**The Workbench.** The page is a table where the finished client sites are laid out; Mike's own frame stays warm, quiet and out of the way. Mode: Experience, the work leads from the first viewport. One authored moment, the Croquis window in the hero, where a frosted blade wipes a pencil sketch into the real site. Everything else is flat paper, ink and the clients' own colours.

## Colors

- **Paper** (`#FFFAF5`) is the page; **Paper deep** (`#FFF0E6`) the browser bars.
- **Ink** (`#3A241E`) carries text and the primary button. **Mute** (`#75594F`) is secondary text, 5.3:1 on paper.
- **Terracotta** (`#B9513B`) is the single accent: second line of the name, button hover, focus rings, handwritten notes.
- **Brick** (`#8A4636`) is the contact footer, flat.
- Each site card uses the client's own background and text colours (`--t`, `--f` from `src/data.ts`), at full strength, never faded with opacity.

## Typography

Geist for everything Mike says, Caveat 700 only inside the pencil sketches. The hero name is the one oversized element (up to 9.5rem, a deliberate exception to the 6rem display cap: the name is the page's anchor next to the Croquis window). Headings balance their lines, paragraphs use `text-wrap: pretty`. Tracking never goes tighter than -0.04em.

## Layout

Single column of sections inside a 1240px wrap with 20px side gutters (safe-area aware). Hero is two columns (name, Croquis window) then two columns (lede, details and call to action); everything stacks under 780px. The live sites section pins while cards slide in from alternating sides (only with motion allowed and a viewport at least 680px tall); otherwise the cards simply stack.

## Elevation & Depth

Flat surfaces. Shadows only where something lies on the table: the browser windows and the site cards, always with a downward offset and soft blur. No glass panels, no glow blobs.

## Shapes

Browser windows 12px, cards and "En cours" slices 16px, pills only for small controls (buttons, tags, language switch).

## Components

- **Croquis window** (signature): sketch and screenshot stacked, a blade that follows the pointer or arrow keys (Home/End jump to the ends), hero sites rotate every 7s and pause on hover, focus, hidden tab or when off-screen.
- **Site card**: client logo, one-line description, "Voir le site" outline pill (44px tall), screenshot in a browser window.
- **En cours slices**: blurred screenshots or drawn stand-ins; the one pointed at, tapped or focused opens.
- **Footer**: big "Travaillons ensemble.", the email as an underlined link, GitHub, LinkedIn and Malt as small text links.
- **Floating contact button**: appears after the hero, hides over the footer; hidden means out of the tab order too.

## Do's and Don'ts

### Do:
- Let real screenshots and client logos carry the page.
- Keep one call to action, "Me contacter" (mailto).
- Theme the browser surfaces (selection, scrollbar, focus) from the palette.

### Don't:
- No numbered step blocks, eyebrow labels, count or stat callouts, rotating words.
- No gradient text, glass cards, glow blobs, neon, particles.
- No identical fade-up on every section: the hero entrance and the pinned cards are the only motion.
