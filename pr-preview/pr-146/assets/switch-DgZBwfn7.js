import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{i,n as a,t as o}from"./chunk.I44XFDAB-55LtOtLy.js";import{a as s,f as c,i as l,m as u,p as d,r as f,u as p}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as m}from"./chunk.GLCHG5AS-CjDeYC9K.js";import{n as h,t as g}from"./chunk.R7QX4M6R-Dai-OGUT.js";import{n as _,t as v}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as y,n as b,r as x,t as S}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as C,t as w}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as T,t as E}from"./class-map-BAdROByN.js";import{r as D,t as O}from"./if-defined-BWhk_Lh8.js";import{n as k,t as A}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as j,t as M}from"./live-BSuIG7Jm.js";var N;function P(){return(P=e((()=>{r(),N=n`
  :host {
    --height: var(--wa-form-control-toggle-size);
    --width: calc(var(--height) * 1.75);
    --thumb-size: 0.75em;

    display: inline-flex;
    line-height: var(--wa-form-control-value-line-height);
  }

  label {
    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    color: var(--wa-form-control-value-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch {
    flex: 0 0 auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--width);
    height: var(--height);
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--height);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    transition-property: translate, background, border-color, box-shadow;
    transition-duration: var(--wa-transition-normal);
    transition-timing-function: var(--wa-transition-easing);
  }

  :host([did-ssr]:not(:defined)) .switch {
    transition-property: unset;
    transition-duration: unset;
    transition-timing-function: unset;
  }

  .switch .thumb {
    aspect-ratio: 1 / 1;
    width: var(--thumb-size);
    height: var(--thumb-size);
    background-color: var(--wa-form-control-border-color);
    border-radius: 50%;
    translate: calc((var(--width) - var(--height)) / -2);
    transition: inherit;
  }
  .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / 2);
  }

  .input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Focus */
  label:not(.disabled) .input:focus-visible ~ [part~='control'] {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Checked */
  .checked .switch {
    background-color: var(--wa-form-control-activated-color);
    border-color: var(--wa-form-control-activated-color);
  }

  .checked .switch .thumb {
    background-color: var(--wa-color-surface-default);
    translate: calc((var(--width) - var(--height)) / 2);
  }
  .checked .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / -2);
  }

  /* Disabled */
  label:has(> :disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part~='label'] {
    display: inline-block;
    line-height: var(--height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) [part~='label']::after {
    content: var(--wa-form-control-required-content);
    color: var(--wa-form-control-required-content-color);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  @media (forced-colors: active) {
    :checked:enabled + .switch:hover .thumb,
    :checked + .switch .thumb {
      background-color: ButtonText;
    }
  }
`})))()}var F;function I(){return(I=e((()=>{P(),k(),h(),_(),x(),C(),S(),a(),u(),r(),l(),E(),O(),M(),F=class extends v{constructor(){super(...arguments),this.hasSlotController=new w(this,`hint`),this.localize=new o(this),this.title=``,this.name=null,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``,this.withHint=!1}static get validators(){return[...super.validators,g()]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){y(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()===`rtl`;if(e.key===`ArrowLeft`){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}if(e.key===`ArrowRight`){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set(`checked`,this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){this.checked?this.internals.setFormValue(e??`on`,t):this.internals.setFormValue(null,null)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test(`hint`,`withHint`),n=this.hint?!0:!!e,r=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,i=this.didSSR&&!this.hasUpdated?null:j(this.checked);return t`
      <label
        part="base switch"
        class=${T({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${D(this.name)}
          value=${D(this.value)}
          .checked=${D(i)}
          ?checked=${r}
          ?disabled=${this.disabled}
          ?required=${this.required}
          role="switch"
          aria-checked=${this.checked?`true`:`false`}
          aria-describedby="hint"
          @click=${this.handleClick}
          @keydown=${this.handleKeyDown}
        />

        <span part="control" class="switch">
          <span part="thumb" class="thumb"></span>
        </span>

        <slot part="label" class="label"></slot>
      </label>

      <slot
        id="hint"
        name="hint"
        part="hint"
        class=${T({"has-slotted":n})}
        aria-hidden=${n?`false`:`true`}
        >${this.hint}</slot
      >
    `}},F.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},F.css=[A,b,N],d([s(`input[type="checkbox"]`)],F.prototype,`input`,2),d([p()],F.prototype,`title`,2),d([p({reflect:!0})],F.prototype,`name`,2),d([p({reflect:!0})],F.prototype,`value`,1),d([p({reflect:!0})],F.prototype,`size`,2),d([m(`size`)],F.prototype,`handleSizeChange`,1),d([p({type:Boolean})],F.prototype,`disabled`,2),d([p({type:Boolean,attribute:!1})],F.prototype,`checked`,1),d([p({type:Boolean,attribute:`checked`,reflect:!0})],F.prototype,`defaultChecked`,2),d([p({type:Boolean,reflect:!0})],F.prototype,`required`,2),d([p({attribute:`hint`})],F.prototype,`hint`,2),d([p({attribute:`with-hint`,type:Boolean})],F.prototype,`withHint`,2),d([m([`checked`,`defaultChecked`])],F.prototype,`handleStateChange`,1),d([m(`disabled`,{waitUntilFirstUpdate:!0})],F.prototype,`handleDisabledChange`,1),F=d([c(`wa-switch`)],F),F.disableWarning?.(`change-in-update`)})))()}function L(){return(L=e((()=>{I(),P(),k(),_(),S(),a(),i(),f()})))()}export{F as n,I as r,L as t};