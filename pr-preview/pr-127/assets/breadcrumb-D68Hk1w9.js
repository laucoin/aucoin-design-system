import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,o as n,s as r}from"./iframe-Bip5ORg8.js";import{c as i,h as a,i as o,n as s,t as c}from"./lit-C-yi4tJF.js";import{t as l}from"./icon-ninR9yOG.js";function u(e,t){return m.includes((t??``).toLowerCase())?e??``:[...new Set([...(e??``).split(/\s+/).filter(Boolean),...p])].join(` `)}function d(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;return!e.defaultPrevented&&!n&&h.includes(t.target.toLowerCase())}function f(e,t){let n=t.currentTarget,r=n.getAttribute(`href`);if(r===null||!d(t,n))return;let i=new CustomEvent(`ads-navigate`,{detail:{href:r},bubbles:!0,cancelable:!0});e.dispatchEvent(i)||t.preventDefault()}var p,m,h;function g(){return(g=e((()=>{p=[`noopener`,`noreferrer`],m=[``,`_self`,`_parent`,`_top`],h=[``,`_self`]})))()}function _(e){e.stopPropagation()}var v,y;function b(){return(b=e((()=>{l(),c(),t(),g(),v=i`<wa-icon library="system" name="chevron-right"></wa-icon>`,y=class extends s{static properties={href:{reflect:!0},target:{reflect:!0},rel:{reflect:!0},current:{type:Boolean,reflect:!0}};static shadowRootOptions={...s.shadowRootOptions,delegatesFocus:!0};static styles=a`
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
			min-block-size: var(--wa-space-l);
			color: inherit;
			overflow-wrap: anywhere;
		}

		a.level {
			border-radius: var(--wa-border-radius-s);
			color: var(--wa-color-text-link);
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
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
	`;separator=null;constructor(){super(),this.href=null,this.target=null,this.rel=null,this.current=!1}get hasLink(){return(this.href??null)!==null}connectedCallback(){super.connectedCallback(),this.role=`listitem`}showSeparator(e){this.separator=e??v,this.requestUpdate()}hideSeparator(){this.separator=null,this.requestUpdate()}render(){let e=this.current?`page`:o,t=i`<slot name="start"></slot><span><slot></slot></span><slot name="end"></slot>`,n=this.hasLink?i`<a
					class="level"
					href=${this.href??o}
					target=${this.target??o}
					rel=${u(this.rel??``,this.target??``)||o}
					aria-current=${e}
					@click=${this.handleClick}
					>${t}</a
				>`:i`<span class="level" aria-current=${e}>${t}</span>`;return i`${n}${this.separator?i`<span class="separator" aria-hidden="true" @wa-load=${_} @wa-error=${_}>${this.separator}</span>`:``}`}handleClick=e=>{f(this,e)}},customElements.define(`ads-breadcrumb-item`,y)})))()}function x(e){let t=e.cloneNode(!0);return t.removeAttribute(`id`),t.removeAttribute(`slot`),t}var S;function C(){return(C=e((()=>{c(),r(),b(),S=class extends s{static properties={label:{reflect:!0},lang:{reflect:!0}};static styles=a`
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
		</nav>`}separateLevels=()=>{let e=Array.from(this.children).filter(e=>e instanceof y).filter(e=>!e.hidden),t=this.querySelector(`:scope > [slot="separator"]`);for(let n of e.slice(0,-1))n.showSeparator(t?x(t):void 0);e.at(-1)?.hideSeparator()}},customElements.define(`ads-breadcrumb`,S)})))()}export{b as n,C as t};