import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,H as n,W as r,c as i,l as a,u as ee}from"./iframe-C8sT8OQM.js";import{c as o,h as s,i as te,l as ne,o as c,t as l}from"./lit-C-yi4tJF.js";import{M as u,b as re,j as ie,o as ae,s as oe}from"./blocks-CSMUzUvI.js";import{a as se,c as ce,f as d,i as f,m as p,p as m,r as h,t as le,u as g}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as _,o as ue,t as de}from"./chunk.GLCHG5AS-ijTTUVkV.js";import{a as v,c as y,i as b,l as fe,n as x,o as S,r as C,s as w,t as pe}from"./button-Bjgb8NqA.js";import{n as T,t as E}from"./chunk.QZIJJDLY-DPqT2etc.js";import{n as me,t as D}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{a as he,i as ge,n as O,o as _e,s as k,t as A}from"./class-map-BKyJsXrQ.js";import{r as j,t as M}from"./if-defined-BWhk_Lh8.js";var N;function P(){return(P=e((()=>{l(),N=s`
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
`})))()}var F;function I(){return(I=e((()=>{P(),S(),x(),D(),h(),p(),l(),f(),F=class extends le{constructor(){super(...arguments),this.variant=`brand`,this.size=`m`}handleSizeChange(){w(this.localName,this.size)}render(){return o`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}},F.css=[N,me,C],m([g({reflect:!0})],F.prototype,`variant`,2),m([g({reflect:!0})],F.prototype,`appearance`,2),m([g({reflect:!0})],F.prototype,`size`,2),m([_(`size`)],F.prototype,`handleSizeChange`,1),F=m([d(`wa-callout`)],F)})))()}function L(){return(L=e((()=>{I(),P(),x(),D(),h()})))()}var R;function z(){return(z=e((()=>{R=class extends Event{constructor(){super(`wa-clear`,{bubbles:!0,cancelable:!1,composed:!0})}}})))()}function ve(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&ye(t)})}function ye(e){let t=null;if(`form`in e&&(t=e.form),!t&&`getForm`in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),r=n.find(e=>e.type===`submit`);if(r){if(r.matches(`:disabled`))return;[`input`,`button`].includes(r.localName)?t.requestSubmit(r):r.click()}else n.filter(be).length===1&&t.requestSubmit(null)}var B,V,be;function xe(){return(xe=e((()=>{B=new Map([[`input`,!0],[`wa-input`,!0],[`wa-tag-input`,!0],[`wa-number-input`,!0],[`wa-otp-input`,!0],[`wa-slider`,!0]]),V=new Map([[`button`,!1],[`checkbox`,!1],[`color`,!1],[`date`,!1],[`datetime-local`,!1],[`email`,!0],[`file`,!1],[`hidden`,!1],[`image`,!1],[`month`,!1],[`number`,!0],[`password`,!0],[`radio`,!1],[`range`,!1],[`reset`,!0],[`search`,!0],[`submit`,!1],[`tel`,!0],[`text`,!0],[`time`,!1],[`url`,!0],[`week`,!1]]),be=e=>{let t=e?.localName;if(!t||!B.get(t))return!1;if(t!==`input`&&t!==`wa-input`)return!0;let n=e.type;return!!V.get(n)}})))()}var Se;function H(){return(H=e((()=>{l(),Se=s`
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
`})))()}var U;function W(){return(W=e((()=>{l(),U=s`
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
`})))()}var G;function Ce(){return(Ce=e((()=>{ne(),_e(),n(),G=ge(class extends he{constructor(e){if(super(e),e.type!==k.PROPERTY&&e.type!==k.ATTRIBUTE&&e.type!==k.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!t(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===c||t===te)return t;let n=e.element,i=e.name;if(e.type===k.PROPERTY){if(t===n[i])return c}else if(e.type===k.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(i))return c}else if(e.type===k.ATTRIBUTE&&n.getAttribute(i)===t+``)return c;return r(e),t}})})))()}function K(){return(K=e((()=>{Ce()})))()}var q;function we(){return(we=e((()=>{z(),xe(),H(),W(),fe(),T(),S(),v(),x(),a(),p(),l(),f(),A(),M(),K(),q=class extends E{constructor(){super(...arguments),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new b(this,`hint`,`label`),this.localize=new i(this),this.title=``,this.type=`text`,this._value=null,this.defaultValue=this.getAttribute(`value`)||null,this.size=`m`,this.appearance=`outlined`,this.pill=!1,this.label=``,this.hint=``,this.withClear=!1,this.placeholder=``,this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,y()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}updateFormValue(e){e==null?this.setValue(``,null):super.updateFormValue(e)}handleSizeChange(){w(this.localName,this.size)}handleChange(e){this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.updateComplete.then(()=>{this.dispatchEvent(new R),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(e){ve(e,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(e){super.updated(e),(e.has(`value`)||e.has(`defaultValue`)||e.has(`type`))&&(this.input&&[`number`,`date`,`time`,`datetime-local`].includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set(`blank`,!this.value),this.updateValidity()),e.size===1&&e.has(`validity`)||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){let e=this.hasSlotController.test(`label`,`withLabel`),t=this.hasSlotController.test(`hint`,`withHint`),n=this.label?!0:!!e,r=this.hint?!0:!!t,i=this.withClear&&!this.disabled&&!this.readonly,a=(!this.didSSR||this.hasUpdated)&&i&&(typeof this.value==`number`||this.value&&this.value.length>0);return o`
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
          name=${j(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${j(this.placeholder)}
          minlength=${j(this.minlength)}
          maxlength=${j(this.maxlength)}
          min=${j(this.min)}
          max=${j(this.max)}
          step=${j(this.step)}
          .value=${G(this.value??``)}
          autocapitalize=${j(this.autocapitalize)}
          autocomplete=${j(this.autocomplete)}
          autocorrect=${this.autocorrect?`on`:`off`}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${j(this.pattern)}
          enterkeyhint=${j(this.enterkeyhint)}
          inputmode=${j(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        ${a?o`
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
        ${this.passwordToggle&&!this.disabled?o`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                @click=${this.handlePasswordToggle}
              >
                ${this.passwordVisible?o`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `:o`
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
    `}},q.css=[C,U,Se],q.shadowRootOptions={...E.shadowRootOptions,delegatesFocus:!0},m([se(`input`)],q.prototype,`input`,2),m([g()],q.prototype,`title`,2),m([g({reflect:!0})],q.prototype,`type`,2),m([ce()],q.prototype,`value`,1),m([g({attribute:`value`,reflect:!0})],q.prototype,`defaultValue`,2),m([g({reflect:!0})],q.prototype,`size`,2),m([_(`size`)],q.prototype,`handleSizeChange`,1),m([g({reflect:!0})],q.prototype,`appearance`,2),m([g({type:Boolean,reflect:!0})],q.prototype,`pill`,2),m([g()],q.prototype,`label`,2),m([g({attribute:`hint`})],q.prototype,`hint`,2),m([g({attribute:`with-clear`,type:Boolean})],q.prototype,`withClear`,2),m([g()],q.prototype,`placeholder`,2),m([g({type:Boolean,reflect:!0})],q.prototype,`readonly`,2),m([g({attribute:`password-toggle`,type:Boolean})],q.prototype,`passwordToggle`,2),m([g({attribute:`password-visible`,type:Boolean})],q.prototype,`passwordVisible`,2),m([g({attribute:`without-spin-buttons`,type:Boolean,reflect:!0})],q.prototype,`withoutSpinButtons`,2),m([g({type:Boolean,reflect:!0})],q.prototype,`required`,2),m([g()],q.prototype,`pattern`,2),m([g({type:Number})],q.prototype,`minlength`,2),m([g({type:Number})],q.prototype,`maxlength`,2),m([g()],q.prototype,`min`,2),m([g()],q.prototype,`max`,2),m([g()],q.prototype,`step`,2),m([g()],q.prototype,`autocapitalize`,2),m([g({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`off`),toAttribute:e=>e?`on`:`off`}})],q.prototype,`autocorrect`,2),m([g()],q.prototype,`autocomplete`,2),m([g({type:Boolean})],q.prototype,`autofocus`,2),m([g()],q.prototype,`enterkeyhint`,2),m([g({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],q.prototype,`spellcheck`,2),m([g()],q.prototype,`inputmode`,2),m([g({attribute:`with-label`,type:Boolean})],q.prototype,`withLabel`,2),m([g({attribute:`with-hint`,type:Boolean})],q.prototype,`withHint`,2),m([_(`step`,{waitUntilFirstUpdate:!0})],q.prototype,`handleStepChange`,1),q=m([d(`wa-input`)],q),q.disableWarning?.(`change-in-update`)})))()}function Te(){return(Te=e((()=>{we(),H(),W(),T(),x(),de(),ue(),a(),ee(),h()})))()}var Ee;function J(){return(J=e((()=>{l(),Ee=s`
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
`})))()}var Y;function De(){return(De=e((()=>{J(),W(),fe(),T(),S(),v(),x(),a(),p(),l(),f(),A(),M(),K(),Y=class extends E{constructor(){super(...arguments),this.hasSlotController=new b(this,`hint`),this.localize=new i(this),this.title=``,this.name=null,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``,this.withHint=!1}static get validators(){return[...super.validators,y()]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){w(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()===`rtl`;if(e.key===`ArrowLeft`){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}if(e.key===`ArrowRight`){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set(`checked`,this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){this.checked?this.internals.setFormValue(e??`on`,t):this.internals.setFormValue(null,null)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test(`hint`,`withHint`),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,r=this.didSSR&&!this.hasUpdated?null:G(this.checked);return o`
      <label
        part="base switch"
        class=${O({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${j(this.name)}
          value=${j(this.value)}
          .checked=${j(r)}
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
    `}},Y.shadowRootOptions={...E.shadowRootOptions,delegatesFocus:!0},Y.css=[U,C,Ee],m([se(`input[type="checkbox"]`)],Y.prototype,`input`,2),m([g()],Y.prototype,`title`,2),m([g({reflect:!0})],Y.prototype,`name`,2),m([g({reflect:!0})],Y.prototype,`value`,1),m([g({reflect:!0})],Y.prototype,`size`,2),m([_(`size`)],Y.prototype,`handleSizeChange`,1),m([g({type:Boolean})],Y.prototype,`disabled`,2),m([g({type:Boolean,attribute:!1})],Y.prototype,`checked`,1),m([g({type:Boolean,attribute:`checked`,reflect:!0})],Y.prototype,`defaultChecked`,2),m([g({type:Boolean,reflect:!0})],Y.prototype,`required`,2),m([g({attribute:`hint`})],Y.prototype,`hint`,2),m([g({attribute:`with-hint`,type:Boolean})],Y.prototype,`withHint`,2),m([_([`checked`,`defaultChecked`])],Y.prototype,`handleStateChange`,1),m([_(`disabled`,{waitUntilFirstUpdate:!0})],Y.prototype,`handleDisabledChange`,1),Y=m([d(`wa-switch`)],Y),Y.disableWarning?.(`change-in-update`)})))()}function Oe(){return(Oe=e((()=>{De(),J(),W(),T(),x(),a(),ee(),h()})))()}function ke(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...u(),...e.components};return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ae,{title:`Documentation/Thème`}),`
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
ombre et focus vers un jeton.`]})]})}function Ae(e={}){let{wrapper:t}={...u(),...e.components};return t?(0,X.jsx)(t,{...e,children:(0,X.jsx)(ke,{...e})}):ke(e)}var X,Z,Q;function $(){return($=e((()=>{X=re(),ie(),oe(),pe(),L(),Te(),Oe(),Z=()=>(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,X.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,X.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,X.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,X.jsx)(`wa-switch`,{children:`Notifications`}),(0,X.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,X.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]}),Q=()=>(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,X.jsx)(`wa-button`,{variant:`brand`,appearance:`outlined`,children:`Modifier`}),(0,X.jsx)(`wa-switch`,{checked:!0,children:`Notifications`})]})})))()}$();export{Q as BrandSample,Z as Sample,Ae as default};