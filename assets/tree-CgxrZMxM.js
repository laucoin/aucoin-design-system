import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-D0QS0Qwe.js";import{c as r,h as i,i as a,n as o,t as s}from"./lit-C-yi4tJF.js";import{t as c}from"./icon-CGzuSgmK.js";import{n as l,t as u}from"./visually-hidden-CsdNQmHh.js";import{t as d}from"./checkbox-HFIh23vu.js";import{t as f}from"./spinner-CJMuUOkP.js";function p(e,t){e.selected=t,e.isMixed=!1;for(let n of e.childItems)n.disabled||p(n,t)}function m(e){for(let t of e)t.parentItem?.selected&&!t.disabled&&(t.selected=!0)}function h(e){for(let t of e.toReversed()){let e=t.childItems.filter(e=>!e.disabled);e.length===0?t.isMixed=!1:(t.selected=e.every(e=>e.selected),t.isMixed=!t.selected&&e.some(e=>e.selected||e.isMixed))}}function g(e){let t=new Set(e.flatMap(_));for(let n of e){if(t.has(n))continue;let e=n.childItems.some(e=>!e.disabled&&e.selected!==n.selected),r=n.isMixed&&!n.selected;e&&!r&&p(n,n.selected)}}function _({parentItem:e}){return e?[e,..._(e)]:[]}var v;function y(){return(y=e((()=>{s(),v=i`
	:host {
		--ads-tree-own-indent: var(--ads-tree-indent, 0px);

		display: block;
		min-width: 0;
		color: var(--wa-color-text-normal);
		font-size: var(--wa-font-size-m);
	}

	:host([hidden]),
	[hidden] {
		display: none;
	}

	[role="group"] {
		--ads-tree-indent: calc(var(--ads-tree-own-indent) + var(--wa-space-l));
	}

	.row {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--wa-space-xs);
		box-sizing: border-box;
		min-height: var(--wa-form-control-height);
		padding-inline: var(--ads-tree-own-indent) var(--wa-space-s);
		border-radius: var(--wa-border-radius-s);
		cursor: pointer;
	}

	.toggle {
		display: flex;
		flex: none;
		align-items: center;
		align-self: stretch;
		justify-content: center;
		width: var(--wa-space-xl);
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
	}

	ads-icon {
		transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
	}

	:host(:dir(rtl)) ads-icon {
		rotate: 180deg;
	}

	[aria-expanded="true"] ads-icon {
		rotate: 90deg;
	}

	wa-checkbox {
		flex: none;
	}

	wa-checkbox::part(control) {
		border-radius: var(--ads-border-radius-checkbox);
	}

	.label {
		flex: 1;
		min-width: 0;
		padding-block: var(--wa-space-2xs);
		overflow-wrap: anywhere;
	}

	@media (hover: hover) {
		.row:hover {
			background: var(--wa-color-brand-fill-quiet);
		}

		.row:hover .label {
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.row:active .label {
		text-decoration: underline var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	.row:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	[aria-selected="true"] {
		background: var(--wa-color-brand-fill-quiet);
		color: var(--wa-color-brand-on-quiet);
		font-weight: var(--wa-font-weight-bold);
	}

	/* Le trait et le gras marquent le choix sans la couleur */
	[aria-selected="true"]::before {
		position: absolute;
		inset-block: var(--wa-space-2xs);
		inset-inline-start: 0;
		border-inline-start: var(--wa-border-width-m) solid currentColor;
		content: "";
	}

	[aria-disabled],
	[aria-disabled] .toggle {
		background: none;
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	[aria-disabled] .label {
		text-decoration: none;
	}

	@media (forced-colors: active) {
		[aria-selected="true"] {
			background: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		[aria-disabled] {
			color: GrayText;
		}
	}
`})))()}var b,x,S;function C(){return(C=e((()=>{d(),s(),n(),u(),c(),f(),y(),b=class extends t{lang(){let e=this.host instanceof S?this.host.treeLanguage:``;return this.host.lang||!e?super.lang():e}},x=`children`,S=class e extends o{static properties={expanded:{type:Boolean,reflect:!0},selected:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},lazy:{type:Boolean,reflect:!0},lang:{reflect:!0},selection:{attribute:!1},treeLanguage:{attribute:!1},isMixed:{attribute:!1},isTabStop:{attribute:!1}};static styles=[l,v];localize=new b(this);wasLoading=!1;constructor(){super(),this.expanded=!1,this.selected=!1,this.disabled=!1,this.lazy=!1,this.selection=`single`,this.treeLanguage=``,this.isMixed=!1,this.isTabStop=!1}get parentItem(){return this.parentElement instanceof e?this.parentElement:void 0}get childItems(){return[...this.children].filter(t=>t instanceof e)}get isBranch(){return this.lazy||this.childItems.length>0}get isLoading(){return this.lazy&&this.expanded&&this.childItems.length===0}connectedCallback(){super.connectedCallback(),this.parentItem?this.slot=x:this.slot===x&&this.removeAttribute(`slot`)}focus(e){this.renderRoot.querySelector(`[role="treeitem"]`)?.focus(e)}toggle(){this.isBranch&&(this.expanded=!this.expanded,this.dispatchEvent(this.expanded?new CustomEvent(`ads-expand`):new CustomEvent(`ads-collapse`)))}isToggleClick(e){let t=this.renderRoot.querySelector(`.toggle`);return this.isBranch&&t!==null&&e.composedPath().includes(t)}willUpdate(e){super.willUpdate(e);let t=this.childItems.some(e=>e.matches(`:focus-within`));e.has(`expanded`)&&!this.expanded&&t&&this.focus()}updated(e){super.updated(e),this.isLoading&&!this.wasLoading&&this.dispatchEvent(new CustomEvent(`ads-lazy-load`)),this.wasLoading=this.isLoading}render(){let e=this.isBranch,t=this.selection!==`leaf`||!e,n=this.selection===`multiple`;return r`<div
				class="row"
				role="treeitem"
				tabindex=${this.isTabStop?`0`:`-1`}
				aria-labelledby="label"
				aria-owns=${e?`children`:a}
				aria-expanded=${e?String(this.expanded):a}
				aria-selected=${t&&!n?String(this.selected):a}
				aria-checked=${n?this.isMixed?`mixed`:String(this.selected):a}
				aria-disabled=${this.disabled?`true`:a}
				aria-busy=${this.isLoading?`true`:a}
			>
				<span class="toggle" aria-hidden="true">${e?this.renderToggle():a}</span>
				${n?this.renderCheckbox():a}
				<span id="label" class="label"><slot></slot></span>
				${this.lazy?this.renderStatus():a}
			</div>
			<div id="children" role="group" ?hidden=${!this.expanded||this.childItems.length===0}>
				<slot name=${x} @slotchange=${this.handleChildrenChange}></slot>
			</div>`}renderStatus(){return r`<span class="visually-hidden" role="status" lang=${this.localize.lang()}
			>${this.isLoading?this.localize.term(`loading`):a}</span
		>`}renderToggle(){return this.isLoading?r`<ads-spinner></ads-spinner>`:r`<ads-icon name="chevron-right"></ads-icon>`}renderCheckbox(){return r`<wa-checkbox
			inert
			.checked=${this.selected}
			.indeterminate=${this.isMixed}
			?disabled=${this.disabled}
		></wa-checkbox>`}handleChildrenChange=()=>{this.requestUpdate()}},customElements.define(`ads-tree-item`,S)})))()}function w(e,t){return!e||t(e)?e:w(e.parentItem,t)}function T({hidden:e,parentItem:t}){return!e&&(!t||t.expanded&&T(t))}function E(e,t){return t.has(e)||e.parentItem!==void 0&&E(e.parentItem,t)}var D,O;function k(){return(k=e((()=>{s(),n(),C(),D=`a[href], button, input, select, summary, textarea`,O=class extends o{static properties={label:{reflect:!0},selection:{reflect:!0},lang:{reflect:!0}};static styles=i`
		:host {
			display: block;
			min-width: 0;
		}

		:host([hidden]) {
			display: none;
		}
	`;localize=new t(this);currentItem;itemsObserver=new MutationObserver(e=>{let t=new Set(e.flatMap(({addedNodes:e})=>[...e])),n=new Set(e.filter(({attributeName:e})=>e===`selected`).map(({target:e})=>e));this.arrange(e=>E(e,t),e=>n.has(e))});constructor(){super(),this.label=``,this.selection=`single`,this.addEventListener(`click`,this.handleClick),this.addEventListener(`keydown`,this.handleKeyDown),this.addEventListener(`focusin`,this.handleFocusIn)}get items(){return[...this.querySelectorAll(`ads-tree-item`)]}get reachableItems(){return this.items.filter(e=>!e.disabled&&T(e))}connectedCallback(){super.connectedCallback(),this.itemsObserver.observe(this,{attributeFilter:[`selected`,`expanded`,`disabled`,`hidden`],childList:!0,subtree:!0}),this.hasUpdated&&this.arrange(()=>!0)}disconnectedCallback(){super.disconnectedCallback(),this.itemsObserver.disconnect()}firstUpdated(){this.label||console.warn(`ads-tree : le nom de l'arborescence, label, est absent.`,this)}updated(e){super.updated(e),e.has(`selection`)&&this.arrange(()=>!0);for(let e of this.items)e.treeLanguage=this.localize.lang()}render(){return r`<div
			role="tree"
			aria-label=${this.label||a}
			aria-multiselectable=${this.selection===`multiple`?`true`:a}
		>
			<slot></slot>
		</div>`}arrange(e=()=>!1,t=()=>!1){let n=this.items;for(let e of n)e.selection=this.selection,e.treeLanguage=this.localize.lang();this.selection===`multiple`&&(m(n.filter(e)),g(n.filter(n=>t(n)&&!e(n))),h(n)),this.placeTabStop()}placeTabStop(){let e=this.reachableItems,t=w(this.currentItem,t=>e.includes(t))??e.find(e=>e.selected)??e[0];for(let e of this.items)e.isTabStop=e===t}choose(e){if(e.disabled)return;if(this.selection===`leaf`&&e.isBranch){e.toggle();return}if(this.selection===`multiple`)p(e,!e.selected),h(this.items);else{let t=this.items.filter(t=>t!==e&&t.selected);if(e.selected&&t.length===0)return;for(let e of t)e.selected=!1;e.selected=!0}let t=this.items.filter(({selected:e})=>e);this.dispatchEvent(new CustomEvent(`ads-selection-change`,{detail:{selection:t}}))}handleClick=e=>{let t=e.composedPath(),n=t.find(e=>e instanceof S);n?.closest(`ads-tree`)!==this||n.disabled||t.slice(0,t.indexOf(n)).some(e=>e instanceof Element&&e.matches(D))||(n.focus({preventScroll:!0}),n.isToggleClick(e)?n.toggle():this.choose(n))};handleFocusIn=e=>{e.target instanceof S&&(this.currentItem=e.target,this.placeTabStop())};handleKeyDown=e=>{let t=e.target;if(!(t instanceof S)||e.ctrlKey||e.metaKey||e.altKey)return;let n=this.keyActions[e.key];n&&(e.preventDefault(),n(t))};keyActions={ArrowDown:e=>{this.moveFocus(e,1)},ArrowUp:e=>{this.moveFocus(e,-1)},ArrowRight:e=>{this.isRightToLeft?this.leaveBranch(e):this.enterBranch(e)},ArrowLeft:e=>{this.isRightToLeft?this.enterBranch(e):this.leaveBranch(e)},Home:()=>this.reachableItems.at(0)?.focus(),End:()=>this.reachableItems.at(-1)?.focus(),Enter:e=>{this.choose(e)}," ":e=>{this.choose(e)}};get isRightToLeft(){return this.matches(`:dir(rtl)`)}enterBranch(e){e.expanded?this.reachableItems.find(({parentItem:t})=>t===e)?.focus():e.toggle()}leaveBranch(e){e.expanded&&e.isBranch?e.toggle():w(e.parentItem,({disabled:e})=>!e)?.focus()}moveFocus(e,t){let n=this.reachableItems,r=n.indexOf(e)+t;r>=0&&n[r]?.focus()}},customElements.define(`ads-tree`,O)})))()}export{C as n,k as t};