import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{i as a,n as o}from"./chunk.I44XFDAB-55LtOtLy.js";import{r as s}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as c,t as l}from"./i18n-CbcUMSgU.js";import{t as u}from"./icons-DAjjwery.js";import{t as d}from"./icon-BCOF0tO-.js";import{t as f}from"./button-DSAy9p_c.js";import{l as p,n as m}from"./chunk.VPYLFBIX-BQUbkKOt.js";import{n as h}from"./nav-item-HJoulx1d.js";import{n as g,t as _}from"./solid-bar-styles-DwY3xJox.js";function v(){return(v=e((()=>{m(),p(),o(),a(),s()})))()}function y(e,t,n){let r=e.map(e=>e.getBoundingClientRect().width),i=Number.parseFloat(getComputedStyle(t).columnGap),a=b(r,i,t.clientWidth);return a===e.length?a:b(r,i,t.clientWidth-n.offsetWidth-i)}function b(e,t,n){let r=-t,i=e.findIndex(e=>(r+=e+t,r>n));return i===-1?e.length:i}var x;function S(){return(S=e((()=>{i(),x=n`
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

	/* Rubriques côte à côte : la barre de la rubrique courante passe dessous */
	.bar,
	.subnav {
		--ads-nav-side-mark: 0;
		--ads-nav-bottom-mark: var(--wa-border-width-m);

		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-xs) var(--wa-space-m);
		padding: var(--wa-space-xs) var(--wa-space-m);
	}

	.soft {
		border-block-end: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		background-color: var(--wa-color-surface-default);
		color: var(--wa-color-text-normal);
	}

	.zone {
		display: flex;
		flex: 0 1 auto;
		align-items: center;
		gap: var(--wa-space-xs);
		min-inline-size: 0;
	}

	.actions {
		margin-inline-start: auto;
	}

	.zone ::slotted(*) {
		min-inline-size: 0;
	}

	/* Les styles d'une page l'emportent sur ::slotted : ceux de Web Awesome lisent cette variable */
	.zone ::slotted(a) {
		--wa-color-text-link: currentColor;

		color: inherit;
	}

	/*
	 * « Plus » garde toujours sa place dans la largeur minimale : sinon, son arrivée ferait passer la barre à la ligne, où
	 * tout tient de nouveau, et la barre clignoterait sans fin
	 */
	.items {
		display: grid;
		flex: 1 1 0;
		grid-template-columns: 1fr auto;
		align-items: center;
		column-gap: var(--wa-space-2xs);
		min-inline-size: min-content;
	}

	/* La largeur des rubriques ne pousse pas la barre : celles qui dépassent vont dans « Plus » */
	.fitting {
		display: flex;
		grid-area: 1 / 1;
		gap: var(--wa-space-2xs);
		contain: inline-size;
	}

	.fitting:has(+ .unused) {
		grid-column: 1 / -1;
	}

	.fitting ::slotted(*) {
		flex: none;
	}

	.end {
		display: flex;
		gap: var(--wa-space-2xs);
		margin-inline-start: auto;
	}

	.start {
		display: flex;
		gap: var(--wa-space-2xs);
	}

	.more {
		position: relative;
		display: inline-flex;
		grid-area: 1 / 2;
		align-items: center;
		gap: var(--wa-space-2xs);
		min-block-size: var(--wa-form-control-height);
		padding: var(--wa-space-xs) var(--wa-space-s);
		border: none;
		border-radius: var(--wa-border-radius-s);
		background: none;
		color: var(--ads-nav-text, var(--wa-color-text-normal));
		cursor: pointer;
		font: inherit;
		font-weight: var(--wa-font-weight-bold);
	}

	.more.unused {
		visibility: hidden;
	}

	@media (hover: hover) {
		.more:hover {
			background-color: var(--ads-nav-hover-fill, var(--wa-color-brand-fill-quiet));
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.more:active {
		text-decoration-line: underline;
		text-decoration-thickness: var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	.more:focus-visible {
		outline: var(--ads-nav-focus-ring, var(--wa-focus-ring));
		outline-offset: var(--wa-focus-ring-offset);
	}

	/* La rubrique courante est dans « Plus » : sans cela, rien ne dirait où est l'utilisateur */
	.more[aria-current] {
		background-color: var(--ads-nav-current-fill, var(--wa-color-brand-fill-quiet));
		color: var(--ads-nav-current-text, var(--wa-color-brand-on-quiet));
	}

	/* Même barre que sur une rubrique courante : l'état ne tient pas à la seule couleur */
	.more[aria-current]::before {
		position: absolute;
		inset: auto var(--wa-space-2xs) var(--wa-space-2xs);
		border-block-end: var(--wa-border-width-m) solid currentColor;
		content: "";
	}

	.more wa-icon {
		transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
	}

	.more[aria-expanded="true"] wa-icon {
		rotate: 180deg;
	}

	/* Hors de la barre colorée à l'œil : ses rubriques reprennent les couleurs de la page */
	.panel {
		--ads-nav-side-mark: initial;
		--ads-nav-bottom-mark: initial;
		--ads-nav-text: initial;
		--ads-nav-disabled-text: initial;
		--ads-nav-hover-fill: initial;
		--ads-nav-current-fill: initial;
		--ads-nav-current-text: initial;
		--ads-nav-focus-ring: initial;

		box-sizing: border-box;
		max-inline-size: 100vw;
		/* Laisse voir la page derrière, même avec beaucoup de rubriques */
		max-block-size: 70dvh;
		padding: var(--wa-space-xs);
		overflow-y: auto;
		border: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		border-radius: var(--wa-border-radius-s);
		background-color: var(--wa-color-surface-raised);
		box-shadow: var(--wa-shadow-s);
		color: var(--wa-color-text-normal);
	}

	.subnav {
		gap: var(--wa-space-2xs);
		border-block-end: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		background-color: var(--wa-color-surface-lowered);
		color: var(--wa-color-text-normal);
	}

	.solid .zone ::slotted(:is(a, button):focus-visible) {
		outline: var(--ads-nav-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	@media (forced-colors: active) {
		.bar.solid {
			border-block-end: var(--wa-border-width-s) solid CanvasText;
		}

		.more[aria-current] {
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		.more[aria-current]:focus-visible {
			outline-color: Highlight;
		}
	}
`})))()}function C(e){e.target===e.currentTarget&&e.stopPropagation()}var w;function T(){return(T=e((()=>{d(),v(),i(),c(),u(),S(),_(),h(),w=class extends r{static properties={label:{reflect:!0},subnavLabel:{attribute:`subnav-label`,reflect:!0},moreLabel:{attribute:`more-label`,reflect:!0},appearance:{reflect:!0},lang:{reflect:!0}};static shadowRootOptions={...r.shadowRootOptions,slotAssignment:`manual`};static styles=[x,g];localize=new l(this);hiddenItems=[];isMoreOpen=!1;contentObserver=new MutationObserver(()=>{this.requestUpdate()});sizeObserver=new ResizeObserver(()=>{requestAnimationFrame(()=>{this.fitItems()})});constructor(){super(),this.label=``,this.subnavLabel=``,this.moreLabel=``,this.appearance=`solid`,this.addEventListener(`ads-navigate`,this.closeMore),this.addEventListener(`keydown`,this.handleKeyDown),this.addEventListener(`focusout`,this.handleFocusOut)}get moreButton(){return this.shadowRoot?.querySelector(`.more`)??null}childrenOf(e){return Array.from(this.children).filter(t=>t.slot===e&&!t.hasAttribute(`hidden`))}connectedCallback(){super.connectedCallback(),document.addEventListener(`pointerdown`,this.handleOutsidePress),document.addEventListener(`keydown`,this.handlePageKeyDown),this.contentObserver.observe(this,{childList:!0,characterData:!0,subtree:!0,attributeFilter:[`slot`,`current`,`hidden`]}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`pointerdown`,this.handleOutsidePress),document.removeEventListener(`keydown`,this.handlePageKeyDown),this.contentObserver.disconnect(),this.sizeObserver.disconnect(),this.isMoreOpen=!1}updated(e){super.updated(e);for(let e of[`brand`,`context`,`actions`,`subnav`])this.assign(e,this.childrenOf(e));this.fitItems(),this.observeSizes()}observeSizes(){this.sizeObserver.disconnect();let e=this.shadowRoot?.querySelectorAll(`.zone`)??[];for(let t of[this,...e,...this.childrenOf(``),...this.childrenOf(`end`)])this.sizeObserver.observe(t)}assign(e,t){this.shadowRoot?.querySelector(`slot[name="${e}"]`)?.assign(...t)}fitItems(){let e=this.shadowRoot?.querySelector(`.items`),{moreButton:t}=this;if(!e||!t)return;let{activeElement:n}=this.getRootNode(),r=this.shadowRoot?.activeElement===t,i=[...this.childrenOf(``),...this.childrenOf(`end`)];this.placeItems(i,i.length);let a=y(i,e,t);this.placeItems(i,a),this.updateMore(i.slice(a)),this.keepFocus(n,r?i.at(-1):void 0)}placeItems(e,t){let n=e.slice(0,t);this.assign(`start`,n.filter(e=>e.slot===``)),this.assign(`end`,n.filter(e=>e.slot===`end`)),this.assign(`more`,e.slice(t))}updateMore(e){let{moreButton:t}=this;this.hiddenItems=e,e.length===0&&this.closeMore(),t?.classList.toggle(`unused`,e.length===0);let n=e.some(e=>e.hasAttribute(`current`));t&&(t.ariaCurrent=n?`true`:null)}keepFocus(e,t){this.hiddenItems.some(t=>t===e)&&!this.isMoreOpen?this.moreButton?.focus():t instanceof HTMLElement&&this.hiddenItems.length===0&&t.focus()}render(){return t`<div class="bar ${this.appearance}">
				<div class="zone"><slot name="brand"></slot></div>
				<div class="zone" ?hidden=${this.childrenOf(`context`).length===0}><slot name="context"></slot></div>
				<nav
					class="items"
					?hidden=${this.childrenOf(``).length+this.childrenOf(`end`).length===0}
					aria-label=${this.label||this.localize.adsTerm(`mainNavigation`)}
					lang=${this.localize.langOf(this.label)}
				>
					<div class="fitting">
						<div class="start"><slot name="start"></slot></div>
						<div class="end"><slot name="end"></slot></div>
					</div>
					<button
						class="more unused"
						id="more"
						type="button"
						lang=${this.localize.langOf(this.moreLabel)}
						aria-expanded=${String(this.isMoreOpen)}
						aria-controls="panel"
						@click=${this.toggleMore}
					>
						${this.moreLabel||this.localize.adsTerm(`moreItems`)}
						<wa-icon library="system" name="chevron-down" @wa-load=${C} @wa-error=${C}></wa-icon>
					</button>
					<wa-popup
						anchor="more"
						placement="bottom-end"
						flip
						shift
						?active=${this.isMoreOpen}
						@wa-reposition=${C}
					>
						<div class="panel" id="panel"><slot name="more"></slot></div>
					</wa-popup>
				</nav>
				<div class="zone actions"><slot name="actions"></slot></div>
			</div>
			<nav
				class="subnav"
				aria-label=${this.subnavLabel||this.localize.adsTerm(`secondaryNavigation`)}
				lang=${this.localize.langOf(this.subnavLabel)}
				?hidden=${this.childrenOf(`subnav`).length===0}
			>
				<slot name="subnav"></slot>
			</nav>`}toggleMore=()=>{this.isMoreOpen=!this.isMoreOpen,this.requestUpdate()};closeMore=()=>{this.isMoreOpen&&this.toggleMore()};handleKeyDown=e=>{e.key===`Escape`&&this.isMoreOpen&&(e.stopPropagation(),this.moreButton?.focus(),this.closeMore())};handlePageKeyDown=e=>{e.target===document.body&&this.handleKeyDown(e)};handleFocusOut=({relatedTarget:e})=>{let t=e===this||this.hiddenItems.some(t=>t===e);e&&!t&&this.closeMore()};handleOutsidePress=e=>{let t=this.shadowRoot?.querySelector(`.panel`);e.composedPath().some(e=>e===this.moreButton||e===t)||this.closeMore()}},customElements.define(`ads-navbar`,w)})))()}var E,D,O;function k(){return(k=e((()=>{f(),d(),i(),T(),E={title:`Composants/ads-navbar`,component:`ads-navbar`,args:{label:``,subnavLabel:``,moreLabel:``,appearance:`solid`,lang:``},argTypes:{label:{control:`text`},subnavLabel:{control:`text`},moreLabel:{control:`text`},appearance:{control:`select`,options:[`solid`,`soft`]},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>t`<ads-navbar
			label=${e.label}
			subnav-label=${e.subnavLabel}
			more-label=${e.moreLabel}
			appearance=${e.appearance}
			lang=${e.lang}
		>
			<strong slot="brand">Atelier</strong>
			<span slot="context">Rue des Lilas</span>
			<ads-nav-item href="#devis" current>Devis</ads-nav-item>
			<ads-nav-item href="#clients">Clients</ads-nav-item>
			<ads-nav-item href="#chantiers">Chantiers</ads-nav-item>
			<ads-nav-item slot="end" href="#aide">Aide</ads-nav-item>
			<wa-button slot="actions" appearance="filled" variant="neutral">
				<wa-icon name="circle-user" label="Mon compte"></wa-icon>
			</wa-button>
			<ads-nav-item slot="subnav" href="#en-cours" current>En cours</ads-nav-item>
			<ads-nav-item slot="subnav" href="#signes">Signés</ads-nav-item>
		</ads-navbar>`},D={},O=[`Playground`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source}}}})))()}k();export{D as Playground,O as __namedExportsOrder,E as default};