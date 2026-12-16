import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{n as o,t as s}from"./i18n-CUpWiqpo.js";import{t as c}from"./icons-DAjjwery.js";import{t as l}from"./icon-BCOF0tO-.js";function u(e,t){let n=e.getBoundingClientRect(),{left:r,right:i}=t.getBoundingClientRect();r<n.left?e.scrollLeft+=r-n.left:i>n.right&&(e.scrollLeft+=i-n.right)}function d(e,t){let n=e.matches(`:dir(rtl)`)?-1:1,r=matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollBy({left:t*n*e.clientWidth,behavior:r?`instant`:`smooth`})}var f;function p(){return(p=e((()=>{a(),f=n`
	:host {
		display: block;
	}

	:host([hidden]) {
		display: none;
	}

	.group {
		display: flex;
		flex-direction: column;
	}

	:host([placement="bottom"]) .group {
		flex-direction: column-reverse;
	}

	.bar {
		display: flex;
		min-inline-size: 0;
	}

	.tabs {
		display: flex;
		flex: 1 1 auto;
		min-inline-size: 0;
		overflow-x: auto;
		scrollbar-width: none;
	}

	/* Prolonge le trait des onglets jusqu'au bout de la barre */
	.tabs::after {
		flex: 1 1 auto;
		border: 0 solid var(--wa-color-surface-border);
		content: "";
	}

	.tabs::after,
	.tabs ::slotted(ads-tab) {
		border-block-end-width: var(--wa-border-width-m);
	}

	:host([placement="bottom"]) .tabs::after,
	:host([placement="bottom"]) .tabs ::slotted(ads-tab) {
		border-block-width: var(--wa-border-width-m) 0;
	}

	.panels {
		flex: 1 1 0;
		min-inline-size: 0;
	}

	.scroll {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: center;
		inline-size: var(--wa-form-control-height);
		padding: 0;
		border: none;
		background: none;
		color: var(--wa-color-text-quiet);
		cursor: pointer;
		font: inherit;
	}

	.scroll:dir(rtl) wa-icon {
		scale: -1 1;
	}

	@media (hover: hover) {
		.scroll:hover {
			color: var(--wa-color-text-normal);
		}
	}

	:host(:is([placement="start"], [placement="end"])) .tabs {
		flex-direction: column;
		overflow-x: visible;
	}

	:host([placement="start"]) .tabs::after,
	:host([placement="start"]) .tabs ::slotted(ads-tab) {
		border-width: 0;
		border-inline-end-width: var(--wa-border-width-m);
	}

	:host([placement="end"]) .tabs::after,
	:host([placement="end"]) .tabs ::slotted(ads-tab) {
		border-width: 0;
		border-inline-start-width: var(--wa-border-width-m);
	}

	/* Les onglets de côté passent au-dessus de leur panneau quand il n'aurait plus la moitié de la place */
	:host([placement="start"]) .group {
		flex-flow: row wrap;
		column-gap: var(--wa-space-m);
	}

	:host([placement="end"]) .group {
		flex-flow: row-reverse wrap;
		column-gap: var(--wa-space-m);
	}

	:host(:is([placement="start"], [placement="end"])) .bar {
		flex: 1 1 auto;
	}

	:host(:is([placement="start"], [placement="end"])) .panels {
		flex: 999 1 0;
		min-inline-size: 50%;
	}
`})))()}var m;function h(){return(h=e((()=>{a(),m=class extends i{static properties={panel:{reflect:!0},disabled:{type:Boolean,reflect:!0},hidden:{type:Boolean,reflect:!0}};static styles=n`
		:host {
			display: inline-flex;
			flex: none;
			align-items: center;
			gap: var(--wa-space-2xs);
			box-sizing: border-box;
			max-inline-size: 100%;
			min-block-size: var(--wa-form-control-height);
			padding: var(--wa-space-xs) var(--wa-space-m);
			border: 0 solid var(--wa-color-surface-border);
			color: var(--wa-color-text-normal);
			cursor: pointer;
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-m);
			font-weight: var(--wa-font-weight-bold);
			line-height: var(--wa-line-height-normal);
			overflow-wrap: anywhere;
			user-select: none;
			-webkit-user-select: none;
		}

		:host([hidden]) {
			display: none;
		}

		@media (hover: hover) {
			:host(:hover) {
				background-color: var(--wa-color-neutral-fill-quiet);
			}
		}

		:host(:active) {
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-m);
			text-underline-offset: var(--wa-space-2xs);
		}

		:host([aria-selected="true"]) {
			border-color: var(--wa-color-brand-fill-loud);
			color: var(--wa-color-brand-on-quiet);
		}

		:host([disabled]) {
			background-color: transparent;
			text-decoration-line: none;
			color: var(--ads-disabled-content);
			cursor: not-allowed;
		}

		/* À l'intérieur : la barre qui défile couperait un contour extérieur */
		:host(:focus-visible) {
			border-radius: var(--wa-border-radius-s);
			outline: var(--wa-focus-ring);
			outline-offset: calc(-1 * var(--wa-focus-ring-width));
		}

		/* Couleurs forcées : seul l'onglet actif garde son trait */
		@media (forced-colors: active) {
			:host {
				border-color: Canvas;
			}

			:host([aria-selected="true"]) {
				border-color: Highlight;
			}

			:host([disabled]) {
				color: GrayText;
			}
		}
	`;constructor(){super(),this.hidden=!1,this.panel=``,this.disabled=!1}connectedCallback(){super.connectedCallback(),this.role=`tab`,this.slot||=`nav`}updated(e){super.updated(e),this.ariaDisabled=this.disabled?`true`:null;let t=this.closest(`ads-tab-group`);t?.matches(`:defined`)&&t.requestUpdate()}render(){return t`<slot></slot>`}},customElements.define(`ads-tab`,m)})))()}var g;function _(){return(_=e((()=>{a(),g=class extends i{static properties={name:{reflect:!0}};static styles=n`
		:host {
			display: block;
			min-inline-size: 0;
			padding: var(--wa-space-m) 0;
		}

		:host([hidden]) {
			display: none;
		}

		:host(:focus-visible) {
			border-radius: var(--wa-border-radius-s);
			outline: var(--wa-focus-ring);
			outline-offset: var(--wa-focus-ring-offset);
		}
	`;constructor(){super(),this.name=``}connectedCallback(){super.connectedCallback(),this.role=`tabpanel`,this.tabIndex=0}updated(e){super.updated(e);let t=this.closest(`ads-tab-group`);t?.matches(`:defined`)&&t.requestUpdate()}render(){return t`<slot></slot>`}},customElements.define(`ads-tab-panel`,g)})))()}function v(e){return!e.disabled&&!e.hidden}function y(e){e.stopPropagation()}var b,x;function S(){return(S=e((()=>{l(),a(),o(),c(),p(),h(),_(),b=0,x=class extends i{static properties={active:{reflect:!0},placement:{reflect:!0},activation:{reflect:!0},label:{reflect:!0},lang:{reflect:!0}};static styles=f;localize=new s(this);idPrefix=`ads-tab-group-${String(++b)}`;linkCount=0;knownTabs=[];shownTab;announcedTab;focusedTab;awaitedPanel=``;isOverflowing=!1;isToReveal=!1;sizeObserver=new ResizeObserver(()=>{this.updateOverflow()});constructor(){super(),this.active=``,this.placement=`top`,this.activation=`auto`,this.label=``}get tabs(){return Array.from(this.children).filter(e=>e instanceof m)}get panels(){return Array.from(this.children).filter(e=>e instanceof g)}findAvailable(e){return this.tabs.find(t=>t.panel===e&&v(t))}get bar(){return this.shadowRoot?.querySelector(`.tabs`)??null}get isVertical(){return this.placement===`start`||this.placement===`end`}connectedCallback(){super.connectedCallback(),this.shadowRoot?.addEventListener(`wa-load`,y),this.shadowRoot?.addEventListener(`wa-error`,y),this.observeSizes()}disconnectedCallback(){super.disconnectedCallback(),this.sizeObserver.disconnect()}willUpdate(e){super.willUpdate(e);let{tabs:t,shownTab:n}=this,r=e.has(`active`)?this.active:this.awaitedPanel;this.awaitedPanel=t.some(e=>e.panel===r)?``:r;let i=n&&t.includes(n)&&v(n)?n:this.findAvailable(this.active),a=this.findAvailable(r)??i??this.findReplacement();this.isToReveal||=a!==n,this.shownTab=a,this.active=a?.panel??this.active,this.knownTabs=t}firstUpdated(e){super.firstUpdated(e),this.observeSizes()}updated(e){super.updated(e),this.linkTabsToPanels(),this.revealShownTab(),this.updateOverflow(),this.restoreFocus(),this.announceChange(e.get(`active`))}announceChange(e){let{announcedTab:t,shownTab:n}=this;this.announcedTab=n,t&&t!==n&&e!==void 0&&(this.dispatchEvent(new CustomEvent(`ads-tab-hide`,{detail:{name:e}})),n&&this.dispatchEvent(new CustomEvent(`ads-tab-show`,{detail:{name:this.active}})))}restoreFocus(){let{focusedTab:e}=this;if(!e||this.tabs.includes(e)&&v(e))return;this.focusedTab=void 0;let{activeElement:t}=this.getRootNode();(t===null||t===document.body||t===e)&&this.shownTab?.focus()}observeSizes(){this.sizeObserver.disconnect();for(let e of[this.bar,...this.tabs])e&&this.sizeObserver.observe(e)}findReplacement(){let e=this.shownTab?this.knownTabs.indexOf(this.shownTab):0,{tabs:t}=this;return t.slice(Math.max(e,0)).find(v)??t.findLast(v)}linkTabsToPanels(){let{shownTab:e,tabs:t,panels:n}=this;for(let r of t){r.ariaSelected=String(r===e),r.id||=this.createId(`tab`);let t=n.find(({name:e})=>e===r.panel);t?r.setAttribute(`aria-controls`,t.id||=this.createId(`panel`)):r.removeAttribute(`aria-controls`)}for(let r of n){let n=t.find(({panel:e})=>e===r.name);n?r.setAttribute(`aria-labelledby`,n.id):r.removeAttribute(`aria-labelledby`),r.hidden=n===void 0||n!==e}this.updateTabStop()}updateTabStop(){let e=this.focusedTab??this.shownTab;for(let t of this.tabs)t.tabIndex=t===e?0:-1}revealShownTab(){this.isToReveal&&this.bar&&this.shownTab&&u(this.bar,this.shownTab),this.isToReveal=!1}createId(e){return`${this.idPrefix}-${e}-${String(++this.linkCount)}`}updateOverflow(){let{bar:e}=this,t=e!==null&&!this.isVertical&&e.scrollWidth>this.offsetWidth;t!==this.isOverflowing&&(this.isOverflowing=t,this.isToReveal=!0,this.requestUpdate())}render(){return t`<div class="group">
			<div class="bar">
				${this.isOverflowing?this.renderScrollButton(`chevron-left`,`previousTabs`,-1):``}
				<div
					class="tabs"
					role="tablist"
					aria-label=${this.label||r}
					aria-orientation=${this.isVertical?`vertical`:r}
					@click=${this.handleClick}
					@keydown=${this.handleKeyDown}
					@focusin=${this.handleFocusIn}
					@focusout=${this.handleFocusOut}
				>
					<slot name="nav" @slotchange=${this.handleTabsChange}></slot>
				</div>
				${this.isOverflowing?this.renderScrollButton(`chevron-right`,`nextTabs`,1):``}
			</div>
			<div class="panels"><slot @slotchange=${this.handleTabsChange}></slot></div>
		</div>`}renderScrollButton(e,n,r){return t`<button
			class="scroll"
			type="button"
			tabindex="-1"
			aria-label=${this.localize.adsTerm(n)}
			lang=${this.localize.lang()}
			@click=${()=>{this.bar&&d(this.bar,r)}}
		>
			<wa-icon library="system" name=${e}></wa-icon>
		</button>`}tabOf(e){return this.tabs.find(t=>e.composedPath().includes(t))}select(e){e&&v(e)&&(this.awaitedPanel=``,this.active=e.panel)}handleTabsChange=()=>{this.observeSizes(),this.requestUpdate()};handleClick=e=>{this.select(this.tabOf(e))};handleKeyDown=e=>{let t=this.tabOf(e);if(!t||e.altKey||e.ctrlKey||e.metaKey)return;let n=e.key===`Enter`||e.key===` `,r=n?t:this.findDestination(e.key,t);r&&(e.preventDefault(),r.focus({preventScroll:!this.isVertical}),this.bar&&u(this.bar,r),(n||this.activation===`auto`)&&this.select(r))};findDestination(e,t){let{tabs:n}=this,r=this.matches(`:dir(rtl)`)?[`ArrowRight`,`ArrowLeft`]:[`ArrowLeft`,`ArrowRight`],[i,a]=this.isVertical?[`ArrowUp`,`ArrowDown`]:r,o=n.indexOf(t),s=[...n.slice(o+1),...n.slice(0,o)];return e===`Home`?n.find(v):e===`End`?n.findLast(v):e===a?s.find(v):e===i?s.findLast(v):void 0}handleFocusIn=e=>{this.focusedTab=this.tabOf(e),this.updateTabStop()};handleFocusOut=e=>{let t=e.target;queueMicrotask(()=>{this.contains(t)&&this.focusedTab===t&&v(t)&&(this.focusedTab=void 0,this.updateTabStop())})}},customElements.define(`ads-tab-group`,x)})))()}export{S as t};