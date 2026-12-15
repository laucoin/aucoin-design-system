# ADR-009 : Liens et routeur de l'application

## Contexte

Une application d'une seule page change de vue sans recharger la page : son routeur doit intercepter le clic sur un
lien. Les composants de navigation (`ads-breadcrumb-item`, `ads-nav-item`) contiennent leur propre lien, que
l'application ne voit pas, et le design system ne connaît aucun routeur (ADR-004).

## Décision

- Un composant de navigation contient toujours un vrai lien `<a href>`. Sans JavaScript de l'application, il fonctionne.
- Avant que le navigateur suive ce lien, le composant émet `ads-navigate`. Annulé avec `preventDefault()`, le lien n'est
  pas suivi : l'application route elle-même.
- `detail.href` est l'adresse telle que l'application l'a écrite (`/devis/3`), celle qu'attend un routeur.
- L'événement remonte : un seul écouteur suffit pour toute une navigation. Comme les autres événements `ads-`, il ne
  sort pas du composant de l'application qui contiendrait cette navigation : elle l'y écoute.
- Rien n'est émis quand le lien s'ouvre ailleurs : clic avec Cmd, Ctrl, Maj ou Alt, clic du milieu, `target` vers un
  autre onglet ou une page parente (`_parent`, `_top`). Ces gestes gardent le comportement du navigateur, même si
  l'application route elle-même.
- Un lien vers un autre onglet porte toujours `rel="noopener noreferrer"`, ajouté à celui de l'application.

```js
document.querySelector("ads-breadcrumb").addEventListener("ads-navigate", (event) => {
	if (!event.detail.href.startsWith("/")) return;
	event.preventDefault();
	router.push(event.detail.href);
});
```

## Conséquences

- L'application choisit les liens qu'elle route : une adresse externe, `mailto:` ou `#` émet aussi `ads-navigate`.
- Un lien ajouté directement par l'application, dans `ads-footer` par exemple, n'émet rien : elle l'écoute elle-même.
- L'application vérifie les adresses venues d'un utilisateur : comme un `<a>`, le composant suit un lien `javascript:`.
