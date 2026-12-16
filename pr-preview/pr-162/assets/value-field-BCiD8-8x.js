import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-C0U9tVAv.js";import{c as n,h as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{t as o}from"./icon-CNpqSNEy.js";import{a as s,i as c,n as l,t as u}from"./form-field-eDGRUYP6.js";import{n as d,t as f}from"./form-associated-group-D8HGlp2d.js";var p,m,h;function g(){return(g=e((()=>{a(),d(),l(),s(),p=class extends i{internals=this.attachInternals();customStates={set:(e,t)=>{t?this.internals.states.add(e):this.internals.states.delete(e)}};hasSlotController={test:e=>this.querySelector(`:scope > [slot="${e}"]`)!==null};firstUpdated(e){super.firstUpdated(e),this.shadowRoot?.addEventListener(`slotchange`,()=>{this.requestUpdate()})}},m=u(f(p)),h=r`
	${c}

	:host {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		color: var(--wa-color-text-normal);
		font-size: var(--wa-form-control-value-font-size, var(--wa-font-size-m));
	}

	:host([size="small"]) {
		font-size: var(--wa-font-size-s);
	}

	:host([size="large"]) {
		font-size: var(--wa-font-size-l);
	}

	#label {
		margin-block-end: 0.5em;
		color: var(--wa-form-control-label-color);
		font-weight: var(--wa-form-control-label-font-weight);
		line-height: var(--wa-form-control-label-line-height);
		overflow-wrap: anywhere;
	}

	:host([required]) #label::after {
		content: var(--wa-form-control-required-content);
		margin-inline-start: var(--wa-form-control-required-content-offset);
		color: var(--wa-form-control-required-content-color);
	}

	#hint {
		margin-block-start: 0.5em;
		color: var(--wa-form-control-hint-color);
		font-size: var(--wa-font-size-xs);
		font-weight: var(--wa-form-control-hint-font-weight);
		line-height: var(--wa-form-control-hint-line-height);
		overflow-wrap: anywhere;
	}

	:is(#label, #hint, ads-field-error) {
		max-inline-size: 100%;
	}
