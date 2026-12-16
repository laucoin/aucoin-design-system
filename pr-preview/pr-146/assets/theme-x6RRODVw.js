import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,l as i,o as a,t as o}from"./lit-C-yi4tJF.js";import{c as ee,l as te,o as ne}from"./chunk.NX2QTWKA-6ecqRz9c.js";import{o as re,s as ie}from"./blocks-C7QvNnGe.js";import{i as s,n as c,t as l}from"./chunk.I44XFDAB-55LtOtLy.js";import{a as ae,c as oe,f as u,i as d,m as f,p,r as m,t as se,u as h}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as g,r as ce}from"./react-8OPoRgPO.js";import{s as le}from"./chunk-242VQQM5-DW0Ul9wx.js";import{a as _,c as v,d as ue,i as y,l as b,n as de,o as fe,r as pe,s as me,t as he,u as ge}from"./button-Du29svsY.js";import{n as x,t as S}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as _e,o as C,t as ve}from"./chunk.GLCHG5AS-CLcz8NAS.js";import{i as w,n as ye,r as be,t as xe}from"./directive-DYJZnM59.js";import{n as T,t as E}from"./class-map-BAdROByN.js";import{r as D,t as O}from"./if-defined-BWhk_Lh8.js";var k;function A(){return(A=e((()=>{o(),k=n`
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
`})))()}var j;function M(){return(M=e((()=>{A(),v(),y(),de(),m(),f(),o(),d(),j=class extends se{constructor(){super(...arguments),this.variant=`brand`,this.size=`m`}handleSizeChange(){b(this.localName,this.size)}render(){return t`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}},j.css=[k,pe,_],p([h({reflect:!0})],j.prototype,`variant`,2),p([h({reflect:!0})],j.prototype,`appearance`,2),p([h({reflect:!0})],j.prototype,`size`,2),p([C(`size`)],j.prototype,`handleSizeChange`,1),j=p([u(`wa-callout`)],j)})))()}function N(){return(N=e((()=>{M(),A(),y(),de(),m()})))()}var P;function F(){return(F=e((()=>{P=class extends Event{constructor(){super(`wa-clear`,{bubbles:!0,cancelable:!1,composed:!0})}}})))()}function Se(e,t){let n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!n&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&Ce(t)})}function Ce(e){let t=null;if(`form`in e&&(t=e.form),!t&&`getForm`in e&&(t=e.getForm()),!t)return;let n=Array.from(t.elements),r=n.find(e=>e.type===`submit`);if(r){if(r.matches(`:disabled`))return;[`input`,`button`].includes(r.localName)?t.requestSubmit(r):r.click()}else n.filter(R).length===1&&t.requestSubmit(null)}var I,L,R;function z(){return(z=e((()=>{I=new Map([[`input`,!0],[`wa-input`,!0],[`wa-tag-input`,!0],[`wa-number-input`,!0],[`wa-otp-input`,!0],[`wa-slider`,!0]]),L=new Map([[`button`,!1],[`checkbox`,!1],[`color`,!1],[`date`,!1],[`datetime-local`,!1],[`email`,!0],[`file`,!1],[`hidden`,!1],[`image`,!1],[`month`,!1],[`number`,!0],[`password`,!0],[`radio`,!1],[`range`,!1],[`reset`,!0],[`search`,!0],[`submit`,!1],[`tel`,!0],[`text`,!0],[`time`,!1],[`url`,!0],[`week`,!1]]),R=e=>{let t=e?.localName;if(!t||!I.get(t))return!1;if(t!==`input`&&t!==`wa-input`)return!0;let n=e.type;return!!L.get(n)}})))()}var B;function V(){return(V=e((()=>{o(),B=n`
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
`})))()}var H;function U(){return(U=e((()=>{o(),H=n`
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
`})))()}var W;function we(){return(we=e((()=>{i(),be(),ne(),W=xe(class extends ye{constructor(e){if(super(e),e.type!==w.PROPERTY&&e.type!==w.ATTRIBUTE&&e.type!==w.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!te(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===a||t===r)return t;let n=e.element,i=e.name;if(e.type===w.PROPERTY){if(t===n[i])return a}else if(e.type===w.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(i))return a}else if(e.type===w.ATTRIBUTE&&n.getAttribute(i)===t+``)return a;return ee(e),t}})})))()}function G(){return(G=e((()=>{we()})))()}var K;function Te(){return(Te=e((()=>{F(),z(),V(),U(),ue(),x(),v(),me(),y(),c(),f(),o(),d(),E(),O(),G(),K=class extends S{constructor(){super(...arguments),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new fe(this,`hint`,`label`),this.localize=new l(this),this.title=``,this.type=`text`,this._value=null,this.defaultValue=this.getAttribute(`value`)||null,this.size=`m`,this.appearance=`outlined`,this.pill=!1,this.label=``,this.hint=``,this.withClear=!1,this.placeholder=``,this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,ge()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}updateFormValue(e){e==null?this.setValue(``,null):super.updateFormValue(e)}handleSizeChange(){b(this.localName,this.size)}handleChange(e){this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.updateComplete.then(()=>{this.dispatchEvent(new P),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(e){Se(e,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(e){super.updated(e),(e.has(`value`)||e.has(`defaultValue`)||e.has(`type`))&&(this.input&&[`number`,`date`,`time`,`datetime-local`].includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set(`blank`,!this.value),this.updateValidity()),e.size===1&&e.has(`validity`)||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){let e=this.hasSlotController.test(`label`,`withLabel`),n=this.hasSlotController.test(`hint`,`withHint`),r=this.label?!0:!!e,i=this.hint?!0:!!n,a=this.withClear&&!this.disabled&&!this.readonly,o=(!this.didSSR||this.hasUpdated)&&a&&(typeof this.value==`number`||this.value&&this.value.length>0);return t`
      <label
        part="form-control-label label"
        class=${T({label:!0,"has-label":r})}
        for="input"
        aria-hidden=${r?`false`:`true`}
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
          .value=${W(this.value??``)}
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

        ${o?t`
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
        ${this.passwordToggle&&!this.disabled?t`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                @click=${this.handlePasswordToggle}
              >
                ${this.passwordVisible?t`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `:t`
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
        class=${T({"has-slotted":i})}
        aria-hidden=${i?`false`:`true`}
        >${this.hint}</slot
      >
    `}},K.css=[_,H,B],K.shadowRootOptions={...S.shadowRootOptions,delegatesFocus:!0},p([ae(`input`)],K.prototype,`input`,2),p([h()],K.prototype,`title`,2),p([h({reflect:!0})],K.prototype,`type`,2),p([oe()],K.prototype,`value`,1),p([h({attribute:`value`,reflect:!0})],K.prototype,`defaultValue`,2),p([h({reflect:!0})],K.prototype,`size`,2),p([C(`size`)],K.prototype,`handleSizeChange`,1),p([h({reflect:!0})],K.prototype,`appearance`,2),p([h({type:Boolean,reflect:!0})],K.prototype,`pill`,2),p([h()],K.prototype,`label`,2),p([h({attribute:`hint`})],K.prototype,`hint`,2),p([h({attribute:`with-clear`,type:Boolean})],K.prototype,`withClear`,2),p([h()],K.prototype,`placeholder`,2),p([h({type:Boolean,reflect:!0})],K.prototype,`readonly`,2),p([h({attribute:`password-toggle`,type:Boolean})],K.prototype,`passwordToggle`,2),p([h({attribute:`password-visible`,type:Boolean})],K.prototype,`passwordVisible`,2),p([h({attribute:`without-spin-buttons`,type:Boolean,reflect:!0})],K.prototype,`withoutSpinButtons`,2),p([h({type:Boolean,reflect:!0})],K.prototype,`required`,2),p([h()],K.prototype,`pattern`,2),p([h({type:Number})],K.prototype,`minlength`,2),p([h({type:Number})],K.prototype,`maxlength`,2),p([h()],K.prototype,`min`,2),p([h()],K.prototype,`max`,2),p([h()],K.prototype,`step`,2),p([h()],K.prototype,`autocapitalize`,2),p([h({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`off`),toAttribute:e=>e?`on`:`off`}})],K.prototype,`autocorrect`,2),p([h()],K.prototype,`autocomplete`,2),p([h({type:Boolean})],K.prototype,`autofocus`,2),p([h()],K.prototype,`enterkeyhint`,2),p([h({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],K.prototype,`spellcheck`,2),p([h()],K.prototype,`inputmode`,2),p([h({attribute:`with-label`,type:Boolean})],K.prototype,`withLabel`,2),p([h({attribute:`with-hint`,type:Boolean})],K.prototype,`withHint`,2),p([C(`step`,{waitUntilFirstUpdate:!0})],K.prototype,`handleStepChange`,1),K=p([u(`wa-input`)],K),K.disableWarning?.(`change-in-update`)})))()}function Ee(){return(Ee=e((()=>{Te(),V(),U(),x(),y(),ve(),_e(),c(),s(),m()})))()}var De;function q(){return(q=e((()=>{o(),De=n`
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
`})))()}var J;function Y(){return(Y=e((()=>{q(),U(),ue(),x(),v(),me(),y(),c(),f(),o(),d(),E(),O(),G(),J=class extends S{constructor(){super(...arguments),this.hasSlotController=new fe(this,`hint`),this.localize=new l(this),this.title=``,this.name=null,this._value=this.getAttribute(`value`)??null,this.size=`m`,this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute(`checked`),this.required=!1,this.hint=``,this.withHint=!1}static get validators(){return[...super.validators,ge()]}get value(){return this._value??`on`}set value(e){this._value=e}handleSizeChange(){b(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()===`rtl`;if(e.key===`ArrowLeft`){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}if(e.key===`ArrowRight`){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has(`value`)||e.has(`checked`)||e.has(`defaultChecked`)||e.has(`disabled`))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.handleValueOrCheckedChange()}):(this.setValue(this.checked?this.value:null,this._value),this.updateValidity())}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set(`checked`,this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){this.checked?this.internals.setFormValue(e??`on`,t):this.internals.setFormValue(null,null)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test(`hint`,`withHint`),n=this.hint?!0:!!e,r=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,i=this.didSSR&&!this.hasUpdated?null:W(this.checked);return t`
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
    `}},J.shadowRootOptions={...S.shadowRootOptions,delegatesFocus:!0},J.css=[H,_,De],p([ae(`input[type="checkbox"]`)],J.prototype,`input`,2),p([h()],J.prototype,`title`,2),p([h({reflect:!0})],J.prototype,`name`,2),p([h({reflect:!0})],J.prototype,`value`,1),p([h({reflect:!0})],J.prototype,`size`,2),p([C(`size`)],J.prototype,`handleSizeChange`,1),p([h({type:Boolean})],J.prototype,`disabled`,2),p([h({type:Boolean,attribute:!1})],J.prototype,`checked`,1),p([h({type:Boolean,attribute:`checked`,reflect:!0})],J.prototype,`defaultChecked`,2),p([h({type:Boolean,reflect:!0})],J.prototype,`required`,2),p([h({attribute:`hint`})],J.prototype,`hint`,2),p([h({attribute:`with-hint`,type:Boolean})],J.prototype,`withHint`,2),p([C([`checked`,`defaultChecked`])],J.prototype,`handleStateChange`,1),p([C(`disabled`,{waitUntilFirstUpdate:!0})],J.prototype,`handleDisabledChange`,1),J=p([u(`wa-switch`)],J),J.disableWarning?.(`change-in-update`)})))()}function Oe(){return(Oe=e((()=>{Y(),q(),U(),x(),y(),c(),s(),m()})))()}function ke(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...g(),...e.components};return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(re,{title:`Documentation/Thème`}),`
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
ombre et focus vers un jeton.`]})]})}function Ae(e={}){let{wrapper:t}={...g(),...e.components};return t?(0,X.jsx)(t,{...e,children:(0,X.jsx)(ke,{...e})}):ke(e)}var X,Z,Q;function $(){return($=e((()=>{X=le(),ce(),ie(),he(),N(),Ee(),Oe(),Z=()=>(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,X.jsx)(`wa-button`,{variant:`neutral`,appearance:`outlined`,children:`Annuler`}),(0,X.jsx)(`wa-button`,{variant:`danger`,children:`Supprimer`}),(0,X.jsx)(`wa-input`,{label:`Nom`,placeholder:`Athéna`,hint:`Visible par l'équipe`}),(0,X.jsx)(`wa-switch`,{children:`Notifications`}),(0,X.jsx)(`wa-callout`,{variant:`success`,children:`Modifications enregistrées.`}),(0,X.jsx)(`wa-callout`,{variant:`warning`,children:`La session expire bientôt.`})]}),Q=()=>(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(`wa-button`,{variant:`brand`,children:`Enregistrer`}),(0,X.jsx)(`wa-button`,{variant:`brand`,appearance:`outlined`,children:`Modifier`}),(0,X.jsx)(`wa-switch`,{checked:!0,children:`Notifications`})]})})))()}$();export{Q as BrandSample,Z as Sample,Ae as default};