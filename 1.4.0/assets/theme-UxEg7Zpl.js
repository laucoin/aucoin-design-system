import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,N as n,c as r,o as i,x as a}from"./blocks-X3Qlt0t4.js";import{t as o}from"./button-CkiEy943.js";import{t as s}from"./callout-BXYovk7Z.js";import{t as c}from"./input-BsS_CJ1F.js";import{t as l}from"./switch-BP6ijJQA.js";function u(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(i,{title:`Documentation/Thème`}),`
`,`
`,`
`,(0,f.jsx)(t.h1,{id:`thème`,children:`Thème`}),`
`,(0,f.jsxs)(t.p,{children:[`Le thème donne à chaque élément Web Awesome, donc à chaque `,(0,f.jsx)(t.code,{children:`ads-*`}),`, l'apparence d'Aucoin, en clair et en sombre. Il est
en CSS pur : une page sans aucun composant, comme le thème Keycloak d'Aucoin, peut le charger seul.`]}),`
`,(0,f.jsx)(t.h2,{id:`charger-le-thème`,children:`Charger le thème`}),`
`,(0,f.jsx)(t.p,{children:`Dans cet ordre, une fois pour toute l'application :`}),`
`,(0,f.jsx)(t.pre,{children:(0,f.jsx)(t.code,{className:`language-js`,children:`import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import "@laucoin/aucoin-design-system/theme/theme.css";
import "@laucoin/aucoin-design-system/theme/light.css";
import "@laucoin/aucoin-design-system/theme/dark.css";
`})}),`
`,(0,f.jsxs)(t.p,{children:[(0,f.jsx)(t.code,{children:`webawesome.css`}),` apporte les valeurs que les jetons n'ont pas et les styles natifs de Web Awesome (boutons, champs) ;
`,(0,f.jsx)(t.code,{children:`themes/default.css`}),` suffit quand seuls les éléments sont utilisés. Les polices viennent des jetons, sans CDN. Les
chemins `,(0,f.jsx)(t.code,{children:`@laucoin/aucoin-design-system/theme/…`}),` arrivent avec le point d'entrée du package (#16).`]}),`
`,(0,f.jsx)(t.h2,{id:`clair-et-sombre`,children:`Clair et sombre`}),`
`,(0,f.jsxs)(t.p,{children:[`Le sombre s'applique avec `,(0,f.jsx)(t.code,{children:`data-theme="dark"`}),`, sur `,(0,f.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur : ce qui est dedans prend
les couleurs sombres, le reste de la page garde les siennes.`]}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,children:(0,f.jsx)(p,{})}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-theme":`dark`,children:(0,f.jsx)(p,{})}),`
`,(0,f.jsx)(t.h2,{id:`tailles-graisses-et-arrondis`,children:`Tailles, graisses et arrondis`}),`
`,(0,f.jsx)(t.p,{children:`Les variables de Web Awesome suivent les rôles de la charte :`}),`
`,(0,f.jsxs)(t.p,{children:[`| Variable                          | Valeur  | Rôle                                       |
| --------------------------------- | ------- | ------------------------------------------ |
| `,(0,f.jsx)(t.code,{children:`--wa-font-size-s`}),` et en dessous  | 14 px   | Texte secondaire, aide, puce               |
| `,(0,f.jsx)(t.code,{children:`--wa-font-size-m`}),`                | 15 px   | Texte courant, bouton                      |
| `,(0,f.jsx)(t.code,{children:`--wa-font-size-l`}),`                | 17 px   | Titre de section                           |
| `,(0,f.jsx)(t.code,{children:`--wa-font-size-xl`}),`               | 22 px   | Titre de fenêtre                           |
| `,(0,f.jsx)(t.code,{children:`--wa-font-size-2xl`}),`              | 30 px   | Titre de page                              |
| `,(0,f.jsx)(t.code,{children:`--wa-font-size-3xl`}),` et au-dessus | 34 px   | Grand titre, chiffre clé                   |
| `,(0,f.jsx)(t.code,{children:`--wa-font-weight-semibold`}),`       | 500     | Bouton, libellé, puce                      |
| `,(0,f.jsx)(t.code,{children:`--wa-font-weight-bold`}),`           | 600     | Texte fort, titre de section ou de fenêtre |
| `,(0,f.jsx)(t.code,{children:`--wa-font-weight-heading`}),`        | 700     | Titre de page                              |
| `,(0,f.jsx)(t.code,{children:`--wa-border-radius-s`}),`            | 10 px   | Bouton, champ                              |
| `,(0,f.jsx)(t.code,{children:`--wa-border-radius-m`}),`            | 12 px   | Carte, menu                                |
| `,(0,f.jsx)(t.code,{children:`--wa-border-radius-l`}),`            | 16 px   | Fenêtre, panneau                           |
| `,(0,f.jsx)(t.code,{children:`--wa-border-radius-pill`}),`         | complet | Puce                                       |`]}),`
`,(0,f.jsxs)(t.p,{children:[`Un bouton, un champ de saisie, une option ou une case font au moins 48 px de haut, dans toutes leurs tailles : `,(0,f.jsx)(t.code,{children:`small`}),`,
`,(0,f.jsx)(t.code,{children:`medium`}),` et `,(0,f.jsx)(t.code,{children:`large`}),` changent le texte et les marges.`]}),`
`,(0,f.jsxs)(t.p,{children:[`Une case (24 px), un bouton radio (20 px) et un interrupteur (48 × 28 px) gardent leur mesure dans toutes les tailles :
seul leur libellé change. Le rail d'un interrupteur activé prend la couleur du logiciel, pas `,(0,f.jsx)(t.code,{children:`--color-switch-on`}),`, qui
vaut toujours la sarcelle.`]}),`
`,(0,f.jsx)(t.h2,{id:`couleurs`,children:`Couleurs`}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Marque`}),` de Web Awesome (`,(0,f.jsx)(t.code,{children:`variant="brand"`}),`) : la couleur du logiciel, choisie ci-dessous. La framboise reste une
pointe : le focus.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Succès`}),`, `,(0,f.jsx)(t.strong,{children:`avertissement`}),`, `,(0,f.jsx)(t.strong,{children:`danger`}),` : les couleurs de retour des jetons, identiques pour tous les logiciels.`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.strong,{children:`Neutre`}),` : les gris des jetons.`]}),`
`]}),`
`,(0,f.jsx)(t.h2,{id:`couleur-du-logiciel`,children:`Couleur du logiciel`}),`
`,(0,f.jsxs)(t.p,{children:[(0,f.jsx)(t.code,{children:`data-brand`}),`, sur `,(0,f.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur, donne sa couleur au logiciel : boutons de marque, liens et
champs actifs. Elle se choisit parmi celles des jetons, jamais une couleur libre, et se combine avec `,(0,f.jsx)(t.code,{children:`data-theme`}),`.`]}),`
`,(0,f.jsx)(t.pre,{children:(0,f.jsx)(t.code,{className:`language-html`,children:`<html lang="fr" data-brand="blue" data-theme="dark"></html>
`})}),`
`,(0,f.jsxs)(t.ul,{children:[`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.code,{children:`teal`}),` : sarcelle, Aucoin Travaux`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.code,{children:`blue`}),` : bleu, Aucoin Pro`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.code,{children:`indigo`}),` : indigo, Aucoin Scénarios`]}),`
`,(0,f.jsxs)(t.li,{children:[(0,f.jsx)(t.code,{children:`terracotta`}),` : terre cuite, Aucoin Gestion`]}),`
`]}),`
`,(0,f.jsxs)(t.p,{children:[`Sans `,(0,f.jsx)(t.code,{children:`data-brand`}),`, ou avec une valeur inconnue, la couleur est la sarcelle. Un navigateur sans `,(0,f.jsx)(t.code,{children:`@scope`}),` (Firefox avant
la version 146) reste aussi en sarcelle.`]}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`blue`,children:(0,f.jsx)(m,{})}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`indigo`,children:(0,f.jsx)(m,{})}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`terracotta`,children:(0,f.jsx)(m,{})}),`
`,(0,f.jsxs)(t.p,{children:[`Chaque paire texte/fond atteint 4,5:1, chaque bordure de contrôle et le focus 3:1, pour chaque couleur de logiciel, en
clair et en sombre : `,(0,f.jsx)(t.code,{children:`pnpm check-theme`}),` le vérifie en CI, comme le lien de chaque `,(0,f.jsx)(t.code,{children:`--wa-*`}),` de couleur, police, arrondi,
ombre et focus vers un jeton.`]})]})}function d(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f,p,m;function h(){return(h=e((()=>{f=a(),t(),r(),o(),s(),c(),l(),p=()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,f.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,f.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,f.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,f.jsx)(`wa-switch`,{children:`Notifications`}),(0,f.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,f.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]}),m=()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,f.jsx)(`wa-button`,{variant:`brand`,appearance:`outlined`,children:`Modifier`}),(0,f.jsx)(`wa-switch`,{checked:!0,children:`Notifications`})]})})))()}h();export{m as BrandSample,p as Sample,d as default};