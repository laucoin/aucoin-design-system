import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-BrBZcjTR.js";import{c as i,h as a,t as o}from"./lit-C-yi4tJF.js";import{M as ee,b as te,j as ne,o as re,s as ie}from"./blocks-Cv6iKhzI.js";import{a as s,c as ae,f as c,i as l,m as u,p as d,r as f,t as oe,u as p}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as se,t as ce}from"./chunk.GLCHG5AS-CTAr1sZc.js";import{n as m}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{a as h,i as g,n as le,r as ue,t as de}from"./button-DPi3FyYe.js";import{n as _,t as v}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as y,n as b,r as x,t as S}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as C,t as w}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as T,t as E}from"./class-map-BKyJsXrQ.js";import{r as D,t as O}from"./if-defined-BWhk_Lh8.js";import{a as k,i as A,r as j,t as M}from"./live-FY5j9AWp.js";var N;function P(){return(P=e((()=>{o(),N=a`
  :host {
    display: flex;
    position: relative;
    align-items: stretch;
    border-radius: var(--wa-panel-border-radius);
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
    border-style: var(--wa-panel-border-style);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
    padding: 1em;
  }

  /* Appearance modifiers */
  :host([appearance~='plain']) {
    background-color: transparent;
    border-color: transparent;
  }

  :host([appearance~='outlined']) {
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance~='filled']) {
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: transparent;
  }

  :host([appearance~='filled-outlined']) {
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
  }

  :host([appearance~='accent']) {
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;

    [part~='icon'] {
      color: currentColor;
    }
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-on-quiet);
    font-size: 1.25em;
  }

  ::slotted([slot='icon']) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  [part~='message'] {
    flex: 1 1 auto;
    display: block;
    overflow: hidden;
  }
