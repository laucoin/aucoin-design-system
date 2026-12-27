import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,N as n,a as r,c as i,o as a,x as o}from"./blocks-dAi75IMm.js";import{n as s,t as c}from"./github-links-Bh34lSt8.js";var l;function u(){return(u=e((()=>{l=`# Aucoin Design System

[![Lit](https://img.shields.io/badge/Lit-324FFF?logo=lit&logoColor=white)](https://lit.dev)
[![Web Awesome](https://img.shields.io/badge/Web_Awesome-F36D00)](https://webawesome.com)

## Ce dépôt 📖

Design system d'Aucoin : des web components préfixés \`ads-\`, écrits avec [Lit](https://lit.dev) sur
[Web Awesome](https://webawesome.com), utilisables avec n'importe quel framework ou sans framework. Toutes les valeurs
visuelles viennent d'[aucoin-design-tokens](https://github.com/laucoin/aucoin-design-tokens)
([ADR-002](docs/adr/002-lit-web-awesome-jetons.md)).

Le catalogue cible est décrit dans l'[ADR-003](docs/adr/003-catalogue.md) et livré epic par epic. Les composants déjà
livrés sont dans la section « Composants » de [Storybook](https://laucoin.github.io/aucoin-design-system/).

| Dossier     | Contenu                                            |
| ----------- | -------------------------------------------------- |
| \`docs/adr/\` | [Décisions d'architecture](docs/adr/README.md)     |
| \`.claude/\`  | Agents, grille de relecture et permissions de l'IA |
| \`.github/\`  | Gabarits d'issues et de PR, CI, Dependabot         |

Instructions pour les agents IA, en anglais : [CLAUDE.md](CLAUDE.md). Elles s'appuient en partie sur la configuration
globale de [Ponos](https://github.com/laucoin/Ponos), dépôt privé : format de réponse, rédaction des issues et des ADR,
livraison, relecture. Ce dépôt ne garde que ce qui lui est propre.

## Comment l'utiliser ? ⚙️

> **Note :** le package \`@laucoin/aucoin-design-system\` est publié sur GitHub Packages quand le propriétaire lance le
> workflow « Release » à la main ; GitHub Packages en garde les 5 dernières versions
> ([ADR-004](docs/adr/004-distribution-et-versions.md)). Les notes de version sont dans [CHANGELOG.md](CHANGELOG.md).

### Utiliser le package

Ce qu'il exporte, à importer un par un :

| Import                                               | Contenu                                                           |
| ---------------------------------------------------- | ----------------------------------------------------------------- |
| \`@laucoin/aucoin-design-system\`                      | Tous les composants, et \`setIconBasePath\`                         |
| \`@laucoin/aucoin-design-system/<nom>.js\`             | Un composant seul                                                 |
| \`@laucoin/aucoin-design-system/theme/theme.css\`      | Thème, avec \`light.css\` et \`dark.css\` ; CSS pur, sans JavaScript  |
| \`@laucoin/aucoin-design-system/icons/*\`              | SVG \`solid\` et \`regular\` de Font Awesome Free, à servir par l'app |
| \`@laucoin/aucoin-design-system/i18n\`                 | \`registerTranslation\`, type \`AdsTranslation\`                      |
| \`@laucoin/aucoin-design-system/jsx\`, \`…/vue\`         | Types des \`ads-*\` pour React et Vue, sans code à l'exécution      |
| \`@laucoin/aucoin-design-system/custom-elements.json\` | Manifest des composants                                           |

Web Awesome est une dépendance pair, épinglée : l'application l'installe à la même version. La couleur du logiciel se
choisit avec \`data-brand\` (\`teal\` par défaut, \`blue\`, \`indigo\`, \`terracotta\`), le mode avec \`data-theme="dark"\`, la
langue avec \`lang\` sur \`<html>\` ; les pages Thème, Icônes et Langue de Storybook détaillent chaque réglage. La page Logo
dit où et comment afficher le logo Aucoin.

Un premier écran, une fois le package installé et les icônes servies sous \`/icons\` (page Icônes de Storybook) :

\`\`\`js
import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import "@laucoin/aucoin-design-system/theme/theme.css";
import "@laucoin/aucoin-design-system/theme/light.css";
import "@laucoin/aucoin-design-system/theme/dark.css";
import "@laucoin/aucoin-design-system/button.js";
import "@laucoin/aucoin-design-system/icon.js";
\`\`\`

\`\`\`html
<form>
	<input name="nom" required />
	<ads-button type="submit" variant="brand">
		<ads-icon slot="start" name="floppy-disk"></ads-icon>
		Enregistrer
	</ads-button>
</form>
\`\`\`

#### Isoler une page embarquée

\`ads-zoomable-frame\` montre une page que l'application ne contrôle pas. Par défaut, cette page n'exécute aucun script et
ne lit rien de l'application. Chaque droit s'ouvre un par un, avec \`sandbox\` :

\`\`\`html
<ads-zoomable-frame src="https://exemple.fr/plan" label="Plan du chantier" sandbox="allow-scripts"></ads-zoomable-frame>
<a href="https://exemple.fr/plan">Ouvrir le plan</a>
\`\`\`

- N'ouvrir jamais \`allow-scripts\` et \`allow-same-origin\` ensemble pour \`srcdoc\`, une adresse \`blob:\` ou une page du même
  site : la page embarquée aurait tous les droits de l'application, et pourrait retirer son isolation.
- Avec \`allow-scripts\`, ne mettre aucun jeton dans l'adresse de l'application : une page donnée par \`srcdoc\` la lit.
- Ajouter un lien vers la page : certains sites refusent d'être embarqués, et le navigateur ne le signale pas.
- Donner un lien vers un PDF plutôt que son aperçu : le navigateur ne l'affiche pas dans un cadre isolé.

### Prévenir l'utilisateur

| Besoin                                                | Composant     | Exemple                                |
| ----------------------------------------------------- | ------------- | -------------------------------------- |
| Message qui reste dans la page, là où il s'applique   | \`ads-callout\` | Erreur à corriger, risque avant d'agir |
| Résultat d'une action, que l'utilisateur peut ignorer | \`ads-toast\`   | Devis envoyé                           |
| Réponse indispensable avant de continuer              | \`ads-dialog\`  | Confirmer une suppression              |

### Construire un formulaire

Les champs se placent dans un \`<form>\` natif : il les vérifie, les envoie et les remet à zéro sans JavaScript.

\`\`\`html
<form action="/devis" method="post">
	<p>Les champs marqués d'un astérisque (*) sont obligatoires.</p>
	<ads-input label="Nom" name="nom" autocomplete="name" required></ads-input>
	<ads-input label="E-mail" name="email" type="email" autocomplete="email" required></ads-input>
	<ads-select label="Métier" name="metier" with-search required>
		<ads-option value="charpente">Charpente</ads-option>
		<ads-option value="plomberie">Plomberie</ads-option>
	</ads-select>
	<ads-number-input label="Nombre de pièces" name="pieces" min="1" value="1"></ads-number-input>
	<ads-radio-group label="Type de travaux" name="travaux" required>
		<ads-radio value="neuf">Neuf</ads-radio>
		<ads-radio value="renovation">Rénovation</ads-radio>
	</ads-radio-group>
	<ads-textarea label="Votre projet" name="projet" maxlength="500"></ads-textarea>
	<ads-checkbox name="conditions" required>J'accepte les conditions d'utilisation</ads-checkbox>
	<button>Demander un devis</button>
</form>
\`\`\`

Un refus du serveur s'affiche avec \`error\`, que l'application retire quand la valeur change :

\`\`\`js
const email = document.querySelector("ads-input[name=email]");
email.error = "Cette adresse a déjà un devis en cours";
email.addEventListener("input", () => (email.error = ""), { once: true });
\`\`\`

#### Joindre des fichiers

\`ads-file-upload\` envoie ses fichiers avec le formulaire, qui porte alors \`enctype="multipart/form-data"\` :

\`\`\`html
<form action="/chantiers" method="post" enctype="multipart/form-data">
	<ads-file-upload
		label="Plans"
		name="plans"
		hint="PDF ou images, 5 Mo au plus"
		accept=".pdf, image/*"
		max-size="5242880"
		max-files="3"
		multiple
	></ads-file-upload>
	<button>Envoyer</button>
</form>
\`\`\`

Le contrôle fait dans le navigateur aide l'utilisateur, il ne protège pas le serveur :

- le type vient du nom du fichier : un programme renommé en \`.pdf\` passe ;
- une requête peut partir sans cette page, avec d'autres types, tailles et nombres ;
- un nom de fichier est un texte choisi par l'utilisateur : ne jamais en faire un chemin.

Le serveur contrôle donc lui aussi le contenu, la taille et le nombre, et choisit le nom sous lequel il range le
fichier.

Les règles communes à tous les champs sont dans l'[ADR-008](docs/adr/008-contrat-des-champs.md).

### Assembler une page

Squelette d'une page complète, avec ses repères pour un lecteur d'écran :

<body>
	<header>
		<button id="menu-button" aria-expanded="false">Menu</button>
		<ads-navbar>
			<a slot="brand" href="/">Atelier</a>
			<ads-nav-item href="/devis" current>Devis</ads-nav-item>
			<ads-nav-item href="/clients">Clients</ads-nav-item>
		</ads-navbar>
	</header>
	<div class="layout">
		<ads-sidebar id="menu" label="Devis">
			<ads-nav-item href="/devis/en-cours" current>En cours</ads-nav-item>
			<ads-nav-item href="/devis/signes">Signés</ads-nav-item>
		</ads-sidebar>
		<main>
			<ads-page-title title="Devis en cours"></ads-page-title>
			<!-- contenu de la page -->
		</main>
	</div>
	<ads-footer>
		<a href="/contact">Contact</a>
		<a slot="legal" href="/mentions-legales">Mentions légales</a>
	</ads-footer>
</body>

\`\`\`\`css
.layout {
	display: flex;
}

main {
	flex: 1;
	min-inline-size: 0;
	padding: var(--wa-space-m);
}

@media (width >= 768px) {
	#menu-button {
		display: none;
	}
}

const menu = document.querySelector("#menu");
const menuButton = document.querySelector("#menu-button");

menuButton.addEventListener("click", () => {
	menu.open = true;
});
menu.addEventListener("ads-show", () => menuButton.setAttribute("aria-expanded", "true"));
menu.addEventListener("ads-hide", () => menuButton.setAttribute("aria-expanded", "false"));

- \`ads-navbar\` se place dans un \`<header>\` ; \`ads-footer\` contient déjà son \`<footer>\`, à laisser hors de \`<main>\`.
- Chaque navigation a un nom différent : ici « Navigation principale », par défaut, et « Devis ».
- Sous 768 px, la largeur \`breakpoint\` par défaut, le menu latéral est masqué : un bouton de l'application l'ouvre.

### Prérequis pour contribuer

- [NVM](https://github.com/nvm-sh/nvm) pour Node (version dans [\`.nvmrc\`](.nvmrc)) et
  [pnpm](https://pnpm.io/installation)
- [GitHub CLI](https://cli.github.com) connectée, pour lire les jetons sur GitHub Packages

#### Versions supportées

| Outil | Version                     | Politique                               |
| ----- | --------------------------- | --------------------------------------- |
| Node  | Celle de [\`.nvmrc\`](.nvmrc) | LTS seulement, montée par une PR dédiée |

### Installer

1. Cloner ce dépôt avec :
   \`\`\`shell
   git clone git@github.com:laucoin/aucoin-design-system.git
\`\`\`\`

2. Se placer dans le répertoire du projet
   \`\`\`shell
   cd aucoin-design-system/
   \`\`\`
3. Donner à pnpm l'accès à GitHub Packages, une fois par poste : \`read:packages\` ajouté au jeton de \`gh\`, et la ligne
   d'authentification dans \`~/.npmrc\`, sans secret (pnpm ignore les identifiants du \`.npmrc\` d'un dépôt)
   \`\`\`shell
   gh auth refresh -h github.com -s read:packages
   grep -qs '^//npm.pkg.github.com/:_authToken=' ~/.npmrc ||
     printf '\\n%s\\n' '//npm.pkg.github.com/:_authToken=\${NODE_AUTH_TOKEN}' >> ~/.npmrc
   \`\`\`
4. Installer Node et les dépendances, avec le jeton de \`gh\` passé le temps de la commande
   \`\`\`shell
   nvm install && npm install --global pnpm && NODE_AUTH_TOKEN=$(gh auth token) pnpm install
   \`\`\`
   Une erreur 401 sur \`npm.pkg.github.com\` : l'étape 3 n'a pas été faite, ou le jeton de \`gh\` n'a pas \`read:packages\`.
5. Activer les hooks git : message de commit en Conventional Commits, fichiers indexés formatés, confirmation avant un
   push sur \`main\`, un push forcé ou une suppression de branche ou de tag
   \`\`\`shell
   git config core.hooksPath .githooks
   \`\`\`

### Vérifier

| Commande             | Vérifie                                                                                                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| \`pnpm format\`        | Formate tous les fichiers avec Prettier                                                                                                                                  |
| \`pnpm typecheck\`     | Types TypeScript, en mode strict                                                                                                                                         |
| \`pnpm lint\`          | ESLint : typescript-eslint strict, règles Lit et web components                                                                                                          |
| \`pnpm check-theme\`   | Chaque \`--wa-*\` du thème lit un jeton et existe dans Web Awesome ; contraste par couleur et par mode ; dessins des personnages à jour (sinon \`pnpm generate-characters\`) |
| \`pnpm build\`         | Construit le package dans \`dist/\` : modules et types, thème, icônes, types JSX et Vue                                                                                    |
| \`pnpm check-package\` | Après \`pnpm build\` : publint, puis chaque entrée JS importée dans Node, sans DOM                                                                                         |
| \`pnpm check-size\`    | Après \`pnpm build\` : taille gzip de chaque entrée face à son budget, dans \`size-budget.json\`                                                                             |
| \`pnpm test\`          | Vitest dans Chromium : tests des modules, et chaque story Storybook contrôlée par axe                                                                                    |
| \`pnpm test:firefox\`  | Chaque story Storybook dans Firefox, contrôlée par axe ; une fois avant : \`pnpm exec playwright install firefox\`                                                         |

La CI lance \`pnpm format:check\`, \`pnpm typecheck\`, \`pnpm lint\`, \`pnpm check-theme\`, \`pnpm build\`, \`pnpm check-package\`,
\`pnpm check-size\`, \`pnpm test\`, \`pnpm test:firefox\` et \`pnpm build-storybook\` sur chaque PR ; une erreur bloque la
fusion.

### Storybook

En ligne sur [GitHub Pages](https://laucoin.github.io/aucoin-design-system/) : \`main\` à la racine, les 5 dernières
versions sous \`/X.Y.Z/\` ([liste](https://laucoin.github.io/aucoin-design-system/versions/)), et une preview par pull
request sous \`/pr-preview/pr-N/\`, dont le lien est commenté sur la PR.

Une version en ligne n'est plus reconstruite. Pour la refaire, supprimer son dossier de la branche \`gh-pages\`, puis
relancer le workflow « Pages ».

| Commande                   | Fait                                                                                                                                                                  |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`pnpm storybook\`           | Régénère le manifest et lance Storybook sur http://localhost:6006                                                                                                     |
| \`pnpm build-storybook\`     | Régénère le manifest et construit Storybook dans \`storybook-static/\`                                                                                                  |
| \`./scripts/build-pages.sh\` | Construit le site Pages dans \`site/\` : \`main\`, les 5 derniers tags (repris de \`gh-pages\`, sinon construits dans un worktree, \`NODE_AUTH_TOKEN\` requis) et \`versions/\` |

## Contribuer 💻

La branche \`main\` contient la dernière version du design system. Chaque version publiée porte un tag \`X.Y.Z\`, sans
préfixe, posé par [semantic-release](https://semantic-release.gitbook.io) à partir des titres des PR fusionnées.

> **Attention :** tout développement doit être fait sur une branche séparée : chaque changement atteint \`main\` via une
> pull request, fusionnée en squash : son titre devient le commit qui décide de la version.

| Élément | Nommage                                                                                                       | Exemple                      |
| ------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Branche | \`<pseudo>/<type>/<n° issue>\`, \`ai/…\` pour l'IA                                                                | \`laucoin/feat/4\`             |
| Commit  | [Conventional Commits](https://www.conventionalcommits.org/) + n° d'issue                                     | \`feat(#4): ajoute le bouton\` |
| PR      | Vers \`main\`, ou la branche de la story précédente ; titrée comme un commit, avec le niveau de version attendu | \`feat(#4): ajoute le bouton\` |
| Version | Tag [semver](https://semver.org/lang/fr/) \`X.Y.Z\` posé par la CI                                              | \`1.2.0\`                      |

| Changement                                                                   | Titre de PR                                                  | Version   |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------ | --------- |
| Composant, attribut, événement, slot, part ou variable CSS retiré ou renommé | \`feat!\`, \`fix!\` + paragraphe \`BREAKING CHANGE:\` en fin de PR | Majeure   |
| Composant ou option ajouté                                                   | \`feat\`                                                       | Mineure   |
| Comportement ou rendu corrigé, performance, retour arrière                   | \`fix\`, \`perf\`, \`revert\`                                      | Correctif |
| Outillage, doc, CI, tests, refactorisation, style                            | \`build\`, \`chore\`, \`ci\`, \`docs\`, \`refactor\`, \`style\`, \`test\`  | Aucune    |

- Issues et pull requests suivent les gabarits de [\`.github/\`](.github).

## Contributeurs 🧑‍💻

<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://doc.laucoin.fr/resume"><img src="https://avatars.githubusercontent.com/u/31480129?v=4&s=100" width="100px;" alt="Luc AUCOIN"/><br /><sub><b>Luc AUCOIN</b></sub></a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://claude.ai"><img src="https://github.com/anthropics.png" width="100px;" alt="Claude"/><br /><sub><b>Claude</b></sub></a><br />un ami fidèle</td>
    </tr>
  </tbody>
</table>
`})))()}function d(e){return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(a,{title:`Documentation/README`}),`
`,(0,p.jsx)(r,{children:s(l,``)})]})}function f(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=o(),t(),i(),u(),c()})))()}m();export{f as default};