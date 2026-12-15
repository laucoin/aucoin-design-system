import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-DnsvIx2C.js";import{c as i,h as a,t as o}from"./lit-C-yi4tJF.js";import{M as s,b as c,j as l,o as u,s as ee}from"./blocks-4lGM5zDW.js";import{a as d,c as f,f as p,i as te,m,n as h,p as g,r as _,t as ne,u as v}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as y,n as b,o as x,r as S,t as C}from"./chunk.GLCHG5AS-Chk9fKnv.js";import{n as w,t as T}from"./class-map-BKyJsXrQ.js";import{a as E,i as D,n as O,o as k,r as A,s as j}from"./chunk.YCAMRFQL-CI520Oot.js";import{n as M}from"./chunk.JATN5J6W-CEhVNYMG.js";var N;function P(){return(P=e((()=>{N=class extends Event{constructor(e){super(`wa-copy`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}function F(e){let t=document.createElement(`div`);return t.setAttribute(`role`,`log`),t.setAttribute(`aria-live`,e),t.setAttribute(`aria-relevant`,`additions`),Object.assign(t.style,{position:`absolute`,width:`1px`,height:`1px`,margin:`-1px`,padding:`0`,border:`0`,overflow:`hidden`,clip:`rect(0 0 0 0)`,clipPath:`inset(50%)`,whiteSpace:`nowrap`}),t}function I(e){return e===`assertive`?z??=document.body.appendChild(F(`assertive`)):R??=document.body.appendChild(F(`polite`))}function L(e,t=`polite`){if(!e)return;let n=I(t),r=document.createElement(`div`);r.textContent=e,n.appendChild(r),setTimeout(()=>r.remove(),B)}var R,z,B;function V(){return(V=e((()=>{R=null,z=null,B=7e3})))()}var H;function U(){return(U=e((()=>{o(),H=a`
  .wa-visually-hidden:not(:focus-within),
  .wa-visually-hidden-force,
  .wa-visually-hidden-hint::part(hint),
  .wa-visually-hidden-label::part(label),
  .wa-visually-hidden-label::part(form-control-label) {
    top: 0px !important;
    left: 0px !important;
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    clip: rect(0 0 0 0) !important;
    clip-path: inset(50%) !important;
    border: none !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    padding: 0 !important;
  }
