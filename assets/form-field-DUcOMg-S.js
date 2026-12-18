import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-BXRoXdAc.js";import{c as r,h as i,i as a,t as o}from"./lit-C-yi4tJF.js";import{t as s}from"./field-error-ClwyTZzP.js";var c,l;function u(){return(u=e((()=>{o(),c=i`
	:host {
		/* Un lecteur d'écran annonce déjà « obligatoire », sans lire « étoile » dans le libellé */
		--wa-form-control-required-content: "*" / "";

		min-inline-size: 0;
		font-family: var(--wa-font-family-body);
	}

	:host([hidden]) {
		display: none;
	}

	/* Un libellé long passe à la ligne, et garde son astérisque avec son dernier mot */
	[part~="form-control-label"].has-label {
		display: block;
		overflow-wrap: anywhere;
	}

	:host([without-label]) :is([part~="form-control-label"], #label) {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		margin: 0;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	/* La charte ne descend jamais sous x-small, même pour un petit champ */
	[part~="hint"],
	ads-field-error {
		font-size: var(--wa-font-size-xs);
		overflow-wrap: anywhere;
	}
`,l=i`
	:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]) {
		--wa-form-control-border-radius: var(--wa-border-radius-s);
	}

	@media (hover: hover) {
		:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]):hover {
			--wa-form-control-border-color: var(--wa-color-text-normal);
		}
	}

	:host([readonly]) :is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]) {
		--wa-form-control-background-color: var(--wa-color-surface-lowered);
		--wa-form-control-border-style: dashed;
	}

	:host(:is(:state(user-invalid), [error]:not([error=""])))
		:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]) {
		--wa-form-control-border-color: var(--wa-color-danger-fill-loud);
		--wa-form-control-border-width: var(--wa-border-width-m);
	}

	:host(:disabled) :is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]):has(:disabled) {
		--wa-form-control-background-color: var(--ads-disabled-fill);
		--wa-form-control-border-color: var(--ads-disabled-border);
		--wa-form-control-value-color: var(--ads-disabled-content);
		--wa-form-control-placeholder-color: var(--ads-disabled-content);

		opacity: 1;
	}

	/* Cible d'au moins 24 pixels, même dans un petit champ (WCAG 2.5.8) */
	:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]) button {
		min-inline-size: var(--wa-space-l);
		min-block-size: var(--wa-space-l);
	}

	/* Couleurs forcées : un contour transparent y devient visible, chaque champ semblerait avoir le focus */
	@media (forced-colors: active) {
		:is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]):not(:focus-within) {
			outline: none;
		}

		:host(:disabled) :is([part~="base"], [part~="combobox"], [part~="segments"], [part~="tag-input"]):has(:disabled) {
			--wa-form-control-border-color: GrayText;
			--wa-form-control-value-color: GrayText;
		}
	}
