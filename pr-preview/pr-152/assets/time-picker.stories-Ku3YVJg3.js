import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,t as n}from"./lit-C-yi4tJF.js";import{a as r,r as i}from"./form-field-BoRVkLqq.js";import{n as a}from"./default-options-CATmW9KE.js";import{a as o,i as s,n as c,r as l,t as u}from"./time-entry-B_0sacab.js";import{n as d,r as f}from"./own-field-CwsSAxwF.js";import{i as p,n as m,r as h,t as g}from"./value-field-DQARXXsG.js";var _,v;function y(){return(y=e((()=>{r(),d(),h(),s(),c(),m(),_=`input`,v=class extends g{static properties={...g.properties,min:{reflect:!0},max:{reflect:!0},step:{type:Number,reflect:!0}};static styles=[f,i,p,l];entry=new u(this,_,()=>this,this.entryListener);constructor(){super(),this.min=``,this.max=``,this.step=30,a(this)}willUpdate(e){this.warnUnreadableLimits(e,o),super.willUpdate(e)}readValue(){return this.entry.text.value}showValue(e){this.entry.text.set(e)}get texts(){return[this.entry.text]}render(){return this.renderField(this.entry.render(void 0,this.renderClear(!this.entry.text.isEmpty)))}findProblem(){let e=this.entry.findProblem();return e||this.value||!this.required?e:{flags:{valueMissing:!0},message:this.localize.adsTerm(`valueMissing`),inputIds:[_]}}},customElements.define(`ads-time-picker`,v)})))()}var b,x,S;function C(){return(C=e((()=>{n(),y(),b={title:`Composants/ads-time-picker`,component:`ads-time-picker`,args:{label:`Heure du rendez-vous`,hint:`De 8 h à 18 h`,error:``,name:`heure`,value:``,min:`08:00`,max:`18:00`,step:30,required:!0,disabled:!1,readonly:!1,size:`medium`,withClear:!0,withoutLabel:!1,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},min:{control:`text`},max:{control:`text`},step:{control:{type:`number`,min:5}},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},withClear:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`,`en-GB`]}},render:e=>t`<ads-time-picker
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
		></ads-time-picker>`},x={},S=[`Playground`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}}})))()}C();export{x as Playground,S as __namedExportsOrder,b as default};