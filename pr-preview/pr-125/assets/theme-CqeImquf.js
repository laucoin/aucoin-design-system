import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-COMnP9eG.js";import{C as r,_ as i,u as a}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{M as o,b as s,j as c,o as l,s as u}from"./blocks-ChH1rWrQ.js";import{b as d,g as f,i as p,l as m,o as h,s as g,t as _,u as v,v as y,y as b}from"./chunk.GLCHG5AS-BklCnkIs.js";import{a as x,n as S,o as C,t as w}from"./chunk.G5ZZIGWB-BCDc5G16.js";import{n as T}from"./chunk.QZIJJDLY-CNepc1Ly.js";import{t as E}from"./input-F28Rlz93.js";import{a as D,i as O,n as k,o as A,r as j,t as M}from"./chunk.F5GCMWEA-CljX6lXs.js";import{t as N}from"./switch-DexsW53l.js";function P(){return(P=e((()=>{j(),M(),k(),T(),w(),D(),O(),_(),p(),t(),n(),m()})))()}var F;function I(){return(I=e((()=>{a(),F=r`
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
`})))()}var L;function R(){return(R=e((()=>{I(),x(),w(),D(),m(),d(),a(),v(),L=class extends g{constructor(){super(...arguments),this.variant=`brand`,this.size=`m`}handleSizeChange(){C(this.localName,this.size)}render(){return i`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}},L.css=[F,A,S],b([f({reflect:!0})],L.prototype,`variant`,2),b([f({reflect:!0})],L.prototype,`appearance`,2),b([f({reflect:!0})],L.prototype,`size`,2),b([h(`size`)],L.prototype,`handleSizeChange`,1),L=b([y(`wa-callout`)],L)})))()}function z(){return(z=e((()=>{R(),I(),w(),D(),m()})))()}function B(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...e.components};return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(l,{title:`Documentation/Thème`}),`
`,`
`,(0,H.jsx)(t.h1,{id:`thème`,children:`Thème`}),`
`,(0,H.jsxs)(t.p,{children:[`Le thème donne à chaque élément Web Awesome, donc à chaque `,(0,H.jsx)(t.code,{children:`ads-*`}),`, l'apparence d'Aucoin, en clair et en sombre. Il est
en CSS pur : une page sans aucun composant, comme le thème Keycloak d'Aucoin, peut le charger seul.`]}),`
`,(0,H.jsx)(t.h2,{id:`charger-le-thème`,children:`Charger le thème`}),`
`,(0,H.jsx)(t.p,{children:`Dans cet ordre, une fois pour toute l'application :`}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-js`,children:`import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import "@laucoin/aucoin-design-system/theme/theme.css";
import "@laucoin/aucoin-design-system/theme/light.css";
import "@laucoin/aucoin-design-system/theme/dark.css";
`})}),`
`,(0,H.jsxs)(t.p,{children:[(0,H.jsx)(t.code,{children:`webawesome.css`}),` apporte les valeurs que les jetons n'ont pas et les styles natifs de Web Awesome (boutons, champs) ;
`,(0,H.jsx)(t.code,{children:`themes/default.css`}),` suffit quand seuls les éléments sont utilisés. Les polices viennent des jetons, sans CDN. Les
chemins `,(0,H.jsx)(t.code,{children:`@laucoin/aucoin-design-system/theme/…`}),` arrivent avec le point d'entrée du package (#16).`]}),`
`,(0,H.jsx)(t.h2,{id:`clair-et-sombre`,children:`Clair et sombre`}),`
`,(0,H.jsxs)(t.p,{children:[`Le sombre s'applique avec `,(0,H.jsx)(t.code,{children:`data-theme="dark"`}),`, sur `,(0,H.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur : ce qui est dedans prend
les couleurs sombres, le reste de la page garde les siennes.`]}),`
`,(0,H.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,children:(0,H.jsx)(U,{})}),`
`,(0,H.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-theme":`dark`,children:(0,H.jsx)(U,{})}),`
`,(0,H.jsx)(t.h2,{id:`couleurs`,children:`Couleurs`}),`
`,(0,H.jsxs)(t.ul,{children:[`
`,(0,H.jsxs)(t.li,{children:[(0,H.jsx)(t.strong,{children:`Marque`}),` de Web Awesome (`,(0,H.jsx)(t.code,{children:`variant="brand"`}),`) : la couleur du logiciel, sarcelle par défaut. La framboise reste une
pointe : le focus.`]}),`
`,(0,H.jsxs)(t.li,{children:[(0,H.jsx)(t.strong,{children:`Succès`}),`, `,(0,H.jsx)(t.strong,{children:`avertissement`}),`, `,(0,H.jsx)(t.strong,{children:`danger`}),` : les couleurs de retour des jetons.`]}),`
`,(0,H.jsxs)(t.li,{children:[(0,H.jsx)(t.strong,{children:`Neutre`}),` : les gris des jetons.`]}),`
`]}),`
`,(0,H.jsxs)(t.p,{children:[`Un logiciel d'une autre couleur redéclare sa marque, après le thème, avec ses jetons `,(0,H.jsx)(t.code,{children:`color.role.*`}),` (bleu, indigo,
terracotta) :`]}),`
`,(0,H.jsx)(t.pre,{children:(0,H.jsx)(t.code,{className:`language-css`,children:`:root,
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
`,(0,H.jsxs)(t.p,{children:[`Chaque paire texte/fond atteint 4,5:1, chaque bordure de contrôle et le focus 3:1, en clair et en sombre :
`,(0,H.jsx)(t.code,{children:`pnpm check-theme`}),` le vérifie en CI, comme le lien de chaque `,(0,H.jsx)(t.code,{children:`--wa-*`}),` de couleur, police, arrondi, ombre et focus vers
un jeton.`]})]})}function V(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,H.jsx)(t,{...e,children:(0,H.jsx)(B,{...e})}):B(e)}var H,U;function W(){return(W=e((()=>{H=s(),c(),u(),P(),z(),E(),N(),U=()=>(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,H.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,H.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,H.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,H.jsx)(`wa-switch`,{children:`Notifications`}),(0,H.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,H.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]})})))()}W();export{U as Sample,V as default};