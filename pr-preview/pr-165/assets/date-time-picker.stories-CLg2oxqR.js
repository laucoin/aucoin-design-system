import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,i as n,t as r}from"./lit-C-yi4tJF.js";import{a as i,i as a,r as o}from"./calendar-D-0SPwNl.js";import{a as s,r as c}from"./form-field-DGRf4E33.js";import{n as l}from"./default-options-CATmW9KE.js";import{a as u,i as d,n as f,r as p,t as m}from"./moment-entry-B-zfM8M1.js";import{n as h,r as g}from"./time-entry-D44XxulU.js";import{n as _,r as v}from"./own-field-DaXduu0L.js";import{i as y,n as b,r as x,t as S}from"./value-field-E8ix55wL.js";var C,w;function T(){return(T=e((()=>{r(),u(),a(),s(),f(),_(),x(),h(),b(),C=`input`,w=class extends S{static properties={...S.properties,withTime:{type:Boolean,attribute:`with-time`,reflect:!0},timeRequired:{type:Boolean,attribute:`time-required`,reflect:!0},timeStep:{type:Number,attribute:`time-step`,reflect:!0},min:{reflect:!0},max:{reflect:!0},firstDayOfWeek:o,isDateDisabled:{attribute:!1}};static styles=[v,c,y,g,p];calendar=new d(this,()=>this,e=>{this.chooseDay(e)});entry=new m(this,{date:C,time:`time`},()=>this,{...this.entryListener,onOpen:this.calendar.open});constructor(){super(),this.withTime=!1,this.timeRequired=!1,this.timeStep=30,this.min=``,this.max=``,this.firstDayOfWeek=void 0,this.isDateDisabled=void 0,l(this)}willUpdate(e){this.warnUnreadableLimits(e,i),e.has(`withTime`)&&this.acceptValue(),super.willUpdate(e)}readValue(){return this.entry.value}showValue(e){this.entry.set(e)}get texts(){return this.entry.texts}render(){let e=t`${this.renderClear(!this.entry.isEmpty)} ${this.calendar.renderButton()}
		${this.calendar.render({value:this.entry.date.text.value})}`;return this.renderField(t`<div class="moment">
				<span id="time-label" hidden lang=${this.localize.lang()}>${this.localize.term(`time`)}</span>
				${this.entry.render({time:{ids:`label time-label`}},e)}
			</div>`)}chooseDay(e){this.entry.date.text.set(e),this.shadowRoot?.getElementById(C)?.focus(),this.calendar.close(),this.handleChoice()}findProblem(){let e=this.entry.findProblem();return e||this.value||!this.required?e:{flags:{valueMissing:!0},message:this.localize.adsTerm(`valueMissing`),inputIds:[C]}}},customElements.define(`ads-date-time-picker`,w)})))()}var E,D,O,k;function A(){return(A=e((()=>{r(),T(),E=e=>[0,6].includes(new Date(`${e}T00:00Z`).getUTCDay()),D={title:`Composants/ads-date-time-picker`,component:`ads-date-time-picker`,args:{label:`Début de l'intervention`,hint:`Du lundi au vendredi, à partir du 1er octobre`,error:``,name:`debut`,value:`2026-10-14`,withTime:!0,timeRequired:!1,timeStep:30,min:`2026-10-01`,max:``,isDateDisabled:`Week-ends`,required:!0,disabled:!1,readonly:!1,size:`medium`,withClear:!0,withoutLabel:!1,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},withTime:{control:`boolean`},timeRequired:{control:`boolean`},timeStep:{control:{type:`number`,min:5}},min:{control:`text`},max:{control:`text`},firstDayOfWeek:{control:`select`,options:[void 0,0,1,6]},isDateDisabled:{control:`select`,options:[`Aucun jour`,`Week-ends`],mapping:{"Aucun jour":void 0,"Week-ends":E}},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},withClear:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`,`en-GB`]}},render:e=>t`<ads-date-time-picker
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??``}
			value=${e.value}
			?with-time=${e.withTime}
			?time-required=${e.timeRequired}
			time-step=${e.timeStep}
			min=${e.min}
			max=${e.max}
			first-day-of-week=${e.firstDayOfWeek??n}
			.isDateDisabled=${e.isDateDisabled}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			?with-clear=${e.withClear}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
		></ads-date-time-picker>`},O={},k=[`Playground`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{}`,...O.parameters?.docs?.source}}}})))()}A();export{O as Playground,k as __namedExportsOrder,D as default};