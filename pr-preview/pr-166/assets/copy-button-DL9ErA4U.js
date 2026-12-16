import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{i as a,n as o,t as s}from"./chunk.I44XFDAB-55LtOtLy.js";import{a as c,c as l,f as u,i as d,m as f,n as p,p as m,r as h,t as g,u as _}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as v,t as y}from"./i18n-D78WQ9jO.js";import{i as b,n as x,r as S,t as C}from"./chunk.GLCHG5AS-admwikUh.js";import{n as w}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as T,t as E}from"./class-map-BAdROByN.js";import{t as D}from"./icon-DFfTLSi3.js";import{n as O,t as k}from"./chunk.HEEBTYY6-HEEfd5iY.js";import{n as A,r as j}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as M}from"./chunk.JATN5J6W-CVtbcoWb.js";import{l as N,n as P}from"./chunk.VPYLFBIX-y8fng_2V.js";import{n as F,t as I}from"./chunk.YQNBAO2Z-Ct27RRZw.js";import{n as L,r as R}from"./chunk.YCAMRFQL-CX2sEQLc.js";var z;function B(){return(B=e((()=>{z=class extends Event{constructor(e){super(`wa-copy`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}var V;function H(){return(H=e((()=>{i(),V=n`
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
`})))()}var U,W,G;function K(){return(K=e((()=>{B(),F(),k(),H(),A(),o(),S(),h(),f(),i(),d(),E(),U=`wa-internal-tooltip`,W=`__waCopyButtonAssignedId`,G=class extends g{constructor(){super(...arguments),this.localize=new s(this),this.isCopying=!1,this.status=`rest`,this.hasCustomTrigger=!1,this.customTriggerEl=null,this.lightTooltip=null,this.feedbackTimeout=null,this.value=``,this.from=``,this.disabled=!1,this.copyLabel=``,this.successLabel=``,this.errorLabel=``,this.feedbackDuration=1e3,this.tooltipPlacement=`top`,this.tooltip=`full`,this.handleDefaultSlotChange=()=>{let e=(this.defaultSlot?.assignedElements({flatten:!0})??[]).find(e=>e instanceof HTMLElement)??null;e!==this.customTriggerEl&&(this.releaseAssignedId(this.customTriggerEl),this.customTriggerEl=e),this.hasCustomTrigger=e!==null,e&&this.tooltip!==`none`?(e.id||(e.id=j(`wa-copy-button-trigger-`),e[W]=!0),this.ensureLightTooltip()):this.removeLightTooltip()}}get activeTooltip(){return this.lightTooltip??this.shadowTooltip??null}get currentLabel(){return this.status===`success`?this.successLabel||this.localize.term(`copied`):this.status===`error`?this.errorLabel||this.localize.term(`error`):this.copyLabel||this.localize.term(`copy`)}firstUpdated(e){super.firstUpdated(e),this.didSSR?this.updateComplete.then(()=>{this.handleDefaultSlotChange()}):this.handleDefaultSlotChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeLightTooltip()}handleStatusChange(){this.customStates.set(`success`,this.status===`success`),this.customStates.set(`error`,this.status===`error`),this.syncTooltipText(),(this.status===`success`||this.status===`error`)&&I(this.currentLabel,`polite`)}handleLabelChange(){this.syncTooltipText()}handleTooltipOptionsChange(){this.lightTooltip&&(this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled)}handleTooltipModeChange(e){this.tooltip===`none`?this.removeLightTooltip():e===`none`?this.handleDefaultSlotChange():this.lightTooltip&&this.lightTooltip.setAttribute(`trigger`,this.tooltip===`copy`?`manual`:`hover focus`)}releaseAssignedId(e){e&&e[W]&&(e.removeAttribute(`id`),delete e[W])}ensureLightTooltip(){if(!this.customTriggerEl)return;let e=this.tooltip===`copy`?`manual`:`hover focus`;if(this.lightTooltip)this.lightTooltip.setAttribute(`for`,this.customTriggerEl.id),this.lightTooltip.setAttribute(`trigger`,e),this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled,this.lightTooltip.textContent=this.currentLabel;else{let t=document.createElement(`wa-tooltip`);t.setAttribute(`slot`,U),t.setAttribute(`part`,`feedback`),t.setAttribute(`trigger`,e),t.dataset.copyButtonTooltip=``,t.setAttribute(`for`,this.customTriggerEl.id),t.placement=this.tooltipPlacement,t.disabled=this.disabled,t.textContent=this.currentLabel,this.appendChild(t),this.lightTooltip=t}}removeLightTooltip(){this.lightTooltip&&=(this.releaseAssignedId(this.customTriggerEl),this.lightTooltip.remove(),null)}syncTooltipText(){this.lightTooltip&&(this.lightTooltip.textContent=this.currentLabel)}async handleCopy(){if(this.disabled||this.isCopying)return;this.isCopying=!0;let e=this.value;if(this.from){let t=this.getRootNode(),n=this.from.includes(`.`),r=this.from.includes(`[`)&&this.from.includes(`]`),i=this.from,a=``;n?[i,a]=this.from.trim().split(`.`):r&&([i,a]=this.from.trim().replace(/\]$/,``).split(`[`));let o=`getElementById`in t?t.getElementById(i):null;if(o)e=r?o.getAttribute(a)||``:n?o[a]||``:o.textContent||``;else{this.showStatus(`error`),this.dispatchEvent(new x);return}}if(!e)this.showStatus(`error`),this.dispatchEvent(new x);else try{await navigator.clipboard.writeText(e),this.showStatus(`success`),this.dispatchEvent(new z({value:e}))}catch{this.showStatus(`error`),this.dispatchEvent(new x)}}async showStatus(e){if(this.status=e,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await M(this.copyIcon,`hide`),this.copyIcon.hidden=!0,t.hidden=!1,await M(t,`show`)}await this.updateComplete;let t=this.tooltip===`none`?null:this.activeTooltip,n=null;t&&(t.show(),n=new Promise(e=>{t.addEventListener(`wa-after-hide`,()=>{this.feedbackTimeout!==null&&(clearTimeout(this.feedbackTimeout),this.feedbackTimeout=null),e()},{once:!0}),this.feedbackTimeout=window.setTimeout(async()=>{this.feedbackTimeout=null,await t.hide(),e()},this.feedbackDuration)})),setTimeout(async()=>{if(n&&await n,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await M(t,`hide`),t.hidden=!0,this.copyIcon.hidden=!1,await M(this.copyIcon,`show`)}this.status=`rest`,this.isCopying=!1},this.feedbackDuration)}render(){let e=!this.hasCustomTrigger&&this.tooltip!==`none`,n=this.tooltip===`copy`?`manual`:`hover focus`;return this.didSSR&&!this.hasUpdated&&(e=!1),t`<div part="copy-button" class="copy-button__trigger" @click=${this.handleCopy}><!--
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
            class=${T({"copy-button-tooltip":!0,"copy-button-tooltip-success":this.status===`success`,"copy-button-tooltip-error":this.status===`error`})}
            ?disabled=${this.disabled}
            >${this.currentLabel}</wa-tooltip>`:``}<!--
        --><slot name="${U}"></slot><!--
    --></div>`}},G.css=[p,O,V],m([c(`slot[name="copy-icon"]`)],G.prototype,`copyIcon`,2),m([c(`slot[name="success-icon"]`)],G.prototype,`successIcon`,2),m([c(`slot[name="error-icon"]`)],G.prototype,`errorIcon`,2),m([c(`slot:not([name])`)],G.prototype,`defaultSlot`,2),m([c(`wa-tooltip[part="feedback"]`)],G.prototype,`shadowTooltip`,2),m([l()],G.prototype,`isCopying`,2),m([l()],G.prototype,`status`,2),m([l()],G.prototype,`hasCustomTrigger`,2),m([_()],G.prototype,`value`,2),m([_()],G.prototype,`from`,2),m([_({type:Boolean,reflect:!0})],G.prototype,`disabled`,2),m([_({attribute:`copy-label`})],G.prototype,`copyLabel`,2),m([_({attribute:`success-label`})],G.prototype,`successLabel`,2),m([_({attribute:`error-label`})],G.prototype,`errorLabel`,2),m([_({attribute:`feedback-duration`,type:Number})],G.prototype,`feedbackDuration`,2),m([_({attribute:`tooltip-placement`,reflect:!0})],G.prototype,`tooltipPlacement`,2),m([_({reflect:!0})],G.prototype,`tooltip`,2),m([w(`status`)],G.prototype,`handleStatusChange`,1),m([w([`copyLabel`,`successLabel`,`errorLabel`])],G.prototype,`handleLabelChange`,1),m([w([`tooltipPlacement`,`disabled`],{waitUntilFirstUpdate:!0})],G.prototype,`handleTooltipOptionsChange`,1),m([w(`tooltip`,{waitUntilFirstUpdate:!0})],G.prototype,`handleTooltipModeChange`,1),G=m([u(`wa-copy-button`)],G)})))()}function q(){return(q=e((()=>{K(),L(),R(),P(),N(),k(),H(),C(),b(),o(),a(),h()})))()}var J,Y;function X(){return(X=e((()=>{q(),i(),v(),D(),J=[`wa-show`,`wa-after-show`,`wa-hide`,`wa-after-hide`,`wa-reposition`],Y=class extends r{static properties={value:{reflect:!0},copyLabel:{attribute:`copy-label`,reflect:!0},successLabel:{attribute:`success-label`,reflect:!0},errorLabel:{attribute:`error-label`,reflect:!0},disabled:{type:Boolean,reflect:!0},lang:{reflect:!0}};static styles=n`
		:host {
			display: inline-flex;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		wa-copy-button {
			font-family: var(--wa-font-family-body);
			font-weight: var(--wa-font-weight-body);
			overflow-wrap: anywhere;
		}

		wa-copy-button:state(success) {
			color: var(--wa-color-success-on-quiet);
		}

		wa-copy-button:state(error) {
			color: var(--wa-color-danger-on-quiet);
		}

		wa-copy-button[disabled]::part(button) {
			color: var(--ads-disabled-content);
			opacity: 1;
		}
	`;localize=new y(this);constructor(){super(),this.value=``,this.copyLabel=``,this.successLabel=``,this.errorLabel=``,this.disabled=!1;for(let e of J)this.addEventListener(e,this.stopEvent)}click(){this.nativeButton?.click()}focus(e){this.nativeButton?.focus(e)}render(){return t`<wa-copy-button
			exportparts="button"
			lang=${this.labelLanguage}
			.value=${this.value}
			copy-label=${this.copyLabel||this.localize.term(`copy`)}
			success-label=${this.successLabel||this.localize.term(`copied`)}
			error-label=${this.errorLabel||this.localize.adsTerm(`copyFailed`)}
			?disabled=${this.disabled}
			@wa-copy=${this.emitCopy}
			@wa-error=${this.emitError}
		>
			<ads-icon slot="copy-icon" name="copy" variant="regular"></ads-icon>
			<ads-icon slot="success-icon" name="check"></ads-icon>
			<ads-icon slot="error-icon" name="xmark"></ads-icon>
		</wa-copy-button>`}get nativeButton(){return this.shadowRoot?.querySelector(`wa-copy-button`)?.shadowRoot?.querySelector(`button`)??null}get labelLanguage(){let e=this.lang||document.documentElement.lang;return[this.copyLabel,this.successLabel,this.errorLabel].some(Boolean)&&e||this.localize.lang()}stopEvent=e=>{e.stopImmediatePropagation()};emitCopy=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-copy`,{detail:{value:e.detail.value}}))};emitError=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-error`))}},customElements.define(`ads-copy-button`,Y)})))()}export{X as t};