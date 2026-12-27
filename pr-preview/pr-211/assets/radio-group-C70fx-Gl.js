import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{f as i,g as a,h as o,i as s,m as c,r as l,s as u,u as d}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{i as f,t as p}from"./chunk.GLCHG5AS-DNX8l5n-.js";import{n as m}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as h}from"./default-options-CATmW9KE.js";import{n as g,t as _}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{i as v,n as y,r as b,t as x}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as S,t as C}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as w,t as T}from"./class-map-BAdROByN.js";import{n as E,r as D}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as O,t as k}from"./chunk.GWSUX3V5-vJHu_zbp.js";import{n as A,t as j}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{a as M,i as N,n as P,t as F}from"./form-field-CHwqPGzp.js";import{n as I,t as L}from"./required-choice-CG7NaWsb.js";var R;function z(){return(z=e((()=>{r(),R=n`
  :host {
    --checked-icon-color: var(--wa-form-control-activated-color);
    --checked-icon-scale: 0.7;

    color: var(--wa-form-control-value-color);
    display: inline-flex;
    flex-direction: row;
    align-items: top;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  /* When the control isn't checked, hide the circle for Windows High Contrast mode a11y */
  :host(:not(:state(checked))) svg circle {
    opacity: 0;
  }

  [part~='label'] {
    display: inline;
  }

  [part~='hint'] {
    margin-block-start: 0.5em;
  }

  /* Default spacing for default appearance radios */
  :host([appearance='default']) {
    margin-block: 0.375em; /* Half of the original 0.75em gap on each side */
  }

  :host([appearance='default'][data-wa-radio-horizontal]) {
    margin-block: 0;
    margin-inline: 0.5em; /* Half of the original 1em gap on each side */
  }

  /* Remove margin from first/last items to prevent extra space */
  :host([appearance='default'][data-wa-radio-first]) {
    margin-block-start: 0;
    margin-inline-start: 0;
  }

  :host([appearance='default'][data-wa-radio-last]) {
    margin-block-end: 0;
    margin-inline-end: 0;
  }

  /* Button appearance have no spacing, they get handled by the overlap margins below */
  :host([appearance='button']) {
    margin: 0;
    align-items: center;
    min-height: var(--wa-form-control-height);
    background-color: var(--wa-color-surface-default);
    border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
    border-radius: var(--wa-border-radius-m);
    padding: 0 var(--wa-form-control-padding-inline);
    transition:
      background-color var(--wa-transition-fast),
      border-color var(--wa-transition-fast);
  }

  /* Default appearance */
  :host([appearance='default']) {
    .control {
      flex: 0 0 auto;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      border-color: var(--wa-form-control-border-color);
      border-radius: 50%;
      border-style: var(--wa-form-control-border-style);
      border-width: var(--wa-form-control-border-width);
      background-color: var(--wa-form-control-background-color);
      color: transparent;
      transition:
        background var(--wa-transition-normal),
        border-color var(--wa-transition-fast),
        box-shadow var(--wa-transition-fast),
        color var(--wa-transition-fast);
      transition-timing-function: var(--wa-transition-easing);

      margin-inline-end: 0.5em;
    }

    .checked-icon {
      display: flex;
      fill: currentColor;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      scale: var(--checked-icon-scale);
    }
  }

  /* Button appearance */
  :host([appearance='button']) {
    .control {
      display: none;
    }
  }

  /* Checked */
  :host(:state(checked)) .control {
    color: var(--checked-icon-color);
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-form-control-background-color);
  }

  /* Focus */
  :host(:focus-visible) .control {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled */
  :host(:state(disabled)) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Horizontal grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-first]) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Vertical grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-first]) {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-start-end-radius: 0;
  }

  @media (hover: hover) {
    :host([appearance='button']:hover:not(:state(disabled), :state(checked))) {
      background-color: color-mix(in srgb, var(--wa-color-surface-default) 95%, var(--wa-color-mix-hover));
    }
  }

  :host([appearance='button']:focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  :host([appearance='button']:state(checked)) {
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-color-brand-fill-quiet);
  }

  :host([appearance='button']:state(checked):focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Button overlap margins */
  :host([appearance='button'][data-wa-radio-horizontal]:not([data-wa-radio-first])) {
    margin-inline-start: calc(-1 * var(--wa-form-control-border-width));
  }

  :host([appearance='button'][data-wa-radio-vertical]:not([data-wa-radio-first])) {
    margin-block-start: calc(-1 * var(--wa-form-control-border-width));
  }

  /* Ensure interactive states are visible above adjacent buttons */
  :host([appearance='button']:hover),
  :host([appearance='button']:state(checked)) {
    position: relative;
    z-index: 1;
  }

  :host([appearance='button']:focus-visible) {
    z-index: 2;
  }
`})))()}var B;function V(){return(V=e((()=>{z(),A(),g(),b(),x(),a(),r(),s(),B=class extends _{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance=`default`,this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener(`click`,this.handleClick)}handleSizeChange(){v(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute(`role`,`radio`),this.tabIndex=0,this.setAttribute(`aria-disabled`,this.disabled||this.forceDisabled?`true`:`false`)}updated(e){if(super.updated(e),e.has(`checked`)&&(this.customStates.set(`checked`,this.checked),this.setAttribute(`aria-checked`,this.checked?`true`:`false`),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),e.has(`disabled`)||e.has(`forceDisabled`)){let e=this.disabled||this.forceDisabled;this.customStates.set(`disabled`,e),this.setAttribute(`aria-disabled`,e?`true`:`false`),this.tabIndex=e?-1:this.checked?0:-1}}setValue(){}render(){return t`
      <span part="control" class="control">
        ${this.checked?t`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:``}
      </span>

      <slot part="label" class="label"></slot>
    `}},B.css=[j,y,R],o([d()],B.prototype,`checked`,2),o([d()],B.prototype,`forceDisabled`,2),o([i({reflect:!0})],B.prototype,`value`,2),o([i({reflect:!0})],B.prototype,`appearance`,2),o([i({reflect:!0})],B.prototype,`size`,2),o([m(`size`)],B.prototype,`handleSizeChange`,1),o([i({type:Boolean})],B.prototype,`disabled`,2),B=o([c(`wa-radio`)],B),B.disableWarning?.(`change-in-update`)})))()}function H(){return(H=e((()=>{V(),z(),A(),g(),x(),p(),f(),l()})))()}var U,W;function G(){return(G=e((()=>{H(),r(),U=B,W=class extends U{static properties={value:{reflect:!0},disabled:{type:Boolean},appearance:{reflect:!0}};static css=[B.css,n`
			:host {
				--wa-form-control-toggle-size: var(--ads-radio-size);

				min-inline-size: 0;
				font-family: var(--wa-font-family-body);
				line-height: var(--wa-line-height-normal);
			}

			/* Avec son libellé, la cible atteint la hauteur d'un contrôle ; le libellé reste aligné sur sa première ligne */
			:host(:not([appearance="button"])) {
				margin-block: 0;
				padding-block: calc((var(--wa-form-control-height) - 1lh) / 2);
			}

			:host([hidden]) {
				display: none;
			}

			/* Le rond se centre sur la première ligne d'un libellé qui en a plusieurs */
			.control {
				margin-block-start: calc((1lh - var(--wa-form-control-toggle-size)) / 2);
			}

			.label {
				min-inline-size: 0;
				overflow-wrap: anywhere;
			}

			:host([appearance="button"]) {
				background-color: var(--wa-form-control-background-color);
				border-radius: var(--wa-border-radius-s);
			}

			:host([appearance="button"]:state(checked)) {
				background-color: var(--wa-form-control-activated-color);
				color: var(--wa-color-brand-on-loud);
			}

			@media (hover: hover) {
				:host(:hover:not(:state(disabled))) {
					--wa-form-control-border-color: var(--wa-color-text-normal);
				}
			}

			:host(:state(disabled)) {
				--wa-form-control-activated-color: var(--ads-disabled-content);
				--wa-form-control-background-color: var(--ads-disabled-fill);
				--wa-form-control-border-color: var(--ads-disabled-content);

				opacity: 1;
			}

			:host([appearance="button"]:state(disabled):not(:state(checked))) {
				background-color: var(--ads-disabled-fill);
				color: var(--ads-disabled-content);
			}

			:host([appearance="button"]:state(disabled):state(checked)) {
				color: var(--wa-color-surface-default);
			}

			/* Couleurs forcées : le fond d'un bouton choisi disparaîtrait */
			@media (forced-colors: active) {
				:host([appearance="button"]:state(checked)) {
					forced-color-adjust: none;
					border-color: Highlight;
					background-color: Highlight;
					color: HighlightText;
				}

				:host(:state(disabled)),
				:host([appearance="button"]:state(disabled):not(:state(checked))),
				:host([appearance="button"]:state(disabled):state(checked)) {
					--wa-form-control-activated-color: GrayText;
					--wa-form-control-border-color: GrayText;

					border-color: GrayText;
					background-color: Canvas;
					color: GrayText;
				}

				:host([appearance="button"]:state(disabled):state(checked)) {
					background-color: GrayText;
					color: Canvas;
				}
			}
		`];constructor(){super(),h(this)}connectedCallback(){super.connectedCallback(),this.updateGroup()}updated(e){super.updated(e),(e.has(`disabled`)||e.has(`value`))&&this.updateGroup()}updateGroup(){let e=this.closest(`ads-radio-group`);e?.matches(`:defined`)&&e.syncRadioElements()}formDisabledCallback(){}handleSizeChange(){}},customElements.define(`ads-radio`,W)})))()}var K;function q(){return(q=e((()=>{r(),K=n`
  .form-control {
    position: relative;
    border: none;
    padding: 0;
    margin: 0;
  }

  .label {
    padding: 0;
  }

  .radio-group-required .label::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  [part~='form-control-input'] {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    gap: 0; /* Radios handle their own spacing */
  }

  /* Horizontal */
  :host([orientation='horizontal']) [part~='form-control-input'] {
    flex-direction: row;
  }

  /* Help text */
  [part~='hint'] {
    margin-block-start: 0.5em;
  }
`})))()}var J;function Y(){return(Y=e((()=>{q(),E(),O(),A(),g(),b(),S(),x(),a(),r(),s(),T(),J=class extends _{constructor(){super(),this.hasSlotController=new C(this,`hint`,`label`),this.label=``,this.hint=``,this.name=null,this.disabled=!1,this.orientation=`vertical`,this._value=null,this.defaultValue=this.getAttribute(`value`)||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=e=>{let t=e.target.closest(`wa-radio`);if(!t||t.disabled||t.forceDisabled||this.disabled)return;let n=this.value;this.value=t.value,t.checked=!0;let r=this.getAllRadios();for(let e of r)t!==e&&(e.checked=!1,e.setAttribute(`tabindex`,`-1`));this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})},this.addEventListener(`keydown`,this.handleKeyDown),this.addEventListener(`click`,this.handleRadioClick)}static get validators(){let e=[k({validationElement:Object.assign(document.createElement(`input`),{required:!0,type:`radio`,name:D(`__wa-radio`)})})];return[...super.validators,...e]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){typeof e==`number`&&(e=String(e)),this.valueHasChanged=!0,this._value=e}handleSizeChange(){v(this.localName,this.size)}get validationTarget(){let e=this.querySelector(`:is(wa-radio):not([disabled])`);if(e)return e}updated(e){(e.has(`disabled`)||e.has(`size`)||e.has(`value`)||e.has(`defaultValue`))&&this.syncRadioElements()}formResetCallback(...e){this._value=null,super.formResetCallback(...e),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll(`wa-radio`)]}handleLabelClick(){this.focus()}async syncRadioElements(){let e=this.getAllRadios();if(e.forEach((t,n)=>{this.size&&t.setAttribute(`size`,this.size),t.toggleAttribute(`data-wa-radio-horizontal`,this.orientation!==`vertical`),t.toggleAttribute(`data-wa-radio-vertical`,this.orientation===`vertical`),t.toggleAttribute(`data-wa-radio-first`,n===0),t.toggleAttribute(`data-wa-radio-inner`,n!==0&&n!==e.length-1),t.toggleAttribute(`data-wa-radio-last`,n===e.length-1),t.forceDisabled=this.disabled}),await Promise.all(e.map(async e=>{await e.updateComplete,e.checked=e.value===this.value})),this.disabled)e.forEach(e=>{e.tabIndex=-1});else{let t=e.filter(e=>!e.disabled),n=t.find(e=>e.checked);t.length>0&&(n?t.forEach(e=>{e.tabIndex=e.checked?0:-1}):t.forEach((e,t)=>{e.tabIndex=t===0?0:-1})),e.filter(e=>e.disabled).forEach(e=>{e.tabIndex=-1})}}handleKeyDown(e){if(![`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,` `].includes(e.key)||this.disabled||!this.getAllRadios().includes(e.target))return;let t=this.getAllRadios().filter(e=>!e.disabled);if(t.length<=0)return;e.preventDefault();let n=this.value,r=t.find(e=>e.checked)??t[0],i=e.key===` `?0:[`ArrowUp`,`ArrowLeft`].includes(e.key)?-1:1,a=t.indexOf(r)+i;a||=0,a<0&&(a=t.length-1),a>t.length-1&&(a=0);let o=t.some(e=>e.tagName.toLowerCase()===`wa-radio-button`);this.getAllRadios().forEach(e=>{e.checked=!1,o||e.setAttribute(`tabindex`,`-1`)}),this.value=t[a].value,t[a].checked=!0,o?t[a].shadowRoot.querySelector(`button`).focus():(t[a].setAttribute(`tabindex`,`0`),t[a].focus()),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),e.preventDefault()}focus(e){if(this.disabled)return;let t=this.getAllRadios(),n=t.find(e=>e.checked&&!e.disabled),r=t.find(e=>!e.disabled),i=n||r;i&&i.focus(e)}render(){let e=this.hasSlotController.test(`label`,`withLabel`),n=this.hasSlotController.test(`hint`,`withHint`),r=this.label?!0:!!e,i=this.hint?!0:!!n;return t`
      <fieldset
        part="form-control"
        class=${w({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":r})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${w({label:!0,"has-label":r})}
          aria-hidden=${r?`false`:`true`}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <slot part="form-control-input" @slotchange=${this.syncRadioElements}></slot>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${w({"has-slotted":i})}
          aria-hidden=${i?`false`:`true`}
          >${this.hint}</slot
        >
      </fieldset>
    `}},J.css=[y,j,K],J.shadowRootOptions={..._.shadowRootOptions,delegatesFocus:!0},o([u(`slot:not([name])`)],J.prototype,`defaultSlot`,2),o([i()],J.prototype,`label`,2),o([i({attribute:`hint`})],J.prototype,`hint`,2),o([i({reflect:!0})],J.prototype,`name`,2),o([i({type:Boolean})],J.prototype,`disabled`,2),o([i({reflect:!0})],J.prototype,`orientation`,2),o([d()],J.prototype,`value`,1),o([i({attribute:`value`,reflect:!0})],J.prototype,`defaultValue`,2),o([i({reflect:!0})],J.prototype,`size`,2),o([m(`size`)],J.prototype,`handleSizeChange`,1),o([i({type:Boolean,reflect:!0})],J.prototype,`required`,2),o([i({type:Boolean,attribute:`with-label`})],J.prototype,`withLabel`,2),o([i({type:Boolean,attribute:`with-hint`})],J.prototype,`withHint`,2),J=o([c(`wa-radio-group`)],J),J.disableWarning?.(`change-in-update`)})))()}function X(){return(X=e((()=>{Y(),V(),z(),q(),A(),g(),x(),p(),f(),l()})))()}var Z,Q;function $(){return($=e((()=>{X(),r(),P(),M(),L(),G(),Z=F(J),Q=class extends Z{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},orientation:{reflect:!0},lang:{reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0}};static css=[J.css,N,n`
			.form-control {
				min-inline-size: 0;
			}

			:host([readonly]) ::slotted(ads-radio) {
				--wa-form-control-background-color: var(--wa-color-surface-lowered);
				--wa-form-control-border-style: dashed;
			}

			:host(:is(:state(user-invalid), [error]:not([error=""]))) ::slotted(ads-radio) {
				--wa-form-control-border-color: var(--wa-color-danger-fill-loud);
				--wa-form-control-border-width: var(--wa-border-width-m);
			}
		`];static get validators(){return I(super.validators)}constructor(){super(),this.readonly=!1,this.addEventListener(`click`,this.handleChoice),this.withoutLabel=!1,h(this)}getAllRadios(){return Array.from(this.querySelectorAll(`ads-radio`))}get hasChoice(){return this.getAllRadios().some(e=>!e.disabled&&e.value===this.value)}setValue(e,t){super.setValue(this.hasChoice?e:null,t)}async syncRadioElements(){await super.syncRadioElements();let e=this.getAllRadios();await Promise.all(e.map(e=>e.updateComplete));let t=this.disabled?[]:e.filter(e=>!e.disabled),n=t.find(e=>e.checked)??t[0];for(let t of e)t.tabIndex=t===n?0:-1;this.updateFormValue(this.value),this.updateValidity()}handleKeyDown(e){let t=e.altKey||e.ctrlKey||e.metaKey;!this.readonly&&!t&&super.handleKeyDown(e)}updated(e){super.updated(e),e.has(`orientation`)&&this.syncRadioElements(),this.describedControl?.setAttribute(`aria-required`,String(this.required)),this.describedControl?.setAttribute(`aria-readonly`,String(this.readonly)),this.describedControl?.removeAttribute(`aria-errormessage`)}get describedControl(){return this.shadowRoot?.querySelector(`[role="radiogroup"]`)??null}formResetCallback(){super.formResetCallback(),this.requestUpdate(`value`)}validationTerm(e){return e.valueMissing?this.localize.adsTerm(`choiceRequired`):super.validationTerm(e)}handleChoice=e=>{let t=e.target.closest(`ads-radio`);!t||t.disabled||this.disabled||t.value===this.value||(this.readonly?this.syncRadioElements():(this.value=t.value,this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})))}},customElements.define(`ads-radio-group`,Q)})))()}export{G as n,$ as t};