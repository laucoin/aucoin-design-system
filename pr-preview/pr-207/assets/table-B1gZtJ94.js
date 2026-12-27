import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,n as i,t as a}from"./lit-C-yi4tJF.js";var o;function s(){return(s=e((()=>{a(),o=class extends i{static styles=n`
		:host {
			display: table-row;
		}

		:host([hidden]) {
			display: none;
		}

		/* Le cadre du tableau ferme la dernière ligne */
		:host(:last-child) ::slotted(*) {
			border-block-end: none;
		}
	`;connectedCallback(){super.connectedCallback(),this.role=`row`}render(){return t`<slot></slot>`}},customElements.define(`ads-table-row`,o)})))()}var c;function l(){return(l=e((()=>{a(),c=class extends i{static properties={header:{type:Boolean,reflect:!0},rowHeader:{type:Boolean,attribute:`row-header`,reflect:!0},align:{reflect:!0}};static styles=n`
		:host {
			display: table-cell;
			padding: var(--wa-space-s) var(--wa-space-m);
			border-block-end: var(--wa-border-width-s) solid var(--wa-color-surface-border);
			text-align: start;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		:host([align="center"]) {
			text-align: center;
		}

		/* Des chiffres de même largeur : les unités tombent sous les unités */
		:host([align="end"]) {
			font-variant-numeric: tabular-nums;
			/* Sous Linux, Chromium arrondit au pixel la largeur de chaque chiffre : un 1 et un 0 n'auraient plus la même */
			text-rendering: geometricPrecision;
			text-align: end;
		}

		:host([row-header]),
		:host([header]) {
			font-weight: var(--wa-font-weight-bold);
		}

		/* Un lien ou un contour de focus prend la couleur du texte : les leurs se perdraient sur le fond plein */
		:host([header]) {
			--wa-color-text-link: var(--ads-table-header-text);
			--wa-focus-ring: var(--wa-focus-ring-style) var(--wa-focus-ring-width) var(--ads-table-header-text);

			border-block-end-width: var(--wa-border-width-m);
			background: var(--ads-table-header-fill);
			color: var(--ads-table-header-text);
			white-space: nowrap;
		}
	`;constructor(){super(),this.header=!1,this.rowHeader=!1,this.align=`start`}willUpdate(){this.role=this.header?`columnheader`:this.rowHeader?`rowheader`:`cell`}render(){return t`<slot></slot>`}},customElements.define(`ads-table-cell`,c)})))()}var u;function d(){return(d=e((()=>{a(),l(),s(),u=class extends i{static properties={label:{reflect:!0},appearance:{reflect:!0},overflows:{state:!0}};static styles=n`
		:host {
			display: block;
			min-width: 0;
			max-width: 100%;
		}

		:host([hidden]) {
			display: none;
		}

		.frame {
			--ads-table-header-fill: var(--wa-color-brand-fill-loud);
			--ads-table-header-text: var(--wa-color-brand-on-loud);

			/* Un texte caché dans une cellule reste dans le cadre, au lieu d'élargir la page */
			position: relative;
			overflow-x: auto;
			border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
			border-radius: var(--wa-panel-border-radius);
			background: var(--wa-color-surface-default);
			color: var(--wa-color-text-normal);
			font-size: var(--wa-font-size-m);
		}

		:host([appearance="soft"]) .frame {
			border-color: transparent;
			background: var(--wa-color-neutral-fill-quiet);
		}

		:host([appearance="text"]) .frame {
			--ads-table-header-fill: transparent;
			--ads-table-header-text: var(--wa-color-brand-on-quiet);

			border: none;
			border-radius: 0;
			background: none;
		}

		.frame:focus-visible {
			outline: var(--wa-focus-ring);
			outline-offset: var(--wa-focus-ring-offset);
		}

		.grid {
			display: table;
			width: 100%;
			border-collapse: collapse;
		}
	`;resizeObserver=new ResizeObserver(()=>{this.measure()});constructor(){super(),this.label=``,this.appearance=`outlined`,this.overflows=!1}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.observeSizes()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.disconnect()}firstUpdated(){this.label||console.warn(`ads-table : le nom du tableau, label, est absent.`,this),this.observeSizes()}render(){return t`<div
			class="frame"
			role="table"
			aria-label=${this.label||r}
			tabindex=${this.overflows?`0`:r}
		>
			<div class="grid"><slot></slot></div>
		</div>`}observeSizes(){for(let e of this.renderRoot.querySelectorAll(`.frame, .grid`))this.resizeObserver.observe(e)}measure(){let e=this.renderRoot.querySelector(`.frame`);e&&(this.overflows=e.scrollWidth>e.clientWidth)}},customElements.define(`ads-table`,u)})))()}export{l as n,s as r,d as t};