`})))()}var W;function G(){return(G=e((()=>{o(),W=a`
  :host {
    display: inline-block;
    color: var(--wa-color-neutral-on-quiet);
  }

  .copy-button__trigger {
    position: relative;
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: transparent;
    border: none;
    border-radius: var(--wa-form-control-border-radius);
    color: inherit;
    font-size: inherit;
    height: calc(var(--wa-form-control-height) * 0.8);
    aspect-ratio: 1;
    cursor: pointer;
    transition-property: background-color, color;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
  }

  @media (hover: hover) {
    .button:hover:not([disabled]) {
      background-color: var(--wa-color-neutral-fill-quiet);
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  .button:focus-visible:not([disabled]) {
    background-color: var(--wa-color-neutral-fill-quiet);
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
  }

  .button:active:not([disabled]) {
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  .button[disabled] {
    opacity: 0.5;
    cursor: not-allowed !important;
  }

  slot {
    display: inline-flex;
  }

  /* Icon swap animation */
  .show {
    animation: copy-button-icon-show var(--wa-transition-fast) var(--wa-transition-easing);
  }

  .hide {
    animation: copy-button-icon-show var(--wa-transition-fast) var(--wa-transition-easing) reverse;
  }

  @keyframes copy-button-icon-show {
    from {
      scale: 0.25;
      opacity: 0.25;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .show,
    .hide {
      animation-duration: 1ms;
    }
  }
`})))()}var K,q,J;function Y(){return(Y=e((()=>{P(),V(),U(),G(),A(),n(),S(),_(),m(),o(),te(),T(),K=`wa-internal-tooltip`,q=`__waCopyButtonAssignedId`,J=class extends ne{constructor(){super(...arguments),this.localize=new t(this),this.isCopying=!1,this.status=`rest`,this.hasCustomTrigger=!1,this.customTriggerEl=null,this.lightTooltip=null,this.feedbackTimeout=null,this.value=``,this.from=``,this.disabled=!1,this.copyLabel=``,this.successLabel=``,this.errorLabel=``,this.feedbackDuration=1e3,this.tooltipPlacement=`top`,this.tooltip=`full`,this.handleDefaultSlotChange=()=>{let e=(this.defaultSlot?.assignedElements({flatten:!0})??[]).find(e=>e instanceof HTMLElement)??null;e!==this.customTriggerEl&&(this.releaseAssignedId(this.customTriggerEl),this.customTriggerEl=e),this.hasCustomTrigger=e!==null,e&&this.tooltip!==`none`?(e.id||(e.id=D(`wa-copy-button-trigger-`),e[q]=!0),this.ensureLightTooltip()):this.removeLightTooltip()}}get activeTooltip(){return this.lightTooltip??this.shadowTooltip??null}get currentLabel(){return this.status===`success`?this.successLabel||this.localize.term(`copied`):this.status===`error`?this.errorLabel||this.localize.term(`error`):this.copyLabel||this.localize.term(`copy`)}firstUpdated(e){super.firstUpdated(e),this.didSSR?this.updateComplete.then(()=>{this.handleDefaultSlotChange()}):this.handleDefaultSlotChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeLightTooltip()}handleStatusChange(){this.customStates.set(`success`,this.status===`success`),this.customStates.set(`error`,this.status===`error`),this.syncTooltipText(),(this.status===`success`||this.status===`error`)&&L(this.currentLabel,`polite`)}handleLabelChange(){this.syncTooltipText()}handleTooltipOptionsChange(){this.lightTooltip&&(this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled)}handleTooltipModeChange(e){this.tooltip===`none`?this.removeLightTooltip():e===`none`?this.handleDefaultSlotChange():this.lightTooltip&&this.lightTooltip.setAttribute(`trigger`,this.tooltip===`copy`?`manual`:`hover focus`)}releaseAssignedId(e){e&&e[q]&&(e.removeAttribute(`id`),delete e[q])}ensureLightTooltip(){if(!this.customTriggerEl)return;let e=this.tooltip===`copy`?`manual`:`hover focus`;if(this.lightTooltip)this.lightTooltip.setAttribute(`for`,this.customTriggerEl.id),this.lightTooltip.setAttribute(`trigger`,e),this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled,this.lightTooltip.textContent=this.currentLabel;else{let t=document.createElement(`wa-tooltip`);t.setAttribute(`slot`,K),t.setAttribute(`part`,`feedback`),t.setAttribute(`trigger`,e),t.dataset.copyButtonTooltip=``,t.setAttribute(`for`,this.customTriggerEl.id),t.placement=this.tooltipPlacement,t.disabled=this.disabled,t.textContent=this.currentLabel,this.appendChild(t),this.lightTooltip=t}}removeLightTooltip(){this.lightTooltip&&=(this.releaseAssignedId(this.customTriggerEl),this.lightTooltip.remove(),null)}syncTooltipText(){this.lightTooltip&&(this.lightTooltip.textContent=this.currentLabel)}async handleCopy(){if(this.disabled||this.isCopying)return;this.isCopying=!0;let e=this.value;if(this.from){let t=this.getRootNode(),n=this.from.includes(`.`),r=this.from.includes(`[`)&&this.from.includes(`]`),i=this.from,a=``;n?[i,a]=this.from.trim().split(`.`):r&&([i,a]=this.from.trim().replace(/\]$/,``).split(`[`));let o=`getElementById`in t?t.getElementById(i):null;if(o)e=r?o.getAttribute(a)||``:n?o[a]||``:o.textContent||``;else{this.showStatus(`error`),this.dispatchEvent(new b);return}}if(!e)this.showStatus(`error`),this.dispatchEvent(new b);else try{await navigator.clipboard.writeText(e),this.showStatus(`success`),this.dispatchEvent(new N({value:e}))}catch{this.showStatus(`error`),this.dispatchEvent(new b)}}async showStatus(e){if(this.status=e,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await M(this.copyIcon,`hide`),this.copyIcon.hidden=!0,t.hidden=!1,await M(t,`show`)}await this.updateComplete;let t=this.tooltip===`none`?null:this.activeTooltip,n=null;t&&(t.show(),n=new Promise(e=>{t.addEventListener(`wa-after-hide`,()=>{this.feedbackTimeout!==null&&(clearTimeout(this.feedbackTimeout),this.feedbackTimeout=null),e()},{once:!0}),this.feedbackTimeout=window.setTimeout(async()=>{this.feedbackTimeout=null,await t.hide(),e()},this.feedbackDuration)})),setTimeout(async()=>{if(n&&await n,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await M(t,`hide`),t.hidden=!0,this.copyIcon.hidden=!1,await M(this.copyIcon,`show`)}this.status=`rest`,this.isCopying=!1},this.feedbackDuration)}render(){let e=!this.hasCustomTrigger&&this.tooltip!==`none`,t=this.tooltip===`copy`?`manual`:`hover focus`;return this.didSSR&&!this.hasUpdated&&(e=!1),i`<div part="copy-button" class="copy-button__trigger" @click=${this.handleCopy}><!--
  --><slot @slotchange=${this.handleDefaultSlotChange}></slot><!--
  --><button
        class="button"
        part="button"
        type="button"
        id="copy-button"
        aria-label=${this.currentLabel}
        ?disabled=${this.disabled}
        ?hidden=${this.hasCustomTrigger}
      >
        <slot part="copy-icon" name="copy-icon"
          ><wa-icon library="system" name="copy" variant="regular"></wa-icon
        ></slot>
        <slot part="success-icon" name="success-icon" variant="solid" hidden
          ><wa-icon library="system" name="check"></wa-icon
        ></slot>
        <slot part="error-icon" name="error-icon" variant="solid" hidden
          ><wa-icon library="system" name="xmark"></wa-icon>
        </slot>
      </button><!--

  -->${e?i`<wa-tooltip
            part="feedback"
            for="copy-button"
            placement=${this.tooltipPlacement}
            trigger=${t}
            class=${w({"copy-button-tooltip":!0,"copy-button-tooltip-success":this.status===`success`,"copy-button-tooltip-error":this.status===`error`})}
            ?disabled=${this.disabled}
            >${this.currentLabel}</wa-tooltip>`:``}<!--
        --><slot name="${K}"></slot><!--
    --></div>`}},J.css=[h,H,W],g([d(`slot[name="copy-icon"]`)],J.prototype,`copyIcon`,2),g([d(`slot[name="success-icon"]`)],J.prototype,`successIcon`,2),g([d(`slot[name="error-icon"]`)],J.prototype,`errorIcon`,2),g([d(`slot:not([name])`)],J.prototype,`defaultSlot`,2),g([d(`wa-tooltip[part="feedback"]`)],J.prototype,`shadowTooltip`,2),g([f()],J.prototype,`isCopying`,2),g([f()],J.prototype,`status`,2),g([f()],J.prototype,`hasCustomTrigger`,2),g([v()],J.prototype,`value`,2),g([v()],J.prototype,`from`,2),g([v({type:Boolean,reflect:!0})],J.prototype,`disabled`,2),g([v({attribute:`copy-label`})],J.prototype,`copyLabel`,2),g([v({attribute:`success-label`})],J.prototype,`successLabel`,2),g([v({attribute:`error-label`})],J.prototype,`errorLabel`,2),g([v({attribute:`feedback-duration`,type:Number})],J.prototype,`feedbackDuration`,2),g([v({attribute:`tooltip-placement`,reflect:!0})],J.prototype,`tooltipPlacement`,2),g([v({reflect:!0})],J.prototype,`tooltip`,2),g([y(`status`)],J.prototype,`handleStatusChange`,1),g([y([`copyLabel`,`successLabel`,`errorLabel`])],J.prototype,`handleLabelChange`,1),g([y([`tooltipPlacement`,`disabled`],{waitUntilFirstUpdate:!0})],J.prototype,`handleTooltipOptionsChange`,1),g([y(`tooltip`,{waitUntilFirstUpdate:!0})],J.prototype,`handleTooltipModeChange`,1),J=g([p(`wa-copy-button`)],J)})))()}function X(){return(X=e((()=>{Y(),O(),j(),E(),k(),U(),G(),C(),x(),n(),r(),_()})))()}function Z(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...s(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(u,{title:`Documentation/Langue`}),`
`,(0,Q.jsx)(t.h1,{id:`langue`,children:`Langue`}),`
`,(0,Q.jsx)(t.p,{children:`Les libellés internes des composants (fermer, copier, page précédente…) existent en français et en anglais. Le français
est la langue par défaut.`}),`
`,(0,Q.jsx)(t.h2,{id:`choisir-la-langue`,children:`Choisir la langue`}),`
`,(0,Q.jsxs)(t.p,{children:[`Un `,(0,Q.jsx)(t.code,{children:`ads-*`}),` prend, dans l'ordre :`]}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsxs)(t.li,{children:[`son propre attribut `,(0,Q.jsx)(t.code,{children:`lang`}),` ;`]}),`
`,(0,Q.jsxs)(t.li,{children:[`sinon l'attribut `,(0,Q.jsx)(t.code,{children:`lang`}),` de `,(0,Q.jsx)(t.code,{children:`<html>`}),` ;`]}),`
`,(0,Q.jsx)(t.li,{children:`sinon le français, jamais la langue du navigateur.`}),`
`]}),`
`,(0,Q.jsxs)(t.p,{children:[`Changer `,(0,Q.jsx)(t.code,{children:`<html lang>`}),` sans recharger la page change aussitôt tous les libellés. La barre d'outils de ce Storybook fait
la même chose avec « Langue ».`]}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-html`,children:`<html lang="en">
	…
	<ads-example lang="fr"></ads-example>
</html>
`})}),`
`,(0,Q.jsxs)(t.p,{children:[`Un élément Web Awesome utilisé seul, hors d'un `,(0,Q.jsx)(t.code,{children:`ads-*`}),`, garde le comportement de Web Awesome : sans `,(0,Q.jsx)(t.code,{children:`lang`}),` sur la page,
il prend la langue du navigateur, puis l'anglais. Mettre `,(0,Q.jsx)(t.code,{children:`lang`}),` sur `,(0,Q.jsx)(t.code,{children:`<html>`}),` évite cet écart.`]}),`
`,(0,Q.jsxs)(`div`,{className:`sb-unstyled docs-example`,children:[(0,Q.jsx)(`wa-copy-button`,{value:`Aucoin`}),(0,Q.jsx)(t.p,{children:`Le bouton de copie dit « Copier » ou « Copy » selon la langue, au survol ou au focus.`})]}),`
`,(0,Q.jsx)(t.h2,{id:`remplacer-un-terme`,children:`Remplacer un terme`}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.code,{children:`registerTranslation`}),` complète la traduction d'une langue déjà là, terme par terme :`]}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-js`,children:`import { registerTranslation } from "@laucoin/aucoin-design-system/i18n";

