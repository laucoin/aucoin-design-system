import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,_ as n,u as r}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{M as i,b as a,j as o,o as s,s as c}from"./blocks-CtGPGm_r.js";import{b as l,g as u,l as d,o as f,s as p,u as m,v as h,y as g}from"./chunk.GLCHG5AS-BklCnkIs.js";import{a as _,n as v,o as y,t as b}from"./chunk.G5ZZIGWB-BCDc5G16.js";import{t as x}from"./input-CLr-xzgQ.js";import{c as S,s as C,t as w}from"./button-m7Cz2vlA.js";import{t as T}from"./switch-DQYh8MYj.js";var E;function D(){return(D=e((()=>{r(),E=t`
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
`})))()}var O;function k(){return(k=e((()=>{D(),_(),b(),C(),d(),l(),r(),m(),O=class extends p{constructor(){super(...arguments),this.variant=`brand`,this.size=`m`}handleSizeChange(){y(this.localName,this.size)}render(){return n`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}},O.css=[E,S,v],g([u({reflect:!0})],O.prototype,`variant`,2),g([u({reflect:!0})],O.prototype,`appearance`,2),g([u({reflect:!0})],O.prototype,`size`,2),g([f(`size`)],O.prototype,`handleSizeChange`,1),O=g([h(`wa-callout`)],O)})))()}function A(){return(A=e((()=>{k(),D(),b(),C(),d()})))()}function j(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(s,{title:`Documentation/Thème`}),`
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
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.strong,{children:`Marque`}),` de Web Awesome (`,(0,N.jsx)(t.code,{children:`variant="brand"`}),`) : la couleur du logiciel, sarcelle par défaut. La framboise reste une
pointe : le focus.`]}),`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.strong,{children:`Succès`}),`, `,(0,N.jsx)(t.strong,{children:`avertissement`}),`, `,(0,N.jsx)(t.strong,{children:`danger`}),` : les couleurs de retour des jetons.`]}),`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.strong,{children:`Neutre`}),` : les gris des jetons.`]}),`
`]}),`
`,(0,N.jsxs)(t.p,{children:[`Un logiciel d'une autre couleur redéclare sa marque, après le thème, avec ses jetons `,(0,N.jsx)(t.code,{children:`color.role.*`}),` (bleu, indigo,
terracotta) :`]}),`
`,(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-css`,children:`:root,
[data-theme] {
	--wa-color-brand-fill-quiet: var(--color-role-blue-surface);
	--wa-color-brand-fill-normal: var(--color-role-blue-surface);
	--wa-color-brand-fill-loud: var(--color-role-blue-fill);
	--wa-color-brand-border-quiet: var(--color-role-blue-border);
	--wa-color-brand-border-normal: var(--color-role-blue-border);
	--wa-color-brand-border-loud: var(--color-role-blue-border);
	--wa-color-brand-on-quiet: var(--color-role-blue-on-surface);
	--wa-color-brand-on-normal: var(--color-role-blue-on-surface);
	--wa-color-text-link: var(--color-role-blue-on-surface);
	--wa-form-control-activated-color: var(--color-role-blue-fill);
}
`})}),`
`,(0,N.jsxs)(t.p,{children:[`Chaque paire texte/fond atteint 4,5:1, chaque bordure de contrôle et le focus 3:1, en clair et en sombre :
`,(0,N.jsx)(t.code,{children:`pnpm check-theme`}),` le vérifie en CI, comme le lien de chaque `,(0,N.jsx)(t.code,{children:`--wa-*`}),` de couleur, police, arrondi, ombre et focus vers
un jeton.`]})]})}function M(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,N.jsx)(t,{...e,children:(0,N.jsx)(j,{...e})}):j(e)}var N,P;function F(){return(F=e((()=>{N=a(),o(),c(),w(),A(),x(),T(),P=()=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,N.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,N.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,N.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,N.jsx)(`wa-switch`,{children:`Notifications`}),(0,N.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,N.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]})})))()}F();export{P as Sample,M as default};