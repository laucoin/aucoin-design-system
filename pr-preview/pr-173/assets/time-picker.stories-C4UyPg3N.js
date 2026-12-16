import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-BbnFAcqU.js";import{c as n,h as r,i,n as a,t as o}from"./lit-C-yi4tJF.js";import{t as s}from"./icon-DtEzXUjd.js";import{n as c,t as l}from"./class-map-BKyJsXrQ.js";import{r as u,t as d}from"./live-D0a9yw4M.js";import{a as f,i as p,n as m,r as h,t as ee}from"./form-field-BJrO8k9i.js";import{n as g}from"./default-options-CATmW9KE.js";import{n as _,t as v}from"./form-associated-group-D8HGlp2d.js";import{t as y}from"./popup-pnOgSs_b.js";var b,x,S;function C(){return(C=e((()=>{o(),_(),m(),f(),b=class extends a{internals=this.attachInternals();customStates={set:(e,t)=>{t?this.internals.states.add(e):this.internals.states.delete(e)}};hasSlotController={test:e=>this.querySelector(`:scope > [slot="${e}"]`)!==null};firstUpdated(e){super.firstUpdated(e),this.shadowRoot?.addEventListener(`slotchange`,()=>{this.requestUpdate()})}},x=ee(v(b)),S=r`
	${p}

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
`})))()}var w;function T(){return(T=e((()=>{o(),w=r`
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
`})))()}function E(e){return O.test(e)}function te(e){let t=k.exec(e.trim());if(!t)return;let[,n,r,i,a]=t,o=a?ne(Number(n),a.toLowerCase()===`p`):Number(n),s=`${N(o)}:${N(Number(r??i??0))}`;return E(s)?s:void 0}function ne(e,t){return e<1||e>A?NaN:e%A+(t?A:0)}function D(e,t){let n=new Intl.DateTimeFormat(t,{hour:`numeric`,minute:`2-digit`,timeZone:`UTC`});return n.resolvedOptions().hour12?n.format(new Date(`2026-01-01T${e}Z`)).replace(/\s/g,` `):e}function re(e,{min:t,max:n}){return Array.from({length:Math.ceil(M/e)},(t,n)=>{let r=n*e;return`${N(Math.floor(r/j))}:${N(r%j)}`}).filter(e=>(!t||e>=t)&&(!n||e<=n))}var O,k,A,j,M,N;function P(){return(P=e((()=>{O=/^([01]\d|2[0-3]):[0-5]\d$/,k=/^(\d{1,2})(?:\s*[:h.]\s*(\d{1,2})?|(\d{2}))?\s*(?:([ap])\.?\s*m\.?)?$/i,A=12,j=60,M=1440,N=e=>String(e).padStart(2,`0`)})))()}function F(e,t){let n=e==null||e===``?NaN:Number(e);return Number.isFinite(n)?n:t}var I;function L(){return(L=e((()=>{I=class{writing;value=``;typed;typedLanguage=``;constructor(e){this.writing=e}type(e,t){this.typed=e,this.typedLanguage=t,this.value=this.writing.read(e,t)??``}translate(e){this.typed!==void 0&&e!==this.typedLanguage&&(this.value?this.typed=void 0:this.type(this.typed,e))}settle(){this.isUnreadable||(this.typed=void 0)}set(e){this.typed=void 0,this.value=this.writing.isValue(e)?e:``}shown(e){return this.typed??(this.value&&this.writing.write(this.value,e))}get isEmpty(){return!this.value&&!this.typed}get isUnreadable(){return!this.value&&!!this.typed?.trim()}}})))()}function R(e){return e&&E(e)?e:void 0}function z(e){e.preventDefault()}var B,V,H;function U(){return(U=e((()=>{s(),y(),o(),l(),d(),t(),P(),L(),B=5,V=class{host;id;options;listener;text=new I({read:te,write:D,isValue:E});isOpen=!1;activeSlot=``;constructor(e,t,n,r){this.host=e,this.id=t,this.options=n,this.listener=r,e.addController(this)}hostDisconnected(){this.close()}hostUpdate(){this.isOpen&&!this.canChange&&this.close()}hostUpdated(){this.isOpen&&this.showActiveSlot()}handleReposition=e=>{e.stopPropagation(),this.showActiveSlot()};showActiveSlot=()=>{this.host.shadowRoot?.getElementById(this.slotId(this.activeSlot))?.scrollIntoView({block:`nearest`})};render(e,t){let{localize:r}=this.host,{required:a,disabled:o,readonly:s}=this.options();return n`<div id="${this.id}-box" class="box" part="base">
				<input
					id=${this.id}
					type="text"
					role="combobox"
					autocomplete="off"
					aria-labelledby=${e??i}
					aria-describedby="hint error"
					aria-haspopup="listbox"
					aria-expanded=${this.isOpen?`true`:`false`}
					aria-controls=${this.isOpen?`${this.id}-list`:i}
					aria-activedescendant=${this.isOpen?this.slotId(this.activeSlot):i}
					placeholder=${r.adsTerm(`timePlaceholder`)}
					.value=${u(this.text.shown(r.lang()))}
					?required=${a}
					?disabled=${o}
					?readonly=${s}
					@input=${this.handleInput}
					@keydown=${this.handleKeydown}
					@blur=${this.close}
				/>
				${t}
				<button
					type="button"
					tabindex="-1"
					id="${this.id}-button"
					aria-label=${r.term(`chooseTime`)}
					aria-labelledby="${this.id}-button ${e??`label`}"
					aria-expanded=${this.isOpen?`true`:`false`}
					aria-controls=${this.isOpen?`${this.id}-list`:i}
					?disabled=${!this.canChange}
					@mousedown=${z}
					@click=${this.handleToggle}
				>
					<wa-icon library="system" name="clock" variant="regular"></wa-icon>
				</button>
			</div>
			${this.isOpen?this.renderList(e??`label`):i}`}renderList(e){let{localize:t}=this.host;return n`<wa-popup
			class="popup"
			active
			anchor="${this.id}-box"
			placement="bottom-start"
			flip
			shift
			sync="width"
			auto-size="vertical"
			@wa-reposition=${this.handleReposition}
		>
			<ul
				id="${this.id}-list"
				class="slots"
				role="listbox"
				tabindex="-1"
				lang=${t.lang()}
				aria-labelledby=${e}
				@mousedown=${z}
			>
				${this.slots.map(e=>this.renderSlot(e))}
			</ul>
		</wa-popup>`}renderSlot(e){return n`<li
			id=${this.slotId(e)}
			class=${c({active:e===this.activeSlot})}
			role="option"
			aria-selected=${e===this.text.value?`true`:`false`}
			@click=${()=>{this.choose(e)}}
		>
			<wa-icon library="system" name="check" variant="solid"></wa-icon>${D(e,this.host.localize.lang())}
		</li>`}findProblem(){let{localize:e}=this.host,t=t=>D(t,e.lang()),n=(e,t)=>({flags:e,message:t,inputIds:[this.id]}),{value:r}=this.text,{min:i,max:a}=this.limits;if(this.text.isUnreadable)return n({badInput:!0},e.adsTerm(`invalidTime`,t(`14:30`)));if(r&&i&&r<i)return n({rangeUnderflow:!0},e.adsTerm(`timeTooEarly`,t(i)));if(r&&a&&r>a)return n({rangeOverflow:!0},e.adsTerm(`timeTooLate`,t(a)))}slotId(e){return`${this.id}-${e.replace(`:`,``)}`}get canChange(){let{disabled:e,readonly:t}=this.options();return!e&&!t}get limits(){let{min:e,max:t}=this.options();return{min:R(e),max:R(t)}}get slots(){let e=Math.round(F(this.options().step,30));return re(Math.max(B,e),this.limits)}open(){let{slots:e}=this;this.canChange&&e.length!==0&&(this.activeSlot=e.find(e=>e>=this.text.value)??e.at(-1)??``,this.isOpen=!0,document.addEventListener(`pointerdown`,this.closeFromOutside),this.host.requestUpdate())}close=()=>{this.isOpen=!1,document.removeEventListener(`pointerdown`,this.closeFromOutside),this.host.requestUpdate()};choose(e){this.close(),this.text.set(e),this.listener.onChoice()}move(e){if(!this.isOpen){this.open();return}let{slots:t}=this,n=t.indexOf(this.activeSlot)+e;this.activeSlot=t[Math.min(Math.max(n,0),t.length-1)]??``,this.host.requestUpdate()}handleInput=e=>{this.text.type(e.target.value,this.host.localize.lang()),this.close(),this.listener.onTyping()};handleKeydown=e=>{e.isComposing||(e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),this.move(e.key===`ArrowDown`?1:-1)):e.key===`Enter`?(e.preventDefault(),this.isOpen?this.choose(this.activeSlot):this.listener.onEnter()):e.key===`Escape`&&this.isOpen&&(e.preventDefault(),e.stopPropagation(),this.close()))};handleToggle=e=>{this.isOpen?this.close():this.open(),e.pointerType!==`touch`&&this.host.shadowRoot?.getElementById(this.id)?.focus()};closeFromOutside=e=>{let t=[`${this.id}-box`,`${this.id}-list`].map(e=>this.host.shadowRoot?.getElementById(e));e.composedPath().some(e=>t.includes(e))||this.close()}},H=r`
	.slots {
		box-sizing: border-box;
		max-block-size: min(calc(6 * var(--wa-form-control-height)), var(--auto-size-available-height, 100vh));
		margin: 0;
		padding: var(--wa-space-2xs);
		overflow: auto;
		list-style: none;
	}

	.slots li {
		display: flex;
		align-items: center;
		gap: var(--wa-space-xs);
		min-block-size: var(--wa-space-l);
		padding: var(--wa-space-2xs) var(--wa-space-xs);
		border-radius: var(--wa-border-radius-s);
		cursor: pointer;
	}

	.slots li wa-icon {
		visibility: hidden;
	}

	.slots li[aria-selected="true"] {
		font-weight: var(--wa-font-weight-bold);
	}

	.slots li[aria-selected="true"] wa-icon {
		visibility: visible;
	}

	.slots li.active {
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}

	@media (hover: hover) {
		.slots li:not(.active):hover {
			background-color: var(--wa-color-neutral-fill-quiet);
		}
	}

	@media (forced-colors: active) {
		.slots li.active {
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}
	}
