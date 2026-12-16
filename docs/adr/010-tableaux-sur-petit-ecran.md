# ADR-010 : Tableaux sur petit écran

## Contexte

Un tableau de données ne tient pas sur un téléphone. Trois réponses existent : transformer chaque ligne en carte, cacher
des colonnes, ou laisser le tableau défiler. Les deux premières cassent ce à quoi sert un tableau, comparer une colonne
de haut en bas, et la première change les rôles annoncés à un lecteur d'écran.

## Décision

- Une liste d'abord : pour parcourir des éléments, surtout sur téléphone, l'application prend `ads-list`.
- `ads-table` est réservé aux données comparées par colonne.
- Trop large, le tableau garde ses colonnes et défile dans son cadre ; la page ne défile pas. WCAG 1.4.10 l'admet pour
  un tableau de données.
- Le cadre ne prend le focus que s'il défile : les flèches le font alors défiler.
- Tri, sélection, colonnes fixes ou redimensionnables et pagination intégrée sont hors périmètre.

## Conséquences

- Une application qui veut des cartes sur téléphone et un tableau sur ordinateur choisit elle-même le composant affiché.
- Les en-têtes ne restent pas visibles quand le tableau défile.
