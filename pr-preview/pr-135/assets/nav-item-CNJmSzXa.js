import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BseaNE45.js";import{c as n,h as r,i,n as a,t as o}from"./lit-C-yi4tJF.js";import{c as s,o as c}from"./chunk.NX2QTWKA-DRtbrk-V.js";import{i as l}from"./chunk.GLCHG5AS-CsbZkvoO.js";import{n as u,r as d,t as f}from"./link-CofLteQ3.js";import{c as p,o as m,s as h,t as g}from"./chunk.YCAMRFQL-XsQp8sEw.js";function _(){return(_=e((()=>{g(),p(),m(),h(),c(),s(),l()})))()}var v;function y(){return(y=e((()=>{o(),v=r`
	:host {
		display: block;
		min-inline-size: 0;
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([hidden]) {
		display: none;
	}

	.item {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--wa-space-xs);
		box-sizing: border-box;
		min-block-size: var(--wa-form-control-height);
		padding: var(--wa-space-xs) var(--wa-space-s);
		border-radius: var(--wa-border-radius-s);
		color: var(--ads-nav-text, var(--wa-color-text-normal));
		overflow-wrap: anywhere;
		text-decoration-line: none;
	}

	.label {
		flex: 1 1 auto;
		min-inline-size: 0;
	}

	.item[href] {
		cursor: pointer;
	}

	@media (hover: hover) {
		.item[href]:hover {
			background-color: var(--ads-nav-hover-fill, var(--wa-color-brand-fill-quiet));
		}

		.item[href]:hover .label {
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.item[href]:active .label {
		text-decoration-line: underline;
		text-decoration-thickness: var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	.reduced[href]:active {
		box-shadow: inset 0 0 0 var(--wa-border-width-m) currentColor;
	}

	.item:focus-visible {
		outline: var(--ads-nav-focus-ring, var(--wa-focus-ring));
		outline-offset: var(--wa-focus-ring-offset);
	}

	.item[aria-current] {
		background-color: var(--ads-nav-current-fill, var(--wa-color-brand-fill-quiet));
		color: var(--ads-nav-current-text, var(--wa-color-brand-on-quiet));
		font-weight: var(--wa-font-weight-bold);
	}

	/* Le trait et le gras marquent la rubrique courante sans la couleur */
	.item[aria-current]::before {
		position: absolute;
		inset-block: var(--wa-space-xs);
		inset-inline-start: var(--wa-space-2xs);
		border-inline-start: var(--wa-border-width-m) solid currentColor;
		content: "";
	}

	.item[aria-disabled] {
		color: var(--ads-nav-disabled-text, var(--ads-disabled-content));
		cursor: not-allowed;
	}

	.reduced {
		justify-content: center;
		inline-size: var(--wa-form-control-height);
		padding: 0;
	}

	/* Toujours lus par un lecteur d'écran, avec le compteur */
	.reduced .text {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.text {
		display: flex;
		flex: 1 1 auto;
		align-items: center;
		gap: var(--wa-space-xs);
		min-inline-size: 0;
	}

	@media (forced-colors: active) {
		.item[aria-current]:not([aria-disabled]) {
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		.item[aria-current]:focus-visible {
			outline-color: Highlight;
		}

		.item[aria-disabled] {
			color: GrayText;
		}
	}
`})))()}function b(e){e.stopPropagation()}var x,S;function C(){return(C=e((()=>{_(),o(),t(),u(),y(),x=[`wa-show`,`wa-after-show`,`wa-hide`,`wa-after-hide`,`wa-reposition`],S=class extends a{static properties={href:{reflect:!0},target:{reflect:!0},rel:{reflect:!0},current:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},collapsed:{type:Boolean,reflect:!0}};static shadowRootOptions={...a.shadowRootOptions,delegatesFocus:!0};static styles=v;name=``;isReducedBySidebar=!1;wasReduced=!1;constructor(){super(),this.href=null,this.target=null,this.rel=null,this.current=!1,this.disabled=!1,this.collapsed=!1}get isReduced(){return this.collapsed||this.isReducedBySidebar}get tooltip(){return this.shadowRoot?.querySelector(`wa-tooltip`)??null}connectedCallback(){super.connectedCallback();for(let e of x)this.shadowRoot?.addEventListener(e,b);this.keepFullName()}disconnectedCallback(){super.disconnectedCallback(),this.reduce(!1)}reduce(e){e!==this.isReducedBySidebar&&(this.isReducedBySidebar=e,this.requestUpdate())}updated(e){super.updated(e);let t=this.isReduced&&!this.wasReduced;this.wasReduced=this.isReduced,t&&(this.keepFullName(),this.querySelector(`:scope > [slot="icon"]`)||console.warn(`ads-nav-item : sans icône, une rubrique réduite est invisible.`,this))}async keepFullName(){await this.updateComplete,await this.tooltip?.updateComplete,this.shadowRoot?.querySelector(`a`)?.removeAttribute(`aria-labelledby`)}render(){let e=!this.disabled&&(this.href??null)!==null;return n`<a
				id="item"
				class="item ${this.isReduced?`reduced`:``}"
				href=${e?this.href??i:i}
				target=${this.target??i}
				rel=${d(this.rel??``,this.target??``)||i}
				role=${this.disabled?`link`:i}
				tabindex=${this.disabled?`0`:i}
				aria-current=${this.current?`page`:i}
				aria-disabled=${this.disabled?`true`:i}
				@click=${this.handleClick}
			>
				<slot name="icon"></slot>
				<span class="text">
					<span class="label"><slot></slot></span>
					<slot name="badge"></slot>
				</span>
			</a>
			${this.isReduced?this.renderTooltip():``}`}renderTooltip(){return n`<wa-tooltip
			for="item"
			aria-hidden="true"
			placement=${this.matches(`:dir(rtl)`)?`left`:`right`}
			@wa-show=${this.updateName}
			>${this.name}</wa-tooltip
		>`}updateName=()=>{let e=(this.shadowRoot?.querySelector(`.label slot`))?.assignedNodes({flatten:!0})??[];this.name=e.map(e=>e.textContent).join(``).trim(),this.requestUpdate()};handleClick=e=>{f(this,e)}},customElements.define(`ads-nav-item`,S)})))()}export{C as n,S as t};