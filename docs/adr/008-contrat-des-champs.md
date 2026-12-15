# ADR-008 : Contrat commun des champs de formulaire

## Contexte

Champ de texte, nombre, case, liste : un utilisateur attend de tous la même chose. Un libellé, une aide, une erreur au
même endroit, au même moment, dans la même langue. Web Awesome fournit des champs qui s'associent à leur formulaire,
mais laisse l'erreur au navigateur : une bulle passagère, dans la langue du navigateur et non dans celle de la page.

## Décision

Chaque champ `ads-*` hérite du champ Web Awesome et reçoit le contrat commun de `src/form-field.ts` :

- **Libellé et aide** : `label` et `hint`, en attribut ou en slot. Sans libellé, un avertissement s'affiche dans la
  console. `without-label` le masque à l'écran, un lecteur d'écran le lit toujours.
- **Erreur** : un seul message, sous le champ, avec une icône et une bordure épaisse. Celui de l'application (`error`)
  passe avant celui de la validation. Il est relié au champ et annoncé.
- **Moment** : une erreur de validation ne s'affiche qu'après une modification suivie de la sortie du champ, ou à
  l'envoi du formulaire. Elle disparaît dès que la valeur est correcte.
- **Envoi** : un champ invalide bloque l'envoi, et le premier champ invalide prend le focus. La bulle du navigateur ne
  s'affiche pas. `error` ne bloque rien : une erreur du serveur empêcherait sinon tout nouvel envoi.
  `setCustomValidity()` bloque.
- **Langue** : les messages de validation sont ceux du design system, en français et en anglais.
- **Remise à zéro** : le champ reprend sa valeur de départ et son erreur de validation disparaît. `error` reste, il
  appartient à l'application.
- **Événements** : `input`, `change`, `focus`, `blur` et `invalid`, comme un champ natif, sans préfixe `ads-`.

Web Awesome n'associe pas son groupe de cases au formulaire : `ads-checkbox-group` ajoute lui-même cette association,
pour respecter le même contrat.

`ads-field-error` affiche ce message. L'application l'utilise aussi seul, pour une règle qui lie plusieurs champs.

## Conséquences

- Un formulaire natif suffit : aucun JavaScript pour vérifier, envoyer et remettre à zéro.
- `form.checkValidity()` affiche les erreurs et place le focus, comme `form.reportValidity()` : un champ ne peut pas
  distinguer les deux. `checkValidity()` appelé sur le champ lui-même n'affiche rien.
- La touche Entrée envoie le formulaire par son bouton d'envoi. Sans bouton, elle ne fait rien, là où un formulaire
  natif d'un seul champ s'enverrait.
- Un mot de passe saisi n'est pas rétabli par le bouton Précédent du navigateur, les autres valeurs le sont.
- Le contrat remplace des membres internes de Web Awesome (`setValidity`, `localize`, `hasInteracted`) : les tests de
  `ads-input` les couvrent, à relire à chaque montée de version.
- Les champs natifs d'un même formulaire gardent la bulle du navigateur.
