import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-DR7CnCUO.js";import{c as r,h as i,t as a}from"./lit-C-yi4tJF.js";import{t as o}from"./icon-Bxrxmp_9.js";import{t as s}from"./button-D7YoRSpx.js";import{a as c,r as l}from"./default-options-CY_yvTU0.js";var u;function d(){return(d=e((()=>{a(),u=class{constructor(e,t){this.element=e,this.callback=t}start(...e){this.observer??=new ResizeObserver(()=>this.check()),this.observer.observe(this.element);for(let t of e)this.observer.observe(t);this.initialCheckHandle??=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()})}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}}})))()}function f(e,t){let n=t.getBoundingClientRect();return e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom}function p(){let e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function m(){let e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,``));return isNaN(e)||!e?0:e}function h(e){if(_.add(e),!document.documentElement.classList.contains(`wa-scroll-lock`)){let e=p()+m(),t=getComputedStyle(document.documentElement).scrollbarGutter,n=t;n&&n!==`auto`||(n=`stable`),e<2&&(n=t||``),document.documentElement.style.setProperty(`--wa-scroll-lock-gutter`,n),document.documentElement.classList.add(`wa-scroll-lock`),document.documentElement.style.setProperty(`--wa-scroll-lock-size`,`${e}px`)}}function g(e){_.delete(e),_.size===0&&(document.documentElement.classList.remove(`wa-scroll-lock`),document.documentElement.style.removeProperty(`--wa-scroll-lock-size`))}var _;function v(){return(v=e((()=>{_=new Set})))()}function y(e){return e.split(` `).map(e=>e.trim()).filter(e=>e!==``)}function b(){return(b=e((()=>{})))()}function x(e){return class extends e{localize=new t(this);closeSource=`escape`;isClosing=!1;pathToTrigger=[];get nativeDialog(){let e=this.shadowRoot?.querySelector(`dialog`);if(!e)throw Error(`${this.localName} : fenêtre absente avant son premier rendu`);return e}constructor(){super(),this.title=``,this.addEventListener(`wa-show`,this.handleShow),this.addEventListener(`wa-after-show`,this.handleAfterShow),this.addEventListener(`wa-hide`,this.handleHide),this.addEventListener(`wa-after-hide`,this.handleAfterHide)}firstUpdated(e){let t=this.open;this.open=!1,super.firstUpdated(e),this.open=t,t&&this.openOnceFocusable()}async openOnceFocusable(){await this.shadowRoot?.querySelector(`wa-button`)?.updateComplete,this.open&&this.handleOpenChange()}updated(e){super.updated(e);let t=this.title!==``||this.querySelector(`:scope > [slot="title"]`)!==null;e.has(`open`)&&this.open&&!t&&console.warn(`${this.localName} : sans titre, la fenêtre n'a pas de nom pour un lecteur d'écran.`,this)}async requestClose(e){this.isClosing||await super.requestClose(e)}handleOpenChange(){this.closeFrom(`application`,()=>{super.handleOpenChange()})}closeFrom(e,t){this.closeSource=e,t(),this.closeSource=`escape`}render(){return r`<dialog
				class=${this.windowClass()}
				aria-labelledby="title"
				title=""
				@cancel=${this.handleCancel}
				@pointerdown=${this.handlePointerDown}
			>
				<div class="header">
					<h2 class="title" id="title"><slot name="title">${this.title}</slot></h2>
					<div class="header-actions">
						<slot name="header-actions"></slot>
						${this.renderCloseButton()}
					</div>
				</div>
				<div class="body"><slot></slot></div>
				<div class="footer" ?hidden=${!this.hasSlotController.test(`footer`)}><slot name="footer"></slot></div>
			</dialog>`}windowClass(){return`dialog`}renderCloseButton(){let e=this.closeLabel??``;return r`<wa-button
				appearance="plain"
				lang=${this.localize.labelLang(e)}
				@click=${this.handleCloseClick}
				@wa-load=${S}
				@wa-error=${S}
				><wa-icon library="system" name="xmark" label=${e||this.localize.term(`close`)}></wa-icon
			></wa-button>`}finishClosing=async()=>{await c(this.pathToTrigger),this.dispatchEvent(new CustomEvent(`ads-after-hide`))};handleCloseClick=()=>{this.closeFrom(`close-button`,()=>void this.requestClose(this.nativeDialog))};handleCancel=e=>{this.handleDialogCancel(e)};handlePointerDown=e=>{this.closeFrom(`outside`,()=>void this.handleDialogPointerDown(e))};handleShow=e=>{e.target===this&&(e.stopImmediatePropagation(),this.pathToTrigger=l(),this.dispatchEvent(new CustomEvent(`ads-show`)))};handleAfterShow=e=>{e.target===this&&(e.stopImmediatePropagation(),this.dispatchEvent(new CustomEvent(`ads-after-show`)))};handleHide=e=>{if(e.target!==this)return;e.stopImmediatePropagation();let t={source:this.closeSource};this.isClosing=this.dispatchEvent(new CustomEvent(`ads-hide`,{cancelable:!0,detail:t})),this.isClosing||e.preventDefault()};handleAfterHide=e=>{e.target===this&&(e.stopImmediatePropagation(),this.isClosing=!1,this.finishClosing())}}}function S(e){e.stopPropagation()}var C;function w(){return(w=e((()=>{s(),o(),a(),n(),C=i`
	dialog {
		overflow-wrap: anywhere;
	}

	.title {
		min-width: 0;
		font-family: var(--wa-font-family-heading);
	}

	@media (max-width: 420px) {
		:host {
			--spacing: var(--wa-space-m);
		}
	}

	/* Écran très bas, ou page agrandie à 400 % : titre et actions ne laisseraient rien au contenu (WCAG 1.4.10) */
	@media (max-height: 320px) {
		:host([open]) dialog {
			display: block;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		:host dialog.pulse {
			animation: none;
		}
	}
`})))()}export{y as a,h as c,d,b as i,g as l,x as n,v as o,C as r,f as s,w as t,u};