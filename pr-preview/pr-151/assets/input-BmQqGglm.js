import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-BWG39t4p.js";import{c as i,h as a,t as o}from"./lit-C-yi4tJF.js";import{f as s,g as c,h as l,i as u,m as d,r as f,s as p,u as m}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{r as h,t as g}from"./if-defined-BWhk_Lh8.js";import{n as _}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{i as v,t as y}from"./chunk.GLCHG5AS-D8DwJ8dF.js";import{n as b,t as x}from"./chunk.R7QX4M6R-Dai-OGUT.js";import{n as S,t as C}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{i as w,n as T,r as E,t as D}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as O,t as k}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as A,t as j}from"./class-map-BAdROByN.js";import{n as M,t as N}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as P,t as F}from"./live-CYR2BmkV.js";import{n as I,t as L}from"./chunk.JTOY5KP3-BOiEcCHK.js";import{n as R,t as z}from"./chunk.MHRYUHI3-CiYD5a0B.js";var B;function V(){return(V=e((()=>{o(),B=a`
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
`})))()}var H;function U(){return(U=e((()=>{I(),z(),V(),M(),b(),S(),E(),O(),D(),n(),c(),o(),u(),j(),g(),F(),H=class extends C{constructor(){super(...arguments),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new k(this,`hint`,`label`),this.localize=new t(this),this.title=``,this.type=`text`,this._value=null,this.defaultValue=this.getAttribute(`value`)||null,this.size=`m`,this.appearance=`outlined`,this.pill=!1,this.label=``,this.hint=``,this.withClear=!1,this.placeholder=``,this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,x()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}updateFormValue(e){e==null?this.setValue(``,null):super.updateFormValue(e)}handleSizeChange(){w(this.localName,this.size)}handleChange(e){this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.updateComplete.then(()=>{this.dispatchEvent(new L),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(e){R(e,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(e){super.updated(e),(e.has(`value`)||e.has(`defaultValue`)||e.has(`type`))&&(this.input&&[`number`,`date`,`time`,`datetime-local`].includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set(`blank`,!this.value),this.updateValidity()),e.size===1&&e.has(`validity`)||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){let e=this.hasSlotController.test(`label`,`withLabel`),t=this.hasSlotController.test(`hint`,`withHint`),n=this.label?!0:!!e,r=this.hint?!0:!!t,a=this.withClear&&!this.disabled&&!this.readonly,o=(!this.didSSR||this.hasUpdated)&&a&&(typeof this.value==`number`||this.value&&this.value.length>0);return i`
      <label
        part="form-control-label label"
        class=${A({label:!0,"has-label":n})}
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
          name=${h(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${h(this.placeholder)}
          minlength=${h(this.minlength)}
          maxlength=${h(this.maxlength)}
          min=${h(this.min)}
          max=${h(this.max)}
          step=${h(this.step)}
          .value=${P(this.value??``)}
          autocapitalize=${h(this.autocapitalize)}
          autocomplete=${h(this.autocomplete)}
          autocorrect=${this.autocorrect?`on`:`off`}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${h(this.pattern)}
          enterkeyhint=${h(this.enterkeyhint)}
          inputmode=${h(this.inputmode)}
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
        class=${A({"has-slotted":r})}
        aria-hidden=${r?`false`:`true`}
        >${this.hint}</slot
      >
    `}},H.css=[T,N,B],H.shadowRootOptions={...C.shadowRootOptions,delegatesFocus:!0},l([p(`input`)],H.prototype,`input`,2),l([s()],H.prototype,`title`,2),l([s({reflect:!0})],H.prototype,`type`,2),l([m()],H.prototype,`value`,1),l([s({attribute:`value`,reflect:!0})],H.prototype,`defaultValue`,2),l([s({reflect:!0})],H.prototype,`size`,2),l([_(`size`)],H.prototype,`handleSizeChange`,1),l([s({reflect:!0})],H.prototype,`appearance`,2),l([s({type:Boolean,reflect:!0})],H.prototype,`pill`,2),l([s()],H.prototype,`label`,2),l([s({attribute:`hint`})],H.prototype,`hint`,2),l([s({attribute:`with-clear`,type:Boolean})],H.prototype,`withClear`,2),l([s()],H.prototype,`placeholder`,2),l([s({type:Boolean,reflect:!0})],H.prototype,`readonly`,2),l([s({attribute:`password-toggle`,type:Boolean})],H.prototype,`passwordToggle`,2),l([s({attribute:`password-visible`,type:Boolean})],H.prototype,`passwordVisible`,2),l([s({attribute:`without-spin-buttons`,type:Boolean,reflect:!0})],H.prototype,`withoutSpinButtons`,2),l([s({type:Boolean,reflect:!0})],H.prototype,`required`,2),l([s()],H.prototype,`pattern`,2),l([s({type:Number})],H.prototype,`minlength`,2),l([s({type:Number})],H.prototype,`maxlength`,2),l([s()],H.prototype,`min`,2),l([s()],H.prototype,`max`,2),l([s()],H.prototype,`step`,2),l([s()],H.prototype,`autocapitalize`,2),l([s({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`off`),toAttribute:e=>e?`on`:`off`}})],H.prototype,`autocorrect`,2),l([s()],H.prototype,`autocomplete`,2),l([s({type:Boolean})],H.prototype,`autofocus`,2),l([s()],H.prototype,`enterkeyhint`,2),l([s({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],H.prototype,`spellcheck`,2),l([s()],H.prototype,`inputmode`,2),l([s({attribute:`with-label`,type:Boolean})],H.prototype,`withLabel`,2),l([s({attribute:`with-hint`,type:Boolean})],H.prototype,`withHint`,2),l([_(`step`,{waitUntilFirstUpdate:!0})],H.prototype,`handleStepChange`,1),H=l([d(`wa-input`)],H),H.disableWarning?.(`change-in-update`)})))()}function W(){return(W=e((()=>{U(),V(),M(),S(),D(),y(),v(),n(),r(),f()})))()}export{H as n,U as r,W as t};