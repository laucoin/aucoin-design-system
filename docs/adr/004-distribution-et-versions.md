# ADR-004 : Distribution et versions

## Contexte

Le design system doit s'installer dans des projets de tous frameworks, et sa documentation doit se consulter sans rien
installer. Les jetons sont publiés sur GitHub Packages.

## Décision

- Le package `@laucoin/aucoin-design-system` est publié sur GitHub Packages (npm), à côté des jetons.
- Il livre des web components seuls, avec leur manifest `custom-elements.json` et des typages JSX et Vue générés depuis
  ce manifest ; aucun wrapper par framework.
- Storybook, en français, est publié sur GitHub Pages.
- semantic-release calcule la version depuis les Conventional Commits fusionnés sur `main`, pose le tag `X.Y.Z` sans
  préfixe `v`, écrit les notes de version et publie le package. Personne ne pose de tag à la main.

## Conséquences

- Installer le package demande un jeton GitHub `read:packages` et un `.npmrc` qui associe `@laucoin` à
  `https://npm.pkg.github.com`.
- Les PR sont fusionnées sans squash : chaque commit compte pour la version. Remplacé par
  l'[ADR-005](005-fusion-en-squash.md).
- Le type de chaque commit décide de la version ; un changement cassant porte `!` et un pied `BREAKING CHANGE:`.
