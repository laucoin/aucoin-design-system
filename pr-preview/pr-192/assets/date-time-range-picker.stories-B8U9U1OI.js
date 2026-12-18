import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{n as a}from"./default-options-CATmW9KE.js";import{n as o,r as s}from"./civil-date-CC2RUpuh.js";import{a as c,i as l,o as u,r as d}from"./calendar-BKsVebPR.js";import{a as f,r as p}from"./form-field-CaEv62EH.js";import{a as m,i as h,n as g,r as _,t as v}from"./moment-entry-C91plcpm.js";import{n as y,r as b}from"./time-entry-Kcl-PanA.js";import{n as x,r as S}from"./own-field-aaS2PXLN.js";import{i as C,n as w,r as T,t as E}from"./value-field-Cp9nh480.js";import{n as D,t as O}from"./period-Xx19F2-2.js";var k;function A(){return(A=e((()=>{i(),k=n`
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
`})))()}function j(e,{text:n,lang:r}){let i=`${e}-label`;return{ids:i,label:t`<label id=${i} class="entry-label" for=${e} lang=${r}>${n}</label>`}}var M,N,P;function F(){return(F=e((()=>{i(),m(),o(),l(),f(),g(),x(),O(),T(),y(),w(),A(),M=`start`,N=`end`,P=class extends E{static properties={...E.properties,startLabel:{attribute:`start-label`,reflect:!0},endLabel:{attribute:`end-label`,reflect:!0},withTime:{type:Boolean,attribute:`with-time`,reflect:!0},timeRequired:{type:Boolean,attribute:`time-required`,reflect:!0},timeStep:{type:Number,attribute:`time-step`,reflect:!0},startTimeLabel:{attribute:`start-time-label`,reflect:!0},endTimeLabel:{attribute:`end-time-label`,reflect:!0},min:{reflect:!0},max:{reflect:!0},firstDayOfWeek:d,isDateDisabled:{attribute:!1}};static styles=[S,p,C,_,b,k];calendar=new h(this,()=>this,e=>{this.chooseDay(e)});momentListener={...this.entryListener,onOpen:this.calendar.open};start=this.createMoment(M);end=this.createMoment(N);constructor(){super(),this.startLabel=``,this.endLabel=``,this.withTime=!1,this.timeRequired=!1,this.timeStep=30,this.startTimeLabel=``,this.endTimeLabel=``,this.min=``,this.max=``,this.firstDayOfWeek=void 0,this.isDateDisabled=void 0,a(this)}createMoment(e){return new v(this,{date:e,time:`${e}-time`},()=>this,this.momentListener)}willUpdate(e){this.warnUnreadableLimits(e,c),e.has(`withTime`)&&this.acceptValue(),super.willUpdate(e)}readValue(){let{start:e,end:t}=this;return e.value&&t.value?`${e.value}/${t.value}`:``}showValue(e){let t=e.split(`/`),[n=``,r=``]=t.length===2&&t.every(e=>s(e))?t:[];this.start.set(n),this.end.set(r)}get texts(){return[...this.start.texts,...this.end.texts]}get labels(){let{localize:e}=this,t=(t,n)=>({text:t||e.adsTerm(n),lang:e.langOf(t)});return{start:t(this.startLabel,`periodStart`),end:t(this.endLabel,`periodEnd`),startTime:t(this.startTimeLabel,`periodStartTime`),endTime:t(this.endTimeLabel,`periodEndTime`)}}render(){let{start:e,end:n,labels:r}=this,i=t`${this.renderClear(!e.isEmpty||!n.isEmpty)} ${this.calendar.renderButton()}
		${this.calendar.render({rangeStart:e.date.text.value,rangeEnd:n.date.text.value,instruction:this.instruction})}`;return this.renderField(t`<div class="period" role="group" aria-labelledby="label">
				${this.renderBound(e,r.start,r.startTime)}
				${this.renderBound(n,r.end,r.endTime,i)}
			</div>`)}renderBound(e,n,r,i){let a={date:j(e.date.id,n),time:j(e.time.id,r)};return t`<div class="bound moment">${e.render(a,i)}</div>`}chooseDay(e){let t=this.start.date.text,n=this.end.date.text;t.value&&!n.value&&D(t.value,e)?(n.set(e),this.finishChoice(N)):!t.value&&n.value&&D(e,n.value)?(t.set(e),this.finishChoice(M)):(t.set(e),n.isUnreadable||n.set(``)),this.handleChoice()}finishChoice(e){this.shadowRoot?.getElementById(e)?.focus(),this.calendar.close()}get instruction(){let{localize:e,start:t,end:n}=this,{value:r}=t.date.text;return!r||n.date.text.value?e.adsTerm(`chooseStart`):e.adsTerm(`chooseEnd`,u(r,e.lang(),{day:`numeric`,month:`long`}))}findProblem(){return this.findBoundProblem()??this.findMissingBound()??this.findOrderProblem()}findBoundProblem(){let{start:e,end:t,labels:n}=this,r=[{label:n.start.text,problem:e.findProblem()},{label:n.end.text,problem:t.findProblem()}].flatMap(({label:e,problem:t})=>t?[{...t,message:this.localize.adsTerm(`boundProblem`,e,t.message)}]:[]),[i]=r;if(i)return{flags:i.flags,message:r.map(({message:e})=>e).join(`. `),inputIds:r.flatMap(({inputIds:e})=>e)}}findMissingBound(){let{localize:e,start:t,end:n}=this,r={valueMissing:!0};if(t.isEmpty&&n.isEmpty){let t=e.adsTerm(`valueMissing`);return this.required?{flags:r,message:t,inputIds:[M,N]}:void 0}return t.isEmpty?{flags:r,message:e.adsTerm(`startMissing`),inputIds:[M]}:n.isEmpty?{flags:r,message:e.adsTerm(`endMissing`),inputIds:[N]}:void 0}findOrderProblem(){if(!this.value||D(this.start.value,this.end.value))return;let{start:e,end:t}=this,n=[e.date.text.value===t.date.text.value?t.time.id:t.date.id];return{flags:{rangeUnderflow:!0},message:this.localize.adsTerm(`endBeforeStart`),inputIds:n}}},customElements.define(`ads-date-time-range-picker`,P)})))()}var I,L,R,z;function B(){return(B=e((()=>{i(),F(),I=e=>[0,6].includes(new Date(`${e}T00:00Z`).getUTCDay()),L={title:`Composants/ads-date-time-range-picker`,component:`ads-date-time-range-picker`,args:{label:`Période du chantier`,hint:`Début et fin un jour ouvré`,error:``,name:`periode`,value:`2026-10-12T09:00/2026-10-16T17:00`,startLabel:``,endLabel:``,withTime:!0,timeRequired:!1,timeStep:30,startTimeLabel:``,endTimeLabel:``,min:`2026-10-01`,max:``,isDateDisabled:`Week-ends`,required:!0,disabled:!1,readonly:!1,size:`medium`,withClear:!0,withoutLabel:!1,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},startLabel:{control:`text`},endLabel:{control:`text`},withTime:{control:`boolean`},timeRequired:{control:`boolean`},timeStep:{control:{type:`number`,min:5}},startTimeLabel:{control:`text`},endTimeLabel:{control:`text`},min:{control:`text`},max:{control:`text`},firstDayOfWeek:{control:`select`,options:[void 0,0,1,6]},isDateDisabled:{control:`select`,options:[`Aucun jour`,`Week-ends`],mapping:{"Aucun jour":void 0,"Week-ends":I}},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},withClear:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`,`en-GB`]}},render:e=>t`<ads-date-time-range-picker
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??``}
			value=${e.value}
			start-label=${e.startLabel}
			end-label=${e.endLabel}
			?with-time=${e.withTime}
			?time-required=${e.timeRequired}
			time-step=${e.timeStep}
			start-time-label=${e.startTimeLabel}
			end-time-label=${e.endTimeLabel}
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
		></ads-date-time-range-picker>`},R={},z=[`Playground`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{}`,...R.parameters?.docs?.source}}}})))()}B();export{R as Playground,z as __namedExportsOrder,L as default};