`})))()}var W,G;function K(){return(K=e((()=>{s(),o(),t(),C(),W=x,G=class extends W{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},defaultValue:{attribute:`value`,reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},withClear:{type:Boolean,attribute:`with-clear`,reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0}};static shadowRootOptions={mode:`open`,delegatesFocus:!0};entryListener={onTyping:()=>{this.handleTyping()},onChoice:()=>{this.handleChoice()},onEnter:()=>void this.submitForm()};isValueChanged=!1;isJustCommitted=!1;isBeingEdited=!1;committedValue=``;constructor(){super(),this.label=``,this.hint=``,this.name=null,this.defaultValue=null,this.required=!1,this.readonly=!1,this.withClear=!1,this.withoutLabel=!1,this.addEventListener(`focusout`,this.handleFocusOut)}get value(){return this.readValue()}set value(e){this.isValueChanged=!0,(!this.matches(`:focus-within`)&&!this.isJustCommitted||(e??``)!==this.value)&&this.give(e??``)}willUpdate(e){let t=this.localize.lang();for(let e of this.texts)e.translate(t);super.willUpdate(e)}acceptValue(){this.isBeingEdited||(this.committedValue=this.value)}give(e){this.isBeingEdited=!1,this.showValue(e),this.committedValue=this.readValue(),e&&!this.committedValue&&console.warn(`${this.localName} : la valeur « ${e} » est illisible.`,this),this.requestUpdate()}focus(e){this.inputToFix?.focus(e)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===`value`&&!this.isValueChanged&&this.give(n??``)}warnUnreadableLimits(e,t){for(let n of[`min`,`max`]){let r=Reflect.get(this,n);e.has(n)&&typeof r==`string`&&r&&!t(r)&&console.warn(`${this.localName} : ${n} « ${r} » est illisible.`,this)}}renderField(e,t=`input`){return n`<label id="label" part="form-control-label" class="has-label" for=${t}
				><slot name="label">${this.label}</slot></label
			>
			${e}
			<div id="hint" ?hidden=${!this.hint&&!this.hasSlotController.test(`hint`)}>
				<slot name="hint">${this.hint}</slot>
			</div>
			${super.render()}`}renderClear(e){if(this.withClear&&e&&!this.disabled&&!this.readonly)return n`<button type="button" aria-label=${this.localize.term(`clearEntry`)} @click=${this.handleClear}>
			<wa-icon library="system" name="circle-xmark" variant="regular"></wa-icon>
		</button>`}handleClear=()=>{this.showValue(``),this.handleChoice(),this.inputs[0]?.focus()};handleTyping(){this.isValueChanged=!0,this.isBeingEdited=!0,this.requestUpdate()}handleChoice(){this.handleTyping(),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.commit()}commit(){this.isBeingEdited=!1;for(let e of this.texts)e.settle();this.requestUpdate(),this.value!==this.committedValue&&(this.committedValue=this.value,this.isJustCommitted=!0,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),setTimeout(()=>{this.isJustCommitted=!1}))}async submitForm(){this.commit(),await this.updateComplete;let e=Array.from(this.form?.elements??[]).find(e=>`type`in e&&e.type===`submit`);e instanceof HTMLElement&&e.click()}handleFocusOut=e=>{e.relatedTarget instanceof Node&&this.contains(e.relatedTarget)||this.commit()};get problem(){return this.readonly?void 0:this.findProblem()}groupValidity(){return this.problem?.flags??{}}validationTerm(){return this.problem?.message}get describedControl(){return this.shadowRoot?.querySelector(`[role="group"]`)??this.inputToFix}get inputToFix(){return this.shadowRoot?.getElementById(this.problem?.inputIds[0]??``)??this.inputs[0]??null}get inputs(){return Array.from(this.shadowRoot?.querySelectorAll(`input`)??[])}updated(e){super.updated(e),this.markInvalidInputs()}markInvalidInputs(){let e=!!this.shadowRoot?.getElementById(`error`)?.textContent.trim(),t=this.error?void 0:this.problem?.inputIds;for(let n of this.inputs)e&&(t?.includes(n.id)??!0)?n.setAttribute(`aria-invalid`,`true`):n.removeAttribute(`aria-invalid`)}groupFormValue(){let e=new FormData;return this.name&&e.set(this.name,this.value),e}groupState(){let e=new FormData;return e.set(`value`,this.value),e}formStateRestoreCallback(e){let t=e.get(`value`);typeof t==`string`&&(this.value=t)}formResetCallback(){this.isValueChanged=!1,this.give(this.defaultValue??``),super.formResetCallback()}}})))()}var q,J;function Y(){return(Y=e((()=>{f(),C(),T(),P(),U(),K(),q=`input`,J=class extends G{static properties={...G.properties,min:{reflect:!0},max:{reflect:!0},step:{type:Number,reflect:!0}};static styles=[S,h,w,H];entry=new V(this,q,()=>this,this.entryListener);constructor(){super(),this.min=``,this.max=``,this.step=30,g(this)}willUpdate(e){this.warnUnreadableLimits(e,E),super.willUpdate(e)}readValue(){return this.entry.text.value}showValue(e){this.entry.text.set(e)}get texts(){return[this.entry.text]}render(){return this.renderField(this.entry.render(void 0,this.renderClear(!this.entry.text.isEmpty)))}findProblem(){let e=this.entry.findProblem();return e||this.value||!this.required?e:{flags:{valueMissing:!0},message:this.localize.adsTerm(`valueMissing`),inputIds:[q]}}},customElements.define(`ads-time-picker`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{o(),Y(),X={title:`Composants/ads-time-picker`,component:`ads-time-picker`,args:{label:`Heure du rendez-vous`,hint:`De 8 h à 18 h`,error:``,name:`heure`,value:``,min:`08:00`,max:`18:00`,step:30,required:!0,disabled:!1,readonly:!1,size:`medium`,withClear:!0,withoutLabel:!1,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},min:{control:`text`},max:{control:`text`},step:{control:{type:`number`,min:5}},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},withClear:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`,`en-GB`]}},render:e=>n`<ads-time-picker
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??``}
			value=${e.value}
			min=${e.min}
			max=${e.max}
			step=${e.step}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			?with-clear=${e.withClear}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
		></ads-time-picker>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};