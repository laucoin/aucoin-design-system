import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{n as o}from"./slots-Clsc1GTl.js";var s,c;function l(){return(l=e((()=>{a(),s=n`30rem`,c=class extends i{static properties={appearance:{reflect:!0}};static styles=n`
		:host {
			display: block;
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-m);
			line-height: var(--wa-line-height-normal);
		}

		:host([hidden]),
		[hidden] {
			display: none !important;
		}

		footer {
			display: flex;
			flex-direction: column;
			gap: var(--wa-space-m);
			padding: var(--wa-space-l) var(--wa-space-m);
			overflow-wrap: anywhere;
		}

		.soft {
			border-block-start: var(--wa-border-width-s) solid var(--wa-color-surface-border);
			background-color: var(--wa-color-surface-lowered);
			color: var(--wa-color-text-normal);
		}

		/* Les styles d'une page l'emportent sur ::slotted : ceux de Web Awesome lisent ces deux variables */
		.solid {
			--wa-color-text-link: var(--wa-color-brand-on-loud);
			--wa-focus-ring: var(--wa-focus-ring-style) var(--wa-focus-ring-width) var(--wa-color-brand-on-loud);

			background-color: var(--wa-color-brand-fill-loud);
			color: var(--wa-color-brand-on-loud);
		}

		.main {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			justify-content: space-between;
			gap: var(--wa-space-m) var(--wa-space-xl);
		}

		.brand,
		.links,
		.legal {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			gap: var(--wa-space-xs) var(--wa-space-m);
			min-inline-size: 0;
		}

		.legal {
			font-size: var(--wa-font-size-s);
		}

		.soft .legal {
			color: var(--wa-color-text-quiet);
		}

		::slotted(*) {
			max-inline-size: 100%;
		}

		::slotted(a) {
			display: inline-flex;
			align-items: center;
			min-block-size: var(--ads-link-minimum);
			color: var(--wa-color-text-link);
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--ads-link-underline-offset);
		}

		::slotted(a:hover),
		::slotted(a:active) {
			text-decoration-thickness: var(--wa-border-width-m);
		}

		::slotted(a:active) {
			text-underline-offset: var(--wa-space-3xs);
		}

		::slotted(a:focus-visible) {
			outline: var(--wa-focus-ring);
			outline-offset: var(--wa-focus-ring-offset);
		}

		@media (max-width: ${s}) {
			.main,
			.brand,
			.links,
			.legal {
				flex-direction: column;
				align-items: start;
			}
		}

		@media (forced-colors: active) {
			.solid {
				border-block-start: var(--wa-border-width-s) solid CanvasText;
			}
		}
	`;constructor(){super(),this.appearance=`soft`}render(){let e=o(this,`brand`),n=o(this,``);return t`<footer class=${this.appearance}>
			<div class="main" ?hidden=${!e&&!n}>
				<div class="brand" ?hidden=${!e}><slot name="brand" @slotchange=${this.handleSlotChange}></slot></div>
				<div class="links" ?hidden=${!n}><slot @slotchange=${this.handleSlotChange}></slot></div>
			</div>
			<div class="legal" ?hidden=${!o(this,`legal`)}>
				<slot name="legal" @slotchange=${this.handleSlotChange}></slot>
			</div>
		</footer>`}handleSlotChange=()=>{this.requestUpdate()}},customElements.define(`ads-footer`,c)})))()}var u,d,f;function p(){return(p=e((()=>{a(),l(),u={title:`Composants/ads-footer`,component:`ads-footer`,args:{appearance:`soft`,brand:`Atelier`,links:[`Contact`,`Aide`],legal:`Mentions légales`},argTypes:{appearance:{control:`select`,options:[`soft`,`solid`]},brand:{control:`text`,description:`Slot brand`,table:{category:`slots`}},links:{control:`object`,description:`Slot par défaut`,table:{category:`slots`}},legal:{control:`text`,description:`Slot legal`,table:{category:`slots`}}},render:e=>t`<ads-footer appearance=${e.appearance}>
			${e.brand?t`<strong slot="brand">${e.brand}</strong>`:r}
			${e.links.map(e=>t`<a href="#lien">${e}</a>`)}
			${e.legal?t`<a slot="legal" href="#mentions">${e.legal}</a>`:r}
		</ads-footer>`},d={},f=[`Playground`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Playground,f as __namedExportsOrder,u as default};