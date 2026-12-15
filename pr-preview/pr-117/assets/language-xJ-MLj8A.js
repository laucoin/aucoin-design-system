import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-CAjBEJ8d.js";import{c as i,h as a,t as o}from"./lit-C-yi4tJF.js";import{M as s,b as ee,j as te,o as ne,s as re}from"./blocks-DGrD03i6.js";import{a as c,c as l,f as u,i as d,m as f,n as ie,p,r as m,t as h,u as g}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as _,n as v,o as ae,r as y,t as oe}from"./chunk.GLCHG5AS-tR78z6-z.js";import{n as b,t as x}from"./class-map-BKyJsXrQ.js";import{c as se,d as ce,f as le,l as ue,n as S,o as de,p as C,s as w,u as fe}from"./chunk.JATN5J6W-Dx7ZcFmQ.js";import{i as T,n as pe,r as me,t as he}from"./chunk.3H2FQERJ-Dhy4jYP-.js";import{n as E,r as D}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as O,r as ge,t as _e}from"./chunk.VPYLFBIX-Dh2X05sz.js";var k;function A(){return(A=e((()=>{k=class extends Event{constructor(e){super(`wa-copy`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}function j(e){let t=document.createElement(`div`);return t.setAttribute(`role`,`log`),t.setAttribute(`aria-live`,e),t.setAttribute(`aria-relevant`,`additions`),Object.assign(t.style,{position:`absolute`,width:`1px`,height:`1px`,margin:`-1px`,padding:`0`,border:`0`,overflow:`hidden`,clip:`rect(0 0 0 0)`,clipPath:`inset(50%)`,whiteSpace:`nowrap`}),t}function ve(e){return e===`assertive`?P??=document.body.appendChild(j(`assertive`)):N??=document.body.appendChild(j(`polite`))}function M(e,t=`polite`){if(!e)return;let n=ve(t),r=document.createElement(`div`);r.textContent=e,n.appendChild(r),setTimeout(()=>r.remove(),F)}var N,P,F;function I(){return(I=e((()=>{N=null,P=null,F=7e3})))()}var L;function R(){return(R=e((()=>{o(),L=a`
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
`})))()}var z;function B(){return(B=e((()=>{o(),z=a`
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
`})))()}var V,H,U;function W(){return(W=e((()=>{A(),I(),R(),B(),E(),n(),y(),m(),f(),o(),d(),x(),V=`wa-internal-tooltip`,H=`__waCopyButtonAssignedId`,U=class extends h{constructor(){super(...arguments),this.localize=new t(this),this.isCopying=!1,this.status=`rest`,this.hasCustomTrigger=!1,this.customTriggerEl=null,this.lightTooltip=null,this.feedbackTimeout=null,this.value=``,this.from=``,this.disabled=!1,this.copyLabel=``,this.successLabel=``,this.errorLabel=``,this.feedbackDuration=1e3,this.tooltipPlacement=`top`,this.tooltip=`full`,this.handleDefaultSlotChange=()=>{let e=(this.defaultSlot?.assignedElements({flatten:!0})??[]).find(e=>e instanceof HTMLElement)??null;e!==this.customTriggerEl&&(this.releaseAssignedId(this.customTriggerEl),this.customTriggerEl=e),this.hasCustomTrigger=e!==null,e&&this.tooltip!==`none`?(e.id||(e.id=D(`wa-copy-button-trigger-`),e[H]=!0),this.ensureLightTooltip()):this.removeLightTooltip()}}get activeTooltip(){return this.lightTooltip??this.shadowTooltip??null}get currentLabel(){return this.status===`success`?this.successLabel||this.localize.term(`copied`):this.status===`error`?this.errorLabel||this.localize.term(`error`):this.copyLabel||this.localize.term(`copy`)}firstUpdated(e){super.firstUpdated(e),this.didSSR?this.updateComplete.then(()=>{this.handleDefaultSlotChange()}):this.handleDefaultSlotChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeLightTooltip()}handleStatusChange(){this.customStates.set(`success`,this.status===`success`),this.customStates.set(`error`,this.status===`error`),this.syncTooltipText(),(this.status===`success`||this.status===`error`)&&M(this.currentLabel,`polite`)}handleLabelChange(){this.syncTooltipText()}handleTooltipOptionsChange(){this.lightTooltip&&(this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled)}handleTooltipModeChange(e){this.tooltip===`none`?this.removeLightTooltip():e===`none`?this.handleDefaultSlotChange():this.lightTooltip&&this.lightTooltip.setAttribute(`trigger`,this.tooltip===`copy`?`manual`:`hover focus`)}releaseAssignedId(e){e&&e[H]&&(e.removeAttribute(`id`),delete e[H])}ensureLightTooltip(){if(!this.customTriggerEl)return;let e=this.tooltip===`copy`?`manual`:`hover focus`;if(this.lightTooltip)this.lightTooltip.setAttribute(`for`,this.customTriggerEl.id),this.lightTooltip.setAttribute(`trigger`,e),this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled,this.lightTooltip.textContent=this.currentLabel;else{let t=document.createElement(`wa-tooltip`);t.setAttribute(`slot`,V),t.setAttribute(`part`,`feedback`),t.setAttribute(`trigger`,e),t.dataset.copyButtonTooltip=``,t.setAttribute(`for`,this.customTriggerEl.id),t.placement=this.tooltipPlacement,t.disabled=this.disabled,t.textContent=this.currentLabel,this.appendChild(t),this.lightTooltip=t}}removeLightTooltip(){this.lightTooltip&&=(this.releaseAssignedId(this.customTriggerEl),this.lightTooltip.remove(),null)}syncTooltipText(){this.lightTooltip&&(this.lightTooltip.textContent=this.currentLabel)}async handleCopy(){if(this.disabled||this.isCopying)return;this.isCopying=!0;let e=this.value;if(this.from){let t=this.getRootNode(),n=this.from.includes(`.`),r=this.from.includes(`[`)&&this.from.includes(`]`),i=this.from,a=``;n?[i,a]=this.from.trim().split(`.`):r&&([i,a]=this.from.trim().replace(/\]$/,``).split(`[`));let o=`getElementById`in t?t.getElementById(i):null;if(o)e=r?o.getAttribute(a)||``:n?o[a]||``:o.textContent||``;else{this.showStatus(`error`),this.dispatchEvent(new v);return}}if(!e)this.showStatus(`error`),this.dispatchEvent(new v);else try{await navigator.clipboard.writeText(e),this.showStatus(`success`),this.dispatchEvent(new k({value:e}))}catch{this.showStatus(`error`),this.dispatchEvent(new v)}}async showStatus(e){if(this.status=e,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await S(this.copyIcon,`hide`),this.copyIcon.hidden=!0,t.hidden=!1,await S(t,`show`)}await this.updateComplete;let t=this.tooltip===`none`?null:this.activeTooltip,n=null;t&&(t.show(),n=new Promise(e=>{t.addEventListener(`wa-after-hide`,()=>{this.feedbackTimeout!==null&&(clearTimeout(this.feedbackTimeout),this.feedbackTimeout=null),e()},{once:!0}),this.feedbackTimeout=window.setTimeout(async()=>{this.feedbackTimeout=null,await t.hide(),e()},this.feedbackDuration)})),setTimeout(async()=>{if(n&&await n,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await S(t,`hide`),t.hidden=!0,this.copyIcon.hidden=!1,await S(this.copyIcon,`show`)}this.status=`rest`,this.isCopying=!1},this.feedbackDuration)}render(){let e=!this.hasCustomTrigger&&this.tooltip!==`none`,t=this.tooltip===`copy`?`manual`:`hover focus`;return this.didSSR&&!this.hasUpdated&&(e=!1),i`<div part="copy-button" class="copy-button__trigger" @click=${this.handleCopy}><!--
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
            class=${b({"copy-button-tooltip":!0,"copy-button-tooltip-success":this.status===`success`,"copy-button-tooltip-error":this.status===`error`})}
            ?disabled=${this.disabled}
            >${this.currentLabel}</wa-tooltip>`:``}<!--
        --><slot name="${V}"></slot><!--
    --></div>`}},U.css=[ie,L,z],p([c(`slot[name="copy-icon"]`)],U.prototype,`copyIcon`,2),p([c(`slot[name="success-icon"]`)],U.prototype,`successIcon`,2),p([c(`slot[name="error-icon"]`)],U.prototype,`errorIcon`,2),p([c(`slot:not([name])`)],U.prototype,`defaultSlot`,2),p([c(`wa-tooltip[part="feedback"]`)],U.prototype,`shadowTooltip`,2),p([l()],U.prototype,`isCopying`,2),p([l()],U.prototype,`status`,2),p([l()],U.prototype,`hasCustomTrigger`,2),p([g()],U.prototype,`value`,2),p([g()],U.prototype,`from`,2),p([g({type:Boolean,reflect:!0})],U.prototype,`disabled`,2),p([g({attribute:`copy-label`})],U.prototype,`copyLabel`,2),p([g({attribute:`success-label`})],U.prototype,`successLabel`,2),p([g({attribute:`error-label`})],U.prototype,`errorLabel`,2),p([g({attribute:`feedback-duration`,type:Number})],U.prototype,`feedbackDuration`,2),p([g({attribute:`tooltip-placement`,reflect:!0})],U.prototype,`tooltipPlacement`,2),p([g({reflect:!0})],U.prototype,`tooltip`,2),p([_(`status`)],U.prototype,`handleStatusChange`,1),p([_([`copyLabel`,`successLabel`,`errorLabel`])],U.prototype,`handleLabelChange`,1),p([_([`tooltipPlacement`,`disabled`],{waitUntilFirstUpdate:!0})],U.prototype,`handleTooltipOptionsChange`,1),p([_(`tooltip`,{waitUntilFirstUpdate:!0})],U.prototype,`handleTooltipModeChange`,1),U=p([u(`wa-copy-button`)],U)})))()}var G;function K(){return(K=e((()=>{o(),G=a`
  :host {
    --max-width: 30ch;

    /** These styles are added so we don't interfere in the DOM. */
    display: inline-block;
    position: absolute;

    /** Defaults for inherited CSS properties */
    color: var(--wa-tooltip-content-color);
    font-size: var(--wa-tooltip-font-size);
    line-height: var(--wa-tooltip-line-height);
    text-align: start;
    white-space: normal;
  }

  .tooltip {
    --arrow-size: var(--wa-tooltip-arrow-size);
    --arrow-color: var(--wa-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: 1000;
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--wa-tooltip-border-radius);
    background-color: var(--wa-tooltip-background-color);
    border: var(--wa-tooltip-border-width) var(--wa-tooltip-border-style) var(--wa-tooltip-border-color);
    padding: 0.25em 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  .tooltip {
    --popup-border-width: var(--wa-tooltip-border-width);

    /* Inset box-shadow, not a border: Safari seams a clip-path edge that runs along a border. */
    &::part(arrow) {
      box-shadow: inset calc(-1 * var(--wa-tooltip-border-width)) calc(-1 * var(--wa-tooltip-border-width)) 0 0
        var(--wa-tooltip-border-color);
    }
  }
`})))()}function q(e,t){for(;t;){if(t===e)return!0;t=t instanceof Element&&t.assignedSlot?t.assignedSlot:t.parentNode?t.parentNode:t instanceof ShadowRoot?t.host:null}return!1}var J;function Y(){return(Y=e((()=>{K(),C(),ce(),ue(),w(),O(),he(),E(),m(),f(),o(),d(),x(),J=class extends h{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement=`top`,this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger=`hover focus`,this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.openTransition={open:!1},this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger(`focus`)&&this.hide()},this.handleClick=e=>{this.hasTrigger(`click`)?this.open?this.hide():this.show():this.hasTrigger(`manual`)||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger(`focus`)&&this.show()},this.handlePointerDown=e=>{e.pointerType===`touch`||this.hasTrigger(`click`)||this.hasTrigger(`manual`)||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger(`manual`)||e.key===`Escape`&&this.open&&pe(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger(`manual`)||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger(`hover`)&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,n=!!(t&&this.anchor&&q(this.anchor,t)),r=!!(t&&q(this,t));n||r||(this.dismissedByPress=!1,this.hasTrigger(`hover`)&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<`u`&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener(`mouseout`,this.handleMouseOut),this.dismissedByPress=!1,this.requestOpen(this.open),this.id||=D(`wa-tooltip-`),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`click`,this.handleDocumentClick),T(this),this.eventController.abort(null),clearTimeout(this.hoverTimeout),this.openTransition={open:!1,promise:this.openTransition.promise},this.popup?.popup?.classList.remove(`show-with-scale`,`hide-with-scale`),this.body&&(this.body.hidden=!0),this.popup&&(this.popup.active=!1),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(` `).includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute(`aria-labelledby`)||``).split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute(`aria-labelledby`,n.join(` `)))}removeFromAriaLabelledBy(e,t){let n=(e.getAttribute(`aria-labelledby`)||``).split(/\s+/).filter(Boolean).filter(e=>e!==t);n.length>0?e.setAttribute(`aria-labelledby`,n.join(` `)):e.removeAttribute(`aria-labelledby`)}async handleOpenChange(){let e=this.openTransition,t=this.open;if(!this.isConnected||e.open===t)return e.promise;if(t&&this.disabled)return this.open=!1,e.promise;let n=t?new le:new fe(void 0,{cancelable:!this.disabled});if(this.dispatchEvent(n),this.openTransition!==e||this.open!==t)return this.openTransition.promise;if(n.defaultPrevented)return this.open=e.open,e.promise;let r={open:t};this.openTransition=r;let i=()=>this.isConnected&&this.openTransition===r&&this.open===t;return t?(this.hasTrigger(`manual`)||(document.addEventListener(`keydown`,this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener(`click`,this.handleDocumentClick,{signal:this.eventController.signal}),me(this)),this.body.hidden=!1,this.popup.active=!0):(document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`click`,this.handleDocumentClick),T(this)),this.popup.popup.classList.remove(`show-with-scale`,`hide-with-scale`),r.promise=(async()=>{await e.promise,i()&&(await S(this.popup.popup,t?`show-with-scale`:`hide-with-scale`),i()&&(t?this.popup.reposition():(this.popup.active=!1,this.body.hidden=!0),i()&&this.dispatchEvent(t?new de:new se)))})(),r.promise}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,n=this.anchor;if(t===n)return;this.dismissedByPress=!1;let{signal:r}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener(`blur`,this.handleBlur,{capture:!0,signal:r}),t.addEventListener(`focus`,this.handleFocus,{capture:!0,signal:r}),t.addEventListener(`click`,this.handleClick,{signal:r}),t.addEventListener(`pointerdown`,this.handlePointerDown,{signal:r}),t.addEventListener(`mouseover`,this.handleMouseOver,{signal:r}),t.addEventListener(`mouseout`,this.handleMouseOut,{signal:r})),n&&(this.removeFromAriaLabelledBy(n,this.id),n.removeEventListener(`blur`,this.handleBlur,{capture:!0}),n.removeEventListener(`focus`,this.handleFocus,{capture:!0}),n.removeEventListener(`click`,this.handleClick),n.removeEventListener(`pointerdown`,this.handlePointerDown),n.removeEventListener(`mouseover`,this.handleMouseOver),n.removeEventListener(`mouseout`,this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async requestOpen(e){if(this.open=e,this.isConnected)return await this.updateComplete,this.handleOpenChange()}async show(){if(!this.disabled)return this.requestOpen(!0)}hide(){return this.requestOpen(!1)}render(){return i`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${b({tooltip:!0,"tooltip-open":this.open})}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        flip
        shift
        ?arrow=${!this.withoutArrow}
        hover-bridge
        .anchor=${this.anchor}
      >
        <div part="body" class="body" hidden>
          <slot></slot>
        </div>
      </wa-popup>
    `}},J.css=G,J.dependencies={"wa-popup":_e},p([c(`slot:not([name])`)],J.prototype,`defaultSlot`,2),p([c(`.body`)],J.prototype,`body`,2),p([c(`wa-popup`)],J.prototype,`popup`,2),p([g()],J.prototype,`placement`,2),p([g({type:Boolean,reflect:!0})],J.prototype,`disabled`,2),p([g({type:Number})],J.prototype,`distance`,2),p([g({type:Boolean,reflect:!0})],J.prototype,`open`,2),p([g({type:Number})],J.prototype,`skidding`,2),p([g({attribute:`show-delay`,type:Number})],J.prototype,`showDelay`,2),p([g({attribute:`hide-delay`,type:Number})],J.prototype,`hideDelay`,2),p([g()],J.prototype,`trigger`,2),p([g({attribute:`without-arrow`,type:Boolean,reflect:!0})],J.prototype,`withoutArrow`,2),p([g()],J.prototype,`for`,2),p([l()],J.prototype,`anchor`,2),p([_(`open`,{waitUntilFirstUpdate:!0})],J.prototype,`handleOpenChange`,1),p([_(`for`)],J.prototype,`handleForChange`,1),p([_([`distance`,`placement`,`skidding`])],J.prototype,`handleOptionsChange`,1),p([_(`disabled`)],J.prototype,`handleDisabledChange`,1),J=p([u(`wa-tooltip`)],J)})))()}function X(){return(X=e((()=>{W(),Y(),K(),O(),ge(),R(),B(),oe(),ae(),n(),r(),m()})))()}function Z(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...s(),...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(ne,{title:`Documentation/Langue`}),`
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
`,(0,Q.jsxs)(t.p,{children:[`Une variante régionale, `,(0,Q.jsx)(t.code,{children:`en-GB`}),` par exemple, prend ses termes absents de sa langue, `,(0,Q.jsx)(t.code,{children:`en`}),`.`]})]})}function ye(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Z,{...e})}):Z(e)}var Q;function $(){return($=e((()=>{Q=ee(),te(),re(),X()})))()}$();export{ye as default};