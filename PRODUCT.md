# Product

<!-- impeccable:product-schema 1 -->

<!-- Written with impeccable init. Facts come from Mike's own answers in earlier project threads
     (Dec 1-3 2026), not from a new interview; the open points are marked as such. -->

## Platform

web

## Users

Two audiences read the same page:

- **Prospective clients**: brands, creatives, independents and small businesses (fashion, art, law, crafts, drinks) looking for someone to make their site. They arrive from a link Mike sent, Malt or word of mouth, skim the work and decide whether to write to him.
- **Employers and recruiters**: Mike is open to a permanent role (CDI) from January 2027. They want proof that he can take a site from start to finish and use AI wisely, then a way to reach him.

Both are mostly on a phone or a laptop, reading quickly, in French or English.

## Product Purpose

Mikaya Yevou's personal site: show the real client sites he built, the projects under way, a short background, and get the visitor to write to him. Success is an email to mikayay@icloud.com.

## Positioning

He takes a site from A to Z alone: design, code, launch and what comes after, for real clients whose sites are live. The page shows this with the client sites themselves (real screenshots), and with the sketch that turns into the finished site in the hero.

## Capabilities and Constraints

- One page, Vite + TypeScript, no framework, hand-written CSS (`src/style.css`).
- French and English, switched with `?lang=fr|en` links in the header; the choice is remembered.
- Screenshots of client sites are produced by `scripts/capture.mjs` through a GitHub Action; they are not drawn.
- Hosted on Vercel, live at portfolio.mikayay.com from the `v4` branch.

## Brand Commitments

Confirmed by Mike:

- One main call to action, "Me contacter" / "Get in touch", as a mailto link. GitHub, LinkedIn and Malt stay discreet, in the footer.
- The line "Ouvert à un CDI à partir de janvier 2027." stays visible near the top, and "Paris, disponible en janvier 2027" instead of a clock.
- The hero "Croquis" window (a pencil sketch wiping into the real site) is his choice and stays. It rotates only through the sites he picked: Hugo Daquin, Baylinc, Atelier Terre Libre, and only one of PV Studio or Gil Anselmi.
- Site cards show full-page screenshots, no sketch. "En cours" shows blurred previews.
- Tone: freelance, plain, first person. No numbered step blocks (01/02/03, three process boxes), no recap or count labels ("7 sites en ligne"), no rotating-word hero, no AI-sounding stat callouts.
- Not "geek" (no neon, particles, glitch), not magazine/designer-heavy, not too white. Light motion is welcome.
- Colours and fonts are not binding: Mike said on Dec 3 that the current palette and Geist were only his favourites among the options shown.

## Evidence on Hand

- Live client sites with screenshots in `public/captures/`: PV Studio, Gil Anselmi, Baylinc, Atelier Terre Libre, Hugo Daquin, LD Productions, Dix-huit zéro cinq.
- Work in progress: Chérubins, Natacha Goudchaux (blurred screenshots), Atelier Napoli, Sully, Jeu de l'Entraîneur (no public URL).
- Client logos in `public/logos/` and `src/logos.ts`.
- No testimonials, client quotes, figures or press. Do not invent any.
- No photo of Mike (undecided).

## Product Principles

- The work comes first: real sites, real screenshots, nothing staged.
- One clear way to reach him, everywhere on the page.
- Readable in a minute on a phone, in either language.
- Restraint over effects; motion only where it shows something.

## Accessibility & Inclusion

No specific requirement given. Aim for WCAG AA: contrast, keyboard access to the hero slider and the "En cours" panels, reduced motion respected.
