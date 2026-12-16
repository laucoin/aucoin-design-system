import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{M as i,b as a,j as o,o as s,s as c}from"./blocks-DvWVLHje.js";import{f as l,i as u,m as d,p as f,r as p,t as m,u as h}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as g,n as _,o as v,t as y}from"./chunk.G5ZZIGWB-B_Kn2BdU.js";import{i as b,r as x}from"./chunk.UTUZX7MH-DUGmba9m.js";import{o as S}from"./chunk.GLCHG5AS-DJDIKXz-.js";import{t as C}from"./button-DuV_lrfa.js";import{t as w}from"./input-CNM43e4L.js";import{t as T}from"./switch-BHwT351-.js";var E;function D(){return(D=e((()=>{r(),E=n`
  :host {
    display: flex;
    position: relative;
    align-items: stretch;
    border-radius: var(--wa-panel-border-radius);
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
    border-style: var(--wa-panel-border-style);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
    padding: 1em;
  }

  /* Appearance modifiers */
  :host([appearance~='plain']) {
    background-color: transparent;
    border-color: transparent;
  }

  :host([appearance~='outlined']) {
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance~='filled']) {
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: transparent;
  }

  :host([appearance~='filled-outlined']) {
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
  }

  :host([appearance~='accent']) {
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;

    [part~='icon'] {
      color: currentColor;
    }
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-on-quiet);
    font-size: 1.25em;
  }

  ::slotted([slot='icon']) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  [part~='message'] {
    flex: 1 1 auto;
    display: block;
    overflow: hidden;
  }
`})))()}var O;function k(){return(k=e((()=>{D(),g(),y(),x(),p(),d(),r(),u(),O=class extends m{constructor(){super(...arguments),this.variant=`brand`,this.size=`m`}handleSizeChange(){v(this.localName,this.size)}render(){return t`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}},O.css=[E,b,_],f([h({reflect:!0})],O.prototype,`variant`,2),f([h({reflect:!0})],O.prototype,`appearance`,2),f([h({reflect:!0})],O.prototype,`size`,2),f([S(`size`)],O.prototype,`handleSizeChange`,1),O=f([l(`wa-callout`)],O)})))()}function A(){return(A=e((()=>{k(),D(),y(),x(),p()})))()}function j(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(s,{title:`Documentation/Thème`}),`
`,`
`,`
`,(0,N.jsx)(t.h1,{id:`thème`,children:`Thème`}),`
`,(0,N.jsxs)(t.p,{children:[`Le thème donne à chaque élément Web Awesome, donc à chaque `,(0,N.jsx)(t.code,{children:`ads-*`}),`, l'apparence d'Aucoin, en clair et en sombre. Il est
en CSS pur : une page sans aucun composant, comme le thème Keycloak d'Aucoin, peut le charger seul.`]}),`
`,(0,N.jsx)(t.h2,{id:`charger-le-thème`,children:`Charger le thème`}),`
`,(0,N.jsx)(t.p,{children:`Dans cet ordre, une fois pour toute l'application :`}),`
`,(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-js`,children:`import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import "@laucoin/aucoin-design-system/theme/theme.css";
import "@laucoin/aucoin-design-system/theme/light.css";
import "@laucoin/aucoin-design-system/theme/dark.css";
`})}),`
`,(0,N.jsxs)(t.p,{children:[(0,N.jsx)(t.code,{children:`webawesome.css`}),` apporte les valeurs que les jetons n'ont pas et les styles natifs de Web Awesome (boutons, champs) ;
`,(0,N.jsx)(t.code,{children:`themes/default.css`}),` suffit quand seuls les éléments sont utilisés. Les polices viennent des jetons, sans CDN. Les
chemins `,(0,N.jsx)(t.code,{children:`@laucoin/aucoin-design-system/theme/…`}),` arrivent avec le point d'entrée du package (#16).`]}),`
`,(0,N.jsx)(t.h2,{id:`clair-et-sombre`,children:`Clair et sombre`}),`
`,(0,N.jsxs)(t.p,{children:[`Le sombre s'applique avec `,(0,N.jsx)(t.code,{children:`data-theme="dark"`}),`, sur `,(0,N.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur : ce qui est dedans prend
les couleurs sombres, le reste de la page garde les siennes.`]}),`
`,(0,N.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,children:(0,N.jsx)(P,{})}),`
`,(0,N.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-theme":`dark`,children:(0,N.jsx)(P,{})}),`
`,(0,N.jsx)(t.h2,{id:`couleurs`,children:`Couleurs`}),`
`,(0,N.jsxs)(t.ul,{children:[`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.strong,{children:`Marque`}),` de Web Awesome (`,(0,N.jsx)(t.code,{children:`variant="brand"`}),`) : la couleur du logiciel, choisie ci-dessous. La framboise reste une
pointe : le focus.`]}),`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.strong,{children:`Succès`}),`, `,(0,N.jsx)(t.strong,{children:`avertissement`}),`, `,(0,N.jsx)(t.strong,{children:`danger`}),` : les couleurs de retour des jetons, identiques pour tous les logiciels.`]}),`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.strong,{children:`Neutre`}),` : les gris des jetons.`]}),`
`]}),`
`,(0,N.jsx)(t.h2,{id:`couleur-du-logiciel`,children:`Couleur du logiciel`}),`
`,(0,N.jsxs)(t.p,{children:[(0,N.jsx)(t.code,{children:`data-brand`}),`, sur `,(0,N.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur, donne sa couleur au logiciel : boutons de marque, liens et
champs actifs. Elle se choisit parmi celles des jetons, jamais une couleur libre, et se combine avec `,(0,N.jsx)(t.code,{children:`data-theme`}),`.`]}),`
`,(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-html`,children:`<html lang="fr" data-brand="blue" data-theme="dark"></html>
`})}),`
`,(0,N.jsxs)(t.ul,{children:[`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.code,{children:`teal`}),` : sarcelle, Aucoin Travaux`]}),`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.code,{children:`blue`}),` : bleu, Aucoin Pro`]}),`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.code,{children:`indigo`}),` : indigo, Aucoin Scénarios`]}),`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.code,{children:`terracotta`}),` : terre cuite, Aucoin Gestion`]}),`
`]}),`
`,(0,N.jsxs)(t.p,{children:[`Sans `,(0,N.jsx)(t.code,{children:`data-brand`}),`, ou avec une valeur inconnue, la couleur est la sarcelle. Un navigateur sans `,(0,N.jsx)(t.code,{children:`@scope`}),` (Firefox avant
la version 146) reste aussi en sarcelle.`]}),`
`,(0,N.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`blue`,children:(0,N.jsx)(F,{})}),`
`,(0,N.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`indigo`,children:(0,N.jsx)(F,{})}),`
`,(0,N.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`terracotta`,children:(0,N.jsx)(F,{})}),`
`,(0,N.jsxs)(t.p,{children:[`Chaque paire texte/fond atteint 4,5:1, chaque bordure de contrôle et le focus 3:1, pour chaque couleur de logiciel, en
clair et en sombre : `,(0,N.jsx)(t.code,{children:`pnpm check-theme`}),` le vérifie en CI, comme le lien de chaque `,(0,N.jsx)(t.code,{children:`--wa-*`}),` de couleur, police, arrondi,
ombre et focus vers un jeton.`]})]})}function M(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,N.jsx)(t,{...e,children:(0,N.jsx)(j,{...e})}):j(e)}var N,P,F;function I(){return(I=e((()=>{N=a(),o(),c(),C(),A(),w(),T(),P=()=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,N.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,N.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,N.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,N.jsx)(`wa-switch`,{children:`Notifications`}),(0,N.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,N.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]}),F=()=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,N.jsx)(`wa-button`,{variant:`brand`,appearance:`outlined`,children:`Modifier`}),(0,N.jsx)(`wa-switch`,{checked:!0,children:`Notifications`})]})})))()}I();export{F as BrandSample,P as Sample,M as default};