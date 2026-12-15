import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,n as r,o as i,s as ee,u as a}from"./iframe-v0tEljOO.js";import{c as o,h as s,i as te,l as ne,n as re,o as ie,t as c}from"./lit-C-yi4tJF.js";import{a as l,c as u,f as d,i as f,m as p,p as m,r as h,t as g,u as _}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as ae,o as v,t as y}from"./chunk.GLCHG5AS-B6JHmDbo.js";import{t as oe}from"./icon-DNmku21f.js";import{n as se,t as b}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{i as ce,n as le,r as ue,t as x}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as de,t as fe}from"./variant-icons-DOQ2yVis.js";import{n as pe,r as me}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{a as he,i as ge,n as _e,o as ve,s as ye,t as be}from"./class-map-BKyJsXrQ.js";import{n as xe,t as Se}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{a as Ce,c as we,i as Te,l as Ee,n as De,o as Oe,p as S,r as C,s as w,t as T,u as E}from"./chunk.PX3HMKF7-zcOhPouL.js";var D;function O(){return(O=e((()=>{c(),D=s`
  :host {
    --gap: var(--wa-space-s);
    --width: 28rem;
    --reorder-duration: var(--wa-transition-normal);

    display: flex;
    flex-direction: column;
    position: fixed;
    width: var(--width);
    height: 100dvh;
    max-height: 100dvh;
    margin: 0;
    padding: var(--wa-space-m);
    overflow-y: auto;
    gap: var(--gap);
    border: none;
    background: transparent;
    pointer-events: none;
    scrollbar-width: thin;

    /* Reset inset properties so placement changes work correctly */
    inset-block-start: auto;
    inset-block-end: auto;
    inset-inline-start: auto;
    inset-inline-end: auto;
    translate: none;
    align-content: normal;
    justify-content: normal;
  }

  :host(:not(:popover-open)) {
    display: none;
  }

  /* Placement positioning using logical properties for RTL support */
  :host([placement='top-start']) {
    inset-block-start: 0;
    inset-inline-start: 0;
  }

  :host([placement='top-center']) {
    inset-block-start: 0;
    inset-inline-start: 50%;
    translate: -50% 0;
  }

  :host([placement='top-end']) {
    inset-block-start: 0;
    inset-inline-start: auto;
    inset-inline-end: 0;
  }

  :host([placement='bottom-start']) {
    inset-block-end: 0;
    inset-inline-start: 0;
    align-content: end;
  }

  :host([placement='bottom-center']) {
    inset-block-end: 0;
    inset-inline-start: 50%;
    translate: -50% 0;
    align-content: end;
  }

  :host([placement='bottom-end']) {
    inset-block-end: 0;
    inset-inline-start: auto;
    inset-inline-end: 0;
    align-content: end;
  }

  /* Bottom placements: justify content to end */
  :host([placement^='bottom']) {
    justify-content: end;
  }

  .stack {
    display: flex;
    flex-direction: column;
    gap: var(--gap);
    width: 100%;
    pointer-events: auto;
  }

  /* Bottom placements: reverse stack order so newest appears at bottom */
  :host([placement^='bottom']) .stack {
    flex-direction: column-reverse;
  }

  /* Mobile: full width */
  @media (max-width: 480px) {
    :host {
      width: 100%;
      padding: var(--wa-space-s);
    }
  }
`})))()}function k(){if(j+=1,A||typeof document>`u`)return;let e=document.createElement(`div`);e.id=me(`wa-toast-live-region-`),e.setAttribute(`data-wa-toast-live-region`,``),e.style.cssText=`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    white-space: nowrap;
    clip-path: inset(50%);
    pointer-events: none;
    top: 0;
    left: 0;
  `,document.body.append(e),A=e}function ke(){j=Math.max(0,j-1),j>0||(A?.remove(),A=null)}function Ae(e,t){if(typeof document>`u`)return;let n=A;if(!n)return;let r=e.trim();if(!r)return;let i=document.createElement(`div`);i.setAttribute(`role`,t===`danger`?`alert`:`status`),i.setAttribute(`aria-live`,t===`danger`?`assertive`:`polite`),i.setAttribute(`aria-atomic`,`true`),n.append(i),requestAnimationFrame(()=>{requestAnimationFrame(()=>{i.textContent=r})}),setTimeout(()=>i.remove(),1e3)}var A,j,M;function N(){return(N=e((()=>{O(),pe(),h(),p(),c(),f(),A=null,j=0,M=class extends g{constructor(){super(...arguments),this.activatedToastItems=new WeakSet,this.positionCache=new Map,this.placement=`top-end`,this.handleDocumentKeyDown=async e=>{if(await new Promise(e=>setTimeout(e)),e.key===`Escape`&&!e.defaultPrevented){let t=this.getToastItems();t.length>0&&(e.preventDefault(),t[t.length-1]?.hide())}},this.handleAfterHide=async e=>{let t=e.target;t.parentElement===this&&(this.capturePositions(),t.remove(),await this.animatePositions()),this.getToastItems().length===0&&this.hideStack()}}connectedCallback(){super.connectedCallback(),this.popover=`manual`,k(),document.addEventListener(`keydown`,this.handleDocumentKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener?.(`keydown`,this.handleDocumentKeyDown),ke()}handleSlotChange(){let e=this.getToastItems(),t=[];e.forEach(e=>{this.activatedToastItems.has(e)||t.push(e)}),t.length>0&&(this.capturePositions(),t.forEach(e=>{this.activatedToastItems.add(e),this.showStack(),e.startTimer(),this.announceToastItem(e)}),requestAnimationFrame(()=>this.animatePositions()))}announceToastItem(e){Ae(e.textContent??``,e.variant)}getToastItems(){return[...this.querySelectorAll(`:scope > wa-toast-item`)]}capturePositions(){this.positionCache.clear();for(let e of this.getToastItems())this.positionCache.set(e,e.getBoundingClientRect())}async animatePositions(){if(S()){this.positionCache.clear();return}let e=[];for(let t of this.getToastItems()){let n=this.positionCache.get(t);if(!n)continue;let r=t.getBoundingClientRect(),i=n.top-r.top;if(Math.abs(i)>1){let n=Ee(t,[{transform:`translateY(${i}px)`},{transform:`translateY(0)`}],{duration:200,easing:`cubic-bezier(0.2, 0, 0, 1)`});e.push(n)}}this.positionCache.clear(),await Promise.all(e)}showStack(){this.matches(`:popover-open`)||(this.showPopover(),this.customStates.set(`visible`,!0))}hideStack(){this.matches(`:popover-open`)&&(this.hidePopover(),this.customStates.set(`visible`,!1))}async create(e,t){let n={allowHtml:!1,duration:5e3,variant:`neutral`,size:`m`,...t},r=document.createElement(`wa-toast-item`);if(r.variant=n.variant,r.size=n.size,r.duration=n.duration,n.allowHtml?r.innerHTML=e:r.textContent=e,n.icon){let e=document.createElement(`wa-icon`);e.setAttribute(`slot`,`icon`),typeof n.icon==`string`?e.setAttribute(`name`,n.icon):(e.setAttribute(`name`,n.icon.name),n.icon.library&&e.setAttribute(`library`,n.icon.library),n.icon.family&&e.setAttribute(`family`,n.icon.family),n.icon.variant&&e.setAttribute(`variant`,n.icon.variant)),r.prepend(e)}return this.activatedToastItems.add(r),this.capturePositions(),this.showStack(),this.prepend(r),await r.updateComplete,this.animatePositions(),r.startTimer(),this.announceToastItem(r),r}render(){return o`
      <div part="stack" class="stack" @wa-after-hide=${this.handleAfterHide}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}},M.css=D,m([l(`.stack`)],M.prototype,`stack`,2),m([_({reflect:!0})],M.prototype,`placement`,2),M=m([d(`wa-toast`)],M)})))()}var P;function F(){return(F=e((()=>{c(),P=s`
  :host {
    --accent-width: 4px;
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);
    --accent-color: var(--wa-color-fill-loud);

    display: block;
    pointer-events: auto;
  }

  /* Sizes */
  :host([size='xs']) {
    --padding: var(--wa-space-xs);
  }
  :host([size='s']),
  :host([size='small']) {
    --padding: var(--wa-space-s);
  }
  :host([size='m']),
  :host([size='medium']) {
    --padding: var(--wa-space-m);
  }
  :host([size='l']),
  :host([size='large']) {
    --padding: var(--wa-space-l);
  }
  :host([size='xl']) {
    --padding: var(--wa-space-xl);
  }

  .toast-item {
    display: flex;
    align-items: stretch;
    background: var(--wa-color-surface-raised);
    border: var(--wa-border-width-s) solid var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    box-shadow: var(--wa-shadow-l);
    overflow: hidden;
  }

  /* Animations */
  .toast-item.show {
    animation: toast-show var(--show-duration) var(--wa-transition-easing) forwards;
  }

  .toast-item.hide {
    animation: toast-hide var(--hide-duration) var(--wa-transition-easing) forwards;
  }

  @keyframes toast-show {
    from {
      opacity: 0;
      translate: 0 -0.5rem;
    }
    to {
      opacity: 1;
      translate: 0;
    }
  }

  @keyframes toast-hide {
    from {
      opacity: 1;
      translate: 0;
    }
    to {
      opacity: 0;
      translate: 0 -0.5rem;
    }
  }

  /* Accent line */
  .accent {
    flex: 0 0 auto;
    width: var(--accent-width);
    background: var(--accent-color);
  }

  /* Icon - only show if slot has content */
  .icon {
    display: flex;
    align-items: center;
    padding: var(--padding);
    padding-inline-end: 0;
    color: var(--accent-color);
    font-size: 1.25em;
  }

  .toast-item:not(.toast-item--has-icon) .icon {
    display: none;
  }

  /* Content */
  .content {
    flex: 1 1 auto;
    align-self: center;
    min-width: 0;
    padding: var(--padding);
    color: var(--wa-color-text-normal);
  }

  /* Close button */
  .close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    align-self: stretch;
    padding-inline: var(--padding);
    background: transparent;
    border: none;
    border-start-end-radius: var(--border-radius);
    border-end-end-radius: var(--border-radius);
    color: var(--wa-color-neutral-on-quiet);
    font-size: inherit;
    cursor: pointer;
    transition: background-color var(--wa-transition-fast);

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: calc(var(--wa-focus-ring-width) * -1);
    }
  }

  /* Progress ring styling */
  wa-progress-ring {
    --size: var(--wa-form-control-height);
    --track-width: 0.125rem;
    --indicator-width: 0.125rem;
    --track-color: var(--wa-color-neutral-fill-quiet);
    --indicator-color: var(--accent-color);
    --indicator-transition-duration: 50ms;
  }

  /* Hide progress ring indicator when no duration */
  .toast-item:not(.toast-item--has-duration) wa-progress-ring {
    --track-color: transparent;
    --indicator-color: transparent;
  }

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .toast-item.show,
    .toast-item.hide {
      animation: none;
    }
  }
`})))()}var I;function L(){return(L=e((()=>{F(),we(),Oe(),Te(),De(),ue(),xe(),x(),b(),n(),h(),p(),c(),f(),be(),I=class extends g{constructor(){super(...arguments),this.hasSlotController=new Se(this,`icon`),this.localize=new t(this),this.animationFrame=null,this.startTime=null,this.isHovering=!1,this.isFocused=!1,this.timeLeft=100,this.variant=`neutral`,this.size=`m`,this.duration=5e3,this.withIcon=!1,this.tick=()=>{if(!this.startTime)return;let e=performance.now()-this.startTime,t=Math.min(e/this.duration,1);this.timeLeft=100*(1-t),t<1?this.animationFrame=requestAnimationFrame(this.tick):this.hide()},this.handlePointerEnter=e=>{(e.pointerType===`mouse`||e.pointerType===`pen`)&&(this.isHovering=!0,this.pauseTimer())},this.handlePointerLeave=()=>{this.isHovering&&(this.isHovering=!1,this.resumeTimer())},this.handleFocusIn=()=>{this.isFocused=!0,this.pauseTimer()},this.handleFocusOut=()=>{this.isFocused=!1,this.resumeTimer()}}handleSizeChange(){ce(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener(`pointerenter`,this.handlePointerEnter),this.addEventListener(`pointerleave`,this.handlePointerLeave)}disconnectedCallback(){super.disconnectedCallback(),this.stopTimer(),this.removeEventListener(`pointerenter`,this.handlePointerEnter),this.removeEventListener(`pointerleave`,this.handlePointerLeave)}async startTimer(){let e=new w;this.dispatchEvent(e),e.defaultPrevented||(await this.updateComplete,await E(this.toastItemElement,`show`),this.dispatchEvent(new T),this.timeLeft=100,this.resumeTimer())}stopTimer(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}async hide(){this.stopTimer();let e=new Ce;this.dispatchEvent(e),e.defaultPrevented||(await E(this.toastItemElement,`hide`),this.dispatchEvent(new C),this.remove())}handleCloseClick(){this.hide()}pauseTimer(){this.stopTimer(),this.timeLeft=100}resumeTimer(){!this.isHovering&&!this.isFocused&&this.duration>0&&Number.isFinite(this.duration)&&(this.stopTimer(),this.startTime=performance.now(),this.tick())}render(){let e=this.hasUpdated?this.hasSlotController.test(`icon`):this.withIcon,t=this.duration>0;return o`
      <div
        part="toast-item"
        class=${_e({"toast-item":!0,"toast-item--has-icon":e,"toast-item--has-duration":t})}
      >
        <div part="accent" class="accent"></div>

        <div part="icon" class="icon">
          <slot name="icon"></slot>
        </div>

        <div part="content" class="content">
          <slot></slot>
        </div>

        <button
          part="close-button"
          class="close-button"
          type="button"
          aria-label=${this.localize.term(`close`)}
          @click=${this.handleCloseClick}
          @focusin=${this.handleFocusIn}
          @focusout=${this.handleFocusOut}
        >
          <wa-progress-ring
            part="progress-ring"
            exportparts="
              base:progress-ring__base,
              progress-ring:progress-ring__progress-ring,
              label:progress-ring__label,
              track:progress-ring__track,
              indicator:progress-ring__indicator
            "
            value=${this.timeLeft}
            aria-hidden="true"
          >
            <wa-icon
              part="close-icon"
              exportparts="svg:close-icon__svg"
              name="xmark"
              library="system"
              variant="solid"
            ></wa-icon>
          </wa-progress-ring>
        </button>
      </div>
    `}},I.css=[P,se,le],m([l(`.toast-item`)],I.prototype,`toastItemElement`,2),m([u()],I.prototype,`timeLeft`,2),m([_({reflect:!0})],I.prototype,`variant`,2),m([_({reflect:!0})],I.prototype,`size`,2),m([ae(`size`)],I.prototype,`handleSizeChange`,1),m([_({type:Number})],I.prototype,`duration`,2),m([_({attribute:`with-icon`,type:Boolean})],I.prototype,`withIcon`,2),I=m([d(`wa-toast-item`)],I)})))()}var R;function z(){return(z=e((()=>{c(),R=s`
  :host {
    --size: 8rem;
    --track-width: 0.25em; /* avoid using rems here */
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-width: var(--track-width);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --indicator-transition-duration: 0.35s;

    display: inline-flex;
  }

  .progress-ring {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .image {
    width: var(--size);
    height: var(--size);
    rotate: -90deg;
    transform-origin: 50% 50%;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - max(var(--track-width), var(--indicator-width)) * 0.5);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    fill: none;
    r: var(--radius);
    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
  }

  .track {
    stroke: var(--track-color);
    stroke-width: var(--track-width);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-width: var(--indicator-width);
    stroke-linecap: round;
    transition-property: stroke-dashoffset;
    transition-duration: var(--indicator-transition-duration);
    stroke-dasharray: var(--circumference) var(--circumference);
    stroke-dashoffset: calc(var(--circumference) - var(--percentage) * var(--circumference));
  }

  .label {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    text-align: center;
    user-select: none;
    -webkit-user-select: none;
  }
`})))()}var B,V,H;function U(){return(U=e((()=>{ne(),ve(),B=`important`,V=` !`+B,H=ge(class extends he{constructor(e){if(super(e),e.type!==ye.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(V);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?B:``):n[e]=r}}return ie}})})))()}function W(){return(W=e((()=>{U()})))()}var G;function K(){return(K=e((()=>{z(),n(),h(),p(),c(),f(),W(),G=class extends g{constructor(){super(...arguments),this.localize=new t(this),this.value=0,this.label=``}updated(e){if(super.updated(e),e.has(`value`)){let e=parseFloat(getComputedStyle(this.indicator).getPropertyValue(`r`)),t=2*Math.PI*e,n=t-this.value/100*t;this.indicatorOffset=`${n}px`}}render(){return o`
      <div
        part="base progress-ring"
        class="progress-ring"
        role="progressbar"
        aria-label=${this.label.length>0?this.label:this.localize.term(`progress`)}
        aria-describedby="label"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${this.value}"
        style=${H({"--percentage":this.value/100})}
      >
        <svg class="image">
          <circle part="track" class="track"></circle>
          <circle
            part="indicator"
            class="indicator"
            style=${H({"stroke-dashoffset":this.indicatorOffset})}
          ></circle>
        </svg>

        <slot id="label" part="label" class="label"></slot>
      </div>
    `}},G.css=R,m([l(`.indicator`)],G.prototype,`indicator`,2),m([u()],G.prototype,`indicatorOffset`,2),m([_({type:Number,reflect:!0})],G.prototype,`value`,2),m([_()],G.prototype,`label`,2),G=m([d(`wa-progress-ring`)],G),G.disableWarning?.(`change-in-update`)})))()}function q(){return(q=e((()=>{N(),O(),L(),F(),K(),z(),x(),b(),y(),v(),n(),a(),h()})))()}function je(){let e=document.activeElement;return!e||e===document.body||!e.checkVisibility()}function Me(e){e.hasAttribute(`tabindex`)||(e.tabIndex=-1,e.addEventListener(`blur`,()=>{e.removeAttribute(`tabindex`)},{once:!0})),e.focus()}function Ne([e,...t]){setTimeout(()=>{if(e?.focus(),!je())return;let n=t.find(e=>e.isConnected&&e.checkVisibility());n&&Me(n)})}function J(){return(J=e((()=>{L(),F(),K(),z(),x(),b(),y(),v(),n(),a(),h()})))()}var Y;function X(){return(X=e((()=>{oe(),J(),c(),ee(),r(),fe(),Y=class extends re{static properties={variant:{reflect:!0},title:{reflect:!0},duration:{type:Number,reflect:!0},withoutIcon:{type:Boolean,attribute:`without-icon`,reflect:!0},closeLabel:{attribute:`close-label`,reflect:!0},lang:{reflect:!0}};static styles=s`
		:host {
			display: block;
		}

		:host([hidden]) {
			display: none;
		}

		wa-toast-item {
			--accent-width: var(--wa-space-2xs);
		}

		wa-toast-item::part(toast-item) {
			box-shadow: var(--wa-shadow-m);
		}

		wa-toast-item::part(content) {
			overflow-wrap: anywhere;
		}

		slot[name="title"] {
			display: block;
			font-family: var(--wa-font-family-heading);
			font-weight: var(--wa-font-weight-heading);
		}

		/* L'anneau du délai bouge en continu (WCAG 2.2.2) */
		@media (prefers-reduced-motion: reduce) {
			wa-toast-item::part(progress-ring) {
				--indicator-color: transparent;
			}
		}
	`;localize=new i(this);isShown=!1;isClosing=!1;constructor(){super(),this.variant=`neutral`,this.title=``,this.duration=5e3,this.withoutIcon=!1}async hide(){await this.updateComplete,await this.inner?.updateComplete,await this.inner?.hide()}async startTimer(){await this.updateComplete,await this.inner?.startTimer()}focus(e){this.closeButton?.focus(e)}get inner(){return this.shadowRoot?.querySelector(`wa-toast-item`)??null}get timer(){return this.inner}get closeButton(){return this.inner?.shadowRoot?.querySelector(`[part="close-button"]`)??null}updated(e){super.updated(e),this.nameCloseButton(),this.isShown&&e.has(`duration`)&&this.restartTimer()}async nameCloseButton(){await this.inner?.updateComplete;let e=this.closeLabel??``;this.closeButton?.setAttribute(`aria-label`,e||this.localize.term(`close`))}restartTimer(){this.inner?.stopTimer(),this.timer?.resumeTimer()}render(){return o`<wa-toast-item
			variant=${this.variant}
			.duration=${this.duration}
			?with-icon=${!this.withoutIcon}
			lang=${this.localize.labelLang(this.closeLabel)}
			title=""
			@wa-show=${this.handleShow}
			@wa-after-show=${this.handleAfterShow}
			@wa-hide=${this.handleHide}
			@wa-after-hide=${this.handleAfterHide}
			@wa-load=${this.stopInnerEvent}
			@wa-error=${this.stopInnerEvent}
			>${this.withoutIcon?te:this.renderIcon()}
			<div @focusin=${this.pauseTimer} @focusout=${this.resumeTimer}>
				<slot name="title">${this.title}</slot>
				<slot></slot>
			</div>
		</wa-toast-item>`}renderIcon(){return o`<div slot="icon">
			<slot name="icon"><wa-icon family="classic" variant="solid" name=${de(this.variant)}></wa-icon></slot>
		</div>`}pauseTimer=()=>{this.timer?.handleFocusIn()};resumeTimer=()=>{this.timer?.handleFocusOut()};handleShow=e=>{this.stopInnerEvent(e)&&this.dispatchEvent(new CustomEvent(`ads-show`))};handleAfterShow=e=>{this.stopInnerEvent(e)&&(this.isShown=!0,this.dispatchEvent(new CustomEvent(`ads-after-show`)))};handleHide=e=>{this.stopInnerEvent(e)&&(this.isClosing||!this.dispatchEvent(new CustomEvent(`ads-hide`,{cancelable:!0}))?e.preventDefault():this.isClosing=!0)};handleAfterHide=e=>{e.target===this.inner&&this.dispatchEvent(new CustomEvent(`ads-after-hide`))};stopInnerEvent=e=>{let t=!this.contains(e.target);return t&&e.stopPropagation(),t}},customElements.define(`ads-toast-item`,Y)})))()}function Pe(e){e.attributeChangedCallback(``,null,null)}function Fe(e){return[e.querySelector(`:scope > [slot="title"]`)?.textContent??e.title,[...e.childNodes].filter(e=>e instanceof Element?!e.slot:e instanceof Text).map(e=>e.textContent).join(` `)].map(e=>e.replaceAll(/\s+/g,` `).trim()).filter(Boolean).join(`. `)}var Z,Q;function $(){return($=e((()=>{q(),c(),X(),Z=M,Q=class extends Z{static properties={placement:{reflect:!0}};static css=s`
		${M.css}

		:host {
			max-width: 100vw;
		}

		/* Ajoutée en dernier, la plus récente est en bas : l'ordre vu est celui du focus */
		:host([placement^="bottom"]) .stack {
			flex-direction: column;
		}

		/* Une pile plus haute que l'écran défile jusqu'à la plus ancienne */
		:host([placement^="bottom"]) {
			justify-content: normal;
		}

		:host([placement^="bottom"]) .stack {
			margin-block-start: auto;
		}
	`;create=void 0;pathToOrigin=[];constructor(){super(),this.placement=`bottom-end`,this.addEventListener(`wa-after-hide`,this.moveFocus,{capture:!0}),this.addEventListener(`wa-after-hide`,this.stopAfterHide),Pe(this)}connectedCallback(){super.connectedCallback(),document.addEventListener(`focusout`,this.rememberOrigin)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`focusout`,this.rememberOrigin)}getToastItems(){return[...this.querySelectorAll(`:scope > ads-toast-item`)].filter(e=>!e.isClosing)}announceToastItem(e){super.announceToastItem({textContent:Fe(e),variant:e.variant}),requestAnimationFrame(this.showNewest)}showNewest=()=>{this.scrollTop=this.scrollHeight};rememberOrigin=e=>{this.contains(e.relatedTarget)&&!this.contains(e.target)&&(this.pathToOrigin=e.composedPath())};moveFocus=({target:e})=>{let t=e;if(t.parentElement!==this||!t.matches(`:focus-within`))return;let n=this.getToastItems(),r=n.find(e=>(t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)!==0)??n.at(-1);r?r.focus():Ne(this.pathToOrigin.filter(e=>e instanceof HTMLElement&&e!==document.body))};stopAfterHide=e=>{let t=e.target;t.parentElement!==this&&this.contains(t)||e.stopImmediatePropagation()}},customElements.define(`ads-toast`,Q)})))()}export{X as n,$ as t};