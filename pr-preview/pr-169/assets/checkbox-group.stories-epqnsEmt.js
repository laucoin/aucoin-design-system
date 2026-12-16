import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{f as a,i as o,m as s,p as c,r as l,t as u,u as d}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as f,t as p}from"./chunk.GLCHG5AS-D9qnPgJw.js";import{n as m}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as h}from"./default-options-CATmW9KE.js";import{n as g}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as _,n as v,r as y,t as b}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as x,t as S}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as C,t as w}from"./class-map-BKyJsXrQ.js";import{n as T,t as E}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{i as D,r as O}from"./checkbox-DIXLLHtf.js";import{a as k,i as A,n as j,t as M}from"./form-field-BTLnGdOs.js";import{n as N,t as P}from"./checkbox-CMPDjQzZ.js";var F;function I(){return(I=e((()=>{i(),F=n`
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
`})))()}var L;function R(){return(R=e((()=>{T(),I(),y(),x(),b(),l(),s(),i(),o(),w(),L=class extends u{constructor(){super(...arguments),this.hasSlotController=new S(this,`hint`,`label`),this.label=``,this.hint=``,this.orientation=`vertical`,this.required=!1,this.withLabel=!1,this.withHint=!1,this.syncCheckboxElements=()=>{if(this.size)for(let e of this.getAllCheckboxes())e.setAttribute(`size`,this.size)}}handleSizeChange(){_(this.localName,this.size)}updated(e){e.has(`size`)&&this.syncCheckboxElements()}getAllCheckboxes(){return[...this.querySelectorAll(`:is(wa-checkbox, wa-switch)`)]}render(){let e=this.hasSlotController.test(`label`,`withLabel`),n=this.hasSlotController.test(`hint`,`withHint`),r=this.label?!0:!!e,i=this.hint?!0:!!n;return t`
      <fieldset
        part="form-control"
        class=${C({"form-control":!0,"checkbox-group-required":this.required,"form-control-has-label":r})}
      >
        <label
          part="form-control-label"
          id="label"
          class=${C({label:!0,"has-label":r})}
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
          class=${C({"has-slotted":i})}
          aria-hidden=${i?`false`:`true`}
          >${this.hint}</slot
        >
      </fieldset>
    `}},L.css=[v,E,F],c([d()],L.prototype,`label`,2),c([d({attribute:`hint`})],L.prototype,`hint`,2),c([d({reflect:!0})],L.prototype,`orientation`,2),c([d({reflect:!0})],L.prototype,`size`,2),c([m(`size`)],L.prototype,`handleSizeChange`,1),c([d({type:Boolean,reflect:!0})],L.prototype,`required`,2),c([d({type:Boolean,attribute:`with-label`})],L.prototype,`withLabel`,2),c([d({type:Boolean,attribute:`with-hint`})],L.prototype,`withHint`,2),L=c([a(`wa-checkbox-group`)],L),L.disableWarning?.(`change-in-update`)})))()}function z(){return(z=e((()=>{R(),O(),T(),D(),I(),g(),b(),p(),f(),l()})))()}function B(e){return class extends e{static formAssociated=!0;hasInteracted=!1;customError=``;constructor(){super(),this.disabled=!1}get form(){return this.internals.form}get willValidate(){return this.internals.willValidate}get validity(){return this.internals.validity}get validationMessage(){return this.internals.validationMessage}groupFormValue(){return new FormData}groupState(){return this.groupFormValue()}groupValidity(){return{}}willUpdate(e){super.willUpdate(e),this.internals.setFormValue(this.groupFormValue(),this.groupState()),this.updateValidity()}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.internals.reportValidity()}setCustomValidity(e){this.customError=e,this.requestUpdate(),this.updateValidity()}updateValidity(){this.willValidate?this.customError?this.setValidity({customError:!0},this.customError):this.setValidity(this.groupValidity()):this.setValidity({}),this.setCustomStates()}setValidity(e,t=V){this.internals.setValidity(e,t)}setCustomStates(){this.customStates.set(`user-invalid`,this.hasInteracted&&!this.validity.valid)}formResetCallback(){this.hasInteracted=!1,this.customError=``,this.requestUpdate()}formDisabledCallback(e){this.disabled=e}}}var V;function H(){return(H=e((()=>{V=`invalid`})))()}var U,W,G;function K(){return(K=e((()=>{z(),i(),H(),j(),k(),N(),U=`checked`,W=M(B(L)),G=class extends W{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},min:{type:Number,reflect:!0},max:{type:Number,reflect:!0},disabled:{type:Boolean},orientation:{reflect:!0},size:{reflect:!0},lang:{reflect:!0}};static css=[L.css,A,n`
			.form-control {
				min-inline-size: 0;
			}
		`];requestedValue;knownCheckboxes=new WeakSet;checkboxController={hostUpdated:()=>{this.requestUpdate()}};constructor(){super(),this.name=null,this.required=!1,this.addEventListener(`input`,this.relayEvent),this.addEventListener(`change`,this.relayEvent),h(this)}get value(){return this.getAllCheckboxes().filter(e=>e.checked).map(e=>e.value)}set value(e){this.requestedValue=e;for(let t of this.getAllCheckboxes())t.checked=e.includes(t.value)}getAllCheckboxes(){return Array.from(this.querySelectorAll(`ads-checkbox`))}focus(e){this.getAllCheckboxes().find(e=>!e.disabled)?.focus(e)}updated(e){if(super.updated(e),e.has(`disabled`))for(let e of this.getAllCheckboxes())e.refreshDisabled()}firstUpdated(e){super.firstUpdated(e),this.shadowRoot?.querySelector(`slot:not([name])`)?.addEventListener(`slotchange`,this.handleCheckboxesChange)}render(){let e=this.required?this.localize.adsTerm(`required`):``;return t`${super.render()}<span id="required" lang=${this.localize.lang()} hidden>${e}</span>`}get describedControl(){return this.shadowRoot?.querySelector(`[role="group"]`)??null}groupFormValue(){let e=new FormData,{name:t}=this;for(let n of t?this.availableValue:[])e.append(t??``,n);return e}get availableValue(){return this.getAllCheckboxes().filter(e=>e.checked&&!e.disabled).map(e=>e.value)}formResetCallback(){this.requestedValue=void 0,super.formResetCallback()}groupState(){let e=new FormData;for(let t of this.value)e.append(U,t);return e}formStateRestoreCallback(e){this.value=e.getAll(U).map(String)}groupValidity(){let{length:e}=this.availableValue;return this.required&&e===0?{valueMissing:!0}:e<(this.min??0)?{rangeUnderflow:!0}:e>(this.max??1/0)?{rangeOverflow:!0}:{}}validationTerm(e){return e.valueMissing?this.localize.adsTerm(`tooFewChoices`,Math.max(this.min??1,1)):e.rangeUnderflow?this.localize.adsTerm(`tooFewChoices`,this.min??1):e.rangeOverflow?this.localize.adsTerm(`tooManyChoices`,this.max??0):void 0}handleCheckboxesChange=()=>{let{requestedValue:e}=this;for(let t of this.getAllCheckboxes())this.knownCheckboxes.has(t)||(this.knownCheckboxes.add(t),t.addController(this.checkboxController),e&&(t.checked=e.includes(t.value)));this.requestUpdate()};relayEvent=e=>{e.target instanceof P&&(e.stopImmediatePropagation(),this.requestedValue=void 0,this.dispatchEvent(new Event(e.type,{bubbles:!0,composed:e.composed})))}},customElements.define(`ads-checkbox-group`,G)})))()}var q,J,Y;function X(){return(X=e((()=>{i(),N(),K(),q={title:`Composants/ads-checkbox-group`,component:`ads-checkbox-group`,args:{label:`Corps de métier`,hint:`Deux au plus`,error:``,name:`metiers`,value:[],required:!0,min:void 0,max:2,disabled:!1,orientation:`vertical`,size:`medium`,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`object`},required:{control:`boolean`},min:{control:`number`},max:{control:`number`},disabled:{control:`boolean`},orientation:{control:`select`,options:[`vertical`,`horizontal`]},size:{control:`select`,options:[`small`,`medium`,`large`]},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>t`<ads-checkbox-group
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