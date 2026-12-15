# ADR-002 : Lit sur Web Awesome, valeurs issues d'aucoin-design-tokens

## Contexte

Le design system doit servir n'importe quel framework, ou aucun. Les valeurs visuelles d'Aucoin (couleurs, typographie,
espacements, personnages) existent déjà dans `laucoin/aucoin-design-tokens`. Web Awesome fournit des web components
accessibles et thémables par des variables CSS `--wa-*`.

## Décision

Chaque composant est un web component `ads-<nom>` écrit avec Lit. Il s'appuie sur l'élément Web Awesome le plus proche
quand il existe, et n'est un élément Lit à part entière que lorsque Web Awesome n'a rien d'approchant. Toutes les
valeurs visuelles viennent de `@laucoin/aucoin-design-tokens`, publié sur GitHub Packages et épinglé en version exacte ;
aucune n'est écrite dans un composant.

## Conséquences

- Les jetons doivent être publiés sur GitHub Packages avant le premier composant
  ([aucoin-design-tokens#15](https://github.com/laucoin/aucoin-design-tokens/issues/15)).
- Une montée de Lit, de Web Awesome ou des jetons est une PR dédiée, qui revérifie chaque composant.
- Les jetons alimentent les variables `--wa-*` par un fichier de thème unique ([ADR-006](006-theme-web-awesome.md)).
