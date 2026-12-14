# ADR-005 : Fusion des PR en squash

Remplace la fusion sans squash de l'[ADR-004](004-distribution-et-versions.md).

## Contexte

semantic-release calcule la version depuis les commits de `main`. Une PR compte jusqu'à 5 commits de tâche, dont les
types ne disent pas, à eux seuls, ce que la PR change pour un consommateur. Le titre de la PR, lui, suit déjà le format
d'un commit et porte le niveau de version annoncé.

## Décision

Les PR sont fusionnées en squash. Le dépôt n'autorise que ce mode, avec le titre de la PR comme titre du commit
(`PR_TITLE`) et la description de la PR comme message (`PR_BODY`). Le type du titre décide de la version.

## Conséquences

- Un changement cassant porte `!` dans le titre, et un paragraphe `BREAKING CHANGE:` en dernier dans la description :
  tout ce qui suit ce paragraphe finit dans les notes de version.
- semantic-release utilise le preset `conventionalcommits`, qui reconnaît `!` dans le titre.
- Changer le réglage de fusion du dépôt casse la détection des changements cassants.
