import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{n as o,t as s}from"./slots-Clsc1GTl.js";import{n as c,r as l,t as u}from"./link-CofLteQ3.js";var d;function f(){return(f=e((()=>{a(),d=n`
	:host {
		display: block;
		min-inline-size: 0;
		border-block-end: var(--wa-border-width-s) solid var(--ads-separator-color);
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([size="small"]) {
		font-size: var(--wa-font-size-s);
	}

	/* Le cadre de la liste ferme le dernier élément */
	:host(:last-child) {
		border-block-end: none;
	}

	:host([hidden]),
	[hidden] {
		display: none !important;
	}

	.item {
		position: relative;
		isolation: isolate;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-xs) var(--wa-space-s);
		box-sizing: border-box;
		min-block-size: var(--ads-list-row-minimum);
		padding: var(--wa-space-s) var(--wa-space-m);
		overflow-wrap: anywhere;
	}

	:host([size="small"]) .item {
		min-block-size: 0;
		padding: var(--wa-space-2xs) var(--wa-space-s);
	}

	.main {
		display: flex;
		/* Sous une douzaine de caractères, l'état et les actions passent dessous : une mesure de texte, sans jeton */
		flex: 1 1 12ch;
		align-items: center;
		gap: var(--wa-space-s);
		min-inline-size: 0;
	}

	.start {
		flex: none;
	}

	.texts {
		flex: 1 1 0;
		min-inline-size: 0;
	}

	.title {
		font-weight: var(--wa-font-weight-bold);
	}

	.description {
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
	}

	:host([size="small"]) .description {
		font-size: var(--wa-font-size-xs);
	}

	.end,
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-xs);
		max-inline-size: 100%;
	}

	a {
		color: inherit;
		text-decoration: none;
		outline: none;
	}

	/* Le lien couvre la ligne : toute la ligne se clique, et reste un seul arrêt au clavier */
	a::after {
		position: absolute;
		inset: 0;
		z-index: 1;
		cursor: pointer;
		content: "";
	}

	a:focus-visible::after {
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	/* Les actions restent au-dessus du lien */
	.actions {
		position: relative;
		z-index: 2;
	}

	@media (hover: hover) {
		.item:has(a[href]:hover) {
			background-color: var(--wa-color-brand-fill-quiet);
		}

		a[href]:hover {
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	a[href]:active {
		text-decoration: underline var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	:host([disabled][href]) .item {
		background-color: var(--ads-disabled-fill);
	}

	/* La description, hors du lien désactivé, reste lisible */
	:host([disabled][href]) :is(.title, .start) {
		color: var(--ads-disabled-content);
	}

	:host([disabled][href]) a::after {
		cursor: not-allowed;
	}

	@media (forced-colors: active) {
		:host([disabled][href]) :is(.title, .start) {
			color: GrayText;
		}
	}
`})))()}var p;function m(){return(m=e((()=>{a(),c(),f(),p=class extends i{static properties={href:{reflect:!0},target:{reflect:!0},rel:{reflect:!0},disabled:{type:Boolean,reflect:!0},size:{reflect:!0}};static styles=d;constructor(){super(),this.href=null,this.target=null,this.rel=null,this.disabled=!1,this.size=`medium`,s(this)}connectedCallback(){super.connectedCallback(),this.role=`listitem`}focus(e){this.shadowRoot?.querySelector(`a`)?.focus(e)}click(){this.shadowRoot?.querySelector(`a`)?.click()}render(){return t`<div class="item">
			<div class="main">
				${this.renderBlock(`start`)}
				<div class="texts">
					<div class="title">${this.renderTitle()}</div>
					${this.renderBlock(`description`)}
				</div>
			</div>
			${this.renderBlock(`end`)} ${this.renderBlock(`actions`)}
		</div>`}renderTitle(){return(this.href??null)===null?t`<slot></slot>`:t`<a
			href=${this.disabled?r:this.href??r}
			target=${this.target??r}
			rel=${l(this.rel??``,this.target??``)||r}
			role=${this.disabled?`link`:r}
			tabindex=${this.disabled?`0`:r}
			aria-disabled=${this.disabled?`true`:r}
			aria-describedby="description end"
			@click=${this.handleClick}
			><slot></slot
		></a>`}renderBlock(e){return t`<div id=${e} class=${e} ?hidden=${!o(this,e)}>
			<slot name=${e} @slotchange=${this.handleSlotChange}></slot>
		</div>`}handleSlotChange=()=>{this.requestUpdate()};handleClick=e=>{u(this,e)}},customElements.define(`ads-list-item`,p)})))()}var h;function g(){return(g=e((()=>{a(),m(),h=class extends i{static properties={label:{reflect:!0},appearance:{reflect:!0}};static styles=n`
		:host {
			display: block;
			min-inline-size: 0;
		}

		:host([hidden]) {
			display: none;
		}

		.list {
			overflow: clip;
			border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
			border-radius: var(--wa-panel-border-radius);
			background: var(--wa-color-surface-default);
		}

		:host([appearance="soft"]) .list {
			border-color: transparent;
			background: var(--wa-color-neutral-fill-quiet);
		}

		:host([appearance="text"]) .list {
			border: none;
			border-radius: 0;
			background: none;
		}
	`;constructor(){super(),this.label=``,this.appearance=`outlined`}render(){return t`<div class="list" role="list" aria-label=${this.label||r}><slot></slot></div>`}},customElements.define(`ads-list`,h)})))()}export{g as t};