registerTranslation({ $code: "fr", $name: "Français", $dir: "ltr", close: "Fermer la fenêtre" });
`})}),`
`,(0,Q.jsxs)(t.p,{children:[`Le nom de chaque terme vient du type `,(0,Q.jsx)(t.code,{children:`AdsTranslation`}),`, que l'éditeur propose. L'import depuis le package arrive avec son
point d'entrée (#16).`]}),`
`,(0,Q.jsx)(t.h2,{id:`ajouter-une-langue`,children:`Ajouter une langue`}),`
`,(0,Q.jsxs)(t.p,{children:[`Une page dans une langue sans traduction, `,(0,Q.jsx)(t.code,{children:`lang="de"`}),` par exemple, affiche les libellés en français. Pour l'allemand,
enregistrer une traduction `,(0,Q.jsx)(t.code,{children:`de`}),` avec les termes du type `,(0,Q.jsx)(t.code,{children:`AdsTranslation`}),` :`]}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-ts`,children:`import { registerTranslation, type AdsTranslation } from "@laucoin/aucoin-design-system/i18n";

const german: Partial<AdsTranslation> = { close: "Schließen", copy: "Kopieren" };

registerTranslation({ $code: "de", $name: "Deutsch", $dir: "ltr", ...german });
`})}),`
`,(0,Q.jsxs)(t.p,{children:[`Un terme absent de la première traduction enregistrée pour une langue s'affiche en français, jamais par son nom brut,
dans les `,(0,Q.jsx)(t.code,{children:`ads-*`}),` comme dans les éléments Web Awesome. Un lecteur d'écran le lit alors avec la voix de la page : préférer
une traduction complète. Web Awesome en fournit une pour ses termes, à passer par `,(0,Q.jsx)(t.code,{children:`registerTranslation`}),` pour que les
remplacements suivants la gardent :`]}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-ts`,children:`import german from "@awesome.me/webawesome/dist/translations/de.js";
import { registerTranslation } from "@laucoin/aucoin-design-system/i18n";

registerTranslation(german);
`})}),`
`,(0,Q.jsxs)(t.p,{children:[`Une variante régionale, `,(0,Q.jsx)(t.code,{children:`en-GB`}),` par exemple, prend ses termes absents de sa langue, `,(0,Q.jsx)(t.code,{children:`en`}),`.`]})]})}function re(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Z,{...e})}):Z(e)}var Q;function $(){return($=e((()=>{Q=c(),l(),ee(),X()})))()}$();export{re as default};