import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{a as i,c as a,o}from"./chunk.NX2QTWKA-DRtbrk-V.js";import{M as s,b as c,j as l,o as u,s as d}from"./blocks-EqtAjejy.js";import{_ as f,a as p,b as m,d as h,h as g,i as _,l as v,m as y,n as b,o as x,p as S,r as C,t as w,v as T,y as E}from"./chunk.GLCHG5AS-CsbZkvoO.js";import{c as D,o as O,s as k,t as A}from"./chunk.YCAMRFQL-XsQp8sEw.js";import{n as j}from"./chunk.JATN5J6W-CEhVNYMG.js";import{n as M,t as N}from"./class-map-BKyJsXrQ.js";import{n as P,r as F}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as I,t as L}from"./chunk.YQNBAO2Z-Ct27RRZw.js";var R;function z(){return(z=e((()=>{R=class extends Event{constructor(e){super(`wa-copy`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}var B;function V(){return(V=e((()=>{r(),B=n`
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
`})))()}var H;function U(){return(U=e((()=>{r(),H=n`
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
`})))()}var W,G,K;function q(){return(q=e((()=>{z(),I(),V(),U(),P(),o(),g(),_(),m(),r(),p(),N(),W=`wa-internal-tooltip`,G=`__waCopyButtonAssignedId`,K=class extends b{constructor(){super(...arguments),this.localize=new i(this),this.isCopying=!1,this.status=`rest`,this.hasCustomTrigger=!1,this.customTriggerEl=null,this.lightTooltip=null,this.feedbackTimeout=null,this.value=``,this.from=``,this.disabled=!1,this.copyLabel=``,this.successLabel=``,this.errorLabel=``,this.feedbackDuration=1e3,this.tooltipPlacement=`top`,this.tooltip=`full`,this.handleDefaultSlotChange=()=>{let e=(this.defaultSlot?.assignedElements({flatten:!0})??[]).find(e=>e instanceof HTMLElement)??null;e!==this.customTriggerEl&&(this.releaseAssignedId(this.customTriggerEl),this.customTriggerEl=e),this.hasCustomTrigger=e!==null,e&&this.tooltip!==`none`?(e.id||(e.id=F(`wa-copy-button-trigger-`),e[G]=!0),this.ensureLightTooltip()):this.removeLightTooltip()}}get activeTooltip(){return this.lightTooltip??this.shadowTooltip??null}get currentLabel(){return this.status===`success`?this.successLabel||this.localize.term(`copied`):this.status===`error`?this.errorLabel||this.localize.term(`error`):this.copyLabel||this.localize.term(`copy`)}firstUpdated(e){super.firstUpdated(e),this.didSSR?this.updateComplete.then(()=>{this.handleDefaultSlotChange()}):this.handleDefaultSlotChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeLightTooltip()}handleStatusChange(){this.customStates.set(`success`,this.status===`success`),this.customStates.set(`error`,this.status===`error`),this.syncTooltipText(),(this.status===`success`||this.status===`error`)&&L(this.currentLabel,`polite`)}handleLabelChange(){this.syncTooltipText()}handleTooltipOptionsChange(){this.lightTooltip&&(this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled)}handleTooltipModeChange(e){this.tooltip===`none`?this.removeLightTooltip():e===`none`?this.handleDefaultSlotChange():this.lightTooltip&&this.lightTooltip.setAttribute(`trigger`,this.tooltip===`copy`?`manual`:`hover focus`)}releaseAssignedId(e){e&&e[G]&&(e.removeAttribute(`id`),delete e[G])}ensureLightTooltip(){if(!this.customTriggerEl)return;let e=this.tooltip===`copy`?`manual`:`hover focus`;if(this.lightTooltip)this.lightTooltip.setAttribute(`for`,this.customTriggerEl.id),this.lightTooltip.setAttribute(`trigger`,e),this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled,this.lightTooltip.textContent=this.currentLabel;else{let t=document.createElement(`wa-tooltip`);t.setAttribute(`slot`,W),t.setAttribute(`part`,`feedback`),t.setAttribute(`trigger`,e),t.dataset.copyButtonTooltip=``,t.setAttribute(`for`,this.customTriggerEl.id),t.placement=this.tooltipPlacement,t.disabled=this.disabled,t.textContent=this.currentLabel,this.appendChild(t),this.lightTooltip=t}}removeLightTooltip(){this.lightTooltip&&=(this.releaseAssignedId(this.customTriggerEl),this.lightTooltip.remove(),null)}syncTooltipText(){this.lightTooltip&&(this.lightTooltip.textContent=this.currentLabel)}async handleCopy(){if(this.disabled||this.isCopying)return;this.isCopying=!0;let e=this.value;if(this.from){let t=this.getRootNode(),n=this.from.includes(`.`),r=this.from.includes(`[`)&&this.from.includes(`]`),i=this.from,a=``;n?[i,a]=this.from.trim().split(`.`):r&&([i,a]=this.from.trim().replace(/\]$/,``).split(`[`));let o=`getElementById`in t?t.getElementById(i):null;if(o)e=r?o.getAttribute(a)||``:n?o[a]||``:o.textContent||``;else{this.showStatus(`error`),this.dispatchEvent(new y);return}}if(!e)this.showStatus(`error`),this.dispatchEvent(new y);else try{await navigator.clipboard.writeText(e),this.showStatus(`success`),this.dispatchEvent(new R({value:e}))}catch{this.showStatus(`error`),this.dispatchEvent(new y)}}async showStatus(e){if(this.status=e,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await j(this.copyIcon,`hide`),this.copyIcon.hidden=!0,t.hidden=!1,await j(t,`show`)}await this.updateComplete;let t=this.tooltip===`none`?null:this.activeTooltip,n=null;t&&(t.show(),n=new Promise(e=>{t.addEventListener(`wa-after-hide`,()=>{this.feedbackTimeout!==null&&(clearTimeout(this.feedbackTimeout),this.feedbackTimeout=null),e()},{once:!0}),this.feedbackTimeout=window.setTimeout(async()=>{this.feedbackTimeout=null,await t.hide(),e()},this.feedbackDuration)})),setTimeout(async()=>{if(n&&await n,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await j(t,`hide`),t.hidden=!0,this.copyIcon.hidden=!1,await j(this.copyIcon,`show`)}this.status=`rest`,this.isCopying=!1},this.feedbackDuration)}render(){let e=!this.hasCustomTrigger&&this.tooltip!==`none`,n=this.tooltip===`copy`?`manual`:`hover focus`;return this.didSSR&&!this.hasUpdated&&(e=!1),t`<div part="copy-button" class="copy-button__trigger" @click=${this.handleCopy}><!--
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

  -->${e?t`<wa-tooltip
            part="feedback"
            for="copy-button"
            placement=${this.tooltipPlacement}
            trigger=${n}
            class=${M({"copy-button-tooltip":!0,"copy-button-tooltip-success":this.status===`success`,"copy-button-tooltip-error":this.status===`error`})}
            ?disabled=${this.disabled}
            >${this.currentLabel}</wa-tooltip>`:``}<!--
        --><slot name="${W}"></slot><!--
    --></div>`}},K.css=[C,B,H],E([x(`slot[name="copy-icon"]`)],K.prototype,`copyIcon`,2),E([x(`slot[name="success-icon"]`)],K.prototype,`successIcon`,2),E([x(`slot[name="error-icon"]`)],K.prototype,`errorIcon`,2),E([x(`slot:not([name])`)],K.prototype,`defaultSlot`,2),E([x(`wa-tooltip[part="feedback"]`)],K.prototype,`shadowTooltip`,2),E([v()],K.prototype,`isCopying`,2),E([v()],K.prototype,`status`,2),E([v()],K.prototype,`hasCustomTrigger`,2),E([h()],K.prototype,`value`,2),E([h()],K.prototype,`from`,2),E([h({type:Boolean,reflect:!0})],K.prototype,`disabled`,2),E([h({attribute:`copy-label`})],K.prototype,`copyLabel`,2),E([h({attribute:`success-label`})],K.prototype,`successLabel`,2),E([h({attribute:`error-label`})],K.prototype,`errorLabel`,2),E([h({attribute:`feedback-duration`,type:Number})],K.prototype,`feedbackDuration`,2),E([h({attribute:`tooltip-placement`,reflect:!0})],K.prototype,`tooltipPlacement`,2),E([h({reflect:!0})],K.prototype,`tooltip`,2),E([f(`status`)],K.prototype,`handleStatusChange`,1),E([f([`copyLabel`,`successLabel`,`errorLabel`])],K.prototype,`handleLabelChange`,1),E([f([`tooltipPlacement`,`disabled`],{waitUntilFirstUpdate:!0})],K.prototype,`handleTooltipOptionsChange`,1),E([f(`tooltip`,{waitUntilFirstUpdate:!0})],K.prototype,`handleTooltipModeChange`,1),K=E([S(`wa-copy-button`)],K)})))()}function J(){return(J=e((()=>{q(),A(),D(),O(),k(),V(),U(),w(),T(),o(),a(),_()})))()}function Y(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...s(),...e.components};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(u,{title:`Documentation/Langue`}),`
`,(0,Z.jsx)(t.h1,{id:`langue`,children:`Langue`}),`
`,(0,Z.jsx)(t.p,{children:`Les libellés internes des composants (fermer, copier, page précédente…) existent en français et en anglais. Le français
est la langue par défaut.`}),`
`,(0,Z.jsx)(t.h2,{id:`choisir-la-langue`,children:`Choisir la langue`}),`
`,(0,Z.jsxs)(t.p,{children:[`Un `,(0,Z.jsx)(t.code,{children:`ads-*`}),` prend, dans l'ordre :`]}),`
`,(0,Z.jsxs)(t.ol,{children:[`
`,(0,Z.jsxs)(t.li,{children:[`son propre attribut `,(0,Z.jsx)(t.code,{children:`lang`}),` ;`]}),`
`,(0,Z.jsxs)(t.li,{children:[`sinon l'attribut `,(0,Z.jsx)(t.code,{children:`lang`}),` de `,(0,Z.jsx)(t.code,{children:`<html>`}),` ;`]}),`
`,(0,Z.jsx)(t.li,{children:`sinon le français, jamais la langue du navigateur.`}),`
`]}),`
`,(0,Z.jsxs)(t.p,{children:[`Changer `,(0,Z.jsx)(t.code,{children:`<html lang>`}),` sans recharger la page change aussitôt tous les libellés. La barre d'outils de ce Storybook fait
la même chose avec « Langue ».`]}),`
`,(0,Z.jsx)(t.pre,{children:(0,Z.jsx)(t.code,{className:`language-html`,children:`<html lang="en">
	…
	<ads-example lang="fr"></ads-example>
</html>
`})}),`
`,(0,Z.jsxs)(t.p,{children:[`Un élément Web Awesome utilisé seul, hors d'un `,(0,Z.jsx)(t.code,{children:`ads-*`}),`, garde le comportement de Web Awesome : sans `,(0,Z.jsx)(t.code,{children:`lang`}),` sur la page,
il prend la langue du navigateur, puis l'anglais. Mettre `,(0,Z.jsx)(t.code,{children:`lang`}),` sur `,(0,Z.jsx)(t.code,{children:`<html>`}),` évite cet écart.`]}),`
`,(0,Z.jsxs)(`div`,{className:`sb-unstyled docs-example`,children:[(0,Z.jsx)(`wa-copy-button`,{value:`Aucoin`}),(0,Z.jsx)(t.p,{children:`Le bouton de copie dit « Copier » ou « Copy » selon la langue, au survol ou au focus.`})]}),`
`,(0,Z.jsx)(t.h2,{id:`remplacer-un-terme`,children:`Remplacer un terme`}),`
`,(0,Z.jsxs)(t.p,{children:[(0,Z.jsx)(t.code,{children:`registerTranslation`}),` complète la traduction d'une langue déjà là, terme par terme :`]}),`
`,(0,Z.jsx)(t.pre,{children:(0,Z.jsx)(t.code,{className:`language-js`,children:`import { registerTranslation } from "@laucoin/aucoin-design-system/i18n";

registerTranslation({ $code: "fr", $name: "Français", $dir: "ltr", close: "Fermer la fenêtre" });
`})}),`
`,(0,Z.jsxs)(t.p,{children:[`Le nom de chaque terme vient du type `,(0,Z.jsx)(t.code,{children:`AdsTranslation`}),`, que l'éditeur propose. L'import depuis le package arrive avec son
point d'entrée (#16).`]}),`
`,(0,Z.jsx)(t.h2,{id:`ajouter-une-langue`,children:`Ajouter une langue`}),`
`,(0,Z.jsxs)(t.p,{children:[`Une page dans une langue sans traduction, `,(0,Z.jsx)(t.code,{children:`lang="de"`}),` par exemple, affiche les libellés en français. Pour l'allemand,
enregistrer une traduction `,(0,Z.jsx)(t.code,{children:`de`}),` avec les termes du type `,(0,Z.jsx)(t.code,{children:`AdsTranslation`}),` :`]}),`
`,(0,Z.jsx)(t.pre,{children:(0,Z.jsx)(t.code,{className:`language-ts`,children:`import { registerTranslation, type AdsTranslation } from "@laucoin/aucoin-design-system/i18n";

const german: Partial<AdsTranslation> = { close: "Schließen", copy: "Kopieren" };

registerTranslation({ $code: "de", $name: "Deutsch", $dir: "ltr", ...german });
`})}),`
`,(0,Z.jsxs)(t.p,{children:[`Un terme absent de la première traduction enregistrée pour une langue s'affiche en français, jamais par son nom brut,
dans les `,(0,Z.jsx)(t.code,{children:`ads-*`}),` comme dans les éléments Web Awesome. Un lecteur d'écran le lit alors avec la voix de la page : préférer
une traduction complète. Web Awesome en fournit une pour ses termes, à passer par `,(0,Z.jsx)(t.code,{children:`registerTranslation`}),` pour que les
remplacements suivants la gardent :`]}),`
`,(0,Z.jsx)(t.pre,{children:(0,Z.jsx)(t.code,{className:`language-ts`,children:`import german from "@awesome.me/webawesome/dist/translations/de.js";
import { registerTranslation } from "@laucoin/aucoin-design-system/i18n";

registerTranslation(german);
`})}),`
`,(0,Z.jsxs)(t.p,{children:[`Une variante régionale, `,(0,Z.jsx)(t.code,{children:`en-GB`}),` par exemple, prend ses termes absents de sa langue, `,(0,Z.jsx)(t.code,{children:`en`}),`.`]})]})}function X(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,Z.jsx)(t,{...e,children:(0,Z.jsx)(Y,{...e})}):Y(e)}var Z;function Q(){return(Q=e((()=>{Z=c(),l(),d(),J()})))()}Q();export{X as default};