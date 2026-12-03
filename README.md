# Portfolio V5 (React)

Site personnel de Mikaya Yevou. Une seule page : le nom et un croquis qui devient un site, les sites en ligne, les projets en cours, à propos, contact.

## Stack

Vite, React 19, TypeScript et Tailwind CSS v4.

- **Fluid Functionalism** (base) : registre shadcn de composants animés. Installés dans `src/components/ui`, `src/lib`, `src/hooks` : Button, Tabs (bascule FR/EN), Tooltip, Badge, le survol fluide (`useFluidHover`, utilisé par le menu), les ressorts `spring.*` et le reveal de page (`reveal-landing-subtle`). Leur CSS est dans `src/styles/fluid.css`. Ne pas retoucher ces fichiers : les envelopper.
- **React Bits** (`src/components/react-bits`) : Circular Carousel (les sites en ligne), ScrollReveal (le texte d'À propos), Magnet (l'adresse mail du contact).
- **Magic UI** (`src/components/magicui`) : Highlighter (trait de crayon sous « sur-mesure »), Safari, Progressive Blur et Border Beam (le bento « En cours »).
- **GSAP** (SplitText pour le nom, ScrollTrigger pour le flou du bento et le texte d'À propos'), **Motion** pour le reste (composants Fluid, bouton flottant).

Pour réinstaller un composant Fluid : `npx shadcn@latest add @fluid/<nom>` (le registre est déclaré dans `components.json`).

## Où modifier quoi

- `src/data.ts` : les projets (sites en ligne, projets en cours), leurs couleurs, la rotation du hero et les liens de contact.
- `src/i18n.tsx` : les textes de l'interface en français et en anglais, et la langue (bascule FR/EN dans l'en-tête, `?lang=en` ou `?lang=fr`, choix retenu).
- `src/sections/` : une section par fichier (Header, Hero, Croquis, Sites, Wip, About, Contact).
- `src/styles/app.css` : couleurs et tailles du site. `src/styles/croquis.css` : le dessin au crayon de la fenêtre du hero.

## Captures des sites

Les cartes montrent de vraies captures, rangées dans `public/captures` (`<nom>.webp` en 1600 px et `<nom>-800.webp`). Le nom est le champ `shot` de `src/data.ts`.

`scripts/capture.mjs` les refait toutes : il ouvre la page d'accueil de chaque site et enregistre les deux tailles. La liste des sites et de leurs adresses est en haut du script.

## Commandes

```bash
npm install
npm run dev      # développement
npm run build    # vérification TypeScript puis build dans dist/
```

## À faire

- Remplacer le monogramme provisoire « MY » par le logo définitif (`public/favicon.svg` et l'en-tête).
