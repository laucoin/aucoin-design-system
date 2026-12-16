import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-BrBZcjTR.js";import{c as r,h as i,i as a,n as o,t as s}from"./lit-C-yi4tJF.js";import{a as ee,f as c,i as te,m as l,p as u,r as d,u as f}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as p,t as m}from"./chunk.GLCHG5AS-CTAr1sZc.js";import{n as h}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{t as ne}from"./icon-PD116WTb.js";import{n as g,t as _}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as v,n as re,r as ie,t as y}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as b,t as x}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as S,t as C}from"./class-map-BKyJsXrQ.js";import{r as w,t as T}from"./if-defined-BWhk_Lh8.js";import{n as E,t as D}from"./visually-hidden-CsdNQmHh.js";import{t as O}from"./spinner-C5Hd0gPy.js";import{a as k,i as ae,r as A,t as oe}from"./live-FY5j9AWp.js";function j(e,t){e.selected=t,e.isMixed=!1;for(let n of e.childItems)n.disabled||j(n,t)}function se(e){for(let t of e)t.parentItem?.selected&&!t.disabled&&(t.selected=!0)}function M(e){for(let t of e.toReversed()){let e=t.childItems.filter(e=>!e.disabled);e.length===0?t.isMixed=!1:(t.selected=e.every(e=>e.selected),t.isMixed=!t.selected&&e.some(e=>e.selected||e.isMixed))}}function N(e){let t=new Set(e.flatMap(P));for(let n of e){if(t.has(n))continue;let e=n.childItems.some(e=>!e.disabled&&e.selected!==n.selected),r=n.isMixed&&!n.selected;e&&!r&&j(n,n.selected)}}function P({parentItem:e}){return e?[e,...P(e)]:[]}var F;function I(){return(I=e((()=>{F=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<`u`&&`createElement`in document&&(t=Object.assign(document.createElement(`input`),{required:!0})),n||=`value`;let r={observedAttributes:[`required`],message:t?.validationMessage,checkValidity(e){let t={message:``,isValid:!0,invalidKeys:[]};return(e.required??e.hasAttribute(`required`))&&(e[n]||(t.message=typeof r.message==`function`?r.message(e):r.message||``,t.isValid=!1,t.invalidKeys.push(`valueMissing`))),t}};return r}})))()}var L;function R(){return(R=e((()=>{s(),L=i`
  :host {
    --checked-icon-color: var(--wa-color-brand-on-loud);
    --checked-icon-scale: 0.8;

    display: inline-flex;
    color: var(--wa-form-control-value-color);
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    user-select: none;
    -webkit-user-select: none;
  }

  [part~='control'] {
    display: inline-flex;
    flex: 0 0 auto;
    position: relative;
    align-items: center;
    justify-content: center;
    width: var(--wa-form-control-toggle-size);
    height: var(--wa-form-control-toggle-size);
    border-color: var(--wa-form-control-border-color);
    border-radius: min(
      calc(var(--wa-form-control-toggle-size) * 0.375),
      var(--wa-border-radius-s)
    ); /* min prevents entirely circular checkbox */
    border-style: var(--wa-border-style);
    border-width: var(--wa-form-control-border-width);
    background-color: var(--wa-form-control-background-color);
    transition:
      background var(--wa-transition-normal),
      border-color var(--wa-transition-fast),
      box-shadow var(--wa-transition-fast),
      color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);

    margin-inline-end: 0.5em;
  }

  [part~='checkbox'] {
    display: flex;
    align-items: flex-start;
    position: relative;
    color: currentColor;
    vertical-align: middle;
    cursor: pointer;
  }

  [part~='label'] {
    display: inline;
  }

  /* Checked */
  [part~='control']:has(:checked, :indeterminate) {
    color: var(--checked-icon-color);
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-form-control-activated-color);
  }

  /* Focus */
  [part~='control']:has(> input:focus-visible:not(:disabled)) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled */
  :host [part~='checkbox']:has(input:disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  input {
    position: absolute;
    padding: 0;
    margin: 0;
    height: 100%;
    width: 100%;
    opacity: 0;
    pointer-events: none;
  }

  [part~='icon'] {
    display: flex;
    scale: var(--checked-icon-scale);

    /* Without this, Safari renders the icon slightly to the left */
    &::part(svg) {
      translate: 0.0009765625em;
    }

    input:not(:checked, :indeterminate) + & {
      visibility: hidden;
    }
  }

  :host([required]) [part~='label']::after {
    content: var(--wa-form-control-required-content);
    color: var(--wa-form-control-required-content-color);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }
`})))()}var z;function B(){return(B=e((()=>{I(),k(),R(),g(),ie(),b(),y(),l(),s(),te(),C(),T(),oe(),z=class extends _{constructor(){super(...arguments),this.hasSlotController=new x(this,`hint`),this.title=``,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this.indeterminate=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``}static get validators(){let e=[F({validationProperty:`checked`,validationElement:Object.assign(document.createElement(`input`),{type:`checkbox`,required:!0})})];return[...super.validators,...e]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){v(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.indeterminate=!1,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleDefaultCheckedChange()}):this.handleDefaultCheckedChange()}handleDefaultCheckedChange(){this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked,this.input.indeterminate=this.indeterminate),this.customStates.set(`checked`,this.checked),this.customStates.set(`indeterminate`,this.indeterminate),this.updateValidity()}handleDisabledChange(){this.customStates.set(`disabled`,this.disabled)}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}render(){let e=this.hasSlotController.test(`hint`),t=this.hint?!0:!!e,n=!this.checked&&this.indeterminate,i=n?`minus`:`check`,a=n?`indeterminate`:`checked`,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,s=this.didSSR&&!this.hasUpdated?null:A(this.checked);return r`
      <label part="base checkbox">
        <span part="control">
          <input
            class="input"
            type="checkbox"
            title=${this.title}
            name=${w(this.name)}
            value=${w(this.value)}
            .indeterminate=${A(this.indeterminate)}
            .checked=${w(s)}
            ?checked=${o}
            ?disabled=${this.disabled}
            ?required=${this.required}
            aria-checked=${this.indeterminate?`mixed`:this.checked?`true`:`false`}
            aria-describedby="hint"
            @click=${this.handleClick}
          />

          <wa-icon part="${a}-icon icon" library="system" name=${i}></wa-icon>
        </span>

        <slot part="label"></slot>
      </label>

      <slot
        id="hint"
        part="hint"
        name="hint"
        aria-hidden=${t?`false`:`true`}
        class="${S({"has-slotted":t})}"
      >
        ${this.hint}
      </slot>
    `}},z.css=[ae,re,L],z.shadowRootOptions={..._.shadowRootOptions,delegatesFocus:!0},u([ee(`input[type="checkbox"]`)],z.prototype,`input`,2),u([f()],z.prototype,`title`,2),u([f({reflect:!0})],z.prototype,`value`,1),u([f({reflect:!0})],z.prototype,`size`,2),u([h(`size`)],z.prototype,`handleSizeChange`,1),u([f({type:Boolean})],z.prototype,`disabled`,2),u([f({type:Boolean,reflect:!0})],z.prototype,`indeterminate`,2),u([f({type:Boolean,attribute:!1})],z.prototype,`checked`,1),u([f({type:Boolean,reflect:!0,attribute:`checked`})],z.prototype,`defaultChecked`,2),u([f({type:Boolean,reflect:!0})],z.prototype,`required`,2),u([f()],z.prototype,`hint`,2),u([h([`checked`,`defaultChecked`])],z.prototype,`handleDefaultCheckedChange`,1),u([h([`checked`,`indeterminate`])],z.prototype,`handleStateChange`,1),u([h(`disabled`)],z.prototype,`handleDisabledChange`,1),z=u([c(`wa-checkbox`)],z),z.disableWarning?.(`change-in-update`)})))()}function V(){return(V=e((()=>{B(),k(),R(),g(),y(),m(),p(),d()})))()}var H;function U(){return(U=e((()=>{s(),H=i`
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
`})))()}var W,G,K;function q(){return(q=e((()=>{V(),s(),n(),D(),ne(),O(),U(),W=class extends t{lang(){let e=this.host instanceof K?this.host.treeLanguage:``;return this.host.lang||!e?super.lang():e}},G=`children`,K=class e extends o{static properties={expanded:{type:Boolean,reflect:!0},selected:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},lazy:{type:Boolean,reflect:!0},lang:{reflect:!0},selection:{attribute:!1},treeLanguage:{attribute:!1},isMixed:{attribute:!1},isTabStop:{attribute:!1}};static styles=[E,H];localize=new W(this);wasLoading=!1;constructor(){super(),this.expanded=!1,this.selected=!1,this.disabled=!1,this.lazy=!1,this.selection=`single`,this.treeLanguage=``,this.isMixed=!1,this.isTabStop=!1}get parentItem(){return this.parentElement instanceof e?this.parentElement:void 0}get childItems(){return[...this.children].filter(t=>t instanceof e)}get isBranch(){return this.lazy||this.childItems.length>0}get isLoading(){return this.lazy&&this.expanded&&this.childItems.length===0}connectedCallback(){super.connectedCallback(),this.parentItem?this.slot=G:this.slot===G&&this.removeAttribute(`slot`)}focus(e){this.renderRoot.querySelector(`[role="treeitem"]`)?.focus(e)}toggle(){this.isBranch&&(this.expanded=!this.expanded,this.dispatchEvent(this.expanded?new CustomEvent(`ads-expand`):new CustomEvent(`ads-collapse`)))}isToggleClick(e){let t=this.renderRoot.querySelector(`.toggle`);return this.isBranch&&t!==null&&e.composedPath().includes(t)}willUpdate(e){super.willUpdate(e);let t=this.childItems.some(e=>e.matches(`:focus-within`));e.has(`expanded`)&&!this.expanded&&t&&this.focus()}updated(e){super.updated(e),this.isLoading&&!this.wasLoading&&this.dispatchEvent(new CustomEvent(`ads-lazy-load`)),this.wasLoading=this.isLoading}render(){let e=this.isBranch,t=this.selection!==`leaf`||!e,n=this.selection===`multiple`;return r`<div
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
				<slot name=${G} @slotchange=${this.handleChildrenChange}></slot>
			</div>`}renderStatus(){return r`<span class="visually-hidden" role="status" lang=${this.localize.lang()}
			>${this.isLoading?this.localize.term(`loading`):a}</span
		>`}renderToggle(){return this.isLoading?r`<ads-spinner></ads-spinner>`:r`<ads-icon name="chevron-right"></ads-icon>`}renderCheckbox(){return r`<wa-checkbox
			inert
			.checked=${this.selected}
			.indeterminate=${this.isMixed}
			?disabled=${this.disabled}
		></wa-checkbox>`}handleChildrenChange=()=>{this.requestUpdate()}},customElements.define(`ads-tree-item`,K)})))()}function J(e,t){return!e||t(e)?e:J(e.parentItem,t)}function Y({hidden:e,parentItem:t}){return!e&&(!t||t.expanded&&Y(t))}function X(e,t){return t.has(e)||e.parentItem!==void 0&&X(e.parentItem,t)}var Z,Q;function $(){return($=e((()=>{s(),n(),q(),Z=`a[href], button, input, select, summary, textarea`,Q=class extends o{static properties={label:{reflect:!0},selection:{reflect:!0},lang:{reflect:!0}};static styles=i`
		:host {
			display: block;
			min-width: 0;
		}

		:host([hidden]) {
			display: none;
		}
	`;localize=new t(this);currentItem;itemsObserver=new MutationObserver(e=>{let t=new Set(e.flatMap(({addedNodes:e})=>[...e])),n=new Set(e.filter(({attributeName:e})=>e===`selected`).map(({target:e})=>e));this.arrange(e=>X(e,t),e=>n.has(e))});constructor(){super(),this.label=``,this.selection=`single`,this.addEventListener(`click`,this.handleClick),this.addEventListener(`keydown`,this.handleKeyDown),this.addEventListener(`focusin`,this.handleFocusIn)}get items(){return[...this.querySelectorAll(`ads-tree-item`)]}get reachableItems(){return this.items.filter(e=>!e.disabled&&Y(e))}connectedCallback(){super.connectedCallback(),this.itemsObserver.observe(this,{attributeFilter:[`selected`,`expanded`,`disabled`,`hidden`],childList:!0,subtree:!0}),this.hasUpdated&&this.arrange(()=>!0)}disconnectedCallback(){super.disconnectedCallback(),this.itemsObserver.disconnect()}firstUpdated(){this.label||console.warn(`ads-tree : le nom de l'arborescence, label, est absent.`,this)}updated(e){super.updated(e),e.has(`selection`)&&this.arrange(()=>!0);for(let e of this.items)e.treeLanguage=this.localize.lang()}render(){return r`<div
			role="tree"
			aria-label=${this.label||a}
			aria-multiselectable=${this.selection===`multiple`?`true`:a}
		>
			<slot></slot>
		</div>`}arrange(e=()=>!1,t=()=>!1){let n=this.items;for(let e of n)e.selection=this.selection,e.treeLanguage=this.localize.lang();this.selection===`multiple`&&(se(n.filter(e)),N(n.filter(n=>t(n)&&!e(n))),M(n)),this.placeTabStop()}placeTabStop(){let e=this.reachableItems,t=J(this.currentItem,t=>e.includes(t))??e.find(e=>e.selected)??e[0];for(let e of this.items)e.isTabStop=e===t}choose(e){if(e.disabled)return;if(this.selection===`leaf`&&e.isBranch){e.toggle();return}if(this.selection===`multiple`)j(e,!e.selected),M(this.items);else{let t=this.items.filter(t=>t!==e&&t.selected);if(e.selected&&t.length===0)return;for(let e of t)e.selected=!1;e.selected=!0}let t=this.items.filter(({selected:e})=>e);this.dispatchEvent(new CustomEvent(`ads-selection-change`,{detail:{selection:t}}))}handleClick=e=>{let t=e.composedPath(),n=t.find(e=>e instanceof K);n?.closest(`ads-tree`)!==this||n.disabled||t.slice(0,t.indexOf(n)).some(e=>e instanceof Element&&e.matches(Z))||(n.focus({preventScroll:!0}),n.isToggleClick(e)?n.toggle():this.choose(n))};handleFocusIn=e=>{e.target instanceof K&&(this.currentItem=e.target,this.placeTabStop())};handleKeyDown=e=>{let t=e.target;if(!(t instanceof K)||e.ctrlKey||e.metaKey||e.altKey)return;let n=this.keyActions[e.key];n&&(e.preventDefault(),n(t))};keyActions={ArrowDown:e=>{this.moveFocus(e,1)},ArrowUp:e=>{this.moveFocus(e,-1)},ArrowRight:e=>{this.isRightToLeft?this.leaveBranch(e):this.enterBranch(e)},ArrowLeft:e=>{this.isRightToLeft?this.enterBranch(e):this.leaveBranch(e)},Home:()=>this.reachableItems.at(0)?.focus(),End:()=>this.reachableItems.at(-1)?.focus(),Enter:e=>{this.choose(e)}," ":e=>{this.choose(e)}};get isRightToLeft(){return this.matches(`:dir(rtl)`)}enterBranch(e){e.expanded?this.reachableItems.find(({parentItem:t})=>t===e)?.focus():e.toggle()}leaveBranch(e){e.expanded&&e.isBranch?e.toggle():J(e.parentItem,({disabled:e})=>!e)?.focus()}moveFocus(e,t){let n=this.reachableItems,r=n.indexOf(e)+t;r>=0&&n[r]?.focus()}},customElements.define(`ads-tree`,Q)})))()}export{q as n,$ as t};