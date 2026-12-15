import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,_ as n,p as r,u as i}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{b as a,d as o,g as s,i as c,l,o as u,t as d,u as f,v as ee,y as p}from"./chunk.GLCHG5AS-BklCnkIs.js";import{c as m,d as h,f as g,i as _,l as v,m as y,o as b,p as x,r as S,s as C,t as w,u as T}from"./live-B3Q6_AMQ.js";import{n as E,t as D}from"./chunk.QZIJJDLY-CNepc1Ly.js";import{n as O,t as k}from"./class-map-Cc-y_0Zs.js";import{a as A,i as j,n as M,o as N,r as te,s as ne}from"./default-options-C3Inxjlj.js";var P;function F(){return(F=e((()=>{P=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<`u`&&`createElement`in document&&(t=Object.assign(document.createElement(`input`),{required:!0})),n||=`value`;let r={observedAttributes:[`required`],message:t?.validationMessage,checkValidity(e){let t={message:``,isValid:!0,invalidKeys:[]};return(e.required??e.hasAttribute(`required`))&&(e[n]||(t.message=typeof r.message==`function`?r.message(e):r.message||``,t.isValid=!1,t.invalidKeys.push(`valueMissing`))),t}};return r}})))()}var I;function L(){return(L=e((()=>{i(),I=t`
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
`})))()}var R;function z(){return(z=e((()=>{F(),y(),L(),E(),h(),T(),C(),a(),i(),f(),k(),_(),w(),R=class extends D{constructor(){super(...arguments),this.hasSlotController=new v(this,`hint`),this.title=``,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this.indeterminate=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``}static get validators(){let e=[P({validationProperty:`checked`,validationElement:Object.assign(document.createElement(`input`),{type:`checkbox`,required:!0})})];return[...super.validators,...e]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){g(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.indeterminate=!1,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleDefaultCheckedChange()}):this.handleDefaultCheckedChange()}handleDefaultCheckedChange(){this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked,this.input.indeterminate=this.indeterminate),this.customStates.set(`checked`,this.checked),this.customStates.set(`indeterminate`,this.indeterminate),this.updateValidity()}handleDisabledChange(){this.customStates.set(`disabled`,this.disabled)}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}render(){let e=this.hasSlotController.test(`hint`),t=this.hint?!0:!!e,r=!this.checked&&this.indeterminate,i=r?`minus`:`check`,a=r?`indeterminate`:`checked`,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,s=this.didSSR&&!this.hasUpdated?null:S(this.checked);return n`
      <label part="base checkbox">
        <span part="control">
          <input
            class="input"
            type="checkbox"
            title=${this.title}
            name=${b(this.name)}
            value=${b(this.value)}
            .indeterminate=${S(this.indeterminate)}
            .checked=${b(s)}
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
        class="${O({"has-slotted":t})}"
      >
        ${this.hint}
      </slot>
    `}},R.css=[x,m,I],R.shadowRootOptions={...D.shadowRootOptions,delegatesFocus:!0},p([o(`input[type="checkbox"]`)],R.prototype,`input`,2),p([s()],R.prototype,`title`,2),p([s({reflect:!0})],R.prototype,`value`,1),p([s({reflect:!0})],R.prototype,`size`,2),p([u(`size`)],R.prototype,`handleSizeChange`,1),p([s({type:Boolean})],R.prototype,`disabled`,2),p([s({type:Boolean,reflect:!0})],R.prototype,`indeterminate`,2),p([s({type:Boolean,attribute:!1})],R.prototype,`checked`,1),p([s({type:Boolean,reflect:!0,attribute:`checked`})],R.prototype,`defaultChecked`,2),p([s({type:Boolean,reflect:!0})],R.prototype,`required`,2),p([s()],R.prototype,`hint`,2),p([u([`checked`,`defaultChecked`])],R.prototype,`handleDefaultCheckedChange`,1),p([u([`checked`,`indeterminate`])],R.prototype,`handleStateChange`,1),p([u(`disabled`)],R.prototype,`handleDisabledChange`,1),R=p([ee(`wa-checkbox`)],R),R.disableWarning?.(`change-in-update`)})))()}function B(){return(B=e((()=>{z(),y(),L(),E(),C(),d(),c(),l()})))()}function V(e){return class extends te(e){get hasLabel(){return this.hasSlotController.test(`[default]`)}setValue(){let e=this.checked?H:U;this.internals.setFormValue(this.checked?this.value:null,e)}formStateRestoreCallback(e){this.checked=e===H}}}var H,U;function W(){return(W=e((()=>{j(),H=`checked`,U=`unchecked`})))()}var G;function K(){return(K=e((()=>{i(),G=t`
	/* Avec son libellé, la cible fait au moins 24 pixels de haut (WCAG 2.5.8) */
	[part~="base"] {
		align-items: flex-start;
		min-block-size: var(--wa-space-l);
		line-height: var(--wa-line-height-normal);
	}

	/* Le contrôle se centre sur la première ligne d'un libellé qui en a plusieurs */
	[part~="control"] {
		margin-block-start: calc((1lh - var(--wa-form-control-toggle-size)) / 2);
	}

	[part~="label"] {
		min-inline-size: 0;
		overflow-wrap: anywhere;
	}

	:host(:is(:state(user-invalid), [error]:not([error=""]))) [part~="base"] {
		--wa-form-control-activated-color: var(--wa-color-danger-fill-loud);
	}

	:host(:disabled) [part~="base"]:has(:disabled) {
		--checked-icon-color: var(--wa-color-surface-default);
		--wa-form-control-activated-color: var(--ads-disabled-content);
		--wa-form-control-border-color: var(--ads-disabled-content);

		color: var(--ads-disabled-content);
	}

	@media (forced-colors: active) {
		:host(:disabled) [part~="base"]:has(:disabled) {
			color: GrayText;
		}
	}
`})))()}var q,J;function Y(){return(Y=e((()=>{B(),ne(),W(),K(),q=V(R),J=class extends q{static properties={indeterminate:{type:Boolean,reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},hint:{reflect:!0},error:{reflect:!0},size:{reflect:!0},lang:{reflect:!0}};static css=[R.css,N,A,G];constructor(){super(),M(this)}validationTerm(e){return e.valueMissing?this.localize.adsTerm(`checkboxRequired`):super.validationTerm(e)}},customElements.define(`ads-checkbox`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{i(),Y(),X={title:`Composants/ads-checkbox`,component:`ads-checkbox`,args:{content:`J'accepte les conditions d'utilisation`,checked:!1,indeterminate:!1,name:`conditions`,value:`oui`,required:!0,disabled:!1,hint:``,error:``,size:`medium`,lang:``},argTypes:{content:{control:`text`,description:`Slot par défaut : libellé`,table:{category:`slots`}},checked:{control:`boolean`},indeterminate:{control:`boolean`},name:{control:`text`},value:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},hint:{control:`text`},error:{control:`text`},size:{control:`select`,options:[`small`,`medium`,`large`]},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>n`<ads-checkbox
			?checked=${e.checked}
			?indeterminate=${e.indeterminate}
			name=${e.name??r}
			value=${e.value}
			?required=${e.required}
			?disabled=${e.disabled}
			hint=${e.hint}
			error=${e.error}
			size=${e.size}
			lang=${e.lang}
			>${e.content}</ads-checkbox
		>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};