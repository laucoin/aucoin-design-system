import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{i as a,n as o,t as ee}from"./chunk.I44XFDAB-55LtOtLy.js";import{a as s,c,f as l,i as te,m as u,p as d,r as ne,u as f}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as p,t as m}from"./chunk.GLCHG5AS-admwikUh.js";import{n as h}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as re,t as g}from"./chunk.R7QX4M6R-Dai-OGUT.js";import{n as _,t as v}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as y,n as b,r as x,t as S}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as ie,t as ae}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as C,t as oe}from"./class-map-BAdROByN.js";import{r as w,t as se}from"./if-defined-BWhk_Lh8.js";import{n as T,t as E}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as D,t as O}from"./live-BSuIG7Jm.js";import{a as k,i as A,n as j,r as M,t as N}from"./form-field-BlFm_Dj2.js";import{n as P}from"./default-options-CATmW9KE.js";import{r as F,t as I}from"./chunk.MHRYUHI3-tFwGKIoh.js";var L;function R(){return(R=e((()=>{i(),L=n`
  :host(:focus) {
    outline: none;
  }

  .number-field {
    display: flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    height: var(--wa-form-control-height);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    cursor: text;
    color: var(--wa-form-control-value-color);
    font-size: inherit;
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
    padding: 0;
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    &:focus-within {
      outline-color: var(--wa-color-focus);
    }

    /* Style disabled inputs */
    &:has(input:disabled) {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) {
    .number-field {
      background-color: var(--wa-form-control-background-color);
      border-color: var(--wa-form-control-border-color);
    }

    .stepper {
      color: var(--wa-color-neutral-on-quiet);

      @media (hover: hover) {
        &:hover:not(:disabled) {
          color: var(--wa-color-neutral-on-quiet);
          background-color: var(--wa-color-neutral-fill-quiet);
        }
      }

      &:active:not(:disabled) {
        color: color-mix(in oklab, var(--wa-color-neutral-on-quiet), var(--wa-color-mix-active));
        background-color: color-mix(in oklab, var(--wa-color-neutral-fill-quiet), var(--wa-color-mix-active));
      }
    }
  }

  :host([appearance='filled']) {
    .number-field {
      background-color: var(--wa-color-neutral-fill-quiet);
      border-color: var(--wa-color-neutral-fill-quiet);
    }

    .stepper {
      color: var(--wa-color-neutral-on-quiet);

      @media (hover: hover) {
        &:hover:not(:disabled) {
          color: var(--wa-color-neutral-on-normal);
          background-color: var(--wa-color-neutral-fill-normal);
        }
      }

      &:active:not(:disabled) {
        color: color-mix(in oklab, var(--wa-color-neutral-on-normal), var(--wa-color-mix-active));
        background-color: color-mix(in oklab, var(--wa-color-neutral-fill-normal), var(--wa-color-mix-active));
      }
    }
  }

  :host([appearance='filled-outlined']) {
    .number-field {
      background-color: var(--wa-color-neutral-fill-quiet);
      border-color: var(--wa-form-control-border-color);
    }

    .stepper {
      color: var(--wa-color-neutral-on-quiet);

      @media (hover: hover) {
        &:hover:not(:disabled) {
          color: var(--wa-color-neutral-on-normal);
          background-color: var(--wa-color-neutral-fill-normal);
        }
      }

      &:active:not(:disabled) {
        color: color-mix(in oklab, var(--wa-color-neutral-on-normal), var(--wa-color-mix-active));
        background-color: color-mix(in oklab, var(--wa-color-neutral-fill-normal), var(--wa-color-mix-active));
      }
    }
  }

  :host([pill]) {
    .number-field,
    .stepper {
      border-radius: var(--wa-border-radius-pill);
    }
  }

  .number-field {
    /* Show autofill styles over the entire number field, not just the native <input> */
    &:has(:autofill),
    &:has(:-webkit-autofill) {
      background-color: var(--wa-color-brand-fill-quiet) !important;
    }

    input {
      flex: auto;
      height: 100%;
      width: auto;
      min-width: 0;
      margin: 0;
      padding: 0 var(--wa-form-control-padding-inline);
      outline: none;
      box-shadow: none;
      border: none;
      background-color: transparent;
      font: inherit;
      transition: inherit;
      cursor: inherit;
      -webkit-appearance: none;

      /* Center-align and use tabular numbers for better alignment */
      text-align: center;
      font-variant-numeric: tabular-nums;

      /* Hide the number spinners in Firefox */
      -moz-appearance: textfield;

      /* Hide the number spinners in Chrome/Safari */
      &::-webkit-outer-spin-button,
      &::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
        display: none;
      }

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

    &:focus {
      outline: none;
    }
  }

  .start,
  .end {
    display: inline-flex;
    flex: 1;
    align-items: center;
    cursor: default;

    &::slotted(wa-icon) {
      color: var(--wa-color-neutral-on-quiet);
    }
  }

  .start {
    justify-content: start;
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .end {
    justify-content: end;
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  /*
   * Steppers - horizontal layout with minus on start, plus on end
   */

  .stepper {
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1 / 1;
    height: calc(100% - var(--wa-form-control-border-width) * 2);
    flex: 0 0 auto;
    border: none;
    border-radius: calc(var(--wa-form-control-border-radius) - var(--wa-form-control-border-width) * 2);
    background: transparent;
    cursor: pointer;
    margin: var(--wa-form-control-border-width);
    padding: 0;
    font-size: inherit;
    transition-property: background-color, color;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &:focus {
      outline: none;
    }
  }

  :host([without-steppers]) .stepper {
    display: none;
  }
`})))()}var z;function B(){return(B=e((()=>{R(),I(),T(),re(),_(),x(),ie(),S(),o(),u(),i(),te(),oe(),se(),O(),z=class extends v{constructor(){super(...arguments),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new ae(this,`hint`,`label`),this.localize=new ee(this),this.title=``,this._value=null,this.defaultValue=this.getAttribute(`value`)||null,this.size=`m`,this.appearance=`outlined`,this.pill=!1,this.label=``,this.hint=``,this.placeholder=``,this.readonly=!1,this.required=!1,this.step=1,this.withoutSteppers=!1,this.inputmode=`numeric`,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,g()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}handleSizeChange(){y(this.localName,this.size)}updateFormValue(e){e==null?this.setValue(``,null):super.updateFormValue(e)}get isAtMin(){if(this.min===void 0)return!1;let e=parseFloat(this.value||``);return!isNaN(e)&&e<=this.min}get isAtMax(){if(this.max===void 0)return!1;let e=parseFloat(this.value||``);return!isNaN(e)&&e>=this.max}handleChange(e){this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleInput(){this.value=this.input.value}handleKeyDown(e){F(e,this),(e.key===`ArrowUp`||e.key===`ArrowDown`)&&requestAnimationFrame(()=>{this.value!==this.input.value&&(this.value=this.input.value)})}handleStepperPointerUp(e,t){if(this.disabled||this.readonly)return;let n=new InputEvent(`beforeinput`,{bubbles:!0,cancelable:!0,composed:!0});this.dispatchEvent(n),n.defaultPrevented||(e===`up`?this.input.stepUp():this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),t.pointerType!==`touch`&&this.input.focus())}handleStepperPointerDown(e){e.pointerType!==`touch`&&(e.preventDefault(),this.input.focus())}updated(e){super.updated(e),(e.has(`value`)||e.has(`defaultValue`))&&(this.input&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set(`blank`,!this.value))}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=this.defaultValue,super.formResetCallback()}render(){let e=this.hasSlotController.test(`label`,`withLabel`),n=this.hasSlotController.test(`hint`,`withHint`),r=this.label?!0:!!e,i=this.hint?!0:!!n;return t`
      <label
        part="form-control-label label"
        class=${C({label:!0,"has-label":r})}
        for="input"
        aria-hidden=${r?`false`:`true`}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div part="base number-input" class="number-field">
        ${this.withoutSteppers?``:t`
              <button
                part="stepper stepper-decrement"
                class="stepper stepper-decrement"
                type="button"
                tabindex="-1"
                aria-label=${this.localize.term(`decrement`)}
                ?disabled=${this.disabled||this.readonly||this.isAtMin}
                @pointerdown=${this.handleStepperPointerDown}
                @pointerup=${e=>this.handleStepperPointerUp(`down`,e)}
              >
                <slot name="decrement-icon">
                  <wa-icon name="minus" library="system"></wa-icon>
                </slot>
              </button>
            `}

        <slot name="start" part="start" class="start"></slot>

        <input
          part="input"
          id="input"
          class="control"
          type="number"
          inputmode=${w(this.inputmode)}
          title=${this.title}
          name=${w(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${w(this.placeholder)}
          min=${w(this.min)}
          max=${w(this.max)}
          step=${w(this.step)}
          .value=${D(this.value??``)}
          autocomplete=${w(this.autocomplete)}
          ?autofocus=${this.autofocus}
          enterkeyhint=${w(this.enterkeyhint)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        <slot name="end" part="end" class="end"></slot>

        ${this.withoutSteppers?``:t`
              <button
                part="stepper stepper-increment"
                class="stepper stepper-increment"
                type="button"
                tabindex="-1"
                aria-label=${this.localize.term(`increment`)}
                ?disabled=${this.disabled||this.readonly||this.isAtMax}
                @pointerdown=${this.handleStepperPointerDown}
                @pointerup=${e=>this.handleStepperPointerUp(`up`,e)}
              >
                <slot name="increment-icon">
                  <wa-icon name="plus" library="system"></wa-icon>
                </slot>
              </button>
            `}
      </div>

      <slot
        id="hint"
        part="hint"
        name="hint"
        class=${C({"has-slotted":i})}
        aria-hidden=${i?`false`:`true`}
        >${this.hint}</slot
      >
    `}},z.css=[b,E,L],z.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},d([s(`input`)],z.prototype,`input`,2),d([f()],z.prototype,`title`,2),d([c()],z.prototype,`value`,1),d([f({attribute:`value`,reflect:!0})],z.prototype,`defaultValue`,2),d([f({reflect:!0})],z.prototype,`size`,2),d([h(`size`)],z.prototype,`handleSizeChange`,1),d([f({reflect:!0})],z.prototype,`appearance`,2),d([f({type:Boolean,reflect:!0})],z.prototype,`pill`,2),d([f()],z.prototype,`label`,2),d([f({attribute:`hint`})],z.prototype,`hint`,2),d([f()],z.prototype,`placeholder`,2),d([f({type:Boolean,reflect:!0})],z.prototype,`readonly`,2),d([f({type:Boolean,reflect:!0})],z.prototype,`required`,2),d([f({type:Number})],z.prototype,`min`,2),d([f({type:Number})],z.prototype,`max`,2),d([f()],z.prototype,`step`,2),d([f({attribute:`without-steppers`,type:Boolean})],z.prototype,`withoutSteppers`,2),d([f()],z.prototype,`autocomplete`,2),d([f({type:Boolean})],z.prototype,`autofocus`,2),d([f()],z.prototype,`enterkeyhint`,2),d([f()],z.prototype,`inputmode`,2),d([f({attribute:`with-label`,type:Boolean})],z.prototype,`withLabel`,2),d([f({attribute:`with-hint`,type:Boolean})],z.prototype,`withHint`,2),d([h(`step`,{waitUntilFirstUpdate:!0})],z.prototype,`handleStepChange`,1),z=d([l(`wa-number-input`)],z),z.disableWarning?.(`change-in-update`)})))()}function V(){return(V=e((()=>{B(),R(),T(),_(),S(),m(),p(),o(),a(),ne()})))()}function H(e){return Number(e.toPrecision(W))}function U(e,{min:t=0,max:n=1/0,step:r}){let i=Math.floor((e-t)/r);return[i,i+1].map(e=>H(t+e*r)).filter(e=>e<=n)}var W;function G(){return(G=e((()=>{W=15})))()}var K,q,J;function Y(){return(Y=e((()=>{V(),i(),j(),k(),G(),K=N(z),q=10,J=class extends K{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},min:{type:Number,reflect:!0},max:{type:Number,reflect:!0},step:{reflect:!0},placeholder:{reflect:!0},withoutSteppers:{type:Boolean,attribute:`without-steppers`,reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0}};static css=[z.css,A,M,n`
			input {
				color: var(--wa-form-control-value-color);
			}

			input::placeholder {
				color: var(--wa-form-control-placeholder-color);
			}
		`];constructor(){super(),this.withoutLabel=!1,P(this)}connectedCallback(){super.connectedCallback(),this.shadowRoot?.addEventListener(`click`,this.handleStepperClick)}willUpdate(e){super.willUpdate(e),this.inputmode=this.keyboard}get keyboard(){let e=this.min??0;if(!(e<0))return Number.isInteger(Number(this.step))&&Number.isInteger(e)?`numeric`:`decimal`}handleInput(){super.handleInput(),this.requestUpdate()}handleStepperPointerUp(){}formResetCallback(){super.formResetCallback(),this._value=null,this.input&&(this.input.value=this.defaultValue??``)}stepUp(){this.step===`any`?this.add(1):super.stepUp()}stepDown(){this.step===`any`?this.add(-1):super.stepDown()}add(e){let t=Number(this.value??0)+e,n=Math.min(Math.max(t,this.min??-1/0),this.max??1/0);this.value=String(H(n))}handleStepperClick=e=>{let t=e.target.closest(`.stepper`);if(!t)return;let{value:n}=this;t.matches(`.stepper-increment`)?this.stepUp():this.stepDown(),e.pointerType!==`touch`&&this.focus(),this.value!==n&&(this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})))};validationTerm(e){let{localize:t}=this;return e.badInput?t.adsTerm(`invalidNumber`):e.rangeUnderflow?t.adsTerm(`numberTooLow`,this.formatNumber(this.min??0)):e.rangeOverflow?t.adsTerm(`numberTooHigh`,this.formatNumber(this.max??0)):e.stepMismatch?t.adsTerm(`numberStep`,this.nearestValues()):super.validationTerm(e)}nearestValues(){let e={min:this.min,max:this.max,step:Number(this.step)};return U(Number(this.value),e).map(e=>this.formatNumber(e))}formatNumber(e){return this.localize.number(e,{maximumFractionDigits:q})}},customElements.define(`ads-number-input`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{i(),Y(),X={title:`Composants/ads-number-input`,component:`ads-number-input`,args:{label:`Nombre de participants`,hint:`De 1 à 10`,error:``,name:`participants`,value:`3`,required:!1,disabled:!1,readonly:!1,size:`medium`,placeholder:``,min:1,max:10,step:1,withoutSteppers:!1,withoutLabel:!1,lang:``,start:``,end:`pers.`},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`select`,options:[`small`,`medium`,`large`]},placeholder:{control:`text`},min:{control:`number`},max:{control:`number`},step:{control:`text`},withoutSteppers:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]},start:{control:`text`,description:`Slot start`,table:{category:`slots`}},end:{control:`text`,description:`Slot end`,table:{category:`slots`}}},render:e=>t`<ads-number-input
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??r}
			value=${e.value??r}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			placeholder=${e.placeholder}
			min=${e.min??r}
			max=${e.max??r}
			step=${e.step}
			?without-steppers=${e.withoutSteppers}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
			>${e.start?t`<span slot="start">${e.start}</span>`:r}${e.end?t`<span slot="end">${e.end}</span>`:r}</ads-number-input
		>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};