`})))()}var _;function v(){return(v=e((()=>{a(),_=r`
	.box {
		display: flex;
		align-items: center;
		box-sizing: border-box;
		inline-size: 100%;
		min-block-size: var(--wa-form-control-height);
		border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
		border-radius: var(--wa-form-control-border-radius);
		background-color: var(--wa-form-control-background-color);
		color: var(--wa-form-control-value-color);
		font-weight: var(--wa-form-control-value-font-weight);
		line-height: var(--wa-form-control-value-line-height);
	}

	.box:has(input:focus) {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	/* Seule la saisie à corriger est en erreur, pas toutes celles du champ */
	:host(:state(user-invalid)) .box:not(:has([aria-invalid])) {
		--wa-form-control-border-color: inherit;
		--wa-form-control-border-width: inherit;
	}

	.box input {
		flex: 1 1 auto;
		box-sizing: border-box;
		inline-size: 100%;
		min-inline-size: 0;
		margin: 0;
		padding: 0 var(--wa-form-control-padding-inline);
		border: none;
		outline: none;
		background: none;
		color: inherit;
		font: inherit;
		appearance: none;
	}

	.box input::placeholder {
		color: var(--wa-form-control-placeholder-color);
		opacity: 1;
	}

	.box button {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: center;
		inline-size: var(--wa-space-xl);
		block-size: var(--wa-space-xl);
		margin-inline-end: var(--wa-space-2xs);
		padding: 0;
		border: none;
		border-radius: var(--wa-border-radius-s);
		background: none;
		color: var(--wa-color-text-quiet);
		font: inherit;
		cursor: pointer;
	}

	.box button:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	.box button:disabled {
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	@media (hover: hover) {
		.box button:enabled:hover {
			background-color: var(--wa-color-neutral-fill-quiet);
			color: var(--wa-color-text-normal);
		}
	}

	.popup::part(popup) {
		box-sizing: border-box;
		border: var(--wa-border-width-s) var(--wa-border-style) var(--wa-color-surface-border);
		border-radius: var(--wa-border-radius-s);
		background: var(--wa-color-surface-raised);
		box-shadow: var(--wa-shadow-s);
	}
`})))()}var y,b;function x(){return(x=e((()=>{o(),a(),t(),g(),y=m,b=class extends y{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},defaultValue:{attribute:`value`,reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},withClear:{type:Boolean,attribute:`with-clear`,reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0}};static shadowRootOptions={mode:`open`,delegatesFocus:!0};entryListener={onTyping:()=>{this.handleTyping()},onChoice:()=>{this.handleChoice()},onEnter:()=>void this.submitForm()};isValueChanged=!1;isJustCommitted=!1;isBeingEdited=!1;committedValue=``;constructor(){super(),this.label=``,this.hint=``,this.name=null,this.defaultValue=null,this.required=!1,this.readonly=!1,this.withClear=!1,this.withoutLabel=!1,this.addEventListener(`focusout`,this.handleFocusOut)}get value(){return this.readValue()}set value(e){this.isValueChanged=!0,(!this.matches(`:focus-within`)&&!this.isJustCommitted||(e??``)!==this.value)&&this.give(e??``)}willUpdate(e){let t=this.localize.lang();for(let e of this.texts)e.translate(t);super.willUpdate(e)}acceptValue(){this.isBeingEdited||(this.committedValue=this.value)}give(e){this.isBeingEdited=!1,this.showValue(e),this.committedValue=this.readValue(),e&&!this.committedValue&&console.warn(`${this.localName} : la valeur « ${e} » est illisible.`,this),this.requestUpdate()}focus(e){this.inputToFix?.focus(e)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`value`&&!this.isValueChanged&&this.give(n??``)}warnUnreadableLimits(e,t){for(let n of[`min`,`max`]){let r=Reflect.get(this,n);e.has(n)&&typeof r==`string`&&r&&!t(r)&&console.warn(`${this.localName} : ${n} « ${r} » est illisible.`,this)}}renderField(e,t=`input`){return n`<label id="label" part="form-control-label" class="has-label" for=${t}
				><slot name="label">${this.label}</slot></label
			>
			${e}
			<div id="hint" ?hidden=${!this.hint&&!this.hasSlotController.test(`hint`)}>
				<slot name="hint">${this.hint}</slot>
			</div>
			${super.render()}`}renderClear(e){if(this.withClear&&e&&!this.disabled&&!this.readonly)return n`<button type="button" aria-label=${this.localize.term(`clearEntry`)} @click=${this.handleClear}>
			<wa-icon library="system" name="circle-xmark" variant="regular"></wa-icon>
		</button>`}handleClear=()=>{this.showValue(``),this.handleChoice(),this.inputs[0]?.focus()};handleTyping(){this.isValueChanged=!0,this.isBeingEdited=!0,this.requestUpdate()}handleChoice(){this.handleTyping(),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.commit()}commit(){this.isBeingEdited=!1;for(let e of this.texts)e.settle();this.requestUpdate(),this.value!==this.committedValue&&(this.committedValue=this.value,this.isJustCommitted=!0,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),setTimeout(()=>{this.isJustCommitted=!1}))}async submitForm(){this.commit(),await this.updateComplete;let e=Array.from(this.form?.elements??[]).find(e=>`type`in e&&e.type===`submit`);e instanceof HTMLElement&&e.click()}handleFocusOut=e=>{e.relatedTarget instanceof Node&&this.contains(e.relatedTarget)||this.commit()};get problem(){return this.readonly?void 0:this.findProblem()}groupValidity(){return this.problem?.flags??{}}validationTerm(){return this.problem?.message}get describedControl(){return this.shadowRoot?.querySelector(`[role="group"]`)??this.inputToFix}get inputToFix(){return this.shadowRoot?.getElementById(this.problem?.inputIds[0]??``)??this.inputs[0]??null}get inputs(){return Array.from(this.shadowRoot?.querySelectorAll(`input`)??[])}updated(e){super.updated(e),this.markInvalidInputs()}markInvalidInputs(){let e=!!this.shadowRoot?.getElementById(`error`)?.textContent.trim(),t=this.error?void 0:this.problem?.inputIds;for(let n of this.inputs)e&&(t?.includes(n.id)??!0)?n.setAttribute(`aria-invalid`,`true`):n.removeAttribute(`aria-invalid`)}groupFormValue(){let e=new FormData;return this.name&&e.set(this.name,this.value),e}groupState(){let e=new FormData;return e.set(`value`,this.value),e}formStateRestoreCallback(e){let t=e.get(`value`);typeof t==`string`&&(this.value=t)}formResetCallback(){this.isValueChanged=!1,this.give(this.defaultValue??``),super.formResetCallback()}}})))()}export{g as a,_ as i,x as n,h as o,v as r,b as t};