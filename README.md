# Portfolio V4

Site personnel de Mikaya Yevou. Une seule page : le nom et un croquis qui devient un site, les sites en ligne, les projets en cours, à propos, contact.

## Stack

Vite et TypeScript, sans framework. Le CSS est écrit à la main dans `src/style.css`.

## Où modifier quoi

- `src/data.ts` : les projets (sites en ligne, projets en cours), leurs couleurs et les liens de contact.
- `src/main.ts` : le rendu des sections et les animations (croquis, empilement des cartes, tranches).
- `src/style.css` : toute la mise en forme. Les couleurs du site sont les variables en haut du fichier.

## Commandes

```bash
npm install
npm run dev      # développement
npm run build    # vérification TypeScript puis build dans dist/
```

## À faire

- Remplacer les pages dessinées dans les cartes par de vraies captures des sites.
- Remplacer le monogramme provisoire « MY » par le logo définitif (`public/favicon.svg` et l'en-tête).
- Version anglaise.
