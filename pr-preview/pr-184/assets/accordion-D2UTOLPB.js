import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{n as o}from"./slots-Clsc1GTl.js";import{t as s}from"./icon-zO90KDls.js";var c;function l(){return(l=e((()=>{a(),c=n`
	:host {
		display: block;
		color: var(--wa-color-text-normal);
	}

	/* Pas de règle sur [hidden] en général : elle empêcherait la recherche du navigateur d'ouvrir une section */
	:host([hidden]) {
		display: none;
	}

	button {
		display: flex;
		align-items: center;
		gap: var(--wa-space-s);
		box-sizing: border-box;
		width: 100%;
		margin: 0;
		padding: var(--wa-space-m);
		border: none;
		border-start-start-radius: var(--ads-accordion-top-radius);
		border-start-end-radius: var(--ads-accordion-top-radius);
		background: none;
		color: inherit;
		font-family: var(--wa-font-family-heading);
		font-size: var(--wa-font-size-m);
		font-weight: var(--wa-font-weight-bold);
		line-height: var(--wa-line-height-condensed);
		text-align: start;
		cursor: pointer;
	}

	[aria-expanded="false"] {
		border-end-start-radius: var(--ads-accordion-bottom-radius);
		border-end-end-radius: var(--ads-accordion-bottom-radius);
	}

	[aria-expanded="true"],
	.icon {
		color: var(--wa-color-brand-on-quiet);
	}

	.title {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.icon {
		display: inline-flex;
		flex: none;
		order: var(--ads-accordion-icon-order);
		font-size: var(--wa-font-size-s);
	}

	ads-icon {
		transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
	}

	[aria-expanded="true"] ads-icon {
		rotate: 180deg;
	}

	/* La section qui reste ouverte ne réagit pas au survol : son titre ne fait rien */
	@media (hover: hover) {
		button:enabled:not([aria-disabled]):hover {
			background: var(--wa-color-brand-fill-quiet);
		}

		button:enabled:not([aria-disabled]):hover .title {
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	button:enabled:not([aria-disabled]):active .title {
		text-decoration: underline var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	[aria-disabled] {
		cursor: default;
	}

	/* À l'intérieur : les sections se touchent */
	button:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	button:disabled,
	button:disabled .icon {
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	@media (forced-colors: active) {
		button:disabled,
		button:disabled .icon {
			color: GrayText;
		}
	}

	/* Durée et courbe de l'ouverture, lues par le composant : aucune propriété ne change d'elle-même */
	.panel {
		transition: none var(--wa-transition-normal) var(--wa-transition-easing);
	}

	.content {
		padding: 0 var(--wa-space-m) var(--wa-space-m);
		font-size: var(--wa-font-size-s);
		overflow-wrap: anywhere;
	}
`})))()}var u,d,f,p,m;function h(){return(h=e((()=>{a(),s(),l(),u=3,d=1,f=6,p=1e3,m=class extends i{static properties={title:{reflect:!0},expanded:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},headingLevel:{attribute:!1},staysOpen:{attribute:!1},isPanelShown:{state:!0}};static styles=c;animation;isFoundByBrowser=!1;constructor(){super(),this.title=``,this.expanded=!1,this.disabled=!1,this.headingLevel=u,this.staysOpen=!1,this.isPanelShown=!1}focus(e){this.renderRoot.querySelector(`button`)?.focus(e)}willUpdate(e){this.expanded&&(this.isPanelShown=!0);let t=e.get(`expanded`)===!0,n=this.matches(`:focus-within`)&&!this.shadowRoot?.activeElement;t&&n&&this.focus()}firstUpdated(){!this.title&&!o(this,`title`)&&console.warn(`ads-accordion-item : le titre est absent.`,this)}updated(e){e.get(`expanded`)!==void 0&&this.finishToggle()}render(){let e=Math.trunc(this.headingLevel);return t`<div title="">
			<div role="heading" aria-level=${e>=d&&e<=f?e:u}>${this.renderButton()}</div>
			<div
				id="panel"
				class="panel"
				role=${this.isPanelShown?`region`:r}
				aria-labelledby=${this.isPanelShown?`title`:r}
				hidden=${this.isPanelShown?r:`until-found`}
				@beforematch=${this.handleMatch}
			>
				<div class="content"><slot></slot></div>
			</div>
		</div>`}renderButton(){return t`<button
			type="button"
			aria-expanded=${String(this.expanded)}
			aria-controls="panel"
			aria-disabled=${this.expanded&&this.staysOpen?`true`:r}
			?disabled=${this.disabled}
			@click=${this.handleClick}
		>
			<span id="title" class="title"><slot name="title">${this.title}</slot></span>
			<span class="icon" aria-hidden="true"
				><slot name="icon"><ads-icon name="chevron-down"></ads-icon></slot
			></span>
		</button>`}handleClick=()=>{if(this.expanded&&this.staysOpen)return;let e=this.expanded?new CustomEvent(`ads-collapse`,{cancelable:!0}):new CustomEvent(`ads-expand`,{cancelable:!0});this.dispatchEvent(e)&&(this.expanded=!this.expanded)};handleMatch=()=>{this.isFoundByBrowser=!0,this.expanded=!0};async finishToggle(){let e=this.expanded;if(!this.isConnected){this.isPanelShown=e;return}let t=this.animateHeight(e);this.animation?.cancel(),this.animation=t,await t.finished.catch(()=>void 0),this.animation===t&&(this.isPanelShown=e,await this.updateComplete,this.dispatchEvent(e?new CustomEvent(`ads-after-expand`):new CustomEvent(`ads-after-collapse`)))}animateHeight(e){let t=this.renderRoot.querySelector(`.panel`)??this,{transitionDuration:n,transitionTimingFunction:r}=getComputedStyle(t),i=[`0px`,`${String(t.scrollHeight)}px`],a=this.isFoundByBrowser?0:Number.parseFloat(n)*p;return this.isFoundByBrowser=!1,t.animate({height:e?i:i.toReversed(),overflow:[`clip`,`clip`]},{duration:a,easing:r})}},customElements.define(`ads-accordion-item`,m)})))()}var g;function _(){return(_=e((()=>{a(),h(),g=class extends i{static properties={mode:{reflect:!0},headingLevel:{type:Number,attribute:`heading-level`,reflect:!0},appearance:{reflect:!0},iconPlacement:{attribute:`icon-placement`,reflect:!0}};static styles=n`
		:host {
			--ads-accordion-icon-order: 0;
			--ads-accordion-line: var(--wa-color-surface-border);

			display: block;
			border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
			border-radius: var(--wa-panel-border-radius);
			background: var(--wa-color-surface-default);
		}

		:host([hidden]) {
			display: none;
		}

		:host([icon-placement="start"]) {
			--ads-accordion-icon-order: -1;
		}

		:host([appearance="soft"]) {
			--ads-accordion-line: var(--wa-color-surface-default);

			border-color: transparent;
			background: var(--wa-color-neutral-fill-quiet);
		}

		:host([appearance="text"]) {
			border: none;
			border-radius: 0;
			background: none;
		}

		::slotted(*) {
			--ads-accordion-top-radius: 0;
			--ads-accordion-bottom-radius: 0;
		}

		::slotted(:not(:last-child)) {
			border-block-end: var(--wa-border-width-s) solid var(--ads-accordion-line);
		}

		:host(:not([appearance="text"])) ::slotted(:first-child) {
			--ads-accordion-top-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));
		}

		:host(:not([appearance="text"])) ::slotted(:last-child) {
			--ads-accordion-bottom-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));
		}
	`;expansionObserver=new MutationObserver(e=>{let t=new Set(e.map(({target:e})=>e));this.keepOneOpen(this.items.findLast(e=>t.has(e)&&e.expanded))});constructor(){super(),this.mode=`multiple`,this.headingLevel=3,this.appearance=`outlined`,this.iconPlacement=`end`,this.addEventListener(`keydown`,this.handleKeyDown)}get items(){return[...this.children].filter(e=>e instanceof m)}connectedCallback(){super.connectedCallback(),this.expansionObserver.observe(this,{attributeFilter:[`expanded`],subtree:!0}),this.hasUpdated&&this.arrangeItems()}disconnectedCallback(){super.disconnectedCallback(),this.expansionObserver.disconnect()}updated(e){(e.has(`mode`)||e.has(`headingLevel`))&&this.arrangeItems()}render(){return t`<slot @slotchange=${this.arrangeItems}></slot>`}arrangeItems=()=>{for(let e of this.items)e.headingLevel=this.headingLevel,e.staysOpen=this.mode===`single`;this.keepOneOpen()};keepOneOpen(e=this.items.find(e=>e.expanded)){if((this.mode===`single`||this.mode===`single-collapsible`)&&e)for(let t of this.items)t!==e&&(t.expanded=!1)}handleKeyDown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=this.items.filter(e=>!e.disabled&&!e.hidden),n=t.findIndex(t=>t===e.target);if(n===-1)return;let r={ArrowUp:n-1,ArrowDown:(n+1)%t.length,Home:0,End:-1}[e.key];r!==void 0&&(e.preventDefault(),t.at(r)?.focus())}},customElements.define(`ads-accordion`,g)})))()}export{h as n,_ as t};