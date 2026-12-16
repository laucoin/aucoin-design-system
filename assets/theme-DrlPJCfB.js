import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./blocks-D6TUZ3J9.js";import{i as r,r as i}from"./react-8OPoRgPO.js";import{s as a}from"./chunk-242VQQM5-DW0Ul9wx.js";import{t as o}from"./button-BekyFCES.js";import{t as s}from"./callout-t1-Bbczk.js";import{t as c}from"./input-BFGIMMvw.js";import{t as l}from"./switch-BX7gQnmV.js";function u(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(t,{title:`Documentation/Thème`}),`
`,`
`,`
`,(0,f.jsx)(n.h1,{id:`thème`,children:`Thème`}),`
`,(0,f.jsxs)(n.p,{children:[`Le thème donne à chaque élément Web Awesome, donc à chaque `,(0,f.jsx)(n.code,{children:`ads-*`}),`, l'apparence d'Aucoin, en clair et en sombre. Il est
en CSS pur : une page sans aucun composant, comme le thème Keycloak d'Aucoin, peut le charger seul.`]}),`
`,(0,f.jsx)(n.h2,{id:`charger-le-thème`,children:`Charger le thème`}),`
`,(0,f.jsx)(n.p,{children:`Dans cet ordre, une fois pour toute l'application :`}),`
`,(0,f.jsx)(n.pre,{children:(0,f.jsx)(n.code,{className:`language-js`,children:`import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import "@laucoin/aucoin-design-system/theme/theme.css";
import "@laucoin/aucoin-design-system/theme/light.css";
import "@laucoin/aucoin-design-system/theme/dark.css";
`})}),`
`,(0,f.jsxs)(n.p,{children:[(0,f.jsx)(n.code,{children:`webawesome.css`}),` apporte les valeurs que les jetons n'ont pas et les styles natifs de Web Awesome (boutons, champs) ;
`,(0,f.jsx)(n.code,{children:`themes/default.css`}),` suffit quand seuls les éléments sont utilisés. Les polices viennent des jetons, sans CDN. Les
chemins `,(0,f.jsx)(n.code,{children:`@laucoin/aucoin-design-system/theme/…`}),` arrivent avec le point d'entrée du package (#16).`]}),`
`,(0,f.jsx)(n.h2,{id:`clair-et-sombre`,children:`Clair et sombre`}),`
`,(0,f.jsxs)(n.p,{children:[`Le sombre s'applique avec `,(0,f.jsx)(n.code,{children:`data-theme="dark"`}),`, sur `,(0,f.jsx)(n.code,{children:`<html>`}),` ou sur n'importe quel conteneur : ce qui est dedans prend
les couleurs sombres, le reste de la page garde les siennes.`]}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,children:(0,f.jsx)(p,{})}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-theme":`dark`,children:(0,f.jsx)(p,{})}),`
`,(0,f.jsx)(n.h2,{id:`couleurs`,children:`Couleurs`}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsxs)(n.li,{children:[(0,f.jsx)(n.strong,{children:`Marque`}),` de Web Awesome (`,(0,f.jsx)(n.code,{children:`variant="brand"`}),`) : la couleur du logiciel, choisie ci-dessous. La framboise reste une
pointe : le focus.`]}),`
`,(0,f.jsxs)(n.li,{children:[(0,f.jsx)(n.strong,{children:`Succès`}),`, `,(0,f.jsx)(n.strong,{children:`avertissement`}),`, `,(0,f.jsx)(n.strong,{children:`danger`}),` : les couleurs de retour des jetons, identiques pour tous les logiciels.`]}),`
`,(0,f.jsxs)(n.li,{children:[(0,f.jsx)(n.strong,{children:`Neutre`}),` : les gris des jetons.`]}),`
`]}),`
`,(0,f.jsx)(n.h2,{id:`couleur-du-logiciel`,children:`Couleur du logiciel`}),`
`,(0,f.jsxs)(n.p,{children:[(0,f.jsx)(n.code,{children:`data-brand`}),`, sur `,(0,f.jsx)(n.code,{children:`<html>`}),` ou sur n'importe quel conteneur, donne sa couleur au logiciel : boutons de marque, liens et
champs actifs. Elle se choisit parmi celles des jetons, jamais une couleur libre, et se combine avec `,(0,f.jsx)(n.code,{children:`data-theme`}),`.`]}),`
`,(0,f.jsx)(n.pre,{children:(0,f.jsx)(n.code,{className:`language-html`,children:`<html lang="fr" data-brand="blue" data-theme="dark"></html>
`})}),`
`,(0,f.jsxs)(n.ul,{children:[`
`,(0,f.jsxs)(n.li,{children:[(0,f.jsx)(n.code,{children:`teal`}),` : sarcelle, Aucoin Travaux`]}),`
`,(0,f.jsxs)(n.li,{children:[(0,f.jsx)(n.code,{children:`blue`}),` : bleu, Aucoin Pro`]}),`
`,(0,f.jsxs)(n.li,{children:[(0,f.jsx)(n.code,{children:`indigo`}),` : indigo, Aucoin Scénarios`]}),`
`,(0,f.jsxs)(n.li,{children:[(0,f.jsx)(n.code,{children:`terracotta`}),` : terre cuite, Aucoin Gestion`]}),`
`]}),`
`,(0,f.jsxs)(n.p,{children:[`Sans `,(0,f.jsx)(n.code,{children:`data-brand`}),`, ou avec une valeur inconnue, la couleur est la sarcelle. Un navigateur sans `,(0,f.jsx)(n.code,{children:`@scope`}),` (Firefox avant
la version 146) reste aussi en sarcelle.`]}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`blue`,children:(0,f.jsx)(m,{})}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`indigo`,children:(0,f.jsx)(m,{})}),`
`,(0,f.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`terracotta`,children:(0,f.jsx)(m,{})}),`
`,(0,f.jsxs)(n.p,{children:[`Chaque paire texte/fond atteint 4,5:1, chaque bordure de contrôle et le focus 3:1, pour chaque couleur de logiciel, en
clair et en sombre : `,(0,f.jsx)(n.code,{children:`pnpm check-theme`}),` le vérifie en CI, comme le lien de chaque `,(0,f.jsx)(n.code,{children:`--wa-*`}),` de couleur, police, arrondi,
ombre et focus vers un jeton.`]})]})}function d(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,f.jsx)(t,{...e,children:(0,f.jsx)(u,{...e})}):u(e)}var f,p,m;function h(){return(h=e((()=>{f=a(),i(),n(),o(),s(),c(),l(),p=()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,f.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,f.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,f.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,f.jsx)(`wa-switch`,{children:`Notifications`}),(0,f.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,f.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]}),m=()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,f.jsx)(`wa-button`,{variant:`brand`,appearance:`outlined`,children:`Modifier`}),(0,f.jsx)(`wa-switch`,{checked:!0,children:`Notifications`})]})})))()}h();export{m as BrandSample,p as Sample,d as default};