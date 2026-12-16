import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{n as a,r as o}from"./civil-date-CC2RUpuh.js";import{a as s,i as c,o as l,r as u}from"./calendar-BMFzWpta.js";import{a as d,r as f}from"./form-field-BTvdrHhD.js";import{n as p}from"./default-options-CATmW9KE.js";import{a as m,i as h,n as g,r as _,t as v}from"./moment-entry-Chr7ka0O.js";import{a as y,c as b,i as x,n as S,o as C,r as w,t as T}from"./value-field-7BMV7Bej.js";function E(e,t){let n=Math.min(e.length,t.length);return e.slice(0,n)<=t.slice(0,n)}var D;function O(){return(O=e((()=>{i(),D=n`
	.period {
		display: flex;
		flex-wrap: wrap;
		gap: var(--wa-space-s);
		inline-size: 100%;
	}

	.bound {
		flex: 1 1 18em;
		min-inline-size: 0;
	}

	.entry-label {
		display: block;
		margin-block-end: var(--wa-space-2xs);
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
		overflow-wrap: anywhere;
	}

	.instruction {
		margin: var(--wa-space-xs) 0 0;
		color: var(--wa-color-text-quiet);
		text-align: center;
	}
`})))()}function k(e,{text:n,lang:r}){let i=`${e}-label`;return{ids:i,label:t`<label id=${i} class="entry-label" for=${e} lang=${r}>${n}</label>`}}var A,j,M;function N(){return(N=e((()=>{i(),m(),a(),c(),d(),g(),y(),w(),b(),S(),O(),A=`start`,j=`end`,M=class extends T{static properties={...T.properties,startLabel:{attribute:`start-label`,reflect:!0},endLabel:{attribute:`end-label`,reflect:!0},min:{reflect:!0},max:{reflect:!0},firstDayOfWeek:u,isDateDisabled:{attribute:!1}};static styles=[C,f,x,_,D];calendar=new h(this,()=>this,e=>{this.chooseDay(e)});momentListener={...this.entryListener,onOpen:this.calendar.open};start=this.createMoment(A);end=this.createMoment(j);constructor(){super(),this.startLabel=``,this.endLabel=``,this.min=``,this.max=``,this.firstDayOfWeek=void 0,this.isDateDisabled=void 0,p(this)}createMoment(e){return new v(this,{date:e,time:`${e}-time`},()=>this.momentOptions,this.momentListener)}get momentOptions(){let{min:e,max:t,isDateDisabled:n,required:r,disabled:i,readonly:a}=this;return{min:e,max:t,isDateDisabled:n,required:r,disabled:i,readonly:a,withTime:!1,timeRequired:!1,timeStep:30}}willUpdate(e){this.warnUnreadableLimits(e,s),super.willUpdate(e)}readValue(){let{start:e,end:t}=this;return e.value&&t.value?`${e.value}/${t.value}`:``}showValue(e){let t=e.split(`/`),[n=``,r=``]=t.length===2&&t.every(e=>o(e))?t:[];this.start.set(n),this.end.set(r)}get texts(){return[...this.start.texts,...this.end.texts]}get labels(){let{localize:e}=this,t=(t,n)=>({text:t||e.adsTerm(n),lang:e.langOf(t)});return{start:t(this.startLabel,`periodStart`),end:t(this.endLabel,`periodEnd`)}}render(){let{start:e,end:n,labels:r}=this,i=t`${this.renderClear(!e.isEmpty||!n.isEmpty)} ${this.calendar.renderButton()}
		${this.calendar.render({rangeStart:e.date.text.value,rangeEnd:n.date.text.value,instruction:this.instruction})}`;return this.renderField(t`<div class="period" role="group" aria-labelledby="label">
				${this.renderBound(e,r.start)} ${this.renderBound(n,r.end,i)}
			</div>`)}renderBound(e,n,r){let i=k(e.date.id,n);return t`<div class="bound moment">${e.render({date:i,time:i},r)}</div>`}chooseDay(e){let t=this.start.date.text,n=this.end.date.text;t.value&&!n.value&&E(t.value,e)?(n.set(e),this.finishChoice(j)):!t.value&&n.value&&E(e,n.value)?(t.set(e),this.finishChoice(A)):(t.set(e),n.isUnreadable||n.set(``)),this.handleChoice()}finishChoice(e){this.shadowRoot?.getElementById(e)?.focus(),this.calendar.close()}get instruction(){let{localize:e,start:t,end:n}=this,{value:r}=t.date.text;return!r||n.date.text.value?e.adsTerm(`chooseStart`):e.adsTerm(`chooseEnd`,l(r,e.lang(),{day:`numeric`,month:`long`}))}findProblem(){return this.findBoundProblem()??this.findMissingBound()??this.findOrderProblem()}findBoundProblem(){let{start:e,end:t,labels:n}=this,r=[{label:n.start.text,problem:e.findProblem()},{label:n.end.text,problem:t.findProblem()}].flatMap(({label:e,problem:t})=>t?[{...t,message:this.localize.adsTerm(`boundProblem`,e,t.message)}]:[]),[i]=r;if(i)return{flags:i.flags,message:r.map(({message:e})=>e).join(`. `),inputIds:r.flatMap(({inputIds:e})=>e)}}findMissingBound(){let{localize:e,start:t,end:n}=this,r={valueMissing:!0};if(t.isEmpty&&n.isEmpty){let t=e.adsTerm(`valueMissing`);return this.required?{flags:r,message:t,inputIds:[A,j]}:void 0}return t.isEmpty?{flags:r,message:e.adsTerm(`startMissing`),inputIds:[A]}:n.isEmpty?{flags:r,message:e.adsTerm(`endMissing`),inputIds:[j]}:void 0}findOrderProblem(){if(!this.value||E(this.start.value,this.end.value))return;let e=[j];return{flags:{rangeUnderflow:!0},message:this.localize.adsTerm(`endBeforeStart`),inputIds:e}}},customElements.define(`ads-date-time-range-picker`,M)})))()}var P,F,I,L;function R(){return(R=e((()=>{i(),N(),P=e=>[0,6].includes(new Date(`${e}T00:00Z`).getUTCDay()),F={title:`Composants/ads-date-time-range-picker`,component:`ads-date-time-range-picker`,args:{label:`Période du chantier`,hint:`Début et fin un jour ouvré`,error:``,name:`periode`,value:`2026-10-12/2026-10-16`,startLabel:``,endLabel:``,min:`2026-10-01`,max:``,isDateDisabled:`Week-ends`,required:!0,disabled:!1,readonly:!1,size:`medium`,withClear:!0,withoutLabel:!1,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},startLabel:{control:`text`},endLabel:{control:`text`},min:{control:`text`},max:{control:`text`},firstDayOfWeek:{control:`select`,options:[void 0,0,1,6]},isDateDisabled:{control:`select`,options:[`Aucun jour`,`Week-ends`],mapping:{"Aucun jour":void 0,"Week-ends":P}},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},withClear:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`,`en-GB`]}},render:e=>t`<ads-date-time-range-picker
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??``}
			value=${e.value}
			start-label=${e.startLabel}
			end-label=${e.endLabel}
			min=${e.min}
			max=${e.max}
			first-day-of-week=${e.firstDayOfWeek??r}
			.isDateDisabled=${e.isDateDisabled}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			?with-clear=${e.withClear}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
		></ads-date-time-range-picker>`},I={},L=[`Playground`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{}`,...I.parameters?.docs?.source}}}})))()}R();export{I as Playground,L as __namedExportsOrder,F as default};