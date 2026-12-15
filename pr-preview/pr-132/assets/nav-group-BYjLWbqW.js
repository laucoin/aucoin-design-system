import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C240r9gh.js";import{C as n,_ as r,g as i,k as a}from"./chunk.NX2QTWKA-C_jTHK8c.js";import{t as o}from"./icon-Bc-SAHtM.js";function s(e){e.stopPropagation()}var c;function l(){return(l=e((()=>{o(),i(),t(),c=class extends r{static properties={title:{reflect:!0},collapsible:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0}};static styles=a`
		:host {
			display: block;
			min-inline-size: 0;
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-s);
			line-height: var(--wa-line-height-normal);
		}

		:host([hidden]),
		[hidden] {
			display: none;
		}

		.title {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: var(--wa-space-xs);
			box-sizing: border-box;
			inline-size: 100%;
			min-block-size: var(--wa-form-control-height);
			margin: 0;
			padding: var(--wa-space-xs) var(--wa-space-s);
			border: none;
			border-radius: var(--wa-border-radius-s);
			background: none;
			color: var(--ads-nav-text, var(--wa-color-text-quiet));
			font: inherit;
			font-weight: var(--wa-font-weight-bold);
			overflow-wrap: anywhere;
			text-align: start;
		}

		/* Une ligne sépare les groupes d'un menu réduit ; leur titre reste lu */
		.title.reduced {
			contain: inline-size;
			block-size: 0;
			min-block-size: 0;
			margin-block: var(--wa-space-xs);
			padding: 0;
			overflow: hidden;
			border-block-start: var(--wa-border-width-s) solid var(--ads-nav-text, var(--wa-color-surface-border));
			border-radius: 0;
		}

		button.title {
			cursor: pointer;
		}

		@media (hover: hover) {
			button.title:hover {
				background-color: var(--ads-nav-hover-fill, var(--wa-color-brand-fill-quiet));
				text-decoration-line: underline;
				text-decoration-thickness: var(--wa-border-width-s);
				text-underline-offset: var(--wa-space-2xs);
			}
		}

		button.title:active {
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-m);
			text-underline-offset: var(--wa-space-2xs);
		}

		button.title:focus-visible {
			outline: var(--ads-nav-focus-ring, var(--wa-focus-ring));
			outline-offset: var(--wa-focus-ring-offset);
		}

		wa-icon {
			flex: none;
			transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
		}

		[aria-expanded="true"] wa-icon {
			rotate: 180deg;
		}
	`;isReduced=!1;constructor(){super(),this.title=``,this.collapsible=!1,this.expanded=!1}get isOpen(){return this.expanded||!this.collapsible||this.isReduced}disconnectedCallback(){super.disconnectedCallback(),this.reduce(!1)}reduce(e){e!==this.isReduced&&(this.isReduced=e,this.requestUpdate())}updated(e){super.updated(e);let t=this.matches(`:focus-within`)&&!this.shadowRoot?.activeElement;!this.isOpen&&t&&this.shadowRoot?.querySelector(`button`)?.focus()}render(){return n`<div title="">
			${this.collapsible&&!this.isReduced?this.renderButton():this.renderPlainTitle()}
			<div id="items" role="group" aria-labelledby="title" ?hidden=${!this.isOpen}><slot></slot></div>
		</div>`}renderPlainTitle(){return n`<div class="title ${this.isReduced?`reduced`:``}" id="title">${this.renderTitle()}</div>`}renderButton(){return n`<button
			class="title"
			type="button"
			aria-expanded=${String(this.expanded)}
			aria-controls="items"
			@click=${this.toggle}
		>
			<span id="title">${this.renderTitle()}</span>
			<wa-icon library="system" name="chevron-down" @wa-load=${s} @wa-error=${s}></wa-icon>
		</button>`}renderTitle(){return n`<slot name="title">${this.title}</slot>`}toggle=()=>{this.expanded=!this.expanded,this.dispatchEvent(this.expanded?new CustomEvent(`ads-expand`):new CustomEvent(`ads-collapse`))}},customElements.define(`ads-nav-group`,c)})))()}export{l as n,c as t};