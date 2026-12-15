import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,a as n,b as r,j as i,o as a,s as o}from"./blocks-DfzFR-nF.js";import{n as s,t as c}from"./github-links-Bh34lSt8.js";var l;function u(){return(u=e((()=>{l=`# ADR-001 : Instructions des agents IA dans CLAUDE.md

## Contexte

Un seul fournisseur d'IA est utilisé ; un fichier de renvoi en plus n'apporte rien.

## Décision

Un seul fichier \`CLAUDE.md\` à la racine porte commandes, structure, règles et interdits (moins de 200 lignes) ; agents,
grille de relecture et skills propres au projet vivent dans \`.claude/\`. Les skills communs à tous les dépôts sont
définis une seule fois, dans la configuration globale de [Ponos](https://github.com/laucoin/Ponos).

## Conséquences

- Une correction d'un skill commun vaut pour tous les dépôts ; rien à recopier.
- Sans la configuration de Ponos, dépôt privé, l'IA n'a pas ces skills : les règles de \`CLAUDE.md\` restent valables.
- Un autre agent demanderait de renommer le fichier en \`AGENTS.md\`.
`})))()}var d;function f(){return(f=e((()=>{d=`# ADR-002 : Lit sur Web Awesome, valeurs issues d'aucoin-design-tokens

## Contexte

Le design system doit servir n'importe quel framework, ou aucun. Les valeurs visuelles d'Aucoin (couleurs, typographie,
espacements, personnages) existent déjà dans \`laucoin/aucoin-design-tokens\`. Web Awesome fournit des web components
accessibles et thémables par des variables CSS \`--wa-*\`.

## Décision

Chaque composant est un web component \`ads-<nom>\` écrit avec Lit. Il s'appuie sur l'élément Web Awesome le plus proche
quand il existe, et n'est un élément Lit à part entière que lorsque Web Awesome n'a rien d'approchant. Toutes les
valeurs visuelles viennent de \`@laucoin/aucoin-design-tokens\`, publié sur GitHub Packages et épinglé en version exacte ;
aucune n'est écrite dans un composant.

## Conséquences

- Les jetons doivent être publiés sur GitHub Packages avant le premier composant
  ([aucoin-design-tokens#15](https://github.com/laucoin/aucoin-design-tokens/issues/15)).
- Une montée de Lit, de Web Awesome ou des jetons est une PR dédiée, qui revérifie chaque composant.
- Les jetons alimentent les variables \`--wa-*\` par un fichier de thème unique ([ADR-006](006-theme-web-awesome.md)).
`})))()}var p;function m(){return(m=e((()=>{p="# ADR-003 : Catalogue cible des composants\n\n## Contexte\n\nLe design system vise un catalogue complet, livré epic par epic. Chaque composant est écrit selon les règles de ce dépôt\n(`CLAUDE.md`), jamais copié d'un autre design system.\n\n## Décision\n\nPrimitives :\n\n`animation`, `badge`, `card`, `carousel-item`, `divider`, `footer`, `format-bytes`, `format-date`, `format-duration`,\n`format-number`, `icon`, `list-item`, `progress-bar`, `qr-code`, `relative-time`, `scroller`, `skeleton`, `spinner`,\n`split-panel`, `tab`, `tab-panel`, `table-cell`, `table-row`, `tile`, `tooltip`.\n\nComposites :\n\n`accordion`, `accordion-item`, `avatar`, `breadcrumb`, `breadcrumb-item`, `button`, `button-group`, `calendar`,\n`callout`, `carousel`, `character`, `checkbox`, `checkbox-group`, `color-picker`, `comparison`, `copy-button`,\n`date-time-picker`, `date-time-range-picker`, `dialog`, `drawer`, `duration-picker`, `field-error`, `file-upload`,\n`icon-button`, `input`, `list`, `menu`, `menu-item`, `nav-group`, `nav-item`, `navbar`, `number-input`, `option`,\n`otp-input`, `page-title`, `pagination`, `popover`, `radio`, `radio-group`, `rating`, `select`, `sidebar`, `slider`,\n`stat`, `step`, `stepper`, `switch`, `tab-group`, `table`, `tag`, `tag-input`, `textarea`, `time-picker`, `timeline`,\n`toast`, `toast-item`, `tree`, `tree-item`, `zoomable-frame`.\n\nTous portent le préfixe `ads-`. `ads-icon` n'embarque aucune bibliothèque de pictogrammes propre à une marque.\n`ads-character` affiche les personnages Athéna, Héphaïstos, Hermès et Némésis, depuis les SVG des jetons, en clair et en\nsombre. Aucun composant n'a de variante de bord déchiré.\n\n## Conséquences\n\n- Un composant hors de cette liste demande un nouvel ADR.\n- L'ordre de livraison se décide epic par epic, selon les dépendances entre composants.\n- Un composant de la liste que Web Awesome couvre déjà, thémé par les jetons, peut être retiré par un nouvel ADR.\n"})))()}var h;function g(){return(g=e((()=>{h=`# ADR-004 : Distribution et versions

## Contexte

Le design system doit s'installer dans des projets de tous frameworks, et sa documentation doit se consulter sans rien
installer. Les jetons sont publiés sur GitHub Packages.

## Décision

- Le package \`@laucoin/aucoin-design-system\` est publié sur GitHub Packages (npm), à côté des jetons.
- Il livre des web components seuls, avec leur manifest \`custom-elements.json\` et des typages JSX et Vue générés depuis
  ce manifest ; aucun wrapper par framework.
- Storybook, en français, est publié sur GitHub Pages.
- semantic-release calcule la version depuis les Conventional Commits fusionnés sur \`main\`, pose le tag \`X.Y.Z\` sans
  préfixe \`v\`, écrit les notes de version et publie le package. Personne ne pose de tag à la main.

## Conséquences

- Installer le package demande un jeton GitHub \`read:packages\` et un \`.npmrc\` qui associe \`@laucoin\` à
  \`https://npm.pkg.github.com\`.
- Les PR sont fusionnées sans squash : chaque commit compte pour la version. Remplacé par
  l'[ADR-005](005-fusion-en-squash.md).
- Le type de chaque commit décide de la version ; un changement cassant porte \`!\` et un pied \`BREAKING CHANGE:\`.
`})))()}var _;function v(){return(v=e((()=>{_=`# ADR-005 : Fusion des PR en squash

Remplace la fusion sans squash de l'[ADR-004](004-distribution-et-versions.md).

## Contexte

semantic-release calcule la version depuis les commits de \`main\`. Une PR compte jusqu'à 5 commits de tâche, dont les
types ne disent pas, à eux seuls, ce que la PR change pour un consommateur. Le titre de la PR, lui, suit déjà le format
d'un commit et porte le niveau de version annoncé.

## Décision

Les PR sont fusionnées en squash. Le dépôt n'autorise que ce mode, avec le titre de la PR comme titre du commit
(\`PR_TITLE\`) et la description de la PR comme message (\`PR_BODY\`). Le type du titre décide de la version.

## Conséquences

- Un changement cassant porte \`!\` dans le titre, et un paragraphe \`BREAKING CHANGE:\` en dernier dans la description :
  tout ce qui suit ce paragraphe finit dans les notes de version.
- semantic-release utilise le preset \`conventionalcommits\`, qui reconnaît \`!\` dans le titre.
- Changer le réglage de fusion du dépôt casse la détection des changements cassants.
`})))()}var y;function b(){return(b=e((()=>{y="# ADR-006 : Thème Web Awesome alimenté par les jetons\n\n## Contexte\n\nWeb Awesome tire son apparence de ses variables CSS `--wa-*` : couleurs, espacements, arrondis, polices, durées.\n`@laucoin/aucoin-design-tokens` fournit les valeurs d'Aucoin sous ses propres noms (`--color-*`, `--space-*`,\n`--radius-*`, `--font-*`, `--motion-*`), dans `css/tokens.css` pour le clair et `css/dark.css` pour le sombre.\n\n## Décision\n\nUn seul fichier de thème du design system associe les jetons aux variables `--wa-*`, en clair et en sombre :\n`--wa-space-m: var(--space-…)`, et ainsi de suite. Les composants `ads-` lisent les `--wa-*` comme Web Awesome le\nprévoit, et ne lisent un jeton par son nom que pour ce que Web Awesome ne couvre pas, à travers une variable `--ads-*`.\n\n## Conséquences\n\n- Les éléments Web Awesome, y compris leurs états et leur focus, prennent l'apparence d'Aucoin sans câblage par\n  composant.\n- La correspondance entre jetons et Web Awesome se lit et se corrige à un seul endroit.\n- Chaque montée de Web Awesome revérifie ce fichier : une variable `--wa-*` renommée ou retirée y casse le thème.\n- Le contenu exact du fichier dépend de l'édition et de la version de Web Awesome épinglées.\n"})))()}function x(e){return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(a,{title:`Documentation/Décisions (ADR)`}),`
`,w.map(({path:e,markdown:t})=>(0,C.jsx)(n,{children:t},e))]})}function S(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,C.jsx)(n,{...e,children:(0,C.jsx)(x,{...e})}):x(e)}var C,w;function T(){return(T=e((()=>{u(),f(),m(),g(),v(),b(),C=r(),i(),o(),c(),w=Object.entries(Object.assign({"../../docs/adr/001-claude-md.md":l,"../../docs/adr/002-lit-web-awesome-jetons.md":d,"../../docs/adr/003-catalogue.md":p,"../../docs/adr/004-distribution-et-versions.md":h,"../../docs/adr/005-fusion-en-squash.md":_,"../../docs/adr/006-theme-web-awesome.md":y})).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>({path:e,markdown:s(t,`docs/adr`)}))})))()}T();export{w as decisions,S as default};