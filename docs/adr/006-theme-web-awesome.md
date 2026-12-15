# ADR-006 : Thème Web Awesome alimenté par les jetons

## Contexte

Web Awesome tire son apparence de ses variables CSS `--wa-*` : couleurs, espacements, arrondis, polices, durées.
`@laucoin/aucoin-design-tokens` fournit les valeurs d'Aucoin sous ses propres noms (`--color-*`, `--space-*`,
`--radius-*`, `--font-*`, `--motion-*`), dans `css/tokens.css` pour le clair et `css/dark.css` pour le sombre.

## Décision

Le thème du design system associe les jetons aux variables `--wa-*`, en CSS pur, publié à part des composants et
utilisable sans eux, par exemple par le thème Keycloak d'Aucoin. Il tient en trois fichiers, chargés après les jetons et
le thème par défaut de Web Awesome :

- `theme/theme.css` : ce qui ne dépend pas du mode, et les couleurs, qui suivent seules les jetons du mode ;
- `theme/light.css` sur `:root`, `theme/dark.css` sur `[data-theme="dark"]`, page ou conteneur : le schéma de couleurs
  et ce qui n'a pas le même jeton dans les deux modes.

La couleur « marque » de Web Awesome est la couleur du logiciel. L'application la choisit avec `data-brand`, sur la page
ou sur un conteneur, parmi les couleurs `color.role.*` des jetons (`teal`, `blue`, `indigo`, `terracotta`), jamais une
couleur libre ; sans lui, ou avec une valeur inconnue, elle est sarcelle. `data-brand` et `data-theme` sont
indépendants. La framboise reste une pointe. Les composants `ads-` lisent les `--wa-*` comme Web Awesome le prévoit, et
ne lisent un jeton par son nom que pour ce que Web Awesome ne couvre pas, à travers une variable `--ads-*`.

## Conséquences

- Les éléments Web Awesome, y compris leurs états et leur focus, prennent l'apparence d'Aucoin sans câblage par
  composant ; les styles natifs de Web Awesome (`webawesome.css`) aussi, sans JavaScript.
- La correspondance entre jetons et Web Awesome se lit et se corrige à un seul endroit.
- `pnpm check-theme` bloque la CI quand une couleur, une police, un arrondi, une ombre ou le focus garde la valeur de
  Web Awesome, quand une `--wa-*` du thème n'existe plus dans la version installée, ou quand une paire texte/fond passe
  sous 4,5:1 (3:1 pour une bordure ou le focus), en clair ou en sombre, dans une des couleurs de logiciel.
- Une couleur de logiciel ajoutée aux jetons demande son bloc dans `theme/theme.css` : `pnpm check-theme` le réclame.
- Le thème choisit la couleur avec `@scope` ; un navigateur qui ne le connaît pas garde la sarcelle.
- Les valeurs sans jeton (espacements de 2, 40, 64 et 80 px, police à chasse fixe) restent celles de Web Awesome.
