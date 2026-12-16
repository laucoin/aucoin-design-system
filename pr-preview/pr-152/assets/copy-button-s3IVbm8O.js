import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,o as r,s as i,u as a}from"./iframe-BbMvRt9k.js";import{c as o,h as s,n as c,t as l}from"./lit-C-yi4tJF.js";import{a as u,c as d,f as ee,i as f,m as p,n as m,p as h,r as g,t as _,u as v}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as y,n as b,r as x,t as S}from"./chunk.GLCHG5AS-CKDsFAAc.js";import{n as C}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as w,t as T}from"./class-map-BKyJsXrQ.js";import{t as E}from"./icon-C6ytKjoh.js";import{n as D,t as O}from"./chunk.HEEBTYY6-HEEfd5iY.js";import{n as k,r as A}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{u as j}from"./chunk.PX3HMKF7-zcOhPouL.js";import{n as M,r as N}from"./chunk.YCAMRFQL-21oja_bZ.js";import{l as te,n as P}from"./chunk.VPYLFBIX-D72mNpVI.js";var F;function I(){return(I=e((()=>{F=class extends Event{constructor(e){super(`wa-copy`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}function L(e){let t=document.createElement(`div`);return t.setAttribute(`role`,`log`),t.setAttribute(`aria-live`,e),t.setAttribute(`aria-relevant`,`additions`),Object.assign(t.style,{position:`absolute`,width:`1px`,height:`1px`,margin:`-1px`,padding:`0`,border:`0`,overflow:`hidden`,clip:`rect(0 0 0 0)`,clipPath:`inset(50%)`,whiteSpace:`nowrap`}),t}function R(e){return e===`assertive`?V??=document.body.appendChild(L(`assertive`)):B??=document.body.appendChild(L(`polite`))}function z(e,t=`polite`){if(!e)return;let n=R(t),r=document.createElement(`div`);r.textContent=e,n.appendChild(r),setTimeout(()=>r.remove(),H)}var B,V,H;function U(){return(U=e((()=>{B=null,V=null,H=7e3})))()}var W;function G(){return(G=e((()=>{l(),W=s`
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
`})))()}var K,q,J;function Y(){return(Y=e((()=>{I(),U(),O(),G(),k(),n(),x(),g(),p(),l(),f(),T(),K=`wa-internal-tooltip`,q=`__waCopyButtonAssignedId`,J=class extends _{constructor(){super(...arguments),this.localize=new t(this),this.isCopying=!1,this.status=`rest`,this.hasCustomTrigger=!1,this.customTriggerEl=null,this.lightTooltip=null,this.feedbackTimeout=null,this.value=``,this.from=``,this.disabled=!1,this.copyLabel=``,this.successLabel=``,this.errorLabel=``,this.feedbackDuration=1e3,this.tooltipPlacement=`top`,this.tooltip=`full`,this.handleDefaultSlotChange=()=>{let e=(this.defaultSlot?.assignedElements({flatten:!0})??[]).find(e=>e instanceof HTMLElement)??null;e!==this.customTriggerEl&&(this.releaseAssignedId(this.customTriggerEl),this.customTriggerEl=e),this.hasCustomTrigger=e!==null,e&&this.tooltip!==`none`?(e.id||(e.id=A(`wa-copy-button-trigger-`),e[q]=!0),this.ensureLightTooltip()):this.removeLightTooltip()}}get activeTooltip(){return this.lightTooltip??this.shadowTooltip??null}get currentLabel(){return this.status===`success`?this.successLabel||this.localize.term(`copied`):this.status===`error`?this.errorLabel||this.localize.term(`error`):this.copyLabel||this.localize.term(`copy`)}firstUpdated(e){super.firstUpdated(e),this.didSSR?this.updateComplete.then(()=>{this.handleDefaultSlotChange()}):this.handleDefaultSlotChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeLightTooltip()}handleStatusChange(){this.customStates.set(`success`,this.status===`success`),this.customStates.set(`error`,this.status===`error`),this.syncTooltipText(),(this.status===`success`||this.status===`error`)&&z(this.currentLabel,`polite`)}handleLabelChange(){this.syncTooltipText()}handleTooltipOptionsChange(){this.lightTooltip&&(this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled)}handleTooltipModeChange(e){this.tooltip===`none`?this.removeLightTooltip():e===`none`?this.handleDefaultSlotChange():this.lightTooltip&&this.lightTooltip.setAttribute(`trigger`,this.tooltip===`copy`?`manual`:`hover focus`)}releaseAssignedId(e){e&&e[q]&&(e.removeAttribute(`id`),delete e[q])}ensureLightTooltip(){if(!this.customTriggerEl)return;let e=this.tooltip===`copy`?`manual`:`hover focus`;if(this.lightTooltip)this.lightTooltip.setAttribute(`for`,this.customTriggerEl.id),this.lightTooltip.setAttribute(`trigger`,e),this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled,this.lightTooltip.textContent=this.currentLabel;else{let t=document.createElement(`wa-tooltip`);t.setAttribute(`slot`,K),t.setAttribute(`part`,`feedback`),t.setAttribute(`trigger`,e),t.dataset.copyButtonTooltip=``,t.setAttribute(`for`,this.customTriggerEl.id),t.placement=this.tooltipPlacement,t.disabled=this.disabled,t.textContent=this.currentLabel,this.appendChild(t),this.lightTooltip=t}}removeLightTooltip(){this.lightTooltip&&=(this.releaseAssignedId(this.customTriggerEl),this.lightTooltip.remove(),null)}syncTooltipText(){this.lightTooltip&&(this.lightTooltip.textContent=this.currentLabel)}async handleCopy(){if(this.disabled||this.isCopying)return;this.isCopying=!0;let e=this.value;if(this.from){let t=this.getRootNode(),n=this.from.includes(`.`),r=this.from.includes(`[`)&&this.from.includes(`]`),i=this.from,a=``;n?[i,a]=this.from.trim().split(`.`):r&&([i,a]=this.from.trim().replace(/\]$/,``).split(`[`));let o=`getElementById`in t?t.getElementById(i):null;if(o)e=r?o.getAttribute(a)||``:n?o[a]||``:o.textContent||``;else{this.showStatus(`error`),this.dispatchEvent(new b);return}}if(!e)this.showStatus(`error`),this.dispatchEvent(new b);else try{await navigator.clipboard.writeText(e),this.showStatus(`success`),this.dispatchEvent(new F({value:e}))}catch{this.showStatus(`error`),this.dispatchEvent(new b)}}async showStatus(e){if(this.status=e,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await j(this.copyIcon,`hide`),this.copyIcon.hidden=!0,t.hidden=!1,await j(t,`show`)}await this.updateComplete;let t=this.tooltip===`none`?null:this.activeTooltip,n=null;t&&(t.show(),n=new Promise(e=>{t.addEventListener(`wa-after-hide`,()=>{this.feedbackTimeout!==null&&(clearTimeout(this.feedbackTimeout),this.feedbackTimeout=null),e()},{once:!0}),this.feedbackTimeout=window.setTimeout(async()=>{this.feedbackTimeout=null,await t.hide(),e()},this.feedbackDuration)})),setTimeout(async()=>{if(n&&await n,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await j(t,`hide`),t.hidden=!0,this.copyIcon.hidden=!1,await j(this.copyIcon,`show`)}this.status=`rest`,this.isCopying=!1},this.feedbackDuration)}render(){let e=!this.hasCustomTrigger&&this.tooltip!==`none`,t=this.tooltip===`copy`?`manual`:`hover focus`;return this.didSSR&&!this.hasUpdated&&(e=!1),o`<div part="copy-button" class="copy-button__trigger" @click=${this.handleCopy}><!--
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

  -->${e?o`<wa-tooltip
            part="feedback"
            for="copy-button"
            placement=${this.tooltipPlacement}
            trigger=${t}
            class=${w({"copy-button-tooltip":!0,"copy-button-tooltip-success":this.status===`success`,"copy-button-tooltip-error":this.status===`error`})}
            ?disabled=${this.disabled}
            >${this.currentLabel}</wa-tooltip>`:``}<!--
        --><slot name="${K}"></slot><!--
    --></div>`}},J.css=[m,D,W],h([u(`slot[name="copy-icon"]`)],J.prototype,`copyIcon`,2),h([u(`slot[name="success-icon"]`)],J.prototype,`successIcon`,2),h([u(`slot[name="error-icon"]`)],J.prototype,`errorIcon`,2),h([u(`slot:not([name])`)],J.prototype,`defaultSlot`,2),h([u(`wa-tooltip[part="feedback"]`)],J.prototype,`shadowTooltip`,2),h([d()],J.prototype,`isCopying`,2),h([d()],J.prototype,`status`,2),h([d()],J.prototype,`hasCustomTrigger`,2),h([v()],J.prototype,`value`,2),h([v()],J.prototype,`from`,2),h([v({type:Boolean,reflect:!0})],J.prototype,`disabled`,2),h([v({attribute:`copy-label`})],J.prototype,`copyLabel`,2),h([v({attribute:`success-label`})],J.prototype,`successLabel`,2),h([v({attribute:`error-label`})],J.prototype,`errorLabel`,2),h([v({attribute:`feedback-duration`,type:Number})],J.prototype,`feedbackDuration`,2),h([v({attribute:`tooltip-placement`,reflect:!0})],J.prototype,`tooltipPlacement`,2),h([v({reflect:!0})],J.prototype,`tooltip`,2),h([C(`status`)],J.prototype,`handleStatusChange`,1),h([C([`copyLabel`,`successLabel`,`errorLabel`])],J.prototype,`handleLabelChange`,1),h([C([`tooltipPlacement`,`disabled`],{waitUntilFirstUpdate:!0})],J.prototype,`handleTooltipOptionsChange`,1),h([C(`tooltip`,{waitUntilFirstUpdate:!0})],J.prototype,`handleTooltipModeChange`,1),J=h([ee(`wa-copy-button`)],J)})))()}function X(){return(X=e((()=>{Y(),M(),N(),P(),te(),O(),G(),S(),y(),n(),a(),g()})))()}var Z,Q;function $(){return($=e((()=>{X(),l(),i(),E(),Z=[`wa-show`,`wa-after-show`,`wa-hide`,`wa-after-hide`,`wa-reposition`],Q=class extends c{static properties={value:{reflect:!0},copyLabel:{attribute:`copy-label`,reflect:!0},successLabel:{attribute:`success-label`,reflect:!0},errorLabel:{attribute:`error-label`,reflect:!0},disabled:{type:Boolean,reflect:!0},lang:{reflect:!0}};static styles=s`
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
	`;localize=new r(this);constructor(){super(),this.value=``,this.copyLabel=``,this.successLabel=``,this.errorLabel=``,this.disabled=!1;for(let e of Z)this.addEventListener(e,this.stopEvent)}click(){this.nativeButton?.click()}focus(e){this.nativeButton?.focus(e)}render(){return o`<wa-copy-button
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
		</wa-copy-button>`}get nativeButton(){return this.shadowRoot?.querySelector(`wa-copy-button`)?.shadowRoot?.querySelector(`button`)??null}get labelLanguage(){let e=this.lang||document.documentElement.lang;return[this.copyLabel,this.successLabel,this.errorLabel].some(Boolean)&&e||this.localize.lang()}stopEvent=e=>{e.stopImmediatePropagation()};emitCopy=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-copy`,{detail:{value:e.detail.value}}))};emitError=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-error`))}},customElements.define(`ads-copy-button`,Q)})))()}export{$ as t};