`})))()}function d(e){return class extends e{isModified=!1;isErrorRevealed=!1;isSilentCheck=!1;isOwnDisabled=!1;isDisabledInherited=!1;constructor(){super(),this.size=`medium`,this.error=``,this.localize=new t(this),this.assumeInteractionOn=[],this.addEventListener(`input`,this.handleModification),this.addEventListener(`focusout`,this.handleLeave),this.addEventListener(`invalid`,this.handleInvalid),this.addEventListener(`wa-invalid`,this.stopOwnEvent),this.addEventListener(`wa-clear`,this.stopOwnEvent)}get errorMessage(){return this.error||(this.isErrorRevealed&&!this.validity.valid?this.validationMessage:``)}get hasLabel(){return!!this.label||this.hasSlotController.test(`label`)}firstUpdated(e){super.firstUpdated(e),this.hasLabel||console.warn(`${this.localName} : sans « label », le champ n'a pas de nom pour un lecteur d'écran.`,this)}willUpdate(e){e.has(`disabled`)&&this.combineDisabled(),this.keepRemovedLimits(),super.willUpdate(e)}keepRemovedLimits(){let e=this;for(let t of h)e[t]??=void 0}requestUpdate(e,t,n){e===`disabled`&&!this.isDisabledInherited&&(this.isOwnDisabled=this.disabled),super.requestUpdate(e,t,n)}parentGroup(){return null}refreshDisabled(){this.inheritDisabled(()=>{this.requestUpdate(`disabled`)})}inheritDisabled(e){let t=this.isDisabledInherited;this.isDisabledInherited=!0,e(),this.isDisabledInherited=t}combineDisabled(){this.inheritDisabled(()=>{this.toggleAttribute(`disabled`,this.isOwnDisabled||this.parentGroup()?.disabled===!0),this.disabled=this.matches(`:disabled`)})}updated(e){super.updated(e),e.size===1&&e.has(`validity`)||this.updateValidity(),this.validity.valid&&(this.isErrorRevealed=!1),this.describe();for(let e of this.shadowRoot?.querySelectorAll(`button`)??[])e.lang=this.localize.lang()}get describedControl(){return this.input}describe(){let{describedControl:e}=this,t=e?.role===`group`;e?.setAttribute(`aria-describedby`,t?`required hint error`:`hint error`),this.errorMessage&&!t?e?.setAttribute(`aria-invalid`,`true`):e?.removeAttribute(`aria-invalid`)}render(){let e=!this.error&&!this.validity.customError;return r`${super.render()}<ads-field-error id="error" lang=${e?this.localize.lang():a}
					>${this.errorMessage}</ads-field-error
				>`}checkValidity(){let e=this.hasInteracted;this.isSilentCheck=!0;let t=super.checkValidity();return this.isSilentCheck=!1,this.hasInteracted=e,t}reportValidity(){let e=super.reportValidity();return e||this.focus(),e}formResetCallback(){this.isModified=!1,this.isErrorRevealed=!1,this.customError=null,super.formResetCallback()}resetValidity(){this.setValidity({})}revealError(){this.isErrorRevealed=!0,this.setCustomStates(),this.requestUpdate()}setCustomStates(){super.setCustomStates(),this.customStates.set(`user-invalid`,this.isErrorRevealed&&!this.validity.valid)}formDisabledCallback(e){this.inheritDisabled(()=>{super.formDisabledCallback(e)})}setValidity(e,t,n){super.setValidity(e,e.customError?t:this.validationTerm(e)??t,n)}validationTerm(e){return e.valueMissing?this.localize.adsTerm(`valueMissing`):void 0}handleSizeChange(){}connectedCallback(){super.connectedCallback(),this.refreshDisabled(),this.shadowRoot?.addEventListener(`wa-load`,this.stopInnerEvent),this.shadowRoot?.addEventListener(`wa-error`,this.stopInnerEvent)}stopInnerEvent=e=>{e.stopPropagation()};stopOwnEvent=e=>{e.target===this&&e.stopImmediatePropagation()};handleModification=()=>{this.isModified=!0};handleLeave=e=>{let t=e.relatedTarget instanceof Node&&this.contains(e.relatedTarget);this.isModified&&!t&&f(()=>{this.isModified&&!this.validity.valid&&this.revealError()})};handleInvalid=e=>{e.target===this&&(e.preventDefault(),this.isSilentCheck||(this.revealError(),m(this)&&(this.focus(),setTimeout(()=>{p(this)&&this.focus()}))))}}}function f(e){if(!document.querySelector(`:active`)){e();return}let t=new AbortController;for(let n of[`pointerup`,`pointercancel`,`mouseup`])window.addEventListener(n,()=>{t.abort(),setTimeout(e)},{signal:t.signal,capture:!0})}function p(e){let{activeElement:t}=e.getRootNode();return!t||e.contains(t)?!1:Array.from(e.form?.elements??[]).includes(t)}function m(e){return!e.form||Array.from(e.form.elements).find(e=>e.willValidate&&!e.validity?.valid)===e}var h;function g(){return(g=e((()=>{o(),s(),n(),h=[`min`,`max`,`minlength`,`maxlength`,`pattern`]})))()}export{u as a,c as i,g as n,l as r,d as t};