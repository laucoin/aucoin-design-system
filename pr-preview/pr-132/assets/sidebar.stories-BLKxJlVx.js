import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{H as t,W as n,c as r,l as i,n as ee,o as a,s as te,u as ne}from"./iframe-foHPe9BR.js";import{c as o,h as s,i as re,l as c,n as ie,o as ae,t as l}from"./lit-C-yi4tJF.js";import{a as oe,f as se,i as ce,m as le,p as u,r as d,t as ue,u as f}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as de,o as fe,t as pe}from"./chunk.GLCHG5AS-AL0oy6im.js";import{t as me}from"./icon-DlD4nHtd.js";import{a as he,n as ge,o as _e,r as ve,t as ye}from"./chunk.UTUZX7MH-BwO7Q1Y5.js";import{n as be}from"./chunk.QZIJJDLY-DPqT2etc.js";import{t as xe}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{a as p,i as m,n as Se,o as h,s as Ce,t as we}from"./class-map-BKyJsXrQ.js";import{r as g,t as Te}from"./if-defined-BWhk_Lh8.js";import{n as Ee,t as De}from"./chunk.F5GCMWEA-BRqj2nDu.js";import{a as Oe,c as ke,i as Ae,n as je,o as Me,r as Ne,s as _,t as v,u as y}from"./chunk.PX3HMKF7-CSh_PuXj.js";import{a as b,i as x,o as Pe,r as Fe}from"./chunk.YCAMRFQL-Bd_ugg5X.js";import{n as Ie,t as Le}from"./nav-item-Cqed7ZsN.js";import{n as S,t as Re}from"./nav-group-CWYpfxX5.js";var C,w,T;function E(){return(E=e((()=>{c(),h(),C=`important`,w=` !`+C,T=m(class extends p{constructor(e){if(super(e),e.type!==Ce.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(w);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?C:``):n[e]=r}}return ae}})})))()}function D(){return(D=e((()=>{E()})))()}var O;function k(){return(k=e((()=>{l(),O=s`
  :host {
    --size: 25rem;
    --spacing: var(--wa-space-l);
    --backdrop-color: var(--wa-color-overlay-modal);
    --backdrop-filter: none;
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: none;
  }

  :host([open]) {
    display: block;
  }

  .drawer {
    display: flex;
    flex-direction: column;
    top: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    overflow: hidden;
    color: inherit;
    background-color: var(--wa-color-surface-raised);
    border: none;
    box-shadow: var(--wa-shadow-l);
    overflow: auto;
    padding: 0;
    margin: 0;
    animation-duration: var(--show-duration);
    animation-timing-function: ease;

    &.show::backdrop {
      animation: show-backdrop var(--show-duration, 200ms) ease;
    }

    &.hide::backdrop {
      animation: show-backdrop var(--hide-duration, 200ms) ease reverse;
    }

    &.show.top {
      animation: show-drawer-from-top var(--show-duration) ease;
    }

    &.hide.top {
      animation: show-drawer-from-top var(--hide-duration) ease reverse;
    }

    &.show.end {
      animation: show-drawer-from-end var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.hide.end {
      animation: show-drawer-from-end var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.show.bottom {
      animation: show-drawer-from-bottom var(--show-duration) ease;
    }

    &.hide.bottom {
      animation: show-drawer-from-bottom var(--hide-duration) ease reverse;
    }

    &.show.start {
      animation: show-drawer-from-start var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.hide.start {
      animation: show-drawer-from-start var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.pulse {
      animation: pulse 250ms ease;
    }
  }

  .drawer:focus {
    outline: none;
  }

  .top {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .end {
    top: 0;
    inset-inline-end: 0;
    bottom: auto;
    inset-inline-start: auto;
    width: var(--size);
    height: 100%;
  }

  .bottom {
    top: auto;
    inset-inline-end: auto;
    bottom: 0;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .start {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: var(--size);
    height: 100%;
  }

  .header {
    display: flex;
    flex-wrap: nowrap;
    padding-inline-start: var(--spacing);
    padding-block-end: 0;

    /* Subtract the close button's padding so that the X is visually aligned with the edges of the dialog content */
    padding-inline-end: calc(var(--spacing) - var(--wa-form-control-padding-block));
    padding-block-start: calc(var(--spacing) - var(--wa-form-control-padding-block));
  }

  .title {
    align-self: center;
    flex: 1 1 auto;
    font: inherit;
    font-size: var(--wa-font-size-l);
    font-weight: var(--wa-font-weight-heading);
    line-height: var(--wa-line-height-condensed);
    margin: 0;
  }

  .header-actions {
    align-self: start;
    display: flex;
    flex-shrink: 0;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--wa-space-2xs);
    padding-inline-start: var(--spacing);
  }

  .header-actions wa-button,
  .header-actions ::slotted(wa-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .body {
    flex: 1 1 auto;
    display: block;
    padding: var(--spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  .footer {
    display: flex;
    flex-wrap: wrap;
    gap: var(--wa-space-xs);
    justify-content: end;
    padding: var(--spacing);
    padding-block-start: 0;
  }

  .footer ::slotted(wa-button:not(:last-of-type)) {
    margin-inline-end: var(--wa-spacing-xs);
  }

  .drawer::backdrop {
    /*
        NOTE: the ::backdrop element doesn't inherit properly in Safari yet, but it will in 17.4! At that time, we can
        remove the fallback values here.
      */
    background-color: var(--backdrop-color, rgb(0 0 0 / 0.25));
    backdrop-filter: var(--backdrop-filter);
  }

  @keyframes pulse {
    0% {
      scale: 1;
    }
    50% {
      scale: 1.01;
    }
    100% {
      scale: 1;
    }
  }

  @keyframes show-drawer {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }

  @keyframes show-drawer-from-top {
    from {
      opacity: 0;
      translate: 0 -100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-end {
    from {
      opacity: 0;
      translate: 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-bottom {
    from {
      opacity: 0;
      translate: 0 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-start {
    from {
      opacity: 0;
      translate: -100% 0;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-backdrop {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (forced-colors: active) {
    .drawer {
      border: solid 1px white;
    }
  }
`})))()}var A;function j(){return(j=e((()=>{l(),A=class{constructor(e,t){this.element=e,this.callback=t}start(...e){this.observer??=new ResizeObserver(()=>this.check()),this.observer.observe(this.element);for(let t of e)this.observer.observe(t);this.initialCheckHandle??=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()})}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}}})))()}function ze(e,t){let n=t.getBoundingClientRect();return e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom}function Be(){let e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function Ve(){let e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,``));return isNaN(e)||!e?0:e}function M(e){if(P.add(e),!document.documentElement.classList.contains(`wa-scroll-lock`)){let e=Be()+Ve(),t=getComputedStyle(document.documentElement).scrollbarGutter,n=t;n&&n!==`auto`||(n=`stable`),e<2&&(n=t||``),document.documentElement.style.setProperty(`--wa-scroll-lock-gutter`,n),document.documentElement.classList.add(`wa-scroll-lock`),document.documentElement.style.setProperty(`--wa-scroll-lock-size`,`${e}px`)}}function N(e){P.delete(e),P.size===0&&(document.documentElement.classList.remove(`wa-scroll-lock`),document.documentElement.style.removeProperty(`--wa-scroll-lock-size`))}var P;function F(){return(F=e((()=>{P=new Set})))()}function He(e){return e.split(` `).map(e=>e.trim()).filter(e=>e!==``)}var I;function L(){return(L=e((()=>{k(),j(),F(),ke(),Me(),Ae(),je(),Fe(),_e(),i(),d(),le(),l(),ce(),we(),Te(),I=class extends ue{constructor(){super(...arguments),this.localize=new r(this),this.hasSlotController=new he(this,`footer`,`header-actions`,`label`),this.renderedWatcher=new A(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label=``,this.placement=`end`,this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.open&&x(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.drawer))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.drawer.showModal(),M(this),this.renderedWatcher.start(this.drawer))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),N(this),this.removeOpenListeners()}async requestClose(e){let t=new Oe({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,y(this.drawer,`pulse`);return}this.removeOpenListeners(),await y(this.drawer,`hide`),this.open=!1,this.drawer.close(),N(this),this.renderedWatcher.stop();let n=this.originalTrigger;typeof n?.focus==`function`&&setTimeout(()=>n.focus()),this.dispatchEvent(new Ne)}addOpenListeners(){document.addEventListener(`keydown`,this.handleDocumentKeyDown),b(this)}removeOpenListeners(){document.removeEventListener(`keydown`,this.handleDocumentKeyDown),Pe(this)}handleDialogCancel(e){e.preventDefault(),!this.drawer.classList.contains(`hide`)&&e.target===this.drawer&&x(this)&&this.requestClose(this.drawer)}handleDialogClick(e){let t=e.target.closest(`[data-drawer="close"]`);t&&(e.stopPropagation(),this.requestClose(t))}async handleDialogPointerDown(e){e.target===this.drawer&&!ze(e,this.drawer)&&(this.lightDismiss?this.requestClose(this.drawer):await y(this.drawer,`pulse`))}handleRenderedChange(e){this.open?!e&&this.drawer.open?(this.removeOpenListeners(),this.drawer.close(),N(this)):e&&!this.drawer.open&&(this.addOpenListeners(),this.drawer.showModal(),M(this)):this.renderedWatcher.stop()}handleOpenChange(){this.open&&!this.drawer.open?this.show():this.drawer.open?(this.open=!0,this.requestClose(this.drawer)):this.open||this.renderedWatcher.stop()}async show(){let e=new _;this.dispatchEvent(e),e.defaultPrevented?this.open=!1:(this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.drawer.showModal(),M(this),this.renderedWatcher.start(this.drawer),requestAnimationFrame(()=>{let e=this.querySelector(`[autofocus]`);e&&typeof e.focus==`function`?e.focus():this.drawer.focus()}),await y(this.drawer,`show`),this.dispatchEvent(new v))}render(){let e=!this.withoutHeader,t=this.hasSlotController.test(`footer`,`withFooter`),n=this.label.length>0||this.hasSlotController.test(`label`,`withLabel`);return o`
      <dialog
        part="dialog"
        aria-labelledby=${g(e&&n?`title`:void 0)}
        aria-label=${g(!e&&this.label?this.label:void 0)}
        class=${Se({drawer:!0,open:this.open,top:this.placement===`top`,end:this.placement===`end`,bottom:this.placement===`bottom`,start:this.placement===`start`})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?o`
              <div part="header" class="header">
                <h2 part="title" class="title" id="title">
                  <!-- If there's no label, use an invisible character to prevent the header from collapsing -->
                  <slot name="label"> ${this.label.length>0?this.label:`​`} </slot>
                </h2>
                <div part="header-actions" class="header-actions">
                  <slot name="header-actions"></slot>
                  <wa-button
                    part="close-button"
                    exportparts="base:close-button__base, button:close-button__button"
                    class="close"
                    appearance="plain"
                    @click="${e=>this.requestClose(e.target)}"
                  >
                    <wa-icon
                      name="xmark"
                      label=${this.localize.term(`close`)}
                      library="system"
                      variant="solid"
                    ></wa-icon>
                  </wa-button>
                </div>
              </div>
            `:``}

        <div part="body" class="body"><slot></slot></div>

        <div part="footer" class="footer" ?hidden=${!t}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}},I.css=O,u([oe(`.drawer`)],I.prototype,`drawer`,2),u([f({type:Boolean,reflect:!0})],I.prototype,`open`,2),u([f({reflect:!0})],I.prototype,`label`,2),u([f({reflect:!0})],I.prototype,`placement`,2),u([f({attribute:`without-header`,type:Boolean,reflect:!0})],I.prototype,`withoutHeader`,2),u([f({attribute:`light-dismiss`,type:Boolean})],I.prototype,`lightDismiss`,2),u([f({attribute:`with-footer`,type:Boolean})],I.prototype,`withFooter`,2),u([f({attribute:`with-label`,type:Boolean})],I.prototype,`withLabel`,2),u([de(`open`,{waitUntilFirstUpdate:!0})],I.prototype,`handleOpenChange`,1),I=u([se(`wa-drawer`)],I),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-drawer]`);if(t instanceof Element){let[e,n]=He(t.getAttribute(`data-drawer`)||``);if(e===`open`&&n?.length){let e=t.getRootNode().getElementById(n);e?.localName===`wa-drawer`?e.open=!0:console.warn(`A drawer with an ID of "${n}" could not be found in this document.`)}}}),document.addEventListener(`pointerdown`,()=>{})})))()}function R(){return(R=e((()=>{L(),k(),j(),ye(),De(),Ee(),be(),ve(),xe(),ge(),pe(),fe(),i(),ne(),d()})))()}var z;function B(){return(B=e((()=>{c(),h(),t(),z=m(class extends p{constructor(){super(...arguments),this.key=re}render(e,t){return this.key=e,t}update(e,[t,r]){return t!==this.key&&(n(e),this.key=t),r}})})))()}function V(){return(V=e((()=>{B()})))()}var H;function U(){return(U=e((()=>{l(),H=s`
	:host {
		--width: var(--ads-sidebar-width, calc(var(--wa-space-3xl) * 5));

		display: block;
		flex: none;
		inline-size: fit-content;
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([hidden]) {
		display: none;
	}

	/* En panneau, il ne garde dans la page ni la hauteur ni l'espacement que l'application lui a donnés */
	:host(:state(panel)) {
		position: fixed !important;
		block-size: 0 !important;
	}

	.bar {
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		block-size: 100%;
		overflow-y: auto;
	}

	.page {
		inline-size: var(--width);
		max-block-size: 100dvh;
		border-inline-end: var(--wa-border-width-s) solid var(--wa-color-surface-border);
	}

	:host([placement="end"]) .page {
		border-inline: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		border-inline-end: none;
	}

	.page.reduced {
		inline-size: fit-content;
	}

	.soft {
		background-color: var(--wa-color-surface-lowered);
		color: var(--wa-color-text-normal);
	}

	/* Seules les rubriques défilent. Sur un écran très bas, il en reste trois et tout le menu défile */
	nav {
		flex: 1 1 auto;
		min-block-size: min(calc(var(--wa-form-control-height) * 3), 100%);
		padding: var(--wa-space-xs);
		overflow-y: auto;
	}

	.end {
		display: flex;
		flex: none;
		flex-direction: column;
		align-items: start;
		overflow-wrap: anywhere;
	}

	.end ::slotted(*) {
		margin: var(--wa-space-s);
	}

	.reduced .end {
		align-items: center;
		contain: inline-size;
		overflow: hidden;
	}

	wa-drawer {
		--size: var(--width);
		--spacing: var(--wa-space-s);
	}

	wa-drawer::part(dialog) {
		overflow: hidden;
	}

	wa-drawer::part(body) {
		padding: 0;
		overflow: hidden;
	}

	wa-drawer.soft::part(dialog) {
		background-color: var(--wa-color-surface-lowered);
	}

	wa-drawer.solid::part(dialog) {
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}

	wa-drawer.solid::part(close-button) {
		--wa-focus-ring: var(--ads-nav-focus-ring);
	}

	wa-drawer.solid::part(close-button__base) {
		background-color: transparent;
		color: var(--wa-color-brand-on-loud);
	}

	wa-drawer.solid::part(close-button__base):hover,
	wa-drawer.solid::part(close-button__base):active {
		background-color: var(--ads-nav-hover-fill);
	}
`})))()}var W;function G(){return(G=e((()=>{l(),W=s`
	.solid {
		--ads-nav-text: var(--wa-color-brand-on-loud);
		--ads-nav-disabled-text: color-mix(in oklab, var(--wa-color-brand-on-loud), var(--wa-color-brand-fill-loud) 40%);
		--ads-nav-hover-fill: color-mix(in oklab, var(--wa-color-brand-fill-loud), var(--wa-color-brand-on-loud) 15%);
		--ads-nav-current-fill: var(--wa-color-brand-on-loud);
		--ads-nav-current-text: var(--wa-color-brand-fill-loud);
		--ads-nav-focus-ring: var(--wa-focus-ring-style) var(--wa-focus-ring-width) var(--wa-color-brand-on-loud);

		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}
`})))()}function K(e){let t=e.target===e.currentTarget;return t&&e.stopPropagation(),t}var q,J;function Y(){return(Y=e((()=>{R(),l(),V(),te(),ee(),U(),G(),S(),Ie(),q=768,J=class extends ie{static properties={label:{reflect:!0},placement:{reflect:!0},appearance:{reflect:!0},collapsed:{type:Boolean,reflect:!0},breakpoint:{type:Number,reflect:!0},open:{type:Boolean,reflect:!0},lang:{reflect:!0}};static styles=[H,W];localize=new a(this);narrowWindow;isNarrow=!1;isPanelShown=!1;connectionCount=0;internals=this.attachInternals();itemsObserver=new MutationObserver(()=>{this.reduceItems()});constructor(){super(),this.label=``,this.placement=`start`,this.appearance=`soft`,this.collapsed=!1,this.breakpoint=q,this.open=!1,this.addEventListener(`ads-navigate`,()=>{this.open=!1})}connectedCallback(){super.connectedCallback(),this.connectionCount++,this.watchWidth(),this.itemsObserver.observe(this,{childList:!0,subtree:!0}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.narrowWindow?.removeEventListener(`change`,this.handleWidthChange),this.itemsObserver.disconnect(),this.open=!1,this.announceHide()}willUpdate(e){super.willUpdate(e),e.has(`breakpoint`)&&this.watchWidth(),this.isNarrow||(this.open=!1),this.isNarrow?this.internals.states.add(`panel`):this.internals.states.delete(`panel`)}updated(e){super.updated(e),this.reduceItems(),e.has(`open`)&&this.open&&(this.isPanelShown=!0),this.isNarrow||this.announceHide()}announceHide(){this.isPanelShown&&(this.isPanelShown=!1,this.dispatchEvent(new CustomEvent(`ads-hide`)))}watchWidth(){this.narrowWindow?.removeEventListener(`change`,this.handleWidthChange),this.narrowWindow=matchMedia(`(width < ${String(this.breakpoint)}px)`),this.narrowWindow.addEventListener(`change`,this.handleWidthChange),this.isNarrow=this.narrowWindow.matches}reduceItems(){let e=this.collapsed&&!this.isNarrow;for(let t of this.querySelectorAll(`*`))(t instanceof Le||t instanceof Re)&&t.reduce(e)}async switchPlace(){let{activeElement:e}=this.getRootNode(),t=this.contains(e)?e:void 0;this.isNarrow=this.narrowWindow?.matches??!1,this.requestUpdate(),await this.updateComplete,(t===this?this.querySelector(`ads-nav-item`):t)?.focus()}handleWidthChange=()=>{this.switchPlace()};render(){let e=this.label||this.localize.adsTerm(`sideNavigation`);return this.isNarrow?this.renderDrawer(e):this.renderBar(e,`page`)}renderDrawer(e){let t=o`<wa-drawer
			class=${this.appearance}
			lang=${this.localize.lang()}
			placement=${this.placement}
			light-dismiss
			with-label
			?open=${this.open}
			@wa-show=${this.handleShow}
			@wa-hide=${this.handleHide}
			@wa-after-show=${K}
			@wa-after-hide=${this.handleAfterHide}
			@wa-load=${K}
			@wa-error=${K}
			><span slot="label" lang=${this.localize.langOf(this.label)}>${e}</span>${this.renderBar(e,``)}</wa-drawer
		>`;return z(this.connectionCount,t)}renderBar(e,t){let n=this.collapsed&&!this.isNarrow;return o`<div class="bar ${t} ${this.appearance} ${n?`reduced`:``}">
			<div class="end"><slot name="header"></slot></div>
			<nav aria-label=${e} lang=${this.localize.langOf(this.label)}><slot></slot></nav>
			<div class="end"><slot name="footer"></slot></div>
		</div>`}handleShow=e=>{K(e)&&this.dispatchEvent(new CustomEvent(`ads-show`))};handleHide=e=>{K(e)&&this.announceHide()};handleAfterHide=e=>{K(e)&&(this.open=!1)}},customElements.define(`ads-sidebar`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{me(),l(),D(),Y(),X={title:`Composants/ads-sidebar`,component:`ads-sidebar`,args:{label:`Rubriques`,placement:`start`,appearance:`soft`,collapsed:!1,breakpoint:768,open:!1,lang:``,width:``},argTypes:{label:{control:`text`},placement:{control:`select`,options:[`start`,`end`]},appearance:{control:`select`,options:[`soft`,`solid`]},collapsed:{control:`boolean`},breakpoint:{control:`number`},open:{control:`boolean`,description:"Panneau ouvert. Pour l'essayer sur un grand écran, donner à `breakpoint` une valeur plus grande."},lang:{control:`select`,options:[``,`fr`,`en`]},width:{control:`text`,name:`--ads-sidebar-width`,description:`Largeur du menu et du panneau.`,table:{category:`css custom properties`}}},render:e=>o`<ads-sidebar
			label=${e.label}
			placement=${e.placement}
			appearance=${e.appearance}
			?collapsed=${e.collapsed}
			breakpoint=${e.breakpoint}
			?open=${e.open}
			lang=${e.lang}
			style=${T({"--ads-sidebar-width":e.width||null})}
		>
			<wa-icon slot="header" name="hammer" label="Atelier"></wa-icon>
			<ads-nav-item href="#devis" current><wa-icon slot="icon" name="file-invoice"></wa-icon>Devis</ads-nav-item>
			<ads-nav-item href="#clients"><wa-icon slot="icon" name="users"></wa-icon>Clients</ads-nav-item>
			<ads-nav-group title="Chantiers" collapsible expanded>
				<ads-nav-item href="#lilas"><wa-icon slot="icon" name="house"></wa-icon>Rue des Lilas</ads-nav-item>
				<ads-nav-item href="#gare"><wa-icon slot="icon" name="building"></wa-icon>Place de la Gare</ads-nav-item>
			</ads-nav-group>
			<wa-icon slot="footer" name="circle-user" label="Mon compte"></wa-icon>
		</ads-sidebar>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};