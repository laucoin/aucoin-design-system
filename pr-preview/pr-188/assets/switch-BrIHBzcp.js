import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-Ckkvdx45.js";import{c as i,h as a,t as o}from"./lit-C-yi4tJF.js";import{f as s,g as c,h as l,i as u,m as d,r as f,s as p}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{n as m}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{r as h,t as g}from"./if-defined-BWhk_Lh8.js";import{n as _,t as v}from"./chunk.R7QX4M6R-Dai-OGUT.js";import{n as y,t as b}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{i as x,n as S,r as C,t as w}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as T,t as E}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as D,t as O}from"./class-map-BAdROByN.js";import{n as k,t as A}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as j,t as M}from"./live-BPUQUD8a.js";var N;function P(){return(P=e((()=>{o(),N=a`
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
`})))()}var F;function I(){return(I=e((()=>{P(),k(),_(),y(),C(),T(),w(),n(),c(),o(),u(),O(),g(),M(),F=class extends b{constructor(){super(...arguments),this.hasSlotController=new E(this,`hint`),this.localize=new t(this),this.title=``,this.name=null,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``,this.withHint=!1}static get validators(){return[...super.validators,v()]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){x(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()===`rtl`;if(e.key===`ArrowLeft`){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}if(e.key===`ArrowRight`){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set(`checked`,this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){this.checked?this.internals.setFormValue(e??`on`,t):this.internals.setFormValue(null,null)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test(`hint`,`withHint`),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,r=this.didSSR&&!this.hasUpdated?null:j(this.checked);return i`
      <label
        part="base switch"
        class=${D({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${h(this.name)}
          value=${h(this.value)}
          .checked=${h(r)}
          ?checked=${n}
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
        class=${D({"has-slotted":t})}
        aria-hidden=${t?`false`:`true`}
        >${this.hint}</slot
      >
    `}},F.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0},F.css=[A,S,N],l([p(`input[type="checkbox"]`)],F.prototype,`input`,2),l([s()],F.prototype,`title`,2),l([s({reflect:!0})],F.prototype,`name`,2),l([s({reflect:!0})],F.prototype,`value`,1),l([s({reflect:!0})],F.prototype,`size`,2),l([m(`size`)],F.prototype,`handleSizeChange`,1),l([s({type:Boolean})],F.prototype,`disabled`,2),l([s({type:Boolean,attribute:!1})],F.prototype,`checked`,1),l([s({type:Boolean,attribute:`checked`,reflect:!0})],F.prototype,`defaultChecked`,2),l([s({type:Boolean,reflect:!0})],F.prototype,`required`,2),l([s({attribute:`hint`})],F.prototype,`hint`,2),l([s({attribute:`with-hint`,type:Boolean})],F.prototype,`withHint`,2),l([m([`checked`,`defaultChecked`])],F.prototype,`handleStateChange`,1),l([m(`disabled`,{waitUntilFirstUpdate:!0})],F.prototype,`handleDisabledChange`,1),F=l([d(`wa-switch`)],F),F.disableWarning?.(`change-in-update`)})))()}function L(){return(L=e((()=>{I(),P(),k(),y(),w(),n(),r(),f()})))()}export{F as n,I as r,L as t};