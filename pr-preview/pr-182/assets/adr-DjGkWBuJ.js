import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,a as n,b as r,j as i,o as a,s as o}from"./blocks-hICsfZJZ.js";import{n as s,t as c}from"./github-links-Bh34lSt8.js";var l;function u(){return(u=e((()=>{l=`# ADR-001 : Instructions des agents IA dans CLAUDE.md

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
`})))()}var p;function m(){return(m=e((()=>{p="# ADR-003 : Catalogue cible des composants\n\n## Contexte\n\nLe design system vise un catalogue complet, livré epic par epic. Chaque composant est écrit selon les règles de ce dépôt\n(`CLAUDE.md`), jamais copié d'un autre design system.\n\n## Décision\n\nPrimitives :\n\n`animation`, `badge`, `card`, `carousel-item`, `divider`, `footer`, `format-bytes`, `format-date`, `format-duration`,\n`format-number`, `icon`, `list-item`, `progress-bar`, `qr-code`, `relative-time`, `scroller`, `skeleton`, `spinner`,\n`split-panel`, `tab`, `tab-panel`, `table-cell`, `table-row`, `tile`, `tooltip`.\n\nComposites :\n\n`accordion`, `accordion-item`, `avatar`, `breadcrumb`, `breadcrumb-item`, `button`, `button-group`, `calendar`,\n`callout`, `carousel`, `character`, `checkbox`, `checkbox-group`, `color-picker`, `comparison`, `copy-button`,\n`date-time-picker`, `date-time-range-picker`, `dialog`, `drawer`, `duration-picker`, `field-error`, `file-upload`,\n`icon-button`, `input`, `list`, `menu`, `menu-item`, `nav-group`, `nav-item`, `navbar`, `number-input`, `option`,\n`otp-input`, `page-title`, `pagination`, `popover`, `radio`, `radio-group`, `rating`, `select`, `sidebar`, `slider`,\n`stat`, `step`, `stepper`, `switch`, `tab-group`, `table`, `tag`, `tag-input`, `textarea`, `time-picker`, `timeline`,\n`toast`, `toast-item`, `tree`, `tree-item`, `zoomable-frame`.\n\nTous portent le préfixe `ads-`. `ads-icon` affiche les pictogrammes de Font Awesome Free, embarqués et servis par\nl'application, styles `solid` et `regular`, sans le jeu `brands` des logos de marques. `ads-character` affiche les\npersonnages Athéna, Héphaïstos, Hermès et Némésis, depuis les SVG des jetons, en clair et en sombre. Ils font leurs\ngestes à leur apparition puis s'arrêtent d'eux-mêmes avant 5 secondes : au-delà, WCAG 2.2.2 demanderait un moyen de les\narrêter dans la page. Ils sont immobiles dès le départ si l'utilisateur a demandé de réduire les animations. Aucun\ncomposant n'a de variante de bord déchiré.\n\n## Conséquences\n\n- Un composant hors de cette liste demande un nouvel ADR.\n- L'ordre de livraison se décide epic par epic, selon les dépendances entre composants.\n- Un composant de la liste que Web Awesome couvre déjà, thémé par les jetons, peut être retiré par un nouvel ADR.\n"})))()}var h;function g(){return(g=e((()=>{h=`# ADR-004 : Distribution et versions

## Contexte

Le design system doit s'installer dans des projets de tous frameworks, et sa documentation doit se consulter sans rien
installer. Les jetons sont publiés sur GitHub Packages.

## Décision

- Le package \`@laucoin/aucoin-design-system\` est publié sur GitHub Packages (npm), à côté des jetons.
- Il livre des web components seuls, avec leur manifest \`custom-elements.json\` et des typages JSX et Vue générés depuis
  ce manifest ; aucun wrapper par framework.
- Storybook, en français, est publié sur GitHub Pages.
- Une version sort quand le propriétaire lance le workflow « Release » à la main, depuis \`main\` ; une fusion seule ne
  publie rien. Le workflow relance les contrôles, puis semantic-release calcule la version depuis les Conventional
  Commits de \`main\`, pose le tag \`X.Y.Z\` sans préfixe \`v\`, écrit les notes de version et \`CHANGELOG.md\`. Personne ne
  pose de tag à la main.
- Le package se publie à partir du tag : le workflow « Publish », appelé par « Release », construit le tag, publie sa
  version sur GitHub Packages et met Storybook en ligne à jour. S'il échoue, le tag reste et « Publish » se relance à la
  main depuis ce tag, sans rien supprimer.
- Seule la CI pousse directement sur \`main\` : la release y commite \`CHANGELOG.md\`. Claude et le propriétaire passent
  toujours par une PR.
- GitHub Packages garde les 5 dernières versions du package ; les plus anciennes sont supprimées après chaque
  publication, comme Storybook en ligne garde les 5 dernières.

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
`})))()}var y;function b(){return(b=e((()=>{y="# ADR-006 : Thème Web Awesome alimenté par les jetons\n\n## Contexte\n\nWeb Awesome tire son apparence de ses variables CSS `--wa-*` : couleurs, espacements, arrondis, polices, durées.\n`@laucoin/aucoin-design-tokens` fournit les valeurs d'Aucoin sous ses propres noms (`--color-*`, `--space-*`,\n`--radius-*`, `--font-*`, `--motion-*`), dans `css/tokens.css` pour le clair et `css/dark.css` pour le sombre.\n\n## Décision\n\nLe thème du design system associe les jetons aux variables `--wa-*`, en CSS pur, publié à part des composants et\nutilisable sans eux, par exemple par le thème Keycloak d'Aucoin. Il tient en trois fichiers, chargés après les jetons et\nle thème par défaut de Web Awesome :\n\n- `theme/theme.css` : ce qui ne dépend pas du mode, et les couleurs, qui suivent seules les jetons du mode ;\n- `theme/light.css` sur `:root`, `theme/dark.css` sur `[data-theme=\"dark\"]`, page ou conteneur : le schéma de couleurs\n  et ce qui n'a pas le même jeton dans les deux modes.\n\nLa couleur « marque » de Web Awesome est la couleur du logiciel. L'application la choisit avec `data-brand`, sur la page\nou sur un conteneur, parmi les couleurs `color.role.*` des jetons (`teal`, `blue`, `indigo`, `terracotta`), jamais une\ncouleur libre ; sans lui, ou avec une valeur inconnue, elle est sarcelle. `data-brand` et `data-theme` sont\nindépendants. La framboise reste une pointe. Les composants `ads-` lisent les `--wa-*` comme Web Awesome le prévoit, et\nne lisent un jeton par son nom que pour ce que Web Awesome ne couvre pas, à travers une variable `--ads-*`.\n\n## Conséquences\n\n- Les éléments Web Awesome, y compris leurs états et leur focus, prennent l'apparence d'Aucoin sans câblage par\n  composant ; les styles natifs de Web Awesome (`webawesome.css`) aussi, sans JavaScript.\n- La correspondance entre jetons et Web Awesome se lit et se corrige à un seul endroit.\n- `pnpm check-theme` bloque la CI quand une couleur, une police, un arrondi, une ombre ou le focus garde la valeur de\n  Web Awesome, quand une `--wa-*` du thème n'existe plus dans la version installée, ou quand une paire texte/fond passe\n  sous 4,5:1 (3:1 pour une bordure ou le focus), en clair ou en sombre, dans une des couleurs de logiciel.\n- Une couleur de logiciel ajoutée aux jetons demande son bloc dans `theme/theme.css` : `pnpm check-theme` le réclame.\n- Le thème choisit la couleur avec `@scope` ; un navigateur qui ne le connaît pas garde la sarcelle.\n- Les valeurs sans jeton (espacements de 2, 40, 64 et 80 px, police à chasse fixe) restent celles de Web Awesome.\n"})))()}var x;function S(){return(S=e((()=>{x=`# ADR-007 : Édition gratuite de Web Awesome, épinglée en version exacte

## Contexte

Web Awesome existe en édition gratuite, \`@awesome.me/webawesome\` sur npm, et en édition Pro, servie par un kit lié à un
compte payant. Le thème ([ADR-006](006-theme-web-awesome.md)) dépend des variables \`--wa-*\` de la version installée.

## Décision

Le design system s'appuie sur l'édition gratuite, \`@awesome.me/webawesome\`, épinglée en version exacte comme Lit et les
jetons. Ses icônes sont celles de Font Awesome Free, servies par l'application ([ADR-003](003-catalogue.md)).

## Conséquences

- Aucun kit ni compte Font Awesome n'est demandé au consommateur, et aucun élément Pro n'est utilisé.
- Chaque montée de Web Awesome est une PR dédiée, venue de Dependabot, qui revérifie le thème et chaque composant.
`})))()}var C;function w(){return(w=e((()=>{C="# ADR-008 : Contrat commun des champs de formulaire\n\n## Contexte\n\nChamp de texte, nombre, case, liste : un utilisateur attend de tous la même chose. Un libellé, une aide, une erreur au\nmême endroit, au même moment, dans la même langue. Web Awesome fournit des champs qui s'associent à leur formulaire,\nmais laisse l'erreur au navigateur : une bulle passagère, dans la langue du navigateur et non dans celle de la page.\n\n## Décision\n\nChaque champ `ads-*` hérite du champ Web Awesome et reçoit le contrat commun de `src/form-field.ts` :\n\n- **Libellé et aide** : `label` et `hint`, en attribut ou en slot. Sans libellé, un avertissement s'affiche dans la\n  console. `without-label` le masque à l'écran, un lecteur d'écran le lit toujours.\n- **Erreur** : un seul message, sous le champ, avec une icône et une bordure épaisse. Celui de l'application (`error`)\n  passe avant celui de la validation. Il est relié au champ et annoncé.\n- **Moment** : une erreur de validation ne s'affiche qu'après une modification suivie de la sortie du champ, ou à\n  l'envoi du formulaire. Elle disparaît dès que la valeur est correcte.\n- **Envoi** : un champ invalide bloque l'envoi, et le premier champ invalide prend le focus. La bulle du navigateur ne\n  s'affiche pas. `error` ne bloque rien : une erreur du serveur empêcherait sinon tout nouvel envoi.\n  `setCustomValidity()` bloque.\n- **Langue** : les messages de validation sont ceux du design system, en français et en anglais.\n- **Remise à zéro** : le champ reprend sa valeur de départ et son erreur de validation disparaît. `error` reste, il\n  appartient à l'application.\n- **Événements** : `input`, `change`, `focus`, `blur` et `invalid`, comme un champ natif, sans préfixe `ads-`.\n\nWeb Awesome n'associe pas son groupe de cases au formulaire : `ads-checkbox-group` ajoute lui-même cette association,\npour respecter le même contrat.\n\n`ads-field-error` affiche ce message. L'application l'utilise aussi seul, pour une règle qui lie plusieurs champs.\n\n## Conséquences\n\n- Un formulaire natif suffit : aucun JavaScript pour vérifier, envoyer et remettre à zéro.\n- `form.checkValidity()` affiche les erreurs et place le focus, comme `form.reportValidity()` : un champ ne peut pas\n  distinguer les deux. `checkValidity()` appelé sur le champ lui-même n'affiche rien.\n- La touche Entrée envoie le formulaire par son bouton d'envoi. Sans bouton, elle ne fait rien, là où un formulaire\n  natif d'un seul champ s'enverrait.\n- Un mot de passe saisi n'est pas rétabli par le bouton Précédent du navigateur, les autres valeurs le sont.\n- Le contrat remplace des membres internes de Web Awesome (`setValidity`, `localize`, `hasInteracted`) : les tests de\n  `ads-input` les couvrent, à relire à chaque montée de version.\n- Les champs natifs d'un même formulaire gardent la bulle du navigateur.\n"})))()}var T;function E(){return(E=e((()=>{T=`# ADR-009 : Liens et routeur de l'application

## Contexte

Une application d'une seule page change de vue sans recharger la page : son routeur doit intercepter le clic sur un
lien. Les composants de navigation (\`ads-breadcrumb-item\`, \`ads-nav-item\`) contiennent leur propre lien, que
l'application ne voit pas, et le design system ne connaît aucun routeur (ADR-004).

## Décision

- Un composant de navigation contient toujours un vrai lien \`<a href>\`. Sans JavaScript de l'application, il fonctionne.
- Avant que le navigateur suive ce lien, le composant émet \`ads-navigate\`. Annulé avec \`preventDefault()\`, le lien n'est
  pas suivi : l'application route elle-même.
- \`detail.href\` est l'adresse telle que l'application l'a écrite (\`/devis/3\`), celle qu'attend un routeur.
- L'événement remonte : un seul écouteur suffit pour toute une navigation. Comme les autres événements \`ads-\`, il ne
  sort pas du composant de l'application qui contiendrait cette navigation : elle l'y écoute.
- Rien n'est émis quand le lien s'ouvre ailleurs : clic avec Cmd, Ctrl, Maj ou Alt, clic du milieu, \`target\` vers un
  autre onglet ou une page parente (\`_parent\`, \`_top\`). Ces gestes gardent le comportement du navigateur, même si
  l'application route elle-même.
- Un lien vers un autre onglet porte toujours \`rel="noopener noreferrer"\`, ajouté à celui de l'application.

\`\`\`js
document.querySelector("ads-breadcrumb").addEventListener("ads-navigate", (event) => {
	if (!event.detail.href.startsWith("/")) return;
	event.preventDefault();
	router.push(event.detail.href);
});
\`\`\`

## Conséquences

- L'application choisit les liens qu'elle route : une adresse externe, \`mailto:\` ou \`#\` émet aussi \`ads-navigate\`.
- Un lien ajouté directement par l'application, dans \`ads-footer\` par exemple, n'émet rien : elle l'écoute elle-même.
- L'application vérifie les adresses venues d'un utilisateur : comme un \`<a>\`, le composant suit un lien \`javascript:\`.
`})))()}var D;function O(){return(O=e((()=>{D=`# ADR-010 : Tableaux sur petit écran

## Contexte

Un tableau de données ne tient pas sur un téléphone. Trois réponses existent : transformer chaque ligne en carte, cacher
des colonnes, ou laisser le tableau défiler. Les deux premières cassent ce à quoi sert un tableau, comparer une colonne
de haut en bas, et la première change les rôles annoncés à un lecteur d'écran.

## Décision

- Une liste d'abord : pour parcourir des éléments, surtout sur téléphone, l'application prend \`ads-list\`.
- \`ads-table\` est réservé aux données comparées par colonne.
- Trop large, le tableau garde ses colonnes et défile dans son cadre ; la page ne défile pas. WCAG 1.4.10 l'admet pour
  un tableau de données.
- Le cadre ne prend le focus que s'il défile : les flèches le font alors défiler.
- Tri, sélection, colonnes fixes ou redimensionnables et pagination intégrée sont hors périmètre.

## Conséquences

- Une application qui veut des cartes sur téléphone et un tableau sur ordinateur choisit elle-même le composant affiché.
- Les en-têtes ne restent pas visibles quand le tableau défile.
`})))()}var k;function A(){return(A=e((()=>{k=`# ADR-011 : Dates, heures et durées échangées avec l'application

## Contexte

Une échéance « le 31 octobre » est le même jour à Paris et à New York. Lue comme un instant, elle devient le 30 octobre
à l'ouest de Greenwich : c'est ce que fait JavaScript avec \`new Date("2026-10-31")\`, et Web Awesome avec lui.

## Décision

| Valeur        | Format                                      | Fuseau horaire                             |
| ------------- | ------------------------------------------- | ------------------------------------------ |
| Jour          | \`2026-10-31\`                                | Aucun : le même jour partout               |
| Jour et heure | \`2026-10-31T14:30\`                          | Aucun : l'heure du lieu dont parle la page |
| Heure         | \`14:30\`                                     | Aucun                                      |
| Instant       | \`2026-10-31T13:30:00Z\`, ou avec \`+01:00\`    | Le sien ; affiché dans \`time-zone\`         |
| Période       | \`2026-10-12/2026-10-15\`, avec ou sans heure | Aucun                                      |
| Durée         | ISO 8601 : \`P2DT3H30M\`                      | Sans objet                                 |

- Les champs de saisie donnent un jour, un jour et une heure, une heure, une période ou une durée, jamais un instant.
- Sans \`time-zone\`, un instant s'affiche dans le fuseau de l'appareil.
- Une heure absente reste absente. Elle ne devient jamais minuit.
- Une période peut n'avoir une heure que d'un côté. Sans heure des deux côtés, elle se compte en jours entiers, le
  dernier inclus : du 12 au 15 octobre, 4 jours. Avec une heure au début et à la fin, elle est exacte.
- Entre deux dates, la durée se compte en années, mois et jours du calendrier : du 12 octobre au 15 novembre, 1 mois et
  4 jours.
- Une durée donnée ne change pas d'unité : \`PT90M\` reste 90 minutes. Seules les semaines se lisent en jours : \`P2W\` vaut
  \`P14D\`.
- Une durée est faite de nombres entiers, sans signe moins ni décimale.
- Une valeur illisible n'affiche rien, et la console dit pourquoi. Une valeur vide n'affiche rien non plus, sans
  avertissement.
- \`ads-format-date\` est écrit en Lit seul : \`wa-format-date\` donne toujours un instant aux machines (\`<time datetime>\`),
  même pour un jour.

## Conséquences

- L'application convertit elle-même un jour en instant, quand elle en a besoin, avec le fuseau du lieu concerné.
- Une date JavaScript se passe en instant, avec \`date.toISOString()\`.
- Les calculs de jours se font sans heure ni fuseau : un changement d'heure n'ajoute ni ne retire un jour.
`})))()}function j(e){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(a,{title:`Documentation/Décisions (ADR)`}),`
`,P.map(({path:e,markdown:t})=>(0,N.jsx)(n,{children:t},e))]})}function M(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,N.jsx)(n,{...e,children:(0,N.jsx)(j,{...e})}):j(e)}var N,P;function F(){return(F=e((()=>{u(),f(),m(),g(),v(),b(),S(),w(),E(),O(),A(),N=r(),i(),o(),c(),P=Object.entries(Object.assign({"../../docs/adr/001-claude-md.md":l,"../../docs/adr/002-lit-web-awesome-jetons.md":d,"../../docs/adr/003-catalogue.md":p,"../../docs/adr/004-distribution-et-versions.md":h,"../../docs/adr/005-fusion-en-squash.md":_,"../../docs/adr/006-theme-web-awesome.md":y,"../../docs/adr/007-edition-web-awesome.md":x,"../../docs/adr/008-contrat-des-champs.md":C,"../../docs/adr/009-navigation-et-routeur.md":T,"../../docs/adr/010-tableaux-sur-petit-ecran.md":D,"../../docs/adr/011-dates-et-durees.md":k})).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>({path:e,markdown:s(t,`docs/adr`)}))})))()}F();export{P as decisions,M as default};