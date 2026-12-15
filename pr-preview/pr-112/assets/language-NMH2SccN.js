import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-CWPuXwH2.js";import{c as i,h as a,t as o}from"./lit-C-yi4tJF.js";import{M as s,b as c,j as l,o as u,s as d}from"./blocks-BpoM8Sfo.js";import{a as f,c as p,f as m,i as h,m as g,n as _,p as v,r as y,t as b,u as x}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as S,n as C,o as w,r as T,t as E}from"./chunk.GLCHG5AS-C_HrCKs9.js";import{n as ee,r as te}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as D,t as O}from"./class-map-BKyJsXrQ.js";import{a as ne,c as re,d as ie,f as ae,l as oe,n as se,o as ce,s as le,u as ue}from"./chunk.JATN5J6W-CEhVNYMG.js";var de;function fe(){return(fe=e((()=>{de=class extends Event{constructor(e){super(`wa-copy`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}function pe(e){let t=document.createElement(`div`);return t.setAttribute(`role`,`log`),t.setAttribute(`aria-live`,e),t.setAttribute(`aria-relevant`,`additions`),Object.assign(t.style,{position:`absolute`,width:`1px`,height:`1px`,margin:`-1px`,padding:`0`,border:`0`,overflow:`hidden`,clip:`rect(0 0 0 0)`,clipPath:`inset(50%)`,whiteSpace:`nowrap`}),t}function me(e){return e===`assertive`?_e??=document.body.appendChild(pe(`assertive`)):ge??=document.body.appendChild(pe(`polite`))}function he(e,t=`polite`){if(!e)return;let n=me(t),r=document.createElement(`div`);r.textContent=e,n.appendChild(r),setTimeout(()=>r.remove(),ve)}var ge,_e,ve;function ye(){return(ye=e((()=>{ge=null,_e=null,ve=7e3})))()}var be;function xe(){return(xe=e((()=>{o(),be=a`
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
`})))()}var Se;function Ce(){return(Ce=e((()=>{o(),Se=a`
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
`})))()}var we,Te,k;function Ee(){return(Ee=e((()=>{fe(),ye(),xe(),Ce(),ee(),n(),T(),y(),g(),o(),h(),O(),we=`wa-internal-tooltip`,Te=`__waCopyButtonAssignedId`,k=class extends b{constructor(){super(...arguments),this.localize=new t(this),this.isCopying=!1,this.status=`rest`,this.hasCustomTrigger=!1,this.customTriggerEl=null,this.lightTooltip=null,this.feedbackTimeout=null,this.value=``,this.from=``,this.disabled=!1,this.copyLabel=``,this.successLabel=``,this.errorLabel=``,this.feedbackDuration=1e3,this.tooltipPlacement=`top`,this.tooltip=`full`,this.handleDefaultSlotChange=()=>{let e=(this.defaultSlot?.assignedElements({flatten:!0})??[]).find(e=>e instanceof HTMLElement)??null;e!==this.customTriggerEl&&(this.releaseAssignedId(this.customTriggerEl),this.customTriggerEl=e),this.hasCustomTrigger=e!==null,e&&this.tooltip!==`none`?(e.id||(e.id=te(`wa-copy-button-trigger-`),e[Te]=!0),this.ensureLightTooltip()):this.removeLightTooltip()}}get activeTooltip(){return this.lightTooltip??this.shadowTooltip??null}get currentLabel(){return this.status===`success`?this.successLabel||this.localize.term(`copied`):this.status===`error`?this.errorLabel||this.localize.term(`error`):this.copyLabel||this.localize.term(`copy`)}firstUpdated(e){super.firstUpdated(e),this.didSSR?this.updateComplete.then(()=>{this.handleDefaultSlotChange()}):this.handleDefaultSlotChange()}disconnectedCallback(){super.disconnectedCallback(),this.removeLightTooltip()}handleStatusChange(){this.customStates.set(`success`,this.status===`success`),this.customStates.set(`error`,this.status===`error`),this.syncTooltipText(),(this.status===`success`||this.status===`error`)&&he(this.currentLabel,`polite`)}handleLabelChange(){this.syncTooltipText()}handleTooltipOptionsChange(){this.lightTooltip&&(this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled)}handleTooltipModeChange(e){this.tooltip===`none`?this.removeLightTooltip():e===`none`?this.handleDefaultSlotChange():this.lightTooltip&&this.lightTooltip.setAttribute(`trigger`,this.tooltip===`copy`?`manual`:`hover focus`)}releaseAssignedId(e){e&&e[Te]&&(e.removeAttribute(`id`),delete e[Te])}ensureLightTooltip(){if(!this.customTriggerEl)return;let e=this.tooltip===`copy`?`manual`:`hover focus`;if(this.lightTooltip)this.lightTooltip.setAttribute(`for`,this.customTriggerEl.id),this.lightTooltip.setAttribute(`trigger`,e),this.lightTooltip.placement=this.tooltipPlacement,this.lightTooltip.disabled=this.disabled,this.lightTooltip.textContent=this.currentLabel;else{let t=document.createElement(`wa-tooltip`);t.setAttribute(`slot`,we),t.setAttribute(`part`,`feedback`),t.setAttribute(`trigger`,e),t.dataset.copyButtonTooltip=``,t.setAttribute(`for`,this.customTriggerEl.id),t.placement=this.tooltipPlacement,t.disabled=this.disabled,t.textContent=this.currentLabel,this.appendChild(t),this.lightTooltip=t}}removeLightTooltip(){this.lightTooltip&&=(this.releaseAssignedId(this.customTriggerEl),this.lightTooltip.remove(),null)}syncTooltipText(){this.lightTooltip&&(this.lightTooltip.textContent=this.currentLabel)}async handleCopy(){if(this.disabled||this.isCopying)return;this.isCopying=!0;let e=this.value;if(this.from){let t=this.getRootNode(),n=this.from.includes(`.`),r=this.from.includes(`[`)&&this.from.includes(`]`),i=this.from,a=``;n?[i,a]=this.from.trim().split(`.`):r&&([i,a]=this.from.trim().replace(/\]$/,``).split(`[`));let o=`getElementById`in t?t.getElementById(i):null;if(o)e=r?o.getAttribute(a)||``:n?o[a]||``:o.textContent||``;else{this.showStatus(`error`),this.dispatchEvent(new C);return}}if(!e)this.showStatus(`error`),this.dispatchEvent(new C);else try{await navigator.clipboard.writeText(e),this.showStatus(`success`),this.dispatchEvent(new de({value:e}))}catch{this.showStatus(`error`),this.dispatchEvent(new C)}}async showStatus(e){if(this.status=e,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await se(this.copyIcon,`hide`),this.copyIcon.hidden=!0,t.hidden=!1,await se(t,`show`)}await this.updateComplete;let t=this.tooltip===`none`?null:this.activeTooltip,n=null;t&&(t.show(),n=new Promise(e=>{t.addEventListener(`wa-after-hide`,()=>{this.feedbackTimeout!==null&&(clearTimeout(this.feedbackTimeout),this.feedbackTimeout=null),e()},{once:!0}),this.feedbackTimeout=window.setTimeout(async()=>{this.feedbackTimeout=null,await t.hide(),e()},this.feedbackDuration)})),setTimeout(async()=>{if(n&&await n,this.copyIcon){let t=e===`success`?this.successIcon:this.errorIcon;await se(t,`hide`),t.hidden=!0,this.copyIcon.hidden=!1,await se(this.copyIcon,`show`)}this.status=`rest`,this.isCopying=!1},this.feedbackDuration)}render(){let e=!this.hasCustomTrigger&&this.tooltip!==`none`,t=this.tooltip===`copy`?`manual`:`hover focus`;return this.didSSR&&!this.hasUpdated&&(e=!1),i`<div part="copy-button" class="copy-button__trigger" @click=${this.handleCopy}><!--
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
            class=${D({"copy-button-tooltip":!0,"copy-button-tooltip-success":this.status===`success`,"copy-button-tooltip-error":this.status===`error`})}
            ?disabled=${this.disabled}
            >${this.currentLabel}</wa-tooltip>`:``}<!--
        --><slot name="${we}"></slot><!--
    --></div>`}},k.css=[_,be,Se],v([f(`slot[name="copy-icon"]`)],k.prototype,`copyIcon`,2),v([f(`slot[name="success-icon"]`)],k.prototype,`successIcon`,2),v([f(`slot[name="error-icon"]`)],k.prototype,`errorIcon`,2),v([f(`slot:not([name])`)],k.prototype,`defaultSlot`,2),v([f(`wa-tooltip[part="feedback"]`)],k.prototype,`shadowTooltip`,2),v([p()],k.prototype,`isCopying`,2),v([p()],k.prototype,`status`,2),v([p()],k.prototype,`hasCustomTrigger`,2),v([x()],k.prototype,`value`,2),v([x()],k.prototype,`from`,2),v([x({type:Boolean,reflect:!0})],k.prototype,`disabled`,2),v([x({attribute:`copy-label`})],k.prototype,`copyLabel`,2),v([x({attribute:`success-label`})],k.prototype,`successLabel`,2),v([x({attribute:`error-label`})],k.prototype,`errorLabel`,2),v([x({attribute:`feedback-duration`,type:Number})],k.prototype,`feedbackDuration`,2),v([x({attribute:`tooltip-placement`,reflect:!0})],k.prototype,`tooltipPlacement`,2),v([x({reflect:!0})],k.prototype,`tooltip`,2),v([S(`status`)],k.prototype,`handleStatusChange`,1),v([S([`copyLabel`,`successLabel`,`errorLabel`])],k.prototype,`handleLabelChange`,1),v([S([`tooltipPlacement`,`disabled`],{waitUntilFirstUpdate:!0})],k.prototype,`handleTooltipOptionsChange`,1),v([S(`tooltip`,{waitUntilFirstUpdate:!0})],k.prototype,`handleTooltipModeChange`,1),k=v([m(`wa-copy-button`)],k)})))()}var De;function Oe(){return(Oe=e((()=>{o(),De=a`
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
`})))()}var ke;function Ae(){return(Ae=e((()=>{ke=class extends Event{constructor(){super(`wa-reposition`,{bubbles:!0,cancelable:!1,composed:!0})}}})))()}var je;function Me(){return(Me=e((()=>{o(),je=a`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`})))()}function Ne(e,t,n){return F(e,P(t,n))}function A(e,t){return typeof e==`function`?e(t):e}function j(e){return e.split(`-`)[0]}function M(e){return e.split(`-`)[1]}function Pe(e){return e===`x`?`y`:`x`}function Fe(e){return e===`y`?`height`:`width`}function N(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function Ie(e){return Pe(N(e))}function Le(e,t,n){n===void 0&&(n=!1);let r=M(e),i=Ie(e),a=Fe(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=He(o)),[o,He(o)]}function Re(e){let t=He(e);return[ze(e),t,ze(t)]}function ze(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}function Be(e,t,n){switch(e){case`top`:case`bottom`:return n?t?Je:qe:t?qe:Je;case`left`:case`right`:return t?Ye:Xe;default:return[]}}function Ve(e,t,n,r){let i=M(e),a=Be(j(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(ze)))),a}function He(e){let t=j(e);return Ke[t]+e.slice(t.length)}function Ue(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function We(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:Ue(e)}function Ge(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}var P,F,I,L,R,Ke,qe,Je,Ye,Xe;function Ze(){return(Ze=e((()=>{P=Math.min,F=Math.max,I=Math.round,L=Math.floor,R=e=>({x:e,y:e}),Ke={left:`right`,right:`left`,bottom:`top`,top:`bottom`},qe=[`left`,`right`],Je=[`right`,`left`],Ye=[`top`,`bottom`],Xe=[`bottom`,`top`]})))()}function Qe(e,t,n){let{reference:r,floating:i}=e,a=N(t),o=Ie(t),s=Fe(o),c=j(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=M(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function $e(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=A(t,e),p=We(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=Ge(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=Ge(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}async function et(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=j(n),s=M(n),c=N(n)===`y`,l=at.has(o)?-1:1,u=a&&c?-1:1,d=A(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}var tt,nt,rt,it,at,ot,st,ct;function lt(){return(lt=e((()=>{Ze(),tt=50,nt=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:$e},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=Qe(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<tt&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=Qe(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},rt=e=>({name:`arrow`,options:e,async fn(t){let{x:n,y:r,placement:i,rects:a,platform:o,elements:s,middlewareData:c}=t,{element:l,padding:u=0}=A(e,t)||{};if(l==null)return{};let d=We(u),f={x:n,y:r},p=Ie(i),m=Fe(p),h=await o.getDimensions(l),g=p===`y`,_=g?`top`:`left`,v=g?`bottom`:`right`,y=g?`clientHeight`:`clientWidth`,b=a.reference[m]+a.reference[p]-f[p]-a.floating[m],x=f[p]-a.reference[p],S=await(o.getOffsetParent==null?void 0:o.getOffsetParent(l)),C=S?S[y]:0;C&&await(o.isElement==null?void 0:o.isElement(S))||(C=s.floating[y]||a.floating[m]);let w=b/2-x/2,T=C/2-h[m]/2-1,E=P(d[_],T),ee=P(d[v],T),te=C-h[m]-ee,D=C/2-h[m]/2+w,O=Ne(E,D,te),ne=!c.arrow&&M(i)!=null&&D!==O&&a.reference[m]/2-(D<E?E:ee)-h[m]/2<0,re=ne?D<E?D-E:D-te:0;return{[p]:f[p]+re,data:{[p]:O,centerOffset:D-O-re,...ne&&{alignmentOffset:re}},reset:ne}}}),it=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=A(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=j(r),_=N(o),v=j(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[He(o)]:Re(o)),x=p!==`none`;!d&&x&&b.push(...Ve(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=Le(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(u!==`alignment`||_===N(t)||T.every(e=>N(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=N(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o}if(r!==n)return{reset:{placement:n}}}return{}}}},at=new Set([`left`,`top`]),ot=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await et(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},st=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=A(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=N(i),p=Pe(f),m=u[p],h=u[f],g=(e,t)=>Ne(t+d[e===`y`?`top`:`left`],t,t-d[e===`y`?`bottom`:`right`]);o&&(m=g(p,m)),s&&(h=g(f,h));let _=c.fn({...t,[p]:m,[f]:h});return{..._,data:{x:_.x-n,y:_.y-r,enabled:{[p]:o,[f]:s}}}}}},ct=function(e){return e===void 0&&(e={}),{name:`size`,options:e,async fn(t){let{placement:n,rects:r,platform:i,elements:a}=t,{apply:o=()=>{},...s}=A(e,t),c=await i.detectOverflow(t,s),l=j(n),u=M(n),d=N(n)===`y`,{width:f,height:p}=r.floating,m,h;l===`top`||l===`bottom`?(m=l,h=u===(await(i.isRTL==null?void 0:i.isRTL(a.floating))?`start`:`end`)?`left`:`right`):(h=l,m=u===`end`?`top`:`bottom`);let g=p-c.top-c.bottom,_=f-c.left-c.right,v=P(p-c[m],g),y=P(f-c[h],_),b=t.middlewareData.shift,x=!b,S=v,C=y;b!=null&&b.enabled.x&&(C=_),b!=null&&b.enabled.y&&(S=g),x&&!u&&(d?C=f-2*F(c.left,c.right):S=p-2*F(c.top,c.bottom)),await o({...t,availableWidth:C,availableHeight:S});let w=await i.getDimensions(a.floating);return f!==w.width||p!==w.height?{reset:{rects:!0}}:{}}}}})))()}function ut(){return typeof window<`u`}function z(e){return dt(e)?(e.nodeName||``).toLowerCase():`#document`}function B(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function V(e){return((dt(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function dt(e){return ut()?e instanceof Node||e instanceof B(e).Node:!1}function H(e){return ut()?e instanceof Element||e instanceof B(e).Element:!1}function U(e){return ut()?e instanceof HTMLElement||e instanceof B(e).HTMLElement:!1}function ft(e){return!ut()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof B(e).ShadowRoot}function pt(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=W(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function mt(e){return/^(table|td|th)$/.test(z(e))}function ht(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}function gt(e){let t=H(e)?W(e):e;return q(t.transform)||q(t.translate)||q(t.scale)||q(t.rotate)||q(t.perspective)||!vt()&&(q(t.backdropFilter)||q(t.filter))||Ct.test(t.willChange||``)||wt.test(t.contain||``)}function _t(e){let t=G(e);for(;U(t)&&!yt(t);){if(gt(t))return t;if(ht(t))return null;t=G(t)}return null}function vt(){return Tt??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`)}function yt(e){return/^(html|body|#document)$/.test(z(e))}function W(e){return B(e).getComputedStyle(e)}function bt(e){return H(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function G(e){if(z(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||ft(e)&&e.host||V(e);return ft(t)?t.host:t}function xt(e){let t=G(e);return yt(t)?(e.ownerDocument||e).body:U(t)&&pt(t)?t:xt(t)}function K(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=xt(e),i=r===e.ownerDocument?.body,a=B(r);if(i){let e=St(a);return t.concat(a,a.visualViewport||[],pt(r)?r:[],e&&n?K(e):[])}return t.concat(r,K(r,[],n))}function St(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var Ct,wt,q,Tt;function Et(){return(Et=e((()=>{Ct=/transform|translate|scale|rotate|perspective|filter/,wt=/paint|layout|strict|content/,q=e=>!!e&&e!==`none`})))()}function Dt(e){let t=W(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=U(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=I(n)!==a||I(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function Ot(e){return H(e)?e:e.contextElement}function J(e){let t=Ot(e);if(!U(t))return R(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=Dt(t),o=(a?I(n.width):n.width)/r,s=(a?I(n.height):n.height)/i;return o&&Number.isFinite(o)||(o=1),s&&Number.isFinite(s)||(s=1),{x:o,y:s}}function kt(e){let t=B(e);return!vt()||!t.visualViewport?Xt:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function At(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===B(e)}function Y(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=Ot(e),o=R(1);t&&(r?H(r)&&(o=J(r)):o=J(e));let s=At(a,n,r)?kt(a):R(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=B(a),t=H(r)?B(r):r,n=e,i=St(n);for(;i&&t!==n;){let e=J(i),t=i.getBoundingClientRect(),r=W(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=B(i),i=St(n)}}return Ge({width:u,height:d,x:c,y:l})}function jt(e,t){let n=bt(e).scrollLeft;return t?t.left+n:Y(V(e)).left+n}function Mt(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-jt(e,n),y:n.top+t.scrollTop}}function Nt(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=V(r),s=t?ht(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=R(1),u=R(0),d=U(r);if((d||!a)&&((z(r)!==`body`||pt(o))&&(c=bt(r)),d)){let e=Y(r);l=J(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?Mt(o,c):R(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function Pt(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Ft(e){let t=bt(e),n=e.ownerDocument.body,r=F(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=F(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+jt(e),o=-t.scrollTop;return W(n).direction===`rtl`&&(a+=F(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}function It(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=B(e),a=V(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!vt()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(jt(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=Zt&&(s-=o)}return{width:s,height:c,x:l,y:u}}function Lt(e,t){let n=Y(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=J(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function Rt(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=It(e,n,t);else if(t===`document`)r=Ft(V(e));else if(H(t))r=Lt(t,n);else{let n=kt(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return Ge(r)}function zt(e,t){let n=t.get(e);if(n)return n;let r=K(e,[],!1).filter(e=>H(e)&&z(e)!==`body`),i=null,a=W(e).position===`fixed`,o=a?G(e):e;for(;H(o)&&!yt(o);){let e=W(o),t=gt(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=G(o)}return t.set(e,r),r}function Bt(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?ht(t)?[]:zt(t,this._c):[].concat(n),r],o=Rt(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=Rt(t,a[e],i);s=F(n.top,s),c=P(n.right,c),l=P(n.bottom,l),u=F(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function Vt(e){let{width:t,height:n}=Dt(e);return{width:t,height:n}}function Ht(e,t,n){let r=U(t),i=V(t),a=n===`fixed`,o=Y(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=R(0);if((r||!a)&&((z(t)!==`body`||pt(i))&&(s=bt(t)),r)){let e=Y(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=jt(i));let l=i&&!r&&!a?Mt(i,s):R(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function Ut(e){return W(e).position===`static`}function Wt(e,t){if(!U(e)||W(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return V(e)===n&&(n=n.ownerDocument.body),n}function Gt(e,t){let n=B(e);if(ht(e))return n;if(!U(e)){let t=G(e);for(;t&&!yt(t);){if(H(t)&&!Ut(t))return t;t=G(t)}return n}let r=Wt(e,t);for(;r&&mt(r)&&Ut(r);)r=Wt(r,t);return r&&yt(r)&&Ut(r)&&!gt(r)?n:r||_t(e)||n}function Kt(e){return W(e).direction===`rtl`}function qt(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Jt(e,t,n){let r=null,i,a=V(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=L(d),h=L(a.clientWidth-(u+f)),g=L(a.clientHeight-(d+p)),_=L(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:F(0,P(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!qt(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=B(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function Yt(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=Ot(e),u=i||a?[...l?K(l):[],...t?K(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?Jt(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?Y(e):null;c&&g();function g(){let t=Y(e);h&&!qt(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var Xt,Zt,Qt,$t,en,tn,nn,rn,an,on;function sn(){return(sn=e((()=>{lt(),Ze(),Et(),Xt=R(0),Zt=25,Qt=async function(e){let t=this.getOffsetParent||Gt,n=await(0,this.getDimensions)(e.floating);return{reference:Ht(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}},$t={convertOffsetParentRelativeRectToViewportRelativeRect:Nt,getDocumentElement:V,getClippingRect:Bt,getOffsetParent:Gt,getElementRects:Qt,getClientRects:Pt,getDimensions:Vt,getScale:J,isElement:H,isRTL:Kt},en=ot,tn=st,nn=it,rn=ct,an=rt,on=(e,t,n)=>{let r=new Map,i=n??{},a={...$t,...i.platform,_c:r};return nt(e,t,{...i,platform:a})}})))()}function cn(e){return un(e)}function ln(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function un(e){for(let t=e;t;t=ln(t))if(t instanceof Element&&getComputedStyle(t).display===`none`)return null;for(let t=ln(e);t;t=ln(t)){if(!(t instanceof Element))continue;let e=getComputedStyle(t);if(e.display!==`contents`&&(e.position!==`static`||gt(e)||t.tagName===`BODY`))return t}return null}function dn(){return(dn=e((()=>{Et()})))()}function fn(e){return typeof e==`object`&&!!e&&`getBoundingClientRect`in e&&(`contextElement`in e?e instanceof Element:!0)}var pn,X;function mn(){return(mn=e((()=>{Ae(),Me(),n(),y(),g(),sn(),dn(),o(),h(),O(),pn=!!globalThis?.HTMLElement?.prototype.hasOwnProperty(`popover`),X=class extends b{constructor(){super(...arguments),this.localize=new t(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement=`top`,this.boundary=`viewport`,this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement=`anchor`,this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements=``,this.flipFallbackStrategy=`best-fit`,this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes(`top`)||this.placement.includes(`bottom`),r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0;n?e.top<t.top?(r=e.left,i=e.bottom,a=e.right,o=e.bottom,s=t.left,c=t.top,l=t.right,u=t.top):(r=t.left,i=t.bottom,a=t.right,o=t.bottom,s=e.left,c=e.top,l=e.right,u=e.top):e.left<t.left?(r=e.right,i=e.top,a=t.left,o=t.top,s=e.right,c=e.bottom,l=t.left,u=t.bottom):(r=t.right,i=t.top,a=e.left,o=e.top,s=t.right,c=t.bottom,l=e.left,u=e.bottom),this.style.setProperty(`--hover-bridge-top-left-x`,`${r}px`),this.style.setProperty(`--hover-bridge-top-left-y`,`${i}px`),this.style.setProperty(`--hover-bridge-top-right-x`,`${a}px`),this.style.setProperty(`--hover-bridge-top-right-y`,`${o}px`),this.style.setProperty(`--hover-bridge-bottom-left-x`,`${s}px`),this.style.setProperty(`--hover-bridge-bottom-left-y`,`${c}px`),this.style.setProperty(`--hover-bridge-bottom-right-x`,`${l}px`),this.style.setProperty(`--hover-bridge-bottom-right-y`,`${u}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=pn,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has(`active`)&&(this.active?this.start():this.stop()),e.has(`anchor`)&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor==`string`){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchorEl=this.anchor instanceof Element||fn(this.anchor)?this.anchor:this.querySelector(`[slot="anchor"]`);this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Yt(this.anchorEl,this.popup,()=>{this.reposition()});!this.active||!this.isConnected?e():this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute(`data-current-placement`),this.style.removeProperty(`--auto-size-available-width`),this.style.removeProperty(`--auto-size-available-height`),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[en({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(rn({apply:({rects:e})=>{let t=this.sync===`width`||this.sync===`both`,n=this.sync===`height`||this.sync===`both`;this.popup.style.width=t?`${e.reference.width}px`:``,this.popup.style.height=n?`${e.reference.height}px`:``}})):(this.popup.style.width=``,this.popup.style.height=``);let t;this.SUPPORTS_POPOVER&&!fn(this.anchor)&&this.boundary===`scroll`&&(t=K(this.anchorEl).filter(e=>e instanceof Element)),this.flip&&e.push(nn({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy===`best-fit`?`bestFit`:`initialPlacement`,padding:this.flipPadding})),this.shift&&e.push(tn({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(rn({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:e,availableHeight:t})=>{this.autoSize===`vertical`||this.autoSize===`both`?this.style.setProperty(`--auto-size-available-height`,`${t}px`):this.style.removeProperty(`--auto-size-available-height`),this.autoSize===`horizontal`||this.autoSize===`both`?this.style.setProperty(`--auto-size-available-width`,`${e}px`):this.style.removeProperty(`--auto-size-available-width`)}})):(this.style.removeProperty(`--auto-size-available-width`),this.style.removeProperty(`--auto-size-available-height`)),this.arrow&&e.push(an({element:this.arrowEl,padding:this.arrowPadding}));let n=this.SUPPORTS_POPOVER?e=>$t.getOffsetParent(e,cn):$t.getOffsetParent;on(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?`absolute`:`fixed`,platform:{...$t,getOffsetParent:n}}).then(({x:e,y:t,middlewareData:n,placement:r})=>{let i=this.localize.dir()===`rtl`,a={top:`bottom`,right:`left`,bottom:`top`,left:`right`}[r.split(`-`)[0]];if(this.setAttribute(`data-current-placement`,r),Object.assign(this.popup.style,{left:`${e}px`,top:`${t}px`}),this.arrow){let e=n.arrow.x,t=n.arrow.y,r=``,o=``,s=``,c=``;if(this.arrowPlacement===`start`){let n=typeof e==`number`?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:``;r=typeof t==`number`?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:``,o=i?n:``,c=i?``:n}else if(this.arrowPlacement===`end`){let n=typeof e==`number`?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:``;o=i?``:n,c=i?n:``,s=typeof t==`number`?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:``}else this.arrowPlacement===`center`?(c=typeof e==`number`?`calc(50% - var(--arrow-size-diagonal))`:``,r=typeof t==`number`?`calc(50% - var(--arrow-size-diagonal))`:``):(c=typeof e==`number`?`${e}px`:``,r=typeof t==`number`?`${t}px`:``);Object.assign(this.arrowEl.style,{top:r,right:o,bottom:s,left:c,[a]:`calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))`})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new ke)}render(){return i`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${D({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${D({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?i`<div part="arrow" class="arrow" role="presentation"></div>`:``}
      </div>
    `}},X.css=je,v([f(`.popup`)],X.prototype,`popup`,2),v([f(`.arrow`)],X.prototype,`arrowEl`,2),v([x({attribute:!1,type:Boolean})],X.prototype,`SUPPORTS_POPOVER`,2),v([x()],X.prototype,`anchor`,2),v([x({type:Boolean,reflect:!0})],X.prototype,`active`,2),v([x({reflect:!0})],X.prototype,`placement`,2),v([x()],X.prototype,`boundary`,2),v([x({type:Number})],X.prototype,`distance`,2),v([x({type:Number})],X.prototype,`skidding`,2),v([x({type:Boolean})],X.prototype,`arrow`,2),v([x({attribute:`arrow-placement`})],X.prototype,`arrowPlacement`,2),v([x({attribute:`arrow-padding`,type:Number})],X.prototype,`arrowPadding`,2),v([x({type:Boolean})],X.prototype,`flip`,2),v([x({attribute:`flip-fallback-placements`,converter:{fromAttribute:e=>e.split(` `).map(e=>e.trim()).filter(e=>e!==``),toAttribute:e=>e.join(` `)}})],X.prototype,`flipFallbackPlacements`,2),v([x({attribute:`flip-fallback-strategy`})],X.prototype,`flipFallbackStrategy`,2),v([x({type:Object})],X.prototype,`flipBoundary`,2),v([x({attribute:`flip-padding`,type:Number})],X.prototype,`flipPadding`,2),v([x({type:Boolean})],X.prototype,`shift`,2),v([x({type:Object})],X.prototype,`shiftBoundary`,2),v([x({attribute:`shift-padding`,type:Number})],X.prototype,`shiftPadding`,2),v([x({attribute:`auto-size`})],X.prototype,`autoSize`,2),v([x()],X.prototype,`sync`,2),v([x({type:Object})],X.prototype,`autoSizeBoundary`,2),v([x({attribute:`auto-size-padding`,type:Number})],X.prototype,`autoSizePadding`,2),v([x({attribute:`hover-bridge`,type:Boolean})],X.prototype,`hoverBridge`,2),X=v([m(`wa-popup`)],X)})))()}function hn(e){gn(e),Z.push(e)}function gn(e){for(let t=Z.length-1;t>=0;t--)if(Z[t]===e){Z.splice(t,1);break}}function _n(e){return Z.length>0&&Z[Z.length-1]===e}var Z;function vn(){return(vn=e((()=>{Z=[]})))()}function yn(e,t){for(;t;){if(t===e)return!0;t=t instanceof Element&&t.assignedSlot?t.assignedSlot:t.parentNode?t.parentNode:t instanceof ShadowRoot?t.host:null}return!1}var Q;function bn(){return(bn=e((()=>{Oe(),ae(),ue(),re(),ce(),mn(),vn(),ee(),y(),g(),o(),h(),O(),Q=class extends b{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement=`top`,this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger=`hover focus`,this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.openTransition={open:!1},this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger(`focus`)&&this.hide()},this.handleClick=e=>{this.hasTrigger(`click`)?this.open?this.hide():this.show():this.hasTrigger(`manual`)||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger(`focus`)&&this.show()},this.handlePointerDown=e=>{e.pointerType===`touch`||this.hasTrigger(`click`)||this.hasTrigger(`manual`)||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger(`manual`)||e.key===`Escape`&&this.open&&_n(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger(`manual`)||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger(`hover`)&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,n=!!(t&&this.anchor&&yn(this.anchor,t)),r=!!(t&&yn(this,t));n||r||(this.dismissedByPress=!1,this.hasTrigger(`hover`)&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<`u`&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener(`mouseout`,this.handleMouseOut),this.dismissedByPress=!1,this.requestOpen(this.open),this.id||=te(`wa-tooltip-`),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`click`,this.handleDocumentClick),gn(this),this.eventController.abort(null),clearTimeout(this.hoverTimeout),this.openTransition={open:!1,promise:this.openTransition.promise},this.popup?.popup?.classList.remove(`show-with-scale`,`hide-with-scale`),this.body&&(this.body.hidden=!0),this.popup&&(this.popup.active=!1),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(` `).includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute(`aria-labelledby`)||``).split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute(`aria-labelledby`,n.join(` `)))}removeFromAriaLabelledBy(e,t){let n=(e.getAttribute(`aria-labelledby`)||``).split(/\s+/).filter(Boolean).filter(e=>e!==t);n.length>0?e.setAttribute(`aria-labelledby`,n.join(` `)):e.removeAttribute(`aria-labelledby`)}async handleOpenChange(){let e=this.openTransition,t=this.open;if(!this.isConnected||e.open===t)return e.promise;if(t&&this.disabled)return this.open=!1,e.promise;let n=t?new ie:new oe(void 0,{cancelable:!this.disabled});if(this.dispatchEvent(n),this.openTransition!==e||this.open!==t)return this.openTransition.promise;if(n.defaultPrevented)return this.open=e.open,e.promise;let r={open:t};this.openTransition=r;let i=()=>this.isConnected&&this.openTransition===r&&this.open===t;return t?(this.hasTrigger(`manual`)||(document.addEventListener(`keydown`,this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener(`click`,this.handleDocumentClick,{signal:this.eventController.signal}),hn(this)),this.body.hidden=!1,this.popup.active=!0):(document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`click`,this.handleDocumentClick),gn(this)),this.popup.popup.classList.remove(`show-with-scale`,`hide-with-scale`),r.promise=(async()=>{await e.promise,i()&&(await se(this.popup.popup,t?`show-with-scale`:`hide-with-scale`),i()&&(t?this.popup.reposition():(this.popup.active=!1,this.body.hidden=!0),i()&&this.dispatchEvent(t?new ne:new le)))})(),r.promise}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,n=this.anchor;if(t===n)return;this.dismissedByPress=!1;let{signal:r}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener(`blur`,this.handleBlur,{capture:!0,signal:r}),t.addEventListener(`focus`,this.handleFocus,{capture:!0,signal:r}),t.addEventListener(`click`,this.handleClick,{signal:r}),t.addEventListener(`pointerdown`,this.handlePointerDown,{signal:r}),t.addEventListener(`mouseover`,this.handleMouseOver,{signal:r}),t.addEventListener(`mouseout`,this.handleMouseOut,{signal:r})),n&&(this.removeFromAriaLabelledBy(n,this.id),n.removeEventListener(`blur`,this.handleBlur,{capture:!0}),n.removeEventListener(`focus`,this.handleFocus,{capture:!0}),n.removeEventListener(`click`,this.handleClick),n.removeEventListener(`pointerdown`,this.handlePointerDown),n.removeEventListener(`mouseover`,this.handleMouseOver),n.removeEventListener(`mouseout`,this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async requestOpen(e){if(this.open=e,this.isConnected)return await this.updateComplete,this.handleOpenChange()}async show(){if(!this.disabled)return this.requestOpen(!0)}hide(){return this.requestOpen(!1)}render(){return i`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${D({tooltip:!0,"tooltip-open":this.open})}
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
    `}},Q.css=De,Q.dependencies={"wa-popup":X},v([f(`slot:not([name])`)],Q.prototype,`defaultSlot`,2),v([f(`.body`)],Q.prototype,`body`,2),v([f(`wa-popup`)],Q.prototype,`popup`,2),v([x()],Q.prototype,`placement`,2),v([x({type:Boolean,reflect:!0})],Q.prototype,`disabled`,2),v([x({type:Number})],Q.prototype,`distance`,2),v([x({type:Boolean,reflect:!0})],Q.prototype,`open`,2),v([x({type:Number})],Q.prototype,`skidding`,2),v([x({attribute:`show-delay`,type:Number})],Q.prototype,`showDelay`,2),v([x({attribute:`hide-delay`,type:Number})],Q.prototype,`hideDelay`,2),v([x()],Q.prototype,`trigger`,2),v([x({attribute:`without-arrow`,type:Boolean,reflect:!0})],Q.prototype,`withoutArrow`,2),v([x()],Q.prototype,`for`,2),v([p()],Q.prototype,`anchor`,2),v([S(`open`,{waitUntilFirstUpdate:!0})],Q.prototype,`handleOpenChange`,1),v([S(`for`)],Q.prototype,`handleForChange`,1),v([S([`distance`,`placement`,`skidding`])],Q.prototype,`handleOptionsChange`,1),v([S(`disabled`)],Q.prototype,`handleDisabledChange`,1),Q=v([m(`wa-tooltip`)],Q)})))()}function xn(){return(xn=e((()=>{Ee(),bn(),Oe(),mn(),Me(),xe(),Ce(),E(),w(),n(),r(),y()})))()}function Sn(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...s(),...e.components};return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(u,{title:`Documentation/Langue`}),`
`,(0,$.jsx)(t.h1,{id:`langue`,children:`Langue`}),`
`,(0,$.jsx)(t.p,{children:`Les libellés internes des composants (fermer, copier, page précédente…) existent en français et en anglais. Le français
est la langue par défaut.`}),`
`,(0,$.jsx)(t.h2,{id:`choisir-la-langue`,children:`Choisir la langue`}),`
`,(0,$.jsxs)(t.p,{children:[`Un `,(0,$.jsx)(t.code,{children:`ads-*`}),` prend, dans l'ordre :`]}),`
`,(0,$.jsxs)(t.ol,{children:[`
`,(0,$.jsxs)(t.li,{children:[`son propre attribut `,(0,$.jsx)(t.code,{children:`lang`}),` ;`]}),`
`,(0,$.jsxs)(t.li,{children:[`sinon l'attribut `,(0,$.jsx)(t.code,{children:`lang`}),` de `,(0,$.jsx)(t.code,{children:`<html>`}),` ;`]}),`
`,(0,$.jsx)(t.li,{children:`sinon le français, jamais la langue du navigateur.`}),`
`]}),`
`,(0,$.jsxs)(t.p,{children:[`Changer `,(0,$.jsx)(t.code,{children:`<html lang>`}),` sans recharger la page change aussitôt tous les libellés. La barre d'outils de ce Storybook fait
la même chose avec « Langue ».`]}),`
`,(0,$.jsx)(t.pre,{children:(0,$.jsx)(t.code,{className:`language-html`,children:`<html lang="en">
	…
	<ads-example lang="fr"></ads-example>
</html>
`})}),`
`,(0,$.jsxs)(t.p,{children:[`Un élément Web Awesome utilisé seul, hors d'un `,(0,$.jsx)(t.code,{children:`ads-*`}),`, garde le comportement de Web Awesome : sans `,(0,$.jsx)(t.code,{children:`lang`}),` sur la page,
il prend la langue du navigateur, puis l'anglais. Mettre `,(0,$.jsx)(t.code,{children:`lang`}),` sur `,(0,$.jsx)(t.code,{children:`<html>`}),` évite cet écart.`]}),`
`,(0,$.jsxs)(`div`,{className:`sb-unstyled docs-example`,children:[(0,$.jsx)(`wa-copy-button`,{value:`Aucoin`}),(0,$.jsx)(t.p,{children:`Le bouton de copie dit « Copier » ou « Copy » selon la langue, au survol ou au focus.`})]}),`
`,(0,$.jsx)(t.h2,{id:`remplacer-un-terme`,children:`Remplacer un terme`}),`
`,(0,$.jsxs)(t.p,{children:[(0,$.jsx)(t.code,{children:`registerTranslation`}),` complète la traduction d'une langue déjà là, terme par terme :`]}),`
`,(0,$.jsx)(t.pre,{children:(0,$.jsx)(t.code,{className:`language-js`,children:`import { registerTranslation } from "@laucoin/aucoin-design-system/i18n";

registerTranslation({ $code: "fr", $name: "Français", $dir: "ltr", close: "Fermer la fenêtre" });
`})}),`
`,(0,$.jsxs)(t.p,{children:[`Le nom de chaque terme vient du type `,(0,$.jsx)(t.code,{children:`AdsTranslation`}),`, que l'éditeur propose. L'import depuis le package arrive avec son
point d'entrée (#16).`]}),`
`,(0,$.jsx)(t.h2,{id:`ajouter-une-langue`,children:`Ajouter une langue`}),`
`,(0,$.jsxs)(t.p,{children:[`Une page dans une langue sans traduction, `,(0,$.jsx)(t.code,{children:`lang="de"`}),` par exemple, affiche les libellés en français. Pour l'allemand,
enregistrer une traduction `,(0,$.jsx)(t.code,{children:`de`}),` avec les termes du type `,(0,$.jsx)(t.code,{children:`AdsTranslation`}),` :`]}),`
`,(0,$.jsx)(t.pre,{children:(0,$.jsx)(t.code,{className:`language-ts`,children:`import { registerTranslation, type AdsTranslation } from "@laucoin/aucoin-design-system/i18n";

const german: Partial<AdsTranslation> = { close: "Schließen", copy: "Kopieren" };

registerTranslation({ $code: "de", $name: "Deutsch", $dir: "ltr", ...german });
`})}),`
`,(0,$.jsxs)(t.p,{children:[`Un terme absent de la première traduction enregistrée pour une langue s'affiche en français, jamais par son nom brut,
dans les `,(0,$.jsx)(t.code,{children:`ads-*`}),` comme dans les éléments Web Awesome. Un lecteur d'écran le lit alors avec la voix de la page : préférer
une traduction complète. Web Awesome en fournit une pour ses termes, à passer par `,(0,$.jsx)(t.code,{children:`registerTranslation`}),` pour que les
remplacements suivants la gardent :`]}),`
`,(0,$.jsx)(t.pre,{children:(0,$.jsx)(t.code,{className:`language-ts`,children:`import german from "@awesome.me/webawesome/dist/translations/de.js";
import { registerTranslation } from "@laucoin/aucoin-design-system/i18n";

registerTranslation(german);
`})}),`
`,(0,$.jsxs)(t.p,{children:[`Une variante régionale, `,(0,$.jsx)(t.code,{children:`en-GB`}),` par exemple, prend ses termes absents de sa langue, `,(0,$.jsx)(t.code,{children:`en`}),`.`]})]})}function Cn(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,$.jsx)(t,{...e,children:(0,$.jsx)(Sn,{...e})}):Sn(e)}var $;function wn(){return(wn=e((()=>{$=c(),l(),d(),xn()})))()}wn();export{Cn as default};