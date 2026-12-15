# ADR-007 : Édition gratuite de Web Awesome, épinglée en version exacte

## Contexte

Web Awesome existe en édition gratuite, `@awesome.me/webawesome` sur npm, et en édition Pro, servie par un kit lié à un
compte payant. Le thème ([ADR-006](006-theme-web-awesome.md)) dépend des variables `--wa-*` de la version installée.

## Décision

Le design system s'appuie sur l'édition gratuite, `@awesome.me/webawesome`, épinglée en version exacte comme Lit et les
jetons. Ses icônes sont celles de Font Awesome Free, servies par l'application ([ADR-003](003-catalogue.md)).

## Conséquences

- Aucun kit ni compte Font Awesome n'est demandé au consommateur, et aucun élément Pro n'est utilisé.
- Chaque montée de Web Awesome est une PR dédiée, venue de Dependabot, qui revérifie le thème et chaque composant.
