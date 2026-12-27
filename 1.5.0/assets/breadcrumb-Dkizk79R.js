import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,o as n,s as r}from"./iframe-h11FPDdL.js";import{c as i,h as a,i as o,n as s,t as c}from"./lit-C-yi4tJF.js";import{t as l}from"./icon-CRsSx60M.js";import{n as u,r as d,t as f}from"./link-CofLteQ3.js";function p(e){e.stopPropagation()}var m,h;function g(){return(g=e((()=>{l(),c(),t(),u(),m=i`<wa-icon library="system" name="chevron-right"></wa-icon>`,h=class extends s{static properties={href:{reflect:!0},target:{reflect:!0},rel:{reflect:!0},current:{type:Boolean,reflect:!0}};static shadowRootOptions={...s.shadowRootOptions,delegatesFocus:!0};static styles=a`
		:host {
			display: inline-flex;
			align-items: center;
			min-inline-size: 0;
			color: var(--wa-color-text-normal);
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-m);
			line-height: var(--wa-line-height-normal);
		}

		:host([hidden]) {
			display: none;
		}

		/* Cible d'au moins 24 pixels (WCAG 2.5.8) */
		.level {
			display: inline-flex;
			align-items: center;
			gap: var(--wa-space-2xs);
			min-inline-size: 0;
			min-block-size: var(--ads-link-minimum);
			color: inherit;
			overflow-wrap: anywhere;
		}

		a.level {
			border-radius: var(--ads-border-radius-inner);
			color: var(--wa-color-text-link);
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-s);
			text-underline-offset: var(--ads-link-underline-offset);
		}

		@media (hover: hover) {
			a.level:hover {
				color: var(--wa-color-text-normal);
			}
		}

		a.level:active {
			text-decoration-thickness: var(--wa-border-width-m);
		}

		a.level:focus-visible {
			outline: var(--wa-focus-ring);
			outline-offset: var(--wa-focus-ring-offset);
		}

		:host([current]) .level {
			font-weight: var(--wa-font-weight-bold);
		}

		.separator {
			display: inline-flex;
			flex: none;
			margin-inline: var(--wa-space-xs);
			color: var(--wa-color-text-quiet);
		}

		.separator:dir(rtl) wa-icon {
			scale: -1 1;
		}
	`;separator=null;constructor(){super(),this.href=null,this.target=null,this.rel=null,this.current=!1}get hasLink(){return(this.href??null)!==null}connectedCallback(){super.connectedCallback(),this.role=`listitem`}showSeparator(e){this.separator=e??m,this.requestUpdate()}hideSeparator(){this.separator=null,this.requestUpdate()}render(){let e=this.current?`page`:o,t=i`<slot name="start"></slot><span><slot></slot></span><slot name="end"></slot>`,n=this.hasLink?i`<a
					class="level"
					href=${this.href??o}
					target=${this.target??o}
					rel=${d(this.rel??``,this.target??``)||o}
					aria-current=${e}
					@click=${this.handleClick}
					>${t}</a
				>`:i`<span class="level" aria-current=${e}>${t}</span>`;return i`${n}${this.separator?i`<span class="separator" aria-hidden="true" @wa-load=${p} @wa-error=${p}>${this.separator}</span>`:``}`}handleClick=e=>{f(this,e)}},customElements.define(`ads-breadcrumb-item`,h)})))()}function _(e){let t=e.cloneNode(!0);return t.removeAttribute(`id`),t.removeAttribute(`slot`),t}var v;function y(){return(y=e((()=>{c(),r(),g(),v=class extends s{static properties={label:{reflect:!0},lang:{reflect:!0}};static styles=a`
		:host {
			display: block;
		}

		:host([hidden]) {
			display: none;
		}

		.levels {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
		}
	`;localize=new n(this);levelsObserver=new MutationObserver(()=>{this.separateLevels()});constructor(){super(),this.label=``}connectedCallback(){super.connectedCallback(),this.separateLevels(),this.levelsObserver.observe(this,{childList:!0,characterData:!0,subtree:!0,attributeFilter:[`hidden`,`name`,`slot`]})}disconnectedCallback(){super.disconnectedCallback(),this.levelsObserver.disconnect()}render(){return i`<nav
			aria-label=${this.label||this.localize.adsTerm(`breadcrumb`)}
			lang=${this.label?o:this.localize.lang()}
		>
			<div class="levels" role="list"><slot></slot></div>
		</nav>`}separateLevels=()=>{let e=Array.from(this.children).filter(e=>e instanceof h).filter(e=>!e.hidden),t=this.querySelector(`:scope > [slot="separator"]`);for(let n of e.slice(0,-1))n.showSeparator(t?_(t):void 0);e.at(-1)?.hideSeparator()}},customElements.define(`ads-breadcrumb`,v)})))()}export{g as n,y as t};