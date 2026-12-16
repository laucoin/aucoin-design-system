# ADR-011 : Dates, heures et durées échangées avec l'application

## Contexte

Une échéance « le 31 octobre » est le même jour à Paris et à New York. Lue comme un instant, elle devient le 30 octobre
à l'ouest de Greenwich : c'est ce que fait JavaScript avec `new Date("2026-10-31")`, et Web Awesome avec lui.

## Décision

| Valeur        | Format                                      | Fuseau horaire                             |
| ------------- | ------------------------------------------- | ------------------------------------------ |
| Jour          | `2026-10-31`                                | Aucun : le même jour partout               |
| Jour et heure | `2026-10-31T14:30`                          | Aucun : l'heure du lieu dont parle la page |
| Heure         | `14:30`                                     | Aucun                                      |
| Instant       | `2026-10-31T13:30:00Z`, ou avec `+01:00`    | Le sien ; affiché dans `time-zone`         |
| Période       | `2026-10-12/2026-10-15`, avec ou sans heure | Aucun                                      |
| Durée         | ISO 8601 : `P2DT3H30M`                      | Sans objet                                 |

- Les champs de saisie donnent un jour, un jour et une heure, une heure, une période ou une durée, jamais un instant.
- Sans `time-zone`, un instant s'affiche dans le fuseau de l'appareil.
- Une heure absente reste absente. Elle ne devient jamais minuit.
- Une période peut n'avoir une heure que d'un côté. Sans heure des deux côtés, elle se compte en jours entiers, le
  dernier inclus : du 12 au 15 octobre, 4 jours. Avec une heure au début et à la fin, elle est exacte.
- Entre deux dates, la durée se compte en années, mois et jours du calendrier : du 12 octobre au 15 novembre, 1 mois et
  4 jours.
- Une durée donnée ne change pas d'unité : `PT90M` reste 90 minutes. Seules les semaines se lisent en jours : `P2W` vaut
  `P14D`.
- Une durée est faite de nombres entiers, sans signe moins ni décimale.
- Une valeur illisible n'affiche rien, et la console dit pourquoi. Une valeur vide n'affiche rien non plus, sans
  avertissement.
- `ads-format-date` est écrit en Lit seul : `wa-format-date` donne toujours un instant aux machines (`<time datetime>`),
  même pour un jour.

## Conséquences

- L'application convertit elle-même un jour en instant, quand elle en a besoin, avec le fuseau du lieu concerné.
- Une date JavaScript se passe en instant, avec `date.toISOString()`.
- Les calculs de jours se font sans heure ni fuseau : un changement d'heure n'ajoute ni ne retire un jour.
