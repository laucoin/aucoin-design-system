import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,o as n,s as r}from"./iframe-DjZOkx--.js";import{C as i,_ as a,c as o,h as s,l as ee,o as te,p as ne,u as c,v as re}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{M as l,b as ie,j as ae,o as oe,s as se}from"./blocks-CuNi6Fb-.js";import{_ as u,a as d,b as f,d as p,i as m,l as ce,o as le,p as ue,t as de,v as fe,y as h}from"./chunk.GLCHG5AS-QzmsImAS.js";import{t as pe}from"./callout-JI-Mwedj.js";import{i as g,n as _,r as v,t as y}from"./chunk.G5ZZIGWB-AyFmmjXL.js";import{c as b,f as x,l as S,o as C,s as w,t as me,u as T}from"./button-DMwav0E-.js";import{n as E,t as D}from"./chunk.QZIJJDLY-D8JVeRbA.js";import{a as he,i as ge,n as O,o as _e,s as k,t as A}from"./class-map-Cc-y_0Zs.js";var j;function M(){return(M=e((()=>{j=class extends Event{constructor(){super(`wa-clear`,{bubbles:!0,cancelable:!1,composed:!0})}}})))()}function ve(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&ye(t)})}function ye(e){let t=null;if(`form`in e&&(t=e.form),!t&&`getForm`in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),r=n.find(e=>e.type===`submit`);if(r){if(r.matches(`:disabled`))return;[`input`,`button`].includes(r.localName)?t.requestSubmit(r):r.click()}else n.filter(F).length===1&&t.requestSubmit(null)}var N,P,F;function I(){return(I=e((()=>{N=new Map([[`input`,!0],[`wa-input`,!0],[`wa-tag-input`,!0],[`wa-number-input`,!0],[`wa-otp-input`,!0],[`wa-slider`,!0]]),P=new Map([[`button`,!1],[`checkbox`,!1],[`color`,!1],[`date`,!1],[`datetime-local`,!1],[`email`,!0],[`file`,!1],[`hidden`,!1],[`image`,!1],[`month`,!1],[`number`,!0],[`password`,!0],[`radio`,!1],[`range`,!1],[`reset`,!0],[`search`,!0],[`submit`,!1],[`tel`,!0],[`text`,!0],[`time`,!1],[`url`,!0],[`week`,!1]]),F=e=>{let t=e?.localName;if(!t||!N.get(t))return!1;if(t!==`input`&&t!==`wa-input`)return!0;let n=e.type;return!!P.get(n)}})))()}var L;function R(){return(R=e((()=>{c(),L=i`
  :host {
    border-width: 0;
  }

  :host(:focus) {
    outline: none;
  }

  .text-field {
    display: flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    transition: inherit;
    height: var(--wa-form-control-height);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    cursor: text;
    color: var(--wa-form-control-value-color);
    font-size: var(--wa-form-control-value-font-size);
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    vertical-align: middle;
    width: 100%;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    background-color: var(--wa-form-control-background-color);
    box-shadow: var(--box-shadow);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Only ring the field when the text input has focus, not inner buttons */
    &:has(input:focus, textarea:focus) {
      outline-color: var(--wa-color-focus);
    }

    /* Style disabled inputs */
    &:has(:disabled) {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .text-field {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  :host([pill]) .text-field {
    border-radius: var(--wa-border-radius-pill) !important;
  }

  .text-field {
    /* Show autofill styles over the entire text field, not just the native <input> */
    &:has(:autofill),
    &:has(:-webkit-autofill) {
      background-color: var(--wa-color-brand-fill-quiet) !important;
    }

    input,
    textarea {
      /*
      Fixes an alignment issue with placeholders.
      https://github.com/shoelace-style/webawesome/issues/342
    */
      height: 100%;

      /* Pad the control, not the field, so clicks in the padding reach the control and place the caret natively */
      padding: 0 var(--wa-form-control-padding-inline);
      border: none;
      outline: none;
      box-shadow: none;
      margin: 0;
      cursor: inherit;
      -webkit-appearance: none;
      font: inherit;

      /* Turn off Safari's autofill styles */
      &:-webkit-autofill,
      &:-webkit-autofill:hover,
      &:-webkit-autofill:focus,
      &:-webkit-autofill:active {
        -webkit-background-clip: text;
        background-color: transparent;
        -webkit-text-fill-color: inherit;
      }
    }
  }

  input {
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
    transition: inherit;

    /* prettier-ignore */
    background-color: rgb(118 118 118 / 0); /* ensures proper placeholder styles in webkit's date input */
    height: calc(var(--wa-form-control-height) - var(--border-width) * 2);
    padding-block: 0;
    color: inherit;

    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }

    &::-webkit-search-decoration,
    &::-webkit-search-cancel-button,
    &::-webkit-search-results-button,
    &::-webkit-search-results-decoration {
      -webkit-appearance: none;
    }

    &:focus {
      outline: none;
    }
  }

  textarea {
    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }
  }

  .start,
  .end {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;

    &::slotted(wa-icon) {
      color: var(--wa-color-neutral-on-quiet);
    }
  }

  .start::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .end::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  /*
   * Clearable + Password Toggle
   */

  .clear,
  .password-toggle {
    position: relative;
    display: inline-flex;
    align-self: center;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    height: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    border-radius: var(--wa-border-radius-s);
    background: none;
    padding: 0;
    transition: var(--wa-transition-normal) color;
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half of that growth on each side. Keeps the
       glyph flush with the field's trailing padding edge, like every other form control. */
    margin-inline-start: -0.125em;
    margin-inline-end: calc(var(--wa-form-control-padding-inline) - 0.125em);

    &::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      height: var(--wa-form-control-height);
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  /* Don't show the browser's password toggle in Edge */
  ::-ms-reveal {
    display: none;
  }

  /* Hide the built-in number spinner */
  :host([without-spin-buttons]) input[type='number'] {
    -moz-appearance: textfield;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      display: none;
    }
  }
`})))()}var z;function B(){return(B=e((()=>{c(),z=i`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`})))()}var V;function H(){return(H=e((()=>{re(),_e(),te(),V=ge(class extends he{constructor(e){if(super(e),e.type!==k.PROPERTY&&e.type!==k.ATTRIBUTE&&e.type!==k.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ee(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===s||t===ne)return t;let n=e.element,r=e.name;if(e.type===k.PROPERTY){if(t===n[r])return s}else if(e.type===k.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return s}else if(e.type===k.ATTRIBUTE&&n.getAttribute(r)===t+``)return s;return o(e),t}})})))()}function U(){return(U=e((()=>{H()})))()}var W;function G(){return(G=e((()=>{M(),I(),R(),B(),S(),E(),v(),w(),y(),n(),f(),c(),d(),A(),T(),U(),W=class extends D{constructor(){super(...arguments),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new C(this,`hint`,`label`),this.localize=new t(this),this.title=``,this.type=`text`,this._value=null,this.defaultValue=this.getAttribute(`value`)||null,this.size=`m`,this.appearance=`outlined`,this.pill=!1,this.label=``,this.hint=``,this.withClear=!1,this.placeholder=``,this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,b()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}updateFormValue(e){e==null?this.setValue(``,null):super.updateFormValue(e)}handleSizeChange(){g(this.localName,this.size)}handleChange(e){this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.updateComplete.then(()=>{this.dispatchEvent(new j),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(e){ve(e,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(e){super.updated(e),(e.has(`value`)||e.has(`defaultValue`)||e.has(`type`))&&(this.input&&[`number`,`date`,`time`,`datetime-local`].includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set(`blank`,!this.value),this.updateValidity()),e.size===1&&e.has(`validity`)||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){let e=this.hasSlotController.test(`label`,`withLabel`),t=this.hasSlotController.test(`hint`,`withHint`),n=this.label?!0:!!e,r=this.hint?!0:!!t,i=this.withClear&&!this.disabled&&!this.readonly,o=(!this.didSSR||this.hasUpdated)&&i&&(typeof this.value==`number`||this.value&&this.value.length>0);return a`
      <label
        part="form-control-label label"
        class=${O({label:!0,"has-label":n})}
        for="input"
        aria-hidden=${n?`false`:`true`}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div part="base input-wrapper" class="text-field">
        <slot name="start" part="start" class="start"></slot>

        <input
          part="input"
          id="input"
          class="control"
          type=${this.type===`password`&&this.passwordVisible?`text`:this.type}
          title=${this.title}
          name=${x(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${x(this.placeholder)}
          minlength=${x(this.minlength)}
          maxlength=${x(this.maxlength)}
          min=${x(this.min)}
          max=${x(this.max)}
          step=${x(this.step)}
          .value=${V(this.value??``)}
          autocapitalize=${x(this.autocapitalize)}
          autocomplete=${x(this.autocomplete)}
          autocorrect=${this.autocorrect?`on`:`off`}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${x(this.pattern)}
          enterkeyhint=${x(this.enterkeyhint)}
          inputmode=${x(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        ${o?a`
              <button
                part="clear-button"
                class="clear"
                type="button"
                aria-label=${this.localize.term(`clearEntry`)}
                @click=${this.handleClearClick}
                tabindex="-1"
              >
                <slot name="clear-icon">
                  <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                </slot>
              </button>
            `:``}
        ${this.passwordToggle&&!this.disabled?a`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                @click=${this.handlePasswordToggle}
              >
                ${this.passwordVisible?a`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `:a`
                      <slot name="show-password-icon">
                        <wa-icon name="eye" library="system" variant="regular"></wa-icon>
                      </slot>
                    `}
              </button>
            `:``}

        <slot name="end" part="end" class="end"></slot>
      </div>

      <slot
        id="hint"
        part="hint"
        name="hint"
        class=${O({"has-slotted":r})}
        aria-hidden=${r?`false`:`true`}
        >${this.hint}</slot
      >
    `}},W.css=[_,z,L],W.shadowRootOptions={...D.shadowRootOptions,delegatesFocus:!0},h([le(`input`)],W.prototype,`input`,2),h([p()],W.prototype,`title`,2),h([p({reflect:!0})],W.prototype,`type`,2),h([ce()],W.prototype,`value`,1),h([p({attribute:`value`,reflect:!0})],W.prototype,`defaultValue`,2),h([p({reflect:!0})],W.prototype,`size`,2),h([u(`size`)],W.prototype,`handleSizeChange`,1),h([p({reflect:!0})],W.prototype,`appearance`,2),h([p({type:Boolean,reflect:!0})],W.prototype,`pill`,2),h([p()],W.prototype,`label`,2),h([p({attribute:`hint`})],W.prototype,`hint`,2),h([p({attribute:`with-clear`,type:Boolean})],W.prototype,`withClear`,2),h([p()],W.prototype,`placeholder`,2),h([p({type:Boolean,reflect:!0})],W.prototype,`readonly`,2),h([p({attribute:`password-toggle`,type:Boolean})],W.prototype,`passwordToggle`,2),h([p({attribute:`password-visible`,type:Boolean})],W.prototype,`passwordVisible`,2),h([p({attribute:`without-spin-buttons`,type:Boolean,reflect:!0})],W.prototype,`withoutSpinButtons`,2),h([p({type:Boolean,reflect:!0})],W.prototype,`required`,2),h([p()],W.prototype,`pattern`,2),h([p({type:Number})],W.prototype,`minlength`,2),h([p({type:Number})],W.prototype,`maxlength`,2),h([p()],W.prototype,`min`,2),h([p()],W.prototype,`max`,2),h([p()],W.prototype,`step`,2),h([p()],W.prototype,`autocapitalize`,2),h([p({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`off`),toAttribute:e=>e?`on`:`off`}})],W.prototype,`autocorrect`,2),h([p()],W.prototype,`autocomplete`,2),h([p({type:Boolean})],W.prototype,`autofocus`,2),h([p()],W.prototype,`enterkeyhint`,2),h([p({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],W.prototype,`spellcheck`,2),h([p()],W.prototype,`inputmode`,2),h([p({attribute:`with-label`,type:Boolean})],W.prototype,`withLabel`,2),h([p({attribute:`with-hint`,type:Boolean})],W.prototype,`withHint`,2),h([u(`step`,{waitUntilFirstUpdate:!0})],W.prototype,`handleStepChange`,1),W=h([ue(`wa-input`)],W),W.disableWarning?.(`change-in-update`)})))()}function K(){return(K=e((()=>{G(),R(),B(),E(),y(),de(),fe(),n(),r(),m()})))()}var q;function J(){return(J=e((()=>{c(),q=i`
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
`})))()}var Y;function X(){return(X=e((()=>{J(),B(),S(),E(),v(),w(),y(),n(),f(),c(),d(),A(),T(),U(),Y=class extends D{constructor(){super(...arguments),this.hasSlotController=new C(this,`hint`),this.localize=new t(this),this.title=``,this.name=null,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``,this.withHint=!1}static get validators(){return[...super.validators,b()]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){g(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()===`rtl`;if(e.key===`ArrowLeft`){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}if(e.key===`ArrowRight`){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set(`checked`,this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){this.checked?this.internals.setFormValue(e??`on`,t):this.internals.setFormValue(null,null)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test(`hint`,`withHint`),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,r=this.didSSR&&!this.hasUpdated?null:V(this.checked);return a`
      <label
        part="base switch"
        class=${O({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${x(this.name)}
          value=${x(this.value)}
          .checked=${x(r)}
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
        class=${O({"has-slotted":t})}
        aria-hidden=${t?`false`:`true`}
        >${this.hint}</slot
      >
    `}},Y.shadowRootOptions={...D.shadowRootOptions,delegatesFocus:!0},Y.css=[z,_,q],h([le(`input[type="checkbox"]`)],Y.prototype,`input`,2),h([p()],Y.prototype,`title`,2),h([p({reflect:!0})],Y.prototype,`name`,2),h([p({reflect:!0})],Y.prototype,`value`,1),h([p({reflect:!0})],Y.prototype,`size`,2),h([u(`size`)],Y.prototype,`handleSizeChange`,1),h([p({type:Boolean})],Y.prototype,`disabled`,2),h([p({type:Boolean,attribute:!1})],Y.prototype,`checked`,1),h([p({type:Boolean,attribute:`checked`,reflect:!0})],Y.prototype,`defaultChecked`,2),h([p({type:Boolean,reflect:!0})],Y.prototype,`required`,2),h([p({attribute:`hint`})],Y.prototype,`hint`,2),h([p({attribute:`with-hint`,type:Boolean})],Y.prototype,`withHint`,2),h([u([`checked`,`defaultChecked`])],Y.prototype,`handleStateChange`,1),h([u(`disabled`,{waitUntilFirstUpdate:!0})],Y.prototype,`handleDisabledChange`,1),Y=h([ue(`wa-switch`)],Y),Y.disableWarning?.(`change-in-update`)})))()}function be(){return(be=e((()=>{X(),J(),B(),E(),y(),n(),r(),m()})))()}function xe(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...l(),...e.components};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(oe,{title:`Documentation/Thème`}),`
`,`
`,(0,Z.jsx)(t.h1,{id:`thème`,children:`Thème`}),`
`,(0,Z.jsxs)(t.p,{children:[`Le thème donne à chaque élément Web Awesome, donc à chaque `,(0,Z.jsx)(t.code,{children:`ads-*`}),`, l'apparence d'Aucoin, en clair et en sombre. Il est
en CSS pur : une page sans aucun composant, comme le thème Keycloak d'Aucoin, peut le charger seul.`]}),`
`,(0,Z.jsx)(t.h2,{id:`charger-le-thème`,children:`Charger le thème`}),`
`,(0,Z.jsx)(t.p,{children:`Dans cet ordre, une fois pour toute l'application :`}),`
`,(0,Z.jsx)(t.pre,{children:(0,Z.jsx)(t.code,{className:`language-js`,children:`import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import "@laucoin/aucoin-design-system/theme/theme.css";
import "@laucoin/aucoin-design-system/theme/light.css";
import "@laucoin/aucoin-design-system/theme/dark.css";
`})}),`
`,(0,Z.jsxs)(t.p,{children:[(0,Z.jsx)(t.code,{children:`webawesome.css`}),` apporte les valeurs que les jetons n'ont pas et les styles natifs de Web Awesome (boutons, champs) ;
`,(0,Z.jsx)(t.code,{children:`themes/default.css`}),` suffit quand seuls les éléments sont utilisés. Les polices viennent des jetons, sans CDN. Les
chemins `,(0,Z.jsx)(t.code,{children:`@laucoin/aucoin-design-system/theme/…`}),` arrivent avec le point d'entrée du package (#16).`]}),`
`,(0,Z.jsx)(t.h2,{id:`clair-et-sombre`,children:`Clair et sombre`}),`
`,(0,Z.jsxs)(t.p,{children:[`Le sombre s'applique avec `,(0,Z.jsx)(t.code,{children:`data-theme="dark"`}),`, sur `,(0,Z.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur : ce qui est dedans prend
les couleurs sombres, le reste de la page garde les siennes.`]}),`
`,(0,Z.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,children:(0,Z.jsx)(Q,{})}),`
`,(0,Z.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-theme":`dark`,children:(0,Z.jsx)(Q,{})}),`
`,(0,Z.jsx)(t.h2,{id:`couleurs`,children:`Couleurs`}),`
`,(0,Z.jsxs)(t.ul,{children:[`
`,(0,Z.jsxs)(t.li,{children:[(0,Z.jsx)(t.strong,{children:`Marque`}),` de Web Awesome (`,(0,Z.jsx)(t.code,{children:`variant="brand"`}),`) : la couleur du logiciel, sarcelle par défaut. La framboise reste une
pointe : le focus.`]}),`
`,(0,Z.jsxs)(t.li,{children:[(0,Z.jsx)(t.strong,{children:`Succès`}),`, `,(0,Z.jsx)(t.strong,{children:`avertissement`}),`, `,(0,Z.jsx)(t.strong,{children:`danger`}),` : les couleurs de retour des jetons.`]}),`
`,(0,Z.jsxs)(t.li,{children:[(0,Z.jsx)(t.strong,{children:`Neutre`}),` : les gris des jetons.`]}),`
`]}),`
`,(0,Z.jsxs)(t.p,{children:[`Un logiciel d'une autre couleur redéclare sa marque, après le thème, avec ses jetons `,(0,Z.jsx)(t.code,{children:`color.role.*`}),` (bleu, indigo,
terracotta) :`]}),`
`,(0,Z.jsx)(t.pre,{children:(0,Z.jsx)(t.code,{className:`language-css`,children:`:root,
[data-theme] {
	--wa-color-brand-fill-quiet: var(--color-role-blue-surface);
	--wa-color-brand-fill-normal: var(--color-role-blue-surface);
	--wa-color-brand-fill-loud: var(--color-role-blue-fill);
	--wa-color-brand-border-quiet: var(--color-role-blue-border);
	--wa-color-brand-border-normal: var(--color-role-blue-border);
	--wa-color-brand-border-loud: var(--color-role-blue-border);
	--wa-color-brand-on-quiet: var(--color-role-blue-on-surface);
	--wa-color-brand-on-normal: var(--color-role-blue-on-surface);
	--wa-color-text-link: var(--color-role-blue-on-surface);
	--wa-form-control-activated-color: var(--color-role-blue-fill);
}
`})}),`
`,(0,Z.jsxs)(t.p,{children:[`Chaque paire texte/fond atteint 4,5:1, chaque bordure de contrôle et le focus 3:1, en clair et en sombre :
`,(0,Z.jsx)(t.code,{children:`pnpm check-theme`}),` le vérifie en CI, comme le lien de chaque `,(0,Z.jsx)(t.code,{children:`--wa-*`}),` de couleur, police, arrondi, ombre et focus vers
un jeton.`]})]})}function Se(e={}){let{wrapper:t}={...l(),...e.components};return t?(0,Z.jsx)(t,{...e,children:(0,Z.jsx)(xe,{...e})}):xe(e)}var Z,Q;function $(){return($=e((()=>{Z=ie(),ae(),se(),me(),pe(),K(),be(),Q=()=>(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,Z.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,Z.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,Z.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,Z.jsx)(`wa-switch`,{children:`Notifications`}),(0,Z.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,Z.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]})})))()}$();export{Q as Sample,Se as default};