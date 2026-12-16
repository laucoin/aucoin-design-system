import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-BRFeVhZz.js";import{c as r,h as i,i as a,t as o}from"./lit-C-yi4tJF.js";import{n as s}from"./default-options-CATmW9KE.js";import{t as c}from"./field-error-DYQe1XKe.js";import{n as l,t as u}from"./input-DVXLrldF.js";function d(e){return class extends e{isModified=!1;isErrorRevealed=!1;isSilentCheck=!1;isOwnDisabled=!1;isReadingFieldset=!1;constructor(){super(),this.size=`medium`,this.error=``,this.localize=new t(this),this.assumeInteractionOn=[],this.addEventListener(`input`,this.handleModification),this.addEventListener(`focusout`,this.handleLeave),this.addEventListener(`invalid`,this.handleInvalid),this.addEventListener(`wa-invalid`,this.stopOwnEvent),this.addEventListener(`wa-clear`,this.stopOwnEvent)}get errorMessage(){return this.error||(this.isErrorRevealed&&!this.validity.valid?this.validationMessage:``)}firstUpdated(e){super.firstUpdated(e),!this.label&&!this.hasSlotController.test(`label`)&&console.warn(`${this.localName} : sans « label », le champ n'a pas de nom pour un lecteur d'écran.`,this)}willUpdate(e){e.has(`disabled`)&&this.combineDisabled(),this.keepRemovedLimits(),super.willUpdate(e)}keepRemovedLimits(){let e=this;for(let t of h)e[t]??=void 0}requestUpdate(e,t,n){e===`disabled`&&!this.isReadingFieldset&&(this.isOwnDisabled=this.disabled),super.requestUpdate(e,t,n)}combineDisabled(){this.toggleAttribute(`disabled`,this.isOwnDisabled),this.isReadingFieldset=!0,this.disabled=this.matches(`:disabled`),this.isReadingFieldset=!1}updated(e){super.updated(e),e.size===1&&e.has(`validity`)||this.updateValidity(),this.validity.valid&&(this.isErrorRevealed=!1),this.input?.setAttribute(`aria-describedby`,`hint error`),this.errorMessage?this.input?.setAttribute(`aria-invalid`,`true`):this.input?.removeAttribute(`aria-invalid`);for(let e of this.shadowRoot?.querySelectorAll(`button`)??[])e.lang=this.localize.lang()}render(){let e=!this.error&&!this.validity.customError;return r`${super.render()}<ads-field-error id="error" lang=${e?this.localize.lang():a}
					>${this.errorMessage}</ads-field-error
				>`}checkValidity(){let e=this.hasInteracted;this.isSilentCheck=!0;let t=super.checkValidity();return this.isSilentCheck=!1,this.hasInteracted=e,t}reportValidity(){let e=super.reportValidity();return e||this.focus(),e}formResetCallback(){this.isModified=!1,this.isErrorRevealed=!1,this.customError=null,super.formResetCallback()}resetValidity(){this.setValidity({})}revealError(){this.isErrorRevealed=!0,this.setCustomStates(),this.requestUpdate()}setCustomStates(){super.setCustomStates(),this.customStates.set(`user-invalid`,this.isErrorRevealed&&!this.validity.valid)}formDisabledCallback(e){this.isReadingFieldset=!0,super.formDisabledCallback(e),this.isReadingFieldset=!1}setValidity(e,t,n){super.setValidity(e,e.customError?t:this.validationTerm(e)??t,n)}validationTerm(e){return e.valueMissing?this.localize.adsTerm(`valueMissing`):void 0}handleSizeChange(){}connectedCallback(){super.connectedCallback(),this.shadowRoot?.addEventListener(`wa-load`,this.stopInnerEvent),this.shadowRoot?.addEventListener(`wa-error`,this.stopInnerEvent)}stopInnerEvent=e=>{e.stopPropagation()};stopOwnEvent=e=>{e.target===this&&e.stopImmediatePropagation()};handleModification=()=>{this.isModified=!0};handleLeave=e=>{let t=e.relatedTarget instanceof Node&&this.contains(e.relatedTarget);this.isModified&&!t&&f(()=>{this.isModified&&!this.validity.valid&&this.revealError()})};handleInvalid=e=>{e.target===this&&(e.preventDefault(),this.isSilentCheck||(this.revealError(),m(this)&&(this.focus(),setTimeout(()=>{p(this)&&this.focus()}))))}}}function f(e){if(!document.querySelector(`:active`)){e();return}let t=new AbortController;for(let n of[`pointerup`,`pointercancel`,`mouseup`])window.addEventListener(n,()=>{t.abort(),setTimeout(e)},{signal:t.signal,capture:!0})}function p(e){let{activeElement:t}=e.getRootNode();return!t||e.contains(t)?!1:Array.from(e.form?.elements??[]).includes(t)}function m(e){return!e.form||Array.from(e.form.elements).find(e=>e.willValidate&&!e.validity?.valid)===e}var h;function g(){return(g=e((()=>{o(),c(),n(),h=[`min`,`max`,`minlength`,`maxlength`,`pattern`]})))()}var _,v;function y(){return(y=e((()=>{o(),_=i`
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

	:host([without-label]) [part~="form-control-label"] {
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
`,v=i`
	[part~="base"] {
		--wa-form-control-border-radius: var(--wa-border-radius-s);
	}

	@media (hover: hover) {
		[part~="base"]:hover {
			--wa-form-control-border-color: var(--wa-color-text-normal);
		}
	}

	:host([readonly]) [part~="base"] {
		--wa-form-control-background-color: var(--wa-color-surface-lowered);
		--wa-form-control-border-style: dashed;
	}

	:host(:is(:state(user-invalid), [error]:not([error=""]))) [part~="base"] {
		--wa-form-control-border-color: var(--wa-color-danger-fill-loud);
		--wa-form-control-border-width: var(--wa-border-width-m);
	}

	:host(:disabled) [part~="base"]:has(:disabled) {
		--wa-form-control-background-color: var(--ads-disabled-fill);
		--wa-form-control-border-color: var(--ads-disabled-border);
		--wa-form-control-value-color: var(--ads-disabled-content);
		--wa-form-control-placeholder-color: var(--ads-disabled-content);

		opacity: 1;
	}

	/* Cible d'au moins 24 pixels, même dans un petit champ (WCAG 2.5.8) */
	[part~="base"] button {
		min-inline-size: var(--wa-space-l);
		min-block-size: var(--wa-space-l);
	}

	/* Couleurs forcées : un contour transparent y devient visible, chaque champ semblerait avoir le focus */
	@media (forced-colors: active) {
		[part~="base"]:not(:focus-within) {
			outline: none;
		}

		:host(:disabled) [part~="base"]:has(:disabled) {
			--wa-form-control-border-color: GrayText;
			--wa-form-control-value-color: GrayText;
		}
	}
`})))()}function b(e,t){let n=Array.from(e),r=``,i=``,a=``;for(let e of t){let t=O[e];if(!t){a===i&&n[0]===e&&(a+=e,n=n.slice(1)),i+=e;continue}let o=n.findIndex(e=>t.test(e));if(o===-1)return r+a;r+=i+(n[o]??``),i=``,a=``,n=n.slice(o+1)}return r+a}function x(e,t){let{body:n,ending:r}=S(t),i=b(e,n);return n!==``&&RegExp(`^${T(n)}$`,`u`).test(i)?i+r:b(e,t)}function S(e){let t=Array.from(e),n=t.findLastIndex(e=>e in O)+1;return{body:t.slice(0,n).join(``),ending:t.slice(n).join(``)}}function C(e,t,n){return b(e.slice(0,t),n).length}function w(e){let{body:t,ending:n}=S(e),r=Array.from(n).reduceRight((e,t)=>`(?:${T(t)}${e})?`,``);return T(t)+r}function T(e){let t={9:`[0-9]`,a:`\\p{L}`,"*":`[\\p{L}0-9]`};return Array.from(e,e=>t[e]??E(e)).join(``)}function E(e){return/[\p{L}\p{N}]/u.test(e)?e:`\\u{${(e.codePointAt(0)??0).toString(16)}}`}function D(e){return Array.from(e,e=>k[e]??e).join(``)}var O,k;function A(){return(A=e((()=>{O={9:/^[0-9]$/,a:/^\p{L}$/u,"*":/^[\p{L}0-9]$/u},k={9:`0`,a:`A`,"*":`X`}})))()}var j,M;function N(){return(N=e((()=>{u(),g(),y(),A(),j=d(l),M=class extends j{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},type:{reflect:!0},placeholder:{reflect:!0},withClear:{type:Boolean,attribute:`with-clear`,reflect:!0},passwordToggle:{type:Boolean,attribute:`password-toggle`,reflect:!0},mask:{reflect:!0},minlength:{type:Number,reflect:!0},maxlength:{type:Number,reflect:!0},pattern:{reflect:!0},autocomplete:{reflect:!0},inputmode:{reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0}};static css=[l.css,_,v];isComposing=!1;typedValue;constructor(){super(),this.mask=``,this.withoutLabel=!1,this.addEventListener(`compositionend`,this.handleCompositionEnd),s(this)}willUpdate(e){this.mask&&!this.isComposing&&this.formatValue(),this.updateNativePattern(),super.willUpdate(e),(!this.passwordToggle||this.disabled)&&(this.passwordVisible=!1)}firstUpdated(e){this.updateNativePattern(),super.firstUpdated(e)}formatValue(){this.valueHasChanged&&this.value===this.typedValue||(this.valueHasChanged?this.value=x(this.value??``,this.mask):this.defaultValue&&=x(this.defaultValue,this.mask))}updateNativePattern(){this.pattern===void 0&&(this.mask?this.input?.setAttribute(`pattern`,w(this.mask)):this.input?.removeAttribute(`pattern`))}setValue(e,t){super.setValue(e,this.type===`password`?null:t)}updated(e){super.updated(e),this.shadowRoot?.querySelector(`[part="clear-button"]`)?.removeAttribute(`tabindex`)}handleInput(e){this.isComposing=e.isComposing,this.isComposing||this.applyMaskToInput(e.inputType),super.handleInput(e)}handleCompositionEnd=()=>{let{value:e}=this;this.isComposing=!1,this.applyMaskToInput(`insertText`),this.value!==e&&this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))};applyMaskToInput(e){let{input:t,mask:n}=this;if(!t||!n)return;let{value:r}=t,i=C(r,t.selectionStart??r.length,n);t.value=e.startsWith(`delete`)?b(r,n):x(r,n);let a=e===`deleteContentForward`&&t.value===this.value?i+1:i;this.value=t.value,this.typedValue=t.value,t.selectionStart!==null&&t.setSelectionRange(a,a)}validationTerm(e){let{localize:t}=this;return e.typeMismatch?t.adsTerm(this.type===`url`?`invalidUrl`:`invalidEmail`):e.patternMismatch&&this.mask&&!this.pattern?t.adsTerm(`incompleteMask`,D(this.mask)):e.patternMismatch?t.adsTerm(`patternMismatch`):e.tooShort?t.adsTerm(`tooShort`,this.minlength??0):e.tooLong?t.adsTerm(`tooLong`,this.maxlength??0):super.validationTerm(e)}},customElements.define(`ads-input`,M)})))()}var P,F,I;function L(){return(L=e((()=>{o(),N(),P={title:`Composants/ads-input`,component:`ads-input`,args:{label:`Adresse e-mail`,hint:`Pour recevoir le devis`,error:``,name:`email`,value:``,required:!0,disabled:!1,readonly:!1,size:`medium`,type:`email`,placeholder:``,withClear:!1,passwordToggle:!1,mask:``,minlength:void 0,maxlength:void 0,pattern:void 0,autocomplete:`email`,inputmode:void 0,autofocus:!1,withoutLabel:!1,lang:``,labelSlot:``,hintSlot:``,start:``,end:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`select`,options:[`small`,`medium`,`large`]},type:{control:`select`,options:[`text`,`email`,`password`,`search`,`tel`,`url`]},placeholder:{control:`text`},withClear:{control:`boolean`},passwordToggle:{control:`boolean`},mask:{control:`text`},minlength:{control:`number`},maxlength:{control:`number`},pattern:{control:`text`},autocomplete:{control:`text`},inputmode:{control:`select`,options:[void 0,`text`,`numeric`,`decimal`,`tel`,`email`,`url`]},autofocus:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]},labelSlot:{control:`text`,description:`Slot label`,table:{category:`slots`}},hintSlot:{control:`text`,description:`Slot hint`,table:{category:`slots`}},start:{control:`text`,description:`Slot start`,table:{category:`slots`}},end:{control:`text`,description:`Slot end`,table:{category:`slots`}}},render:e=>r`<ads-input
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??a}
			value=${e.value??a}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			type=${e.type}
			placeholder=${e.placeholder}
			?with-clear=${e.withClear}
			?password-toggle=${e.passwordToggle}
			mask=${e.mask}
			minlength=${e.minlength??a}
			maxlength=${e.maxlength??a}
			pattern=${e.pattern??a}
			autocomplete=${e.autocomplete??a}
			inputmode=${e.inputmode??a}
			?autofocus=${e.autofocus}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
			>${e.labelSlot?r`<span slot="label">${e.labelSlot}</span>`:a}${e.hintSlot?r`<span slot="hint">${e.hintSlot}</span>`:a}${e.start?r`<span slot="start">${e.start}</span>`:a}${e.end?r`<span slot="end">${e.end}</span>`:a}</ads-input
		>`},F={},I=[`Playground`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{}`,...F.parameters?.docs?.source}}}})))()}L();export{F as Playground,I as __namedExportsOrder,P as default};