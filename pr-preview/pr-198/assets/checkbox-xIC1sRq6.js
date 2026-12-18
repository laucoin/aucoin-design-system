import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{f as i,g as a,h as o,i as s,m as c,r as l,s as u}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{i as d,t as f}from"./chunk.GLCHG5AS-DYz-0lfm.js";import{n as p}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{r as m,t as h}from"./if-defined-BWhk_Lh8.js";import{n as g,t as _}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{i as v,n as y,r as b,t as x}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as S,t as C}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as w,t as T}from"./class-map-BAdROByN.js";import{n as E,t as D}from"./chunk.GWSUX3V5-vJHu_zbp.js";import{n as O,t as k}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as A,t as j}from"./live-D8wMfXhx.js";var M;function N(){return(N=e((()=>{r(),M=n`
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
`})))()}var P;function F(){return(F=e((()=>{E(),O(),N(),g(),b(),S(),x(),a(),r(),s(),T(),h(),j(),P=class extends _{constructor(){super(...arguments),this.hasSlotController=new C(this,`hint`),this.title=``,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this.indeterminate=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``}static get validators(){let e=[D({validationProperty:`checked`,validationElement:Object.assign(document.createElement(`input`),{type:`checkbox`,required:!0})})];return[...super.validators,...e]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){v(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.indeterminate=!1,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleDefaultCheckedChange()}):this.handleDefaultCheckedChange()}handleDefaultCheckedChange(){this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked,this.input.indeterminate=this.indeterminate),this.customStates.set(`checked`,this.checked),this.customStates.set(`indeterminate`,this.indeterminate),this.updateValidity()}handleDisabledChange(){this.customStates.set(`disabled`,this.disabled)}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}render(){let e=this.hasSlotController.test(`hint`),n=this.hint?!0:!!e,r=!this.checked&&this.indeterminate,i=r?`minus`:`check`,a=r?`indeterminate`:`checked`,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,s=this.didSSR&&!this.hasUpdated?null:A(this.checked);return t`
      <label part="base checkbox">
        <span part="control">
          <input
            class="input"
            type="checkbox"
            title=${this.title}
            name=${m(this.name)}
            value=${m(this.value)}
            .indeterminate=${A(this.indeterminate)}
            .checked=${m(s)}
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
        class="${w({"has-slotted":n})}"
      >
        ${this.hint}
      </slot>
    `}},P.css=[k,y,M],P.shadowRootOptions={..._.shadowRootOptions,delegatesFocus:!0},o([u(`input[type="checkbox"]`)],P.prototype,`input`,2),o([i()],P.prototype,`title`,2),o([i({reflect:!0})],P.prototype,`value`,1),o([i({reflect:!0})],P.prototype,`size`,2),o([p(`size`)],P.prototype,`handleSizeChange`,1),o([i({type:Boolean})],P.prototype,`disabled`,2),o([i({type:Boolean,reflect:!0})],P.prototype,`indeterminate`,2),o([i({type:Boolean,attribute:!1})],P.prototype,`checked`,1),o([i({type:Boolean,reflect:!0,attribute:`checked`})],P.prototype,`defaultChecked`,2),o([i({type:Boolean,reflect:!0})],P.prototype,`required`,2),o([i()],P.prototype,`hint`,2),o([p([`checked`,`defaultChecked`])],P.prototype,`handleDefaultCheckedChange`,1),o([p([`checked`,`indeterminate`])],P.prototype,`handleStateChange`,1),o([p(`disabled`)],P.prototype,`handleDisabledChange`,1),P=o([c(`wa-checkbox`)],P),P.disableWarning?.(`change-in-update`)})))()}function I(){return(I=e((()=>{F(),O(),N(),g(),x(),f(),d(),l()})))()}export{N as i,P as n,F as r,I as t};