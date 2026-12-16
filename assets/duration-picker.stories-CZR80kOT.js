import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-gu3n7OfI.js";import{c as n,h as r,t as i}from"./lit-C-yi4tJF.js";import{t as a}from"./icon-BtB9SlAV.js";import{n as o}from"./default-options-CATmW9KE.js";import{r as s,t as c}from"./live-s5CaKKpb.js";import{a as l,r as u}from"./form-field-DUSOxfUR.js";import{n as d,r as f}from"./own-field-RRr1trqn.js";import{i as p,n as m,r as h,t as g}from"./value-field--OCnrDUZ.js";import{a as _,i as v,n as y,r as b}from"./duration-Db0GM7C_.js";function x(e){/\D/.test(e.data?.trim()??``)&&e.preventDefault()}var S,C,w,T,E;function D(){return(D=e((()=>{a(),i(),c(),v(),l(),t(),d(),h(),m(),S=`days hours minutes`,C=new Map(y.map(e=>[`${e}s`,e])),w=9,T=10**w-1,E=class extends g{static properties={...g.properties,units:{reflect:!0},withoutSteppers:{type:Boolean,attribute:`without-steppers`,reflect:!0}};static styles=[f,u,p,r`
			.units {
				display: flex;
				flex-wrap: wrap;
				gap: var(--wa-space-xs);
				inline-size: 100%;
			}

			.units .box {
				flex: 1 1 11em;
				inline-size: auto;
			}

			.units label {
				margin-inline-end: var(--wa-space-xs);
				color: var(--wa-color-text-quiet);
			}

			.units .clear {
				flex: none;
			}

			:host(:disabled) .units label {
				color: inherit;
			}
		`];amounts={};typedDigits={};constructor(){super(),this.units=S,this.withoutSteppers=!1,o(this)}willUpdate(e){e.has(`units`)&&this.warnUnknownUnits(),super.willUpdate(e)}get givenUnits(){return(this.units||``).split(/\s+/).filter(Boolean)}warnUnknownUnits(){let e=this.givenUnits.filter(e=>!C.has(e));e.length>0&&console.warn(`ads-duration-picker : unités inconnues, « ${e.join(` `)} ».`,this)}get shownUnits(){let e=this.givenUnits.filter(e=>C.has(e)),t=e.length>0?e:S.split(` `);return y.filter(e=>t.includes(`${e}s`))}readValue(){return b(this.amounts)}showValue(e){this.amounts=_(e)??{},this.typedDigits={}}get texts(){return[]}commit(){this.typedDigits={},super.commit()}render(){let{shownUnits:e,localize:t}=this,r=this.renderClear(this.value!==``),i=this.required?t.adsTerm(`required`):``;return n`${this.renderField(n`<div class="units" role="group" aria-labelledby="label">
					${e.map(e=>this.renderUnit(e))} ${r?n`<div class="box clear">${r}</div>`:``}
				</div>`,e[0])}<span id="required" lang=${t.lang()} hidden>${i}</span>`}renderUnit(e){let t=this.amounts[e],r=this.nameOf(e);return n`<div class="box" part="base">
			<input
				id=${e}
				type="text"
				role="spinbutton"
				inputmode="numeric"
				autocomplete="off"
				maxlength=${w}
				aria-labelledby="label ${e}-label"
				aria-describedby="hint error"
				aria-valuemin="0"
				aria-valuenow=${t??``}
				.value=${s(this.typedDigits[e]??String(t??``))}
				?disabled=${this.disabled}
				?readonly=${this.readonly}
				@beforeinput=${x}
				@input=${this.handleInput}
				@keydown=${this.handleKeydown}
			/>
			<label id="${e}-label" for=${e} lang=${this.localize.lang()}>${r}</label>
			${this.withoutSteppers?``:n`${this.renderStepper(e,-1)}${this.renderStepper(e,1)}`}
		</div>`}renderStepper(e,t){let r=this.localize.term(t===1?`increment`:`decrement`);return n`<button
			type="button"
			tabindex="-1"
			aria-label="${r}, ${this.nameOf(e)}"
			?disabled=${this.disabled||this.readonly||t===-1&&this.amounts[e]===0}
			@click=${n=>{this.handleStepperClick(n,e,t)}}
		>
			<wa-icon library="system" name=${t===1?`plus`:`minus`} variant="solid"></wa-icon>
		</button>`}nameOf(e){return new Intl.NumberFormat(this.localize.lang(),{style:`unit`,unit:e,unitDisplay:`long`}).formatToParts(2).find(({type:e})=>e===`unit`)?.value??e}findProblem(){if(this.required&&!this.value)return{flags:{valueMissing:!0},message:this.localize.adsTerm(`valueMissing`),inputIds:this.shownUnits}}setAmount(e,t){this.amounts={...this.amounts,[e]:t}}move(e,t){let n=Math.min(Math.max((this.amounts[e]??0)+t,0),T);this.readonly||n===this.amounts[e]||(this.setAmount(e,n),this.handleChoice())}handleStepperClick(e,t,n){e.pointerType!==`touch`&&this.shadowRoot?.getElementById(t)?.focus(),this.move(t,n)}handleInput=e=>{let{id:t,value:n}=e.target,r=n.replace(/\D/g,``).slice(0,w);this.typedDigits={...this.typedDigits,[t]:r},this.setAmount(t,r?Number(r):void 0),this.handleTyping()};handleKeydown=e=>{let t=e.target.id;e.key===`ArrowUp`||e.key===`ArrowDown`?(e.preventDefault(),this.move(t,e.key===`ArrowUp`?1:-1)):e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),this.submitForm())}},customElements.define(`ads-duration-picker`,E)})))()}var O,k,A;function j(){return(j=e((()=>{i(),D(),O={title:`Composants/ads-duration-picker`,component:`ads-duration-picker`,args:{label:`Temps passé`,hint:`Trajet compris`,error:``,name:`duree`,value:`P1DT3H30M`,units:`days hours minutes`,withoutSteppers:!1,required:!0,disabled:!1,readonly:!1,size:`medium`,withClear:!1,withoutLabel:!1,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},units:{control:`select`,options:[`days hours minutes`,`hours minutes`,`minutes`,`years months days`,`hours minutes seconds`]},withoutSteppers:{control:`boolean`},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},withClear:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>n`<ads-duration-picker
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??``}
			value=${e.value}
			units=${e.units}
			?without-steppers=${e.withoutSteppers}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			?with-clear=${e.withClear}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
		></ads-duration-picker>`},k={},A=[`Playground`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source}}}})))()}j();export{k as Playground,A as __namedExportsOrder,O as default};