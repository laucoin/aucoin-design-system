# ADR-004 : Distribution et versions

## Contexte

Le design system doit s'installer dans des projets de tous frameworks, et sa documentation doit se consulter sans rien
installer. Les jetons sont publiés sur GitHub Packages.

## Décision

- Le package `@laucoin/aucoin-design-system` est publié sur GitHub Packages (npm), à côté des jetons.
- Il livre des web components seuls, avec leur manifest `custom-elements.json` et des typages JSX et Vue générés depuis
  ce manifest ; aucun wrapper par framework.
- Storybook, en français, est publié sur GitHub Pages.
- Une version sort quand le propriétaire lance le workflow « Release » à la main, depuis `main` ; une fusion seule ne
  publie rien. Le workflow relance les contrôles, puis semantic-release calcule la version depuis les Conventional
  Commits de `main`, pose le tag `X.Y.Z` sans préfixe `v`, écrit les notes de version et `CHANGELOG.md`. Personne ne
  pose de tag à la main.
- Le package se publie à partir du tag : le workflow « Publish », appelé par « Release », construit le tag, publie sa
  version sur GitHub Packages et met Storybook en ligne à jour. S'il échoue, le tag reste et « Publish » se relance à la
  main depuis ce tag, sans rien supprimer.
- Seule la CI pousse directement sur `main` : la release y commite `CHANGELOG.md`. Claude et le propriétaire passent
  toujours par une PR.
- GitHub Packages garde les 5 dernières versions du package ; les plus anciennes sont supprimées après chaque
  publication, comme Storybook en ligne garde les 5 dernières.

## Conséquences

- Installer le package demande un jeton GitHub `read:packages` et un `.npmrc` qui associe `@laucoin` à
  `https://npm.pkg.github.com`.
- Les PR sont fusionnées sans squash : chaque commit compte pour la version. Remplacé par
  l'[ADR-005](005-fusion-en-squash.md).
- Le type de chaque commit décide de la version ; un changement cassant porte `!` et un pied `BREAKING CHANGE:`.
