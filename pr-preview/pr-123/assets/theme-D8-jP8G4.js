import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-5z4ZCD2V.js";import{c as i,h as a,t as o}from"./lit-C-yi4tJF.js";import{M as s,b as c,j as l,o as u,s as d}from"./blocks-BavTjPmX.js";import{a as f,f as p,i as m,m as h,p as g,r as _,u as v}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as y}from"./chunk.GLCHG5AS-DcS9djTe.js";import{n as b,t as x}from"./chunk.R7QX4M6R-Dai-OGUT.js";import{n as S,t as C}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as w,n as T,r as E,t as D}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as O,t as k}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{t as A}from"./button-4RRHc0LA.js";import{n as j,t as M}from"./class-map-BKyJsXrQ.js";import{r as N,t as P}from"./if-defined-BWhk_Lh8.js";import{t as F}from"./callout-Bh0_b4tP.js";import{n as I,t as L}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as R,t as z}from"./live-DMHiXesm.js";import{t as B}from"./input-Cmb4sNwO.js";var V;function H(){return(H=e((()=>{o(),V=a`
  :host {
    --height: var(--wa-form-control-toggle-size);
    --width: calc(var(--height) * 1.75);
    --thumb-size: 0.75em;

    display: inline-flex;
    line-height: var(--wa-form-control-value-line-height);
  }

  label {
    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    color: var(--wa-form-control-value-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch {
    flex: 0 0 auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--width);
    height: var(--height);
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--height);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    transition-property: translate, background, border-color, box-shadow;
    transition-duration: var(--wa-transition-normal);
    transition-timing-function: var(--wa-transition-easing);
  }

  :host([did-ssr]:not(:defined)) .switch {
    transition-property: unset;
    transition-duration: unset;
    transition-timing-function: unset;
  }

  .switch .thumb {
    aspect-ratio: 1 / 1;
    width: var(--thumb-size);
    height: var(--thumb-size);
    background-color: var(--wa-form-control-border-color);
    border-radius: 50%;
    translate: calc((var(--width) - var(--height)) / -2);
    transition: inherit;
  }
  .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / 2);
  }

  .input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Focus */
  label:not(.disabled) .input:focus-visible ~ [part~='control'] {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Checked */
  .checked .switch {
    background-color: var(--wa-form-control-activated-color);
    border-color: var(--wa-form-control-activated-color);
  }

  .checked .switch .thumb {
    background-color: var(--wa-color-surface-default);
    translate: calc((var(--width) - var(--height)) / 2);
  }
  .checked .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / -2);
  }

  /* Disabled */
  label:has(> :disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part~='label'] {
    display: inline-block;
    line-height: var(--height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) [part~='label']::after {
    content: var(--wa-form-control-required-content);
    color: var(--wa-form-control-required-content-color);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  @media (forced-colors: active) {
    :checked:enabled + .switch:hover .thumb,
    :checked + .switch .thumb {
      background-color: ButtonText;
    }
  }
`})))()}var U;function W(){return(W=e((()=>{H(),I(),b(),S(),E(),O(),D(),n(),h(),o(),m(),M(),P(),z(),U=class extends C{constructor(){super(...arguments),this.hasSlotController=new k(this,`hint`),this.localize=new t(this),this.title=``,this.name=null,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``,this.withHint=!1}static get validators(){return[...super.validators,x()]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){w(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()===`rtl`;if(e.key===`ArrowLeft`){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}if(e.key===`ArrowRight`){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set(`checked`,this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){this.checked?this.internals.setFormValue(e??`on`,t):this.internals.setFormValue(null,null)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test(`hint`,`withHint`),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,r=this.didSSR&&!this.hasUpdated?null:R(this.checked);return i`
      <label
        part="base switch"
        class=${j({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${N(this.name)}
          value=${N(this.value)}
          .checked=${N(r)}
          ?checked=${n}
          ?disabled=${this.disabled}
          ?required=${this.required}
          role="switch"
          aria-checked=${this.checked?`true`:`false`}
          aria-describedby="hint"
          @click=${this.handleClick}
          @keydown=${this.handleKeyDown}
        />

        <span part="control" class="switch">
          <span part="thumb" class="thumb"></span>
        </span>

        <slot part="label" class="label"></slot>
      </label>

      <slot
        id="hint"
        name="hint"
        part="hint"
        class=${j({"has-slotted":t})}
        aria-hidden=${t?`false`:`true`}
        >${this.hint}</slot
      >
    `}},U.shadowRootOptions={...C.shadowRootOptions,delegatesFocus:!0},U.css=[L,T,V],g([f(`input[type="checkbox"]`)],U.prototype,`input`,2),g([v()],U.prototype,`title`,2),g([v({reflect:!0})],U.prototype,`name`,2),g([v({reflect:!0})],U.prototype,`value`,1),g([v({reflect:!0})],U.prototype,`size`,2),g([y(`size`)],U.prototype,`handleSizeChange`,1),g([v({type:Boolean})],U.prototype,`disabled`,2),g([v({type:Boolean,attribute:!1})],U.prototype,`checked`,1),g([v({type:Boolean,attribute:`checked`,reflect:!0})],U.prototype,`defaultChecked`,2),g([v({type:Boolean,reflect:!0})],U.prototype,`required`,2),g([v({attribute:`hint`})],U.prototype,`hint`,2),g([v({attribute:`with-hint`,type:Boolean})],U.prototype,`withHint`,2),g([y([`checked`,`defaultChecked`])],U.prototype,`handleStateChange`,1),g([y(`disabled`,{waitUntilFirstUpdate:!0})],U.prototype,`handleDisabledChange`,1),U=g([p(`wa-switch`)],U),U.disableWarning?.(`change-in-update`)})))()}function G(){return(G=e((()=>{W(),H(),I(),S(),D(),n(),r(),_()})))()}function K(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...s(),...e.components};return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(u,{title:`Documentation/Thème`}),`
`,`
`,`
`,(0,J.jsx)(t.h1,{id:`thème`,children:`Thème`}),`
`,(0,J.jsxs)(t.p,{children:[`Le thème donne à chaque élément Web Awesome, donc à chaque `,(0,J.jsx)(t.code,{children:`ads-*`}),`, l'apparence d'Aucoin, en clair et en sombre. Il est
en CSS pur : une page sans aucun composant, comme le thème Keycloak d'Aucoin, peut le charger seul.`]}),`
`,(0,J.jsx)(t.h2,{id:`charger-le-thème`,children:`Charger le thème`}),`
`,(0,J.jsx)(t.p,{children:`Dans cet ordre, une fois pour toute l'application :`}),`
`,(0,J.jsx)(t.pre,{children:(0,J.jsx)(t.code,{className:`language-js`,children:`import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import "@laucoin/aucoin-design-system/theme/theme.css";
import "@laucoin/aucoin-design-system/theme/light.css";
import "@laucoin/aucoin-design-system/theme/dark.css";
`})}),`
`,(0,J.jsxs)(t.p,{children:[(0,J.jsx)(t.code,{children:`webawesome.css`}),` apporte les valeurs que les jetons n'ont pas et les styles natifs de Web Awesome (boutons, champs) ;
`,(0,J.jsx)(t.code,{children:`themes/default.css`}),` suffit quand seuls les éléments sont utilisés. Les polices viennent des jetons, sans CDN. Les
chemins `,(0,J.jsx)(t.code,{children:`@laucoin/aucoin-design-system/theme/…`}),` arrivent avec le point d'entrée du package (#16).`]}),`
`,(0,J.jsx)(t.h2,{id:`clair-et-sombre`,children:`Clair et sombre`}),`
`,(0,J.jsxs)(t.p,{children:[`Le sombre s'applique avec `,(0,J.jsx)(t.code,{children:`data-theme="dark"`}),`, sur `,(0,J.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur : ce qui est dedans prend
les couleurs sombres, le reste de la page garde les siennes.`]}),`
`,(0,J.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,children:(0,J.jsx)(Y,{})}),`
`,(0,J.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-theme":`dark`,children:(0,J.jsx)(Y,{})}),`
`,(0,J.jsx)(t.h2,{id:`couleurs`,children:`Couleurs`}),`
`,(0,J.jsxs)(t.ul,{children:[`
`,(0,J.jsxs)(t.li,{children:[(0,J.jsx)(t.strong,{children:`Marque`}),` de Web Awesome (`,(0,J.jsx)(t.code,{children:`variant="brand"`}),`) : la couleur du logiciel, choisie ci-dessous. La framboise reste une
pointe : le focus.`]}),`
`,(0,J.jsxs)(t.li,{children:[(0,J.jsx)(t.strong,{children:`Succès`}),`, `,(0,J.jsx)(t.strong,{children:`avertissement`}),`, `,(0,J.jsx)(t.strong,{children:`danger`}),` : les couleurs de retour des jetons, identiques pour tous les logiciels.`]}),`
`,(0,J.jsxs)(t.li,{children:[(0,J.jsx)(t.strong,{children:`Neutre`}),` : les gris des jetons.`]}),`
`]}),`
`,(0,J.jsx)(t.h2,{id:`couleur-du-logiciel`,children:`Couleur du logiciel`}),`
`,(0,J.jsxs)(t.p,{children:[(0,J.jsx)(t.code,{children:`data-brand`}),`, sur `,(0,J.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur, donne sa couleur au logiciel : boutons de marque, liens et
champs actifs. Elle se choisit parmi celles des jetons, jamais une couleur libre, et se combine avec `,(0,J.jsx)(t.code,{children:`data-theme`}),`.`]}),`
`,(0,J.jsx)(t.pre,{children:(0,J.jsx)(t.code,{className:`language-html`,children:`<html lang="fr" data-brand="blue" data-theme="dark"></html>
`})}),`
`,(0,J.jsxs)(t.ul,{children:[`
`,(0,J.jsxs)(t.li,{children:[(0,J.jsx)(t.code,{children:`teal`}),` : sarcelle, Aucoin Travaux`]}),`
`,(0,J.jsxs)(t.li,{children:[(0,J.jsx)(t.code,{children:`blue`}),` : bleu, Aucoin Pro`]}),`
`,(0,J.jsxs)(t.li,{children:[(0,J.jsx)(t.code,{children:`indigo`}),` : indigo, Aucoin Scénarios`]}),`
`,(0,J.jsxs)(t.li,{children:[(0,J.jsx)(t.code,{children:`terracotta`}),` : terre cuite, Aucoin Gestion`]}),`
`]}),`
`,(0,J.jsxs)(t.p,{children:[`Sans `,(0,J.jsx)(t.code,{children:`data-brand`}),`, ou avec une valeur inconnue, la couleur est la sarcelle. Un navigateur sans `,(0,J.jsx)(t.code,{children:`@scope`}),` (Firefox avant
la version 146) reste aussi en sarcelle.`]}),`
`,(0,J.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`blue`,children:(0,J.jsx)(X,{})}),`
`,(0,J.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`indigo`,children:(0,J.jsx)(X,{})}),`
`,(0,J.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`terracotta`,children:(0,J.jsx)(X,{})}),`
`,(0,J.jsxs)(t.p,{children:[`Chaque paire texte/fond atteint 4,5:1, chaque bordure de contrôle et le focus 3:1, pour chaque couleur de logiciel, en
clair et en sombre : `,(0,J.jsx)(t.code,{children:`pnpm check-theme`}),` le vérifie en CI, comme le lien de chaque `,(0,J.jsx)(t.code,{children:`--wa-*`}),` de couleur, police, arrondi,
ombre et focus vers un jeton.`]})]})}function q(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,J.jsx)(t,{...e,children:(0,J.jsx)(K,{...e})}):K(e)}var J,Y,X;function Z(){return(Z=e((()=>{J=c(),l(),d(),A(),F(),B(),G(),Y=()=>(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,J.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,J.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,J.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,J.jsx)(`wa-switch`,{children:`Notifications`}),(0,J.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,J.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]}),X=()=>(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,J.jsx)(`wa-button`,{variant:`brand`,appearance:`outlined`,children:`Modifier`}),(0,J.jsx)(`wa-switch`,{checked:!0,children:`Notifications`})]})})))()}Z();export{X as BrandSample,Y as Sample,q as default};