`})))()}var F;function I(){return(I=e((()=>{P(),x(),S(),le(),f(),u(),o(),l(),F=class extends oe{constructor(){super(...arguments),this.variant=`brand`,this.size=`m`}handleSizeChange(){y(this.localName,this.size)}render(){return i`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}},F.css=[N,ue,b],d([p({reflect:!0})],F.prototype,`variant`,2),d([p({reflect:!0})],F.prototype,`appearance`,2),d([p({reflect:!0})],F.prototype,`size`,2),d([m(`size`)],F.prototype,`handleSizeChange`,1),F=d([c(`wa-callout`)],F)})))()}function L(){return(L=e((()=>{I(),P(),S(),le(),f()})))()}var R;function z(){return(z=e((()=>{R=class extends Event{constructor(){super(`wa-clear`,{bubbles:!0,cancelable:!1,composed:!0})}}})))()}function fe(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&pe(t)})}function pe(e){let t=null;if(`form`in e&&(t=e.form),!t&&`getForm`in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),r=n.find(e=>e.type===`submit`);if(r){if(r.matches(`:disabled`))return;[`input`,`button`].includes(r.localName)?t.requestSubmit(r):r.click()}else n.filter(H).length===1&&t.requestSubmit(null)}var B,V,H;function U(){return(U=e((()=>{B=new Map([[`input`,!0],[`wa-input`,!0],[`wa-tag-input`,!0],[`wa-number-input`,!0],[`wa-otp-input`,!0],[`wa-slider`,!0]]),V=new Map([[`button`,!1],[`checkbox`,!1],[`color`,!1],[`date`,!1],[`datetime-local`,!1],[`email`,!0],[`file`,!1],[`hidden`,!1],[`image`,!1],[`month`,!1],[`number`,!0],[`password`,!0],[`radio`,!1],[`range`,!1],[`reset`,!0],[`search`,!0],[`submit`,!1],[`tel`,!0],[`text`,!0],[`time`,!1],[`url`,!0],[`week`,!1]]),H=e=>{let t=e?.localName;if(!t||!B.get(t))return!1;if(t!==`input`&&t!==`wa-input`)return!0;let n=e.type;return!!V.get(n)}})))()}var W;function G(){return(G=e((()=>{o(),W=a`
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
`})))()}var K;function me(){return(me=e((()=>{z(),U(),G(),k(),h(),_(),x(),C(),S(),n(),u(),o(),l(),E(),O(),M(),K=class extends v{constructor(){super(...arguments),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new w(this,`hint`,`label`),this.localize=new t(this),this.title=``,this.type=`text`,this._value=null,this.defaultValue=this.getAttribute(`value`)||null,this.size=`m`,this.appearance=`outlined`,this.pill=!1,this.label=``,this.hint=``,this.withClear=!1,this.placeholder=``,this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,g()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}updateFormValue(e){e==null?this.setValue(``,null):super.updateFormValue(e)}handleSizeChange(){y(this.localName,this.size)}handleChange(e){this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.updateComplete.then(()=>{this.dispatchEvent(new R),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(e){fe(e,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(e){super.updated(e),(e.has(`value`)||e.has(`defaultValue`)||e.has(`type`))&&(this.input&&[`number`,`date`,`time`,`datetime-local`].includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set(`blank`,!this.value),this.updateValidity()),e.size===1&&e.has(`validity`)||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){let e=this.hasSlotController.test(`label`,`withLabel`),t=this.hasSlotController.test(`hint`,`withHint`),n=this.label?!0:!!e,r=this.hint?!0:!!t,a=this.withClear&&!this.disabled&&!this.readonly,o=(!this.didSSR||this.hasUpdated)&&a&&(typeof this.value==`number`||this.value&&this.value.length>0);return i`
      <label
        part="form-control-label label"
        class=${T({label:!0,"has-label":n})}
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
          name=${D(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${D(this.placeholder)}
          minlength=${D(this.minlength)}
          maxlength=${D(this.maxlength)}
          min=${D(this.min)}
          max=${D(this.max)}
          step=${D(this.step)}
          .value=${j(this.value??``)}
          autocapitalize=${D(this.autocapitalize)}
          autocomplete=${D(this.autocomplete)}
          autocorrect=${this.autocorrect?`on`:`off`}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${D(this.pattern)}
          enterkeyhint=${D(this.enterkeyhint)}
          inputmode=${D(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        ${o?i`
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
        ${this.passwordToggle&&!this.disabled?i`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                @click=${this.handlePasswordToggle}
              >
                ${this.passwordVisible?i`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `:i`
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
        class=${T({"has-slotted":r})}
        aria-hidden=${r?`false`:`true`}
        >${this.hint}</slot
      >
    `}},K.css=[b,A,W],K.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},d([s(`input`)],K.prototype,`input`,2),d([p()],K.prototype,`title`,2),d([p({reflect:!0})],K.prototype,`type`,2),d([ae()],K.prototype,`value`,1),d([p({attribute:`value`,reflect:!0})],K.prototype,`defaultValue`,2),d([p({reflect:!0})],K.prototype,`size`,2),d([m(`size`)],K.prototype,`handleSizeChange`,1),d([p({reflect:!0})],K.prototype,`appearance`,2),d([p({type:Boolean,reflect:!0})],K.prototype,`pill`,2),d([p()],K.prototype,`label`,2),d([p({attribute:`hint`})],K.prototype,`hint`,2),d([p({attribute:`with-clear`,type:Boolean})],K.prototype,`withClear`,2),d([p()],K.prototype,`placeholder`,2),d([p({type:Boolean,reflect:!0})],K.prototype,`readonly`,2),d([p({attribute:`password-toggle`,type:Boolean})],K.prototype,`passwordToggle`,2),d([p({attribute:`password-visible`,type:Boolean})],K.prototype,`passwordVisible`,2),d([p({attribute:`without-spin-buttons`,type:Boolean,reflect:!0})],K.prototype,`withoutSpinButtons`,2),d([p({type:Boolean,reflect:!0})],K.prototype,`required`,2),d([p()],K.prototype,`pattern`,2),d([p({type:Number})],K.prototype,`minlength`,2),d([p({type:Number})],K.prototype,`maxlength`,2),d([p()],K.prototype,`min`,2),d([p()],K.prototype,`max`,2),d([p()],K.prototype,`step`,2),d([p()],K.prototype,`autocapitalize`,2),d([p({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`off`),toAttribute:e=>e?`on`:`off`}})],K.prototype,`autocorrect`,2),d([p()],K.prototype,`autocomplete`,2),d([p({type:Boolean})],K.prototype,`autofocus`,2),d([p()],K.prototype,`enterkeyhint`,2),d([p({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],K.prototype,`spellcheck`,2),d([p()],K.prototype,`inputmode`,2),d([p({attribute:`with-label`,type:Boolean})],K.prototype,`withLabel`,2),d([p({attribute:`with-hint`,type:Boolean})],K.prototype,`withHint`,2),d([m(`step`,{waitUntilFirstUpdate:!0})],K.prototype,`handleStepChange`,1),K=d([c(`wa-input`)],K),K.disableWarning?.(`change-in-update`)})))()}function he(){return(he=e((()=>{me(),G(),k(),_(),S(),ce(),se(),n(),r(),f()})))()}var ge;function q(){return(q=e((()=>{o(),ge=a`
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
`})))()}var J;function _e(){return(_e=e((()=>{q(),k(),h(),_(),x(),C(),S(),n(),u(),o(),l(),E(),O(),M(),J=class extends v{constructor(){super(...arguments),this.hasSlotController=new w(this,`hint`),this.localize=new t(this),this.title=``,this.name=null,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``,this.withHint=!1}static get validators(){return[...super.validators,g()]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){y(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()===`rtl`;if(e.key===`ArrowLeft`){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}if(e.key===`ArrowRight`){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set(`checked`,this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){this.checked?this.internals.setFormValue(e??`on`,t):this.internals.setFormValue(null,null)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test(`hint`,`withHint`),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,r=this.didSSR&&!this.hasUpdated?null:j(this.checked);return i`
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
          .checked=${D(r)}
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
        class=${T({"has-slotted":t})}
        aria-hidden=${t?`false`:`true`}
        >${this.hint}</slot
      >
    `}},J.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},J.css=[A,b,ge],d([s(`input[type="checkbox"]`)],J.prototype,`input`,2),d([p()],J.prototype,`title`,2),d([p({reflect:!0})],J.prototype,`name`,2),d([p({reflect:!0})],J.prototype,`value`,1),d([p({reflect:!0})],J.prototype,`size`,2),d([m(`size`)],J.prototype,`handleSizeChange`,1),d([p({type:Boolean})],J.prototype,`disabled`,2),d([p({type:Boolean,attribute:!1})],J.prototype,`checked`,1),d([p({type:Boolean,attribute:`checked`,reflect:!0})],J.prototype,`defaultChecked`,2),d([p({type:Boolean,reflect:!0})],J.prototype,`required`,2),d([p({attribute:`hint`})],J.prototype,`hint`,2),d([p({attribute:`with-hint`,type:Boolean})],J.prototype,`withHint`,2),d([m([`checked`,`defaultChecked`])],J.prototype,`handleStateChange`,1),d([m(`disabled`,{waitUntilFirstUpdate:!0})],J.prototype,`handleDisabledChange`,1),J=d([c(`wa-switch`)],J),J.disableWarning?.(`change-in-update`)})))()}function Y(){return(Y=e((()=>{_e(),q(),k(),_(),S(),n(),r(),f()})))()}function ve(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...ee(),...e.components};return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(re,{title:`Documentation/Thème`}),`
`,`
`,`
`,(0,X.jsx)(t.h1,{id:`thème`,children:`Thème`}),`
`,(0,X.jsxs)(t.p,{children:[`Le thème donne à chaque élément Web Awesome, donc à chaque `,(0,X.jsx)(t.code,{children:`ads-*`}),`, l'apparence d'Aucoin, en clair et en sombre. Il est
en CSS pur : une page sans aucun composant, comme le thème Keycloak d'Aucoin, peut le charger seul.`]}),`
`,(0,X.jsx)(t.h2,{id:`charger-le-thème`,children:`Charger le thème`}),`
`,(0,X.jsx)(t.p,{children:`Dans cet ordre, une fois pour toute l'application :`}),`
`,(0,X.jsx)(t.pre,{children:(0,X.jsx)(t.code,{className:`language-js`,children:`import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/fonts/fonts.css";
import "@laucoin/aucoin-design-system/theme/theme.css";
import "@laucoin/aucoin-design-system/theme/light.css";
import "@laucoin/aucoin-design-system/theme/dark.css";
`})}),`
`,(0,X.jsxs)(t.p,{children:[(0,X.jsx)(t.code,{children:`webawesome.css`}),` apporte les valeurs que les jetons n'ont pas et les styles natifs de Web Awesome (boutons, champs) ;
`,(0,X.jsx)(t.code,{children:`themes/default.css`}),` suffit quand seuls les éléments sont utilisés. Les polices viennent des jetons, sans CDN. Les
chemins `,(0,X.jsx)(t.code,{children:`@laucoin/aucoin-design-system/theme/…`}),` arrivent avec le point d'entrée du package (#16).`]}),`
`,(0,X.jsx)(t.h2,{id:`clair-et-sombre`,children:`Clair et sombre`}),`
`,(0,X.jsxs)(t.p,{children:[`Le sombre s'applique avec `,(0,X.jsx)(t.code,{children:`data-theme="dark"`}),`, sur `,(0,X.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur : ce qui est dedans prend
les couleurs sombres, le reste de la page garde les siennes.`]}),`
`,(0,X.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,children:(0,X.jsx)(Z,{})}),`
`,(0,X.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-theme":`dark`,children:(0,X.jsx)(Z,{})}),`
`,(0,X.jsx)(t.h2,{id:`couleurs`,children:`Couleurs`}),`
`,(0,X.jsxs)(t.ul,{children:[`
`,(0,X.jsxs)(t.li,{children:[(0,X.jsx)(t.strong,{children:`Marque`}),` de Web Awesome (`,(0,X.jsx)(t.code,{children:`variant="brand"`}),`) : la couleur du logiciel, choisie ci-dessous. La framboise reste une
pointe : le focus.`]}),`
`,(0,X.jsxs)(t.li,{children:[(0,X.jsx)(t.strong,{children:`Succès`}),`, `,(0,X.jsx)(t.strong,{children:`avertissement`}),`, `,(0,X.jsx)(t.strong,{children:`danger`}),` : les couleurs de retour des jetons, identiques pour tous les logiciels.`]}),`
`,(0,X.jsxs)(t.li,{children:[(0,X.jsx)(t.strong,{children:`Neutre`}),` : les gris des jetons.`]}),`
`]}),`
`,(0,X.jsx)(t.h2,{id:`couleur-du-logiciel`,children:`Couleur du logiciel`}),`
`,(0,X.jsxs)(t.p,{children:[(0,X.jsx)(t.code,{children:`data-brand`}),`, sur `,(0,X.jsx)(t.code,{children:`<html>`}),` ou sur n'importe quel conteneur, donne sa couleur au logiciel : boutons de marque, liens et
champs actifs. Elle se choisit parmi celles des jetons, jamais une couleur libre, et se combine avec `,(0,X.jsx)(t.code,{children:`data-theme`}),`.`]}),`
`,(0,X.jsx)(t.pre,{children:(0,X.jsx)(t.code,{className:`language-html`,children:`<html lang="fr" data-brand="blue" data-theme="dark"></html>
`})}),`
`,(0,X.jsxs)(t.ul,{children:[`
`,(0,X.jsxs)(t.li,{children:[(0,X.jsx)(t.code,{children:`teal`}),` : sarcelle, Aucoin Travaux`]}),`
`,(0,X.jsxs)(t.li,{children:[(0,X.jsx)(t.code,{children:`blue`}),` : bleu, Aucoin Pro`]}),`
`,(0,X.jsxs)(t.li,{children:[(0,X.jsx)(t.code,{children:`indigo`}),` : indigo, Aucoin Scénarios`]}),`
`,(0,X.jsxs)(t.li,{children:[(0,X.jsx)(t.code,{children:`terracotta`}),` : terre cuite, Aucoin Gestion`]}),`
`]}),`
`,(0,X.jsxs)(t.p,{children:[`Sans `,(0,X.jsx)(t.code,{children:`data-brand`}),`, ou avec une valeur inconnue, la couleur est la sarcelle. Un navigateur sans `,(0,X.jsx)(t.code,{children:`@scope`}),` (Firefox avant
la version 146) reste aussi en sarcelle.`]}),`
`,(0,X.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`blue`,children:(0,X.jsx)(Q,{})}),`
`,(0,X.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`indigo`,children:(0,X.jsx)(Q,{})}),`
`,(0,X.jsx)(`div`,{className:`sb-unstyled docs-example theme-example`,"data-brand":`terracotta`,children:(0,X.jsx)(Q,{})}),`
`,(0,X.jsxs)(t.p,{children:[`Chaque paire texte/fond atteint 4,5:1, chaque bordure de contrôle et le focus 3:1, pour chaque couleur de logiciel, en
clair et en sombre : `,(0,X.jsx)(t.code,{children:`pnpm check-theme`}),` le vérifie en CI, comme le lien de chaque `,(0,X.jsx)(t.code,{children:`--wa-*`}),` de couleur, police, arrondi,
ombre et focus vers un jeton.`]})]})}function ye(e={}){let{wrapper:t}={...ee(),...e.components};return t?(0,X.jsx)(t,{...e,children:(0,X.jsx)(ve,{...e})}):ve(e)}var X,Z,Q;function $(){return($=e((()=>{X=te(),ne(),ie(),de(),L(),he(),Y(),Z=()=>(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,X.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,X.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,X.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,X.jsx)(`wa-switch`,{children:`Notifications`}),(0,X.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,X.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]}),Q=()=>(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,X.jsx)(`wa-button`,{variant:`brand`,appearance:`outlined`,children:`Modifier`}),(0,X.jsx)(`wa-switch`,{checked:!0,children:`Notifications`})]})})))()}$();export{Q as BrandSample,Z as Sample,ye as default};