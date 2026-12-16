import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{f as i,g as a,h as o,i as s,m as c,r as l,s as u}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{r as d,t as f}from"./if-defined-BWhk_Lh8.js";import{n as p}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as m}from"./default-options-CATmW9KE.js";import{i as h,t as g}from"./chunk.GLCHG5AS-ipo7FQkb.js";import{n as _,t as v}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{i as y,n as b,r as x,t as S}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as C,t as w}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as T,t as E}from"./class-map-BAdROByN.js";import{n as D,t as O}from"./chunk.GWSUX3V5-vJHu_zbp.js";import{n as k,t as A}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as j,t as M}from"./live-B3ygGgAc.js";import{a as N,i as P,r as F}from"./form-field-DiPMWtMp.js";import{i as I,n as L,r as R,t as z}from"./toggle-field-styles-CxkuIEF1.js";var B;function V(){return(V=e((()=>{r(),B=n`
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
`})))()}var H;function U(){return(U=e((()=>{D(),k(),V(),_(),x(),C(),S(),a(),r(),s(),E(),f(),M(),H=class extends v{constructor(){super(...arguments),this.hasSlotController=new w(this,`hint`),this.title=``,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this.indeterminate=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``}static get validators(){let e=[O({validationProperty:`checked`,validationElement:Object.assign(document.createElement(`input`),{type:`checkbox`,required:!0})})];return[...super.validators,...e]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){y(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.indeterminate=!1,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleDefaultCheckedChange()}):this.handleDefaultCheckedChange()}handleDefaultCheckedChange(){this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked,this.input.indeterminate=this.indeterminate),this.customStates.set(`checked`,this.checked),this.customStates.set(`indeterminate`,this.indeterminate),this.updateValidity()}handleDisabledChange(){this.customStates.set(`disabled`,this.disabled)}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}render(){let e=this.hasSlotController.test(`hint`),n=this.hint?!0:!!e,r=!this.checked&&this.indeterminate,i=r?`minus`:`check`,a=r?`indeterminate`:`checked`,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,s=this.didSSR&&!this.hasUpdated?null:j(this.checked);return t`
      <label part="base checkbox">
        <span part="control">
          <input
            class="input"
            type="checkbox"
            title=${this.title}
            name=${d(this.name)}
            value=${d(this.value)}
            .indeterminate=${j(this.indeterminate)}
            .checked=${d(s)}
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
        aria-hidden=${n?`false`:`true`}
        class="${T({"has-slotted":n})}"
      >
        ${this.hint}
      </slot>
    `}},H.css=[A,b,B],H.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},o([u(`input[type="checkbox"]`)],H.prototype,`input`,2),o([i()],H.prototype,`title`,2),o([i({reflect:!0})],H.prototype,`value`,1),o([i({reflect:!0})],H.prototype,`size`,2),o([p(`size`)],H.prototype,`handleSizeChange`,1),o([i({type:Boolean})],H.prototype,`disabled`,2),o([i({type:Boolean,reflect:!0})],H.prototype,`indeterminate`,2),o([i({type:Boolean,attribute:!1})],H.prototype,`checked`,1),o([i({type:Boolean,reflect:!0,attribute:`checked`})],H.prototype,`defaultChecked`,2),o([i({type:Boolean,reflect:!0})],H.prototype,`required`,2),o([i()],H.prototype,`hint`,2),o([p([`checked`,`defaultChecked`])],H.prototype,`handleDefaultCheckedChange`,1),o([p([`checked`,`indeterminate`])],H.prototype,`handleStateChange`,1),o([p(`disabled`)],H.prototype,`handleDisabledChange`,1),H=o([c(`wa-checkbox`)],H),H.disableWarning?.(`change-in-update`)})))()}function W(){return(W=e((()=>{U(),k(),V(),_(),S(),g(),h(),l()})))()}var G,K;function q(){return(q=e((()=>{W(),N(),R(),z(),G=I(H),K=class extends G{static properties={indeterminate:{type:Boolean,reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},hint:{reflect:!0},error:{reflect:!0},size:{reflect:!0},lang:{reflect:!0}};static css=[H.css,P,F,L];constructor(){super(),m(this)}parentGroup(){return this.closest(`ads-checkbox-group`)}validationTerm(e){return e.valueMissing?this.localize.adsTerm(`checkboxRequired`):super.validationTerm(e)}},customElements.define(`ads-checkbox`,K)})))()}export{V as i,q as n,U as r,K as t};