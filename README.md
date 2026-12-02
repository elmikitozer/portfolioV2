# Portfolio V4

Site personnel de Mikaya Yevou. Une seule page : le nom et un croquis qui devient un site, les sites en ligne, les projets en cours, à propos, contact.

## Stack

Vite et TypeScript, sans framework. Le CSS est écrit à la main dans `src/style.css`.

## Où modifier quoi

- `src/data.ts` : les projets (sites en ligne, projets en cours), leurs couleurs et les liens de contact.
- `src/main.ts` : le rendu des sections et les animations (croquis, empilement des cartes, tranches).
- `src/i18n.ts` : les textes de l'interface en français et en anglais. Les textes des projets sont dans `src/data.ts` (champs `fr` / `en`). La langue se change avec `?lang=en` ou `?lang=fr`, et le choix est retenu.
- `src/style.css` : toute la mise en forme. Les couleurs du site sont les variables en haut du fichier.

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
