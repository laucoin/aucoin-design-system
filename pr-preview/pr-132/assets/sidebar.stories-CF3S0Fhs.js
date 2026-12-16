import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,o as n,s as r}from"./iframe-BrGtetCl.js";import{c as i,h as a,n as o,t as s}from"./lit-C-yi4tJF.js";import{t as c}from"./icon-C2RMs8W9.js";import{t as l}from"./drawer-BPrOfzW3.js";import{n as u,t as d}from"./nav-item-FZwsacyZ.js";import{n as f,t as p}from"./nav-group-DUuVHZZz.js";import{r as m,t as h}from"./style-map-CtoH3ZLs.js";import{n as g,t as _}from"./keyed-B1KPPrJ-.js";var v;function y(){return(y=e((()=>{s(),v=a`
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
`})))()}var b;function x(){return(x=e((()=>{s(),b=a`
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
`})))()}function S(e){let t=e.target===e.currentTarget;return t&&e.stopPropagation(),t}var C,w;function T(){return(T=e((()=>{l(),s(),_(),r(),t(),y(),x(),f(),u(),C=768,w=class extends o{static properties={label:{reflect:!0},placement:{reflect:!0},appearance:{reflect:!0},collapsed:{type:Boolean,reflect:!0},breakpoint:{type:Number,reflect:!0},open:{type:Boolean,reflect:!0},lang:{reflect:!0}};static styles=[v,b];localize=new n(this);narrowWindow;isNarrow=!1;isPanelShown=!1;connectionCount=0;internals=this.attachInternals();itemsObserver=new MutationObserver(()=>{this.reduceItems()});constructor(){super(),this.label=``,this.placement=`start`,this.appearance=`soft`,this.collapsed=!1,this.breakpoint=C,this.open=!1,this.addEventListener(`ads-navigate`,()=>{this.open=!1})}connectedCallback(){super.connectedCallback(),this.connectionCount++,this.watchWidth(),this.itemsObserver.observe(this,{childList:!0,subtree:!0}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.narrowWindow?.removeEventListener(`change`,this.handleWidthChange),this.itemsObserver.disconnect(),this.open=!1,this.announceHide()}willUpdate(e){super.willUpdate(e),e.has(`breakpoint`)&&this.watchWidth(),this.isNarrow||(this.open=!1),this.isNarrow?this.internals.states.add(`panel`):this.internals.states.delete(`panel`)}updated(e){super.updated(e),this.reduceItems(),e.has(`open`)&&this.open&&(this.isPanelShown=!0),this.isNarrow||this.announceHide()}announceHide(){this.isPanelShown&&(this.isPanelShown=!1,this.dispatchEvent(new CustomEvent(`ads-hide`)))}watchWidth(){this.narrowWindow?.removeEventListener(`change`,this.handleWidthChange),this.narrowWindow=matchMedia(`(width < ${String(this.breakpoint)}px)`),this.narrowWindow.addEventListener(`change`,this.handleWidthChange),this.isNarrow=this.narrowWindow.matches}reduceItems(){let e=this.collapsed&&!this.isNarrow;for(let t of this.querySelectorAll(`*`))(t instanceof d||t instanceof p)&&t.reduce(e)}async switchPlace(){let{activeElement:e}=this.getRootNode(),t=this.contains(e)?e:void 0;this.isNarrow=this.narrowWindow?.matches??!1,this.requestUpdate(),await this.updateComplete,(t===this?this.querySelector(`ads-nav-item`):t)?.focus()}handleWidthChange=()=>{this.switchPlace()};render(){let e=this.label||this.localize.adsTerm(`sideNavigation`);return this.isNarrow?this.renderDrawer(e):this.renderBar(e,`page`)}renderDrawer(e){let t=i`<wa-drawer
			class=${this.appearance}
			lang=${this.localize.lang()}
			placement=${this.placement}
			light-dismiss
			with-label
			?open=${this.open}
			@wa-show=${this.handleShow}
			@wa-hide=${this.handleHide}
			@wa-after-show=${S}
			@wa-after-hide=${this.handleAfterHide}
			@wa-load=${S}
			@wa-error=${S}
			><span slot="label" lang=${this.localize.langOf(this.label)}>${e}</span>${this.renderBar(e,``)}</wa-drawer
		>`;return g(this.connectionCount,t)}renderBar(e,t){let n=this.collapsed&&!this.isNarrow;return i`<div class="bar ${t} ${this.appearance} ${n?`reduced`:``}">
			<div class="end"><slot name="header"></slot></div>
			<nav aria-label=${e} lang=${this.localize.langOf(this.label)}><slot></slot></nav>
			<div class="end"><slot name="footer"></slot></div>
		</div>`}handleShow=e=>{S(e)&&this.dispatchEvent(new CustomEvent(`ads-show`))};handleHide=e=>{S(e)&&this.announceHide()};handleAfterHide=e=>{S(e)&&(this.open=!1)}},customElements.define(`ads-sidebar`,w)})))()}var E,D,O;function k(){return(k=e((()=>{c(),s(),h(),T(),E={title:`Composants/ads-sidebar`,component:`ads-sidebar`,args:{label:`Rubriques`,placement:`start`,appearance:`soft`,collapsed:!1,breakpoint:768,open:!1,lang:``,width:``},argTypes:{label:{control:`text`},placement:{control:`select`,options:[`start`,`end`]},appearance:{control:`select`,options:[`soft`,`solid`]},collapsed:{control:`boolean`},breakpoint:{control:`number`},open:{control:`boolean`,description:"Panneau ouvert. Pour l'essayer sur un grand écran, donner à `breakpoint` une valeur plus grande."},lang:{control:`select`,options:[``,`fr`,`en`]},width:{control:`text`,name:`--ads-sidebar-width`,description:`Largeur du menu et du panneau.`,table:{category:`css custom properties`}}},render:e=>i`<ads-sidebar
			label=${e.label}
			placement=${e.placement}
			appearance=${e.appearance}
			?collapsed=${e.collapsed}
			breakpoint=${e.breakpoint}
			?open=${e.open}
			lang=${e.lang}
			style=${m({"--ads-sidebar-width":e.width||null})}
		>
			<wa-icon slot="header" name="hammer" label="Atelier"></wa-icon>
			<ads-nav-item href="#devis" current><wa-icon slot="icon" name="file-invoice"></wa-icon>Devis</ads-nav-item>
			<ads-nav-item href="#clients"><wa-icon slot="icon" name="users"></wa-icon>Clients</ads-nav-item>
			<ads-nav-group title="Chantiers" collapsible expanded>
				<ads-nav-item href="#lilas"><wa-icon slot="icon" name="house"></wa-icon>Rue des Lilas</ads-nav-item>
				<ads-nav-item href="#gare"><wa-icon slot="icon" name="building"></wa-icon>Place de la Gare</ads-nav-item>
			</ads-nav-group>
			<wa-icon slot="footer" name="circle-user" label="Mon compte"></wa-icon>
		</ads-sidebar>`},D={},O=[`Playground`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source}}}})))()}k();export{D as Playground,O as __namedExportsOrder,E as default};