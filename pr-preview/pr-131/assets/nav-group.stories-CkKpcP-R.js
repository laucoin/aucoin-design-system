import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-CJusnXcB.js";import{C as n,_ as r,g as i,k as a,y as o}from"./chunk.NX2QTWKA-C_jTHK8c.js";import{t as s}from"./icon-Bc-SAHtM.js";import{t as c}from"./nav-item-CIGnZ8qb.js";function l(e){e.stopPropagation()}var u;function d(){return(d=e((()=>{s(),i(),t(),u=class extends r{static properties={title:{reflect:!0},collapsible:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0}};static styles=a`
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
	`;constructor(){super(),this.title=``,this.collapsible=!1,this.expanded=!1}get isOpen(){return this.expanded||!this.collapsible}updated(e){super.updated(e);let t=this.matches(`:focus-within`)&&!this.shadowRoot?.activeElement;!this.isOpen&&t&&this.shadowRoot?.querySelector(`button`)?.focus()}render(){return n`<div title="">
			${this.collapsible?this.renderButton():n`<div class="title" id="title">${this.renderTitle()}</div>`}
			<div id="items" role="group" aria-labelledby="title" ?hidden=${!this.isOpen}><slot></slot></div>
		</div>`}renderButton(){return n`<button
			class="title"
			type="button"
			aria-expanded=${String(this.expanded)}
			aria-controls="items"
			@click=${this.toggle}
		>
			<span id="title">${this.renderTitle()}</span>
			<wa-icon library="system" name="chevron-down" @wa-load=${l} @wa-error=${l}></wa-icon>
		</button>`}renderTitle(){return n`<slot name="title">${this.title}</slot>`}toggle=()=>{this.expanded=!this.expanded,this.dispatchEvent(this.expanded?new CustomEvent(`ads-expand`):new CustomEvent(`ads-collapse`))}},customElements.define(`ads-nav-group`,u)})))()}var f,p,m;function h(){return(h=e((()=>{i(),c(),d(),f={title:`Composants/ads-nav-group`,component:`ads-nav-group`,args:{title:`Chantiers`,collapsible:!0,expanded:!0,titleSlot:``},argTypes:{title:{control:`text`},collapsible:{control:`boolean`},expanded:{control:`boolean`},titleSlot:{control:`text`,name:`title`,description:`Slot title`,table:{category:`slots`}}},render:e=>n`<ads-nav-group title=${e.title} ?collapsible=${e.collapsible} ?expanded=${e.expanded}>
			${e.titleSlot?n`<em slot="title">${e.titleSlot}</em>`:o}
			<ads-nav-item href="#lilas" current>Rue des Lilas</ads-nav-item>
			<ads-nav-item href="#gare">Place de la Gare</ads-nav-item>
		</ads-nav-group>`},p={},m=[`Playground`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Playground,m as __namedExportsOrder,f as default};