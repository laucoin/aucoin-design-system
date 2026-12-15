import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,a as n,b as r,j as i,o as a,s as o}from"./blocks-DfzFR-nF.js";import{n as s,t as c}from"./github-links-Bh34lSt8.js";var l;function u(){return(u=e((()=>{l=`# Aucoin Design System

[![Lit](https://img.shields.io/badge/Lit-324FFF?logo=lit&logoColor=white)](https://lit.dev)
[![Web Awesome](https://img.shields.io/badge/Web_Awesome-F36D00)](https://webawesome.com)

## Ce dépôt 📖

Design system d'Aucoin : des web components préfixés \`ads-\`, écrits avec [Lit](https://lit.dev) sur
[Web Awesome](https://webawesome.com), utilisables avec n'importe quel framework ou sans framework. Toutes les valeurs
visuelles viennent d'[aucoin-design-tokens](https://github.com/laucoin/aucoin-design-tokens)
([ADR-002](docs/adr/002-lit-web-awesome-jetons.md)).

Le catalogue cible est décrit dans l'[ADR-003](docs/adr/003-catalogue.md) et livré epic par epic. Aucun composant
n'existe encore.

| Dossier     | Contenu                                            |
| ----------- | -------------------------------------------------- |
| \`docs/adr/\` | [Décisions d'architecture](docs/adr/README.md)     |
| \`.claude/\`  | Agents, grille de relecture et permissions de l'IA |
| \`.github/\`  | Gabarits d'issues et de PR, CI, Dependabot         |

Instructions pour les agents IA, en anglais : [CLAUDE.md](CLAUDE.md). Elles s'appuient en partie sur la configuration
globale de [Ponos](https://github.com/laucoin/Ponos), dépôt privé : format de réponse, rédaction des issues et des ADR,
livraison, relecture. Ce dépôt ne garde que ce qui lui est propre.

## Comment l'utiliser ? ⚙️

> **Note :** le package \`@laucoin/aucoin-design-system\` sera publié sur GitHub Packages, et sa documentation Storybook
> sur GitHub Pages, dès le premier composant ([ADR-004](docs/adr/004-distribution-et-versions.md)).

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
   \`\`\`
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

| Commande         | Vérifie                                                         |
| ---------------- | --------------------------------------------------------------- |
| \`pnpm format\`    | Formate tous les fichiers avec Prettier                         |
| \`pnpm typecheck\` | Types TypeScript, en mode strict                                |
| \`pnpm lint\`      | ESLint : typescript-eslint strict, règles Lit et web components |

La CI lance \`pnpm format:check\`, \`pnpm typecheck\`, \`pnpm lint\` et \`pnpm build-storybook\` sur chaque PR ; une erreur
bloque la fusion.

### Storybook

En ligne sur [GitHub Pages](https://laucoin.github.io/aucoin-design-system/) : \`main\` à la racine, les 5 dernières
versions sous \`/X.Y.Z/\` ([liste](https://laucoin.github.io/aucoin-design-system/versions/)), et une preview par pull
request sous \`/pr-preview/pr-N/\`, dont le lien est commenté sur la PR.

| Commande                   | Fait                                                                                                                                     |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| \`pnpm storybook\`           | Régénère le manifest et lance Storybook sur http://localhost:6006                                                                        |
| \`pnpm build-storybook\`     | Régénère le manifest et construit Storybook dans \`storybook-static/\`                                                                     |
| \`./scripts/build-pages.sh\` | Construit le site Pages dans \`site/\` : \`main\`, les 5 derniers tags (installés dans un worktree, \`NODE_AUTH_TOKEN\` requis) et \`versions/\` |

## Contribuer 💻

La branche \`main\` contient la dernière version du design system. Chaque version publiée porte un tag \`X.Y.Z\`, sans
préfixe, posé par [semantic-release](https://semantic-release.gitbook.io) à partir des titres des PR fusionnées.

> **Attention :** tout développement doit être fait sur une branche séparée : chaque changement atteint \`main\` via une
> pull request, fusionnée en squash : son titre devient le commit qui décide de la version.

| Élément | Nommage                                                                   | Exemple                      |
| ------- | ------------------------------------------------------------------------- | ---------------------------- |
| Branche | \`<pseudo>/<type>/<n° issue>\`, \`claude/…\` pour l'IA                        | \`laucoin/feat/4\`             |
| Commit  | [Conventional Commits](https://www.conventionalcommits.org/) + n° d'issue | \`feat(#4): ajoute le bouton\` |
| PR      | Vers \`main\`, titrée comme un commit, avec le niveau de version attendu    | \`feat(#4): ajoute le bouton\` |
| Version | Tag [semver](https://semver.org/lang/fr/) \`X.Y.Z\` posé par la CI          | \`1.2.0\`                      |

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
`,(0,p.jsx)(n,{children:s(l,``)})]})}function f(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,p.jsx)(n,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=r(),i(),o(),u(),c()})))()}m();export{f as default};