import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,_ as n,p as r,u as i}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{b as a,g as o,i as s,l as c,o as l,s as u,t as d,u as f,v as p,y as m}from"./chunk.GLCHG5AS-BklCnkIs.js";import{a as h,c as g,i as _,n as v,o as y,r as b,s as x,t as S}from"./chunk.G5ZZIGWB-BCDc5G16.js";import{i as C,n as w,r as T,t as E}from"./checkbox-81YWPTc0.js";import{n as D}from"./chunk.QZIJJDLY-CNepc1Ly.js";import{n as O,t as k}from"./class-map-Cc-y_0Zs.js";import{i as A,n as j,o as M,r as N,s as P}from"./default-options-DYnqkYpj.js";var F;function I(){return(I=e((()=>{i(),F=t`
  :host {
    --gap: 0.75em;
  }

  :host([orientation='horizontal']) {
    --gap: 1em;
  }

  .form-control {
    position: relative;
    border: none;
    padding: 0;
    margin: 0;
  }

  .label {
    padding: 0;
  }

  .checkbox-group-required .label::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  /* The group of checkboxes */
  [part~='form-control-input'] {
    display: flex;
    flex-direction: column;
    /* Keep items sized to their content so the clickable label doesn't span the full width */
    align-items: start;
    gap: var(--gap);
  }

  /* Horizontal */
  :host([orientation='horizontal']) [part~='form-control-input'] {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
  }

  /* Hint */
  [part~='hint'] {
    margin-block-start: 0.5em;
  }

  /* Hide the required asterisk on individual controls; the group's label carries the indicator instead. */
  ::slotted(wa-checkbox[required]),
  ::slotted(wa-switch[required]) {
    --wa-form-control-required-content: '';
  }
`})))()}var L;function R(){return(R=e((()=>{g(),I(),h(),_(),S(),c(),a(),i(),f(),k(),L=class extends u{constructor(){super(...arguments),this.hasSlotController=new b(this,`hint`,`label`),this.label=``,this.hint=``,this.orientation=`vertical`,this.required=!1,this.withLabel=!1,this.withHint=!1,this.syncCheckboxElements=()=>{if(this.size)for(let e of this.getAllCheckboxes())e.setAttribute(`size`,this.size)}}handleSizeChange(){y(this.localName,this.size)}updated(e){e.has(`size`)&&this.syncCheckboxElements()}getAllCheckboxes(){return[...this.querySelectorAll(`:is(wa-checkbox, wa-switch)`)]}render(){let e=this.hasSlotController.test(`label`,`withLabel`),t=this.hasSlotController.test(`hint`,`withHint`),r=this.label?!0:!!e,i=this.hint?!0:!!t;return n`
      <fieldset
        part="form-control"
        class=${O({"form-control":!0,"checkbox-group-required":this.required,"form-control-has-label":r})}
      >
        <label
          part="form-control-label"
          id="label"
          class=${O({label:!0,"has-label":r})}
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" role="group" aria-labelledby="label" aria-describedby="hint">
          <slot @slotchange=${this.syncCheckboxElements}></slot>
        </div>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${O({"has-slotted":i})}
          aria-hidden=${i?`false`:`true`}
          >${this.hint}</slot
        >
      </fieldset>
    `}},L.css=[v,x,F],m([o()],L.prototype,`label`,2),m([o({attribute:`hint`})],L.prototype,`hint`,2),m([o({reflect:!0})],L.prototype,`orientation`,2),m([o({reflect:!0})],L.prototype,`size`,2),m([l(`size`)],L.prototype,`handleSizeChange`,1),m([o({type:Boolean,reflect:!0})],L.prototype,`required`,2),m([o({type:Boolean,attribute:`with-label`})],L.prototype,`withLabel`,2),m([o({type:Boolean,attribute:`with-hint`})],L.prototype,`withHint`,2),L=m([p(`wa-checkbox-group`)],L),L.disableWarning?.(`change-in-update`)})))()}function z(){return(z=e((()=>{R(),T(),g(),C(),I(),D(),S(),d(),s(),c()})))()}function B(e){return class extends e{static formAssociated=!0;hasInteracted=!1;customError=``;constructor(){super(),this.disabled=!1}get form(){return this.internals.form}get willValidate(){return this.internals.willValidate}get validity(){return this.internals.validity}get validationMessage(){return this.internals.validationMessage}groupFormValue(){return new FormData}groupState(){return this.groupFormValue()}groupValidity(){return{}}willUpdate(e){super.willUpdate(e),this.internals.setFormValue(this.groupFormValue(),this.groupState()),this.updateValidity()}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.internals.reportValidity()}setCustomValidity(e){this.customError=e,this.requestUpdate(),this.updateValidity()}updateValidity(){this.willValidate?this.customError?this.setValidity({customError:!0},this.customError):this.setValidity(this.groupValidity()):this.setValidity({}),this.setCustomStates()}setValidity(e,t=V){this.internals.setValidity(e,t)}setCustomStates(){this.customStates.set(`user-invalid`,this.hasInteracted&&!this.validity.valid)}formResetCallback(){this.hasInteracted=!1,this.customError=``,this.requestUpdate()}formDisabledCallback(e){this.disabled=e}}}var V;function H(){return(H=e((()=>{V=`invalid`})))()}var U,W,G;function K(){return(K=e((()=>{z(),i(),H(),A(),P(),w(),U=`checked`,W=N(B(L)),G=class extends W{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},min:{type:Number,reflect:!0},max:{type:Number,reflect:!0},disabled:{type:Boolean},orientation:{reflect:!0},size:{reflect:!0},lang:{reflect:!0}};static css=[L.css,M,t`
			.form-control {
				min-inline-size: 0;
			}
		`];requestedValue;knownCheckboxes=new WeakSet;checkboxController={hostUpdated:()=>{this.requestUpdate()}};constructor(){super(),this.name=null,this.required=!1,this.addEventListener(`input`,this.relayEvent),this.addEventListener(`change`,this.relayEvent),j(this)}get value(){return this.getAllCheckboxes().filter(e=>e.checked).map(e=>e.value)}set value(e){this.requestedValue=e;for(let t of this.getAllCheckboxes())t.checked=e.includes(t.value)}getAllCheckboxes(){return Array.from(this.querySelectorAll(`ads-checkbox`))}focus(e){this.getAllCheckboxes().find(e=>!e.disabled)?.focus(e)}updated(e){if(super.updated(e),e.has(`disabled`))for(let e of this.getAllCheckboxes())e.refreshDisabled()}firstUpdated(e){super.firstUpdated(e),this.shadowRoot?.querySelector(`slot:not([name])`)?.addEventListener(`slotchange`,this.handleCheckboxesChange)}render(){let e=this.required?this.localize.adsTerm(`required`):``;return n`${super.render()}<span id="required" lang=${this.localize.lang()} hidden>${e}</span>`}get describedControl(){return this.shadowRoot?.querySelector(`[role="group"]`)??null}groupFormValue(){let e=new FormData,{name:t}=this;for(let n of t?this.availableValue:[])e.append(t??``,n);return e}get availableValue(){return this.getAllCheckboxes().filter(e=>e.checked&&!e.disabled).map(e=>e.value)}formResetCallback(){this.requestedValue=void 0,super.formResetCallback()}groupState(){let e=new FormData;for(let t of this.value)e.append(U,t);return e}formStateRestoreCallback(e){this.value=e.getAll(U).map(String)}groupValidity(){let{length:e}=this.availableValue;return this.required&&e===0?{valueMissing:!0}:e<(this.min??0)?{rangeUnderflow:!0}:e>(this.max??1/0)?{rangeOverflow:!0}:{}}validationTerm(e){return e.valueMissing?this.localize.adsTerm(`tooFewChoices`,Math.max(this.min??1,1)):e.rangeUnderflow?this.localize.adsTerm(`tooFewChoices`,this.min??1):e.rangeOverflow?this.localize.adsTerm(`tooManyChoices`,this.max??0):void 0}handleCheckboxesChange=()=>{let{requestedValue:e}=this;for(let t of this.getAllCheckboxes())this.knownCheckboxes.has(t)||(this.knownCheckboxes.add(t),t.addController(this.checkboxController),e&&(t.checked=e.includes(t.value)));this.requestUpdate()};relayEvent=e=>{e.target instanceof E&&(e.stopImmediatePropagation(),this.requestedValue=void 0,this.dispatchEvent(new Event(e.type,{bubbles:!0,composed:e.composed})))}},customElements.define(`ads-checkbox-group`,G)})))()}var q,J,Y;function X(){return(X=e((()=>{i(),w(),K(),q={title:`Composants/ads-checkbox-group`,component:`ads-checkbox-group`,args:{label:`Corps de métier`,hint:`Deux au plus`,error:``,name:`metiers`,value:[],required:!0,min:void 0,max:2,disabled:!1,orientation:`vertical`,size:`medium`,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`object`},required:{control:`boolean`},min:{control:`number`},max:{control:`number`},disabled:{control:`boolean`},orientation:{control:`select`,options:[`vertical`,`horizontal`]},size:{control:`select`,options:[`small`,`medium`,`large`]},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>n`<ads-checkbox-group
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??r}
			.value=${e.value}
			?required=${e.required}
			min=${e.min??r}
			max=${e.max??r}
			?disabled=${e.disabled}
			orientation=${e.orientation}
			size=${e.size}
			lang=${e.lang}
		>
			<ads-checkbox value="charpente">Charpente</ads-checkbox>
			<ads-checkbox value="plomberie">Plomberie</ads-checkbox>
			<ads-checkbox value="electricite">Électricité</ads-checkbox>
		</ads-checkbox-group>`},J={},Y=[`Playground`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{}`,...J.parameters?.docs?.source}}}})))()}X();export{J as Playground,Y as __namedExportsOrder,q as default};