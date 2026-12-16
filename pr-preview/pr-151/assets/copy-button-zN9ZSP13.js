import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,o as r,s as i,u as a}from"./iframe-BjqSlC10.js";import{c as o,h as s,n as c,t as l}from"./lit-C-yi4tJF.js";import{f as u,g as d,h as f,i as p,m as ee,n as m,r as h,s as g,t as te,u as _}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{n as v}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as y,t as b}from"./class-map-BAdROByN.js";import{i as x,n as S,r as C,t as w}from"./chunk.GLCHG5AS-xLhs5MUu.js";import{t as T}from"./icon-D_erzIkK.js";import{n as E,r as D}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as O}from"./chunk.JATN5J6W-CVtbcoWb.js";import{a as k,i as A,n as j,r as M}from"./chunk.YCAMRFQL-Bzaz4C0e.js";var N;function P(){return(P=e((()=>{N=class extends Event{constructor(e){super(`wa-copy`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}function F(e){let t=document.createElement(`div`);return t.setAttribute(`role`,`log`),t.setAttribute(`aria-live`,e),t.setAttribute(`aria-relevant`,`additions`),Object.assign(t.style,{position:`absolute`,width:`1px`,height:`1px`,margin:`-1px`,padding:`0`,border:`0`,overflow:`hidden`,clip:`rect(0 0 0 0)`,clipPath:`inset(50%)`,whiteSpace:`nowrap`}),t}function I(e){return e===`assertive`?z??=document.body.appendChild(F(`assertive`)):R??=document.body.appendChild(F(`polite`))}function L(e,t=`polite`){if(!e)return;let n=I(t),r=document.createElement(`div`);r.textContent=e,n.appendChild(r),setTimeout(()=>r.remove(),B)}var R,z,B;function V(){return(V=e((()=>{R=null,z=null,B=7e3})))()}var H;function U(){return(U=e((()=>{l(),H=s`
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
`})))()}var W;function G(){return(G=e((()=>{l(),W=s`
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
`})))()}var K,q,J;function Y(){return(Y=e((()=>{P(),V(),U(),G(),E(),n(),C(),h(),d(),l(),p(),b(),K=`wa-internal-tooltip`,q=`__waCopyButtonAssignedId`,J=class extends te{constructor(){super(...arguments),this.localize=new t(this),this.isCopying=!1,this.status=`rest`,this.hasCustomTrigger=!1,this.customTriggerEl=null,this.lightTooltip=null,this.feedbackTimeout=null,this.value=``,this.from=``,this.disabled=!1,this.copyLabel=``,this.successLabel=``,this.errorLabel=``,this.feedbackDuration=1e3,this.tooltipPlacement=`top`,this.tooltip=`full`,this.handleDefaultSlotChange=()=>{let e=(this.defaultSlot?.assignedElements({flatten:!0})??[]).find(e=>e instanceof HTMLElement)??null;e!==this.customTriggerEl&&(this.releaseAssignedId(this.customTriggerEl),this.customTriggerEl=e),this.hasCustomTrigger=e!==null,e&&this.tooltip!==`none`?(e.id||(e.id=D(`wa-copy-button-trigger-`),e[q]=!0),this.ensureLightTooltip()):this.removeLightTooltip()}}get activeTooltip(){return this.lightTooltip??this.shadowTooltip??null}get currentLabel(){return this.status===`success`?this.successLabel||this.localize.term(`copied`):this.status===`error`?this.errorLabel||this.localize.term(`error`):this.copyLabel||this.localize.term(`copy`)}firstUpdated(e){super.firstUpdated(e),this.didSSR?this.updateComplete.then(()=>{this.handleDefaultSlotChange()}):this.handleDefaultSlotChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeLightTooltip()}handleStatusChange(){this.customStates.set(`success`,this.status===`success`),this.customStates.set(`error`,this.status===`error`),this.syncTooltipText(),(this.status===`success`||this.status===`error`)&&L(this.currentLabel,`polite`)}handleLabelChange(){this.syncTooltipText()}handleTooltipOptionsChange(){this.lightTooltip&&(this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled)}handleTooltipModeChange(e){this.tooltip===`none`?this.removeLightTooltip():e===`none`?this.handleDefaultSlotChange():this.lightTooltip&&this.lightTooltip.setAttribute(`trigger`,this.tooltip===`copy`?`manual`:`hover focus`)}releaseAssignedId(e){e&&e[q]&&(e.removeAttribute(`id`),delete e[q])}ensureLightTooltip(){if(!this.customTriggerEl)return;let e=this.tooltip===`copy`?`manual`:`hover focus`;if(this.lightTooltip)this.lightTooltip.setAttribute(`for`,this.customTriggerEl.id),this.lightTooltip.setAttribute(`trigger`,e),this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled,this.lightTooltip.textContent=this.currentLabel;else{let t=document.createElement(`wa-tooltip`);t.setAttribute(`slot`,K),t.setAttribute(`part`,`feedback`),t.setAttribute(`trigger`,e),t.dataset.copyButtonTooltip=``,t.setAttribute(`for`,this.customTriggerEl.id),t.placement=this.tooltipPlacement,t.disabled=this.disabled,t.textContent=this.currentLabel,this.appendChild(t),this.lightTooltip=t}}removeLightTooltip(){this.lightTooltip&&=(this.releaseAssignedId(this.customTriggerEl),this.lightTooltip.remove(),null)}syncTooltipText(){this.lightTooltip&&(this.lightTooltip.textContent=this.currentLabel)}async handleCopy(){if(this.disabled||this.isCopying)return;this.isCopying=!0;let e=this.value;if(this.from){let t=this.getRootNode(),n=this.from.includes(`.`),r=this.from.includes(`[`)&&this.from.includes(`]`),i=this.from,a=``;n?[i,a]=this.from.trim().split(`.`):r&&([i,a]=this.from.trim().replace(/\]$/,``).split(`[`));let o=`getElementById`in t?t.getElementById(i):null;if(o)e=r?o.getAttribute(a)||``:n?o[a]||``:o.textContent||``;else{this.showStatus(`error`),this.dispatchEvent(new S);return}}if(!e)this.showStatus(`error`),this.dispatchEvent(new S);else try{await navigator.clipboard.writeText(e),this.showStatus(`success`),this.dispatchEvent(new N({value:e}))}catch{this.showStatus(`error`),this.dispatchEvent(new S)}}async showStatus(e){if(this.status=e,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await O(this.copyIcon,`hide`),this.copyIcon.hidden=!0,t.hidden=!1,await O(t,`show`)}await this.updateComplete;let t=this.tooltip===`none`?null:this.activeTooltip,n=null;t&&(t.show(),n=new Promise(e=>{t.addEventListener(`wa-after-hide`,()=>{this.feedbackTimeout!==null&&(clearTimeout(this.feedbackTimeout),this.feedbackTimeout=null),e()},{once:!0}),this.feedbackTimeout=window.setTimeout(async()=>{this.feedbackTimeout=null,await t.hide(),e()},this.feedbackDuration)})),setTimeout(async()=>{if(n&&await n,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await O(t,`hide`),t.hidden=!0,this.copyIcon.hidden=!1,await O(this.copyIcon,`show`)}this.status=`rest`,this.isCopying=!1},this.feedbackDuration)}render(){let e=!this.hasCustomTrigger&&this.tooltip!==`none`,t=this.tooltip===`copy`?`manual`:`hover focus`;return this.didSSR&&!this.hasUpdated&&(e=!1),o`<div part="copy-button" class="copy-button__trigger" @click=${this.handleCopy}><!--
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
            class=${y({"copy-button-tooltip":!0,"copy-button-tooltip-success":this.status===`success`,"copy-button-tooltip-error":this.status===`error`})}
            ?disabled=${this.disabled}
            >${this.currentLabel}</wa-tooltip>`:``}<!--
        --><slot name="${K}"></slot><!--
    --></div>`}},J.css=[m,H,W],f([g(`slot[name="copy-icon"]`)],J.prototype,`copyIcon`,2),f([g(`slot[name="success-icon"]`)],J.prototype,`successIcon`,2),f([g(`slot[name="error-icon"]`)],J.prototype,`errorIcon`,2),f([g(`slot:not([name])`)],J.prototype,`defaultSlot`,2),f([g(`wa-tooltip[part="feedback"]`)],J.prototype,`shadowTooltip`,2),f([_()],J.prototype,`isCopying`,2),f([_()],J.prototype,`status`,2),f([_()],J.prototype,`hasCustomTrigger`,2),f([u()],J.prototype,`value`,2),f([u()],J.prototype,`from`,2),f([u({type:Boolean,reflect:!0})],J.prototype,`disabled`,2),f([u({attribute:`copy-label`})],J.prototype,`copyLabel`,2),f([u({attribute:`success-label`})],J.prototype,`successLabel`,2),f([u({attribute:`error-label`})],J.prototype,`errorLabel`,2),f([u({attribute:`feedback-duration`,type:Number})],J.prototype,`feedbackDuration`,2),f([u({attribute:`tooltip-placement`,reflect:!0})],J.prototype,`tooltipPlacement`,2),f([u({reflect:!0})],J.prototype,`tooltip`,2),f([v(`status`)],J.prototype,`handleStatusChange`,1),f([v([`copyLabel`,`successLabel`,`errorLabel`])],J.prototype,`handleLabelChange`,1),f([v([`tooltipPlacement`,`disabled`],{waitUntilFirstUpdate:!0})],J.prototype,`handleTooltipOptionsChange`,1),f([v(`tooltip`,{waitUntilFirstUpdate:!0})],J.prototype,`handleTooltipModeChange`,1),J=f([ee(`wa-copy-button`)],J)})))()}function X(){return(X=e((()=>{Y(),j(),k(),M(),A(),U(),G(),w(),x(),n(),a(),h()})))()}var Z,Q;function $(){return($=e((()=>{X(),l(),i(),T(),Z=[`wa-show`,`wa-after-show`,`wa-hide`,`wa-after-hide`,`wa-reposition`],Q=class extends c{static properties={value:{reflect:!0},copyLabel:{attribute:`copy-label`,reflect:!0},successLabel:{attribute:`success-label`,reflect:!0},errorLabel:{attribute:`error-label`,reflect:!0},disabled:{type:Boolean,reflect:!0},lang:{reflect:!0}};static styles=s`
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