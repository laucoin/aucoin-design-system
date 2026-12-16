# ADR-003 : Catalogue cible des composants

## Contexte

Le design system vise un catalogue complet, livré epic par epic. Chaque composant est écrit selon les règles de ce dépôt
(`CLAUDE.md`), jamais copié d'un autre design system.

## Décision

Primitives :

`animation`, `badge`, `card`, `carousel-item`, `divider`, `footer`, `format-bytes`, `format-date`, `format-duration`,
`format-number`, `icon`, `list-item`, `progress-bar`, `qr-code`, `relative-time`, `scroller`, `skeleton`, `spinner`,
`split-panel`, `tab`, `tab-panel`, `table-cell`, `table-row`, `tile`, `tooltip`.

Composites :

`accordion`, `accordion-item`, `avatar`, `breadcrumb`, `breadcrumb-item`, `button`, `button-group`, `calendar`,
`callout`, `carousel`, `character`, `checkbox`, `checkbox-group`, `color-picker`, `comparison`, `copy-button`,
`date-time-picker`, `date-time-range-picker`, `dialog`, `drawer`, `duration-picker`, `field-error`, `file-upload`,
`icon-button`, `input`, `list`, `menu`, `menu-item`, `nav-group`, `nav-item`, `navbar`, `number-input`, `option`,
`otp-input`, `page-title`, `pagination`, `popover`, `radio`, `radio-group`, `rating`, `select`, `sidebar`, `slider`,
`stat`, `step`, `stepper`, `switch`, `tab-group`, `table`, `tag`, `tag-input`, `textarea`, `time-picker`, `timeline`,
`toast`, `toast-item`, `tree`, `tree-item`, `zoomable-frame`.

Tous portent le préfixe `ads-`. `ads-icon` affiche les pictogrammes de Font Awesome Free, embarqués et servis par
l'application, styles `solid` et `regular`, sans le jeu `brands` des logos de marques. `ads-character` affiche les
personnages Athéna, Héphaïstos, Hermès et Némésis, depuis les SVG des jetons, en clair et en sombre. Ils font leurs
gestes à leur apparition puis s'arrêtent d'eux-mêmes avant 5 secondes : au-delà, WCAG 2.2.2 demanderait un moyen de les
arrêter dans la page. Ils sont immobiles dès le départ si l'utilisateur a demandé de réduire les animations. Aucun
composant n'a de variante de bord déchiré.

## Conséquences

- Un composant hors de cette liste demande un nouvel ADR.
- L'ordre de livraison se décide epic par epic, selon les dépendances entre composants.
- Un composant de la liste que Web Awesome couvre déjà, thémé par les jetons, peut être retiré par un nouvel ADR.
