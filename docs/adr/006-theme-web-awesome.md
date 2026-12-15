# ADR-006 : Thème Web Awesome alimenté par les jetons

## Contexte

Web Awesome tire son apparence de ses variables CSS `--wa-*` : couleurs, espacements, arrondis, polices, durées.
`@laucoin/aucoin-design-tokens` fournit les valeurs d'Aucoin sous ses propres noms (`--color-*`, `--space-*`,
`--radius-*`, `--font-*`, `--motion-*`), dans `css/tokens.css` pour le clair et `css/dark.css` pour le sombre.

## Décision

Un seul fichier de thème du design system associe les jetons aux variables `--wa-*`, en clair et en sombre :
`--wa-space-m: var(--space-…)`, et ainsi de suite. Les composants `ads-` lisent les `--wa-*` comme Web Awesome le
prévoit, et ne lisent un jeton par son nom que pour ce que Web Awesome ne couvre pas, à travers une variable `--ads-*`.

## Conséquences

- Les éléments Web Awesome, y compris leurs états et leur focus, prennent l'apparence d'Aucoin sans câblage par
  composant.
- La correspondance entre jetons et Web Awesome se lit et se corrige à un seul endroit.
- Chaque montée de Web Awesome revérifie ce fichier : une variable `--wa-*` renommée ou retirée y casse le thème.
- Le contenu exact du fichier dépend de l'édition et de la version de Web Awesome épinglées.
