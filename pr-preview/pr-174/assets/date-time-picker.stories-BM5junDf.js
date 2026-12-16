import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Cozt0Apn.js";import{c as n,h as r,i,t as a}from"./lit-C-yi4tJF.js";import{t as o}from"./icon-C4cO8Zct.js";import{n as s,r as c}from"./civil-date-CC2RUpuh.js";import{a as l,i as u,n as ee,r as te,t as d}from"./calendar-BNZaCdCR.js";import{r as f,t as p}from"./live-CvKVb4RT.js";import{a as ne,r as re}from"./form-field-BFlbOYvE.js";import{n as ie}from"./default-options-CATmW9KE.js";import{t as m}from"./popover-9Z4yRgYP.js";import{a as h,c as g,f as _,i as v,l as ae,n as y,o as b,p as x,r as S,s as C,t as w}from"./value-field-BzmFXZVP.js";function T(e){e.stopPropagation()}var E,D;function O(){return(O=e((()=>{o(),a(),d(),m(),t(),E=`calendar-button`,D=class{host;options;onChoice;isOpen=!1;opener;constructor(e,t,n){this.host=e,this.options=t,this.onChoice=n,e.addController(this)}hostUpdate(){this.isOpen&&!this.canOpen&&(this.isOpen=!1,this.host.shadowRoot?.activeElement?.localName===`ads-calendar`&&this.host.focus())}hostDisconnected(){this.isOpen=!1}get canOpen(){let{disabled:e,readonly:t}=this.options();return!e&&!t}open=()=>{this.canOpen&&(this.opener=this.host.shadowRoot?.activeElement,this.isOpen=!0,this.host.requestUpdate())};close(){let e=this.host.shadowRoot?.querySelector(`ads-popover`);e&&(e.open=!1)}renderButton(){let{disabled:e,readonly:t}=this.options();return n`<button
			id=${E}
			type="button"
			aria-label=${this.host.localize.term(`chooseDate`)}
			?disabled=${e||t}
		>
			<wa-icon library="system" name="calendar" variant="regular"></wa-icon>
		</button>`}render(e){return n`<ads-popover
			for=${E}
			label=${this.host.localize.term(`chooseDate`)}
			lang=${this.host.localize.lang()}
			.open=${this.isOpen}
			@ads-show=${this.handleShow}
			@ads-after-show=${this.handleAfterShow}
			@ads-hide=${this.handleHide}
			@ads-after-hide=${this.handleAfterHide}
		>
			${this.isOpen?this.renderCalendar(e):i}
		</ads-popover>`}renderCalendar({value:e=``,rangeStart:t=``,rangeEnd:r=``,instruction:a}){let{min:o,max:s,firstDayOfWeek:c,isDateDisabled:l,lang:u}=this.options();return n`<ads-calendar
				value=${e}
				range-start=${t}
				range-end=${r}
				min=${o}
				max=${s}
				lang=${u}
				.firstDayOfWeek=${c}
				.isDateDisabled=${l}
				@input=${T}
				@change=${this.handleChange}
			></ads-calendar>
			${a===void 0?i:n`<p class="instruction" role="status">${a}</p>`}`}handleShow=()=>{this.open(),this.host.dispatchEvent(new CustomEvent(`ads-show`))};handleAfterShow=()=>{this.host.shadowRoot?.querySelector(`ads-calendar`)?.focus()};handleHide=e=>{this.host.dispatchEvent(new CustomEvent(`ads-hide`,{cancelable:this.canOpen}))?this.isOpen=!1:e.preventDefault(),this.host.requestUpdate()};handleAfterHide=()=>{this.host.shadowRoot?.activeElement?.id===E&&this.opener instanceof HTMLInputElement&&this.opener.focus()};handleChange=e=>{e.stopPropagation(),this.onChoice(e.target.value)}}})))()}function k(e,t){return new Intl.DateTimeFormat(t,{calendar:`gregory`,numberingSystem:`latn`,day:`2-digit`,month:`2-digit`,year:`numeric`,timeZone:`UTC`}).formatToParts(new Date(`${e}T00:00Z`))}function A(e){return e in P}function oe(e){return k(R,e).map(({type:e})=>e).filter(A)}function j(e){return F.test(e)}function se(e,t){let n=e.trim().replace(L,``);if(l(n))return n;let r=oe(t),i=j(n)?ce(n,r):n.split(I);if(i.length!==r.length||i.some(e=>!/^\d+$/.test(e)))return;let a=e=>i[r.indexOf(e)]??``;if(a(`year`).length!==P.year)return;let o=`${a(`year`)}-${a(`month`).padStart(2,`0`)}-${a(`day`).padStart(2,`0`)}`;return l(o)?o:void 0}function ce(e,t){let n=0;return t.map(t=>e.slice(n,n+=P[t]))}function M(e,t){return k(e,t).map(({type:e,value:t})=>A(e)?t.padStart(P[e],`0`):t).join(``)}function N(e,t){return k(R,e).map(({type:e,value:n})=>A(e)?t[e]:n).join(``)}var P,F,I,L,R;function z(){return(z=e((()=>{u(),P={day:2,month:2,year:4},F=/^\d{8}$/,I=/[\s./-]+/,L=/[\s./-]+$/,R=`2026-10-31`})))()}var B,V;function H(){return(H=e((()=>{a(),p(),u(),x(),z(),B=366,V=class{host;id;options;listener;text=new _({read:se,write:M,isValue:l});constructor(e,t,n,r){this.host=e,this.id=t,this.options=n,this.listener=r}render(e){let{localize:t}=this.host,{required:r,disabled:a,readonly:o}=this.options(),s={day:t.adsTerm(`dayLetters`),month:t.adsTerm(`monthLetters`),year:t.adsTerm(`yearLetters`)};return n`<input
			id=${this.id}
			type="text"
			inputmode="numeric"
			autocomplete="off"
			aria-labelledby=${e??i}
			aria-describedby="hint error"
			placeholder=${N(t.lang(),s)}
			.value=${f(this.text.shown(t.lang()))}
			?required=${r}
			?disabled=${a}
			?readonly=${o}
			@input=${this.handleInput}
			@keydown=${this.handleKeydown}
		/>`}findProblem(){let{localize:e}=this.host,t=(e,t)=>({flags:e,message:t,inputIds:[this.id]}),n=t=>M(t,e.lang()),{value:r}=this.text,{min:i,max:a,isDateDisabled:o}=this.options();if(this.text.isUnreadable)return t({badInput:!0},e.adsTerm(`invalidDate`,n(R)));if(r){if(l(i)&&r<i)return t({rangeUnderflow:!0},e.adsTerm(`dateTooEarly`,n(this.allowedDayFrom(i,1))));if(l(a)&&r>a)return t({rangeOverflow:!0},e.adsTerm(`dateTooLate`,n(this.allowedDayFrom(a,-1))));if(o?.(r))return t({stepMismatch:!0},e.adsTerm(`dateUnavailable`))}}allowedDayFrom(e,t){let{isDateDisabled:n}=this.options();return Array.from({length:B},(n,r)=>ee(e,r*t)).find(e=>!n?.(e))??e}handleInput=e=>{let{value:t}=e.target;this.text.type(t,this.host.localize.lang()),j(t)&&this.text.settle(),this.listener.onTyping()};handleKeydown=e=>{e.isComposing||(e.key===`Enter`?(e.preventDefault(),this.listener.onEnter()):e.key===`ArrowDown`&&(e.preventDefault(),this.listener.onOpen()))}}})))()}var U,W;function G(){return(G=e((()=>{a(),s(),H(),g(),U=class{host;options;date;time;constructor(e,t,n,r){this.host=e,this.options=n,this.date=new V(e,t.date,n,r),this.time=new C(e,t.time,()=>this.timeOptions,r)}get timeOptions(){let{timeRequired:e,timeStep:t,disabled:n,readonly:r}=this.options();return{required:e&&!this.isEmpty,step:t,disabled:n,readonly:r}}get value(){let e=this.date.text.value,t=this.options().withTime?this.time.text.value:``;return e&&t?`${e}T${t}`:e}set(e){let[t=``,n=``]=c(e)?e.split(`T`):[];this.date.text.set(t),this.time.text.set(n)}get texts(){return[this.date.text,this.time.text]}get isEmpty(){return this.date.text.isEmpty&&(!this.options().withTime||this.time.text.isEmpty)}render(e,t){return n`<div class="date">
				${e.date?.label}
				<div class="box" part="base">${this.date.render(e.date?.ids)} ${t}</div>
			</div>
			${this.options().withTime?n`<div class="time">${e.time.label} ${this.time.render(e.time.ids)}</div>`:i}`}findProblem(){return this.date.findProblem()??this.findMissingDate()??this.findTimeProblem()}findMissingDate(){if(!(this.isEmpty||this.date.text.value))return{flags:{valueMissing:!0},message:this.host.localize.adsTerm(`dateMissing`),inputIds:[this.date.id]}}findTimeProblem(){let{withTime:e,timeRequired:t}=this.options();if(!e||this.isEmpty)return;let n=this.time.findProblem();return n||!t||this.time.text.value?n:{flags:{valueMissing:!0},message:this.host.localize.adsTerm(`timeMissing`),inputIds:[this.time.id]}}},W=r`
	.moment {
		display: flex;
		flex-wrap: wrap;
		gap: var(--wa-space-xs);
		inline-size: 100%;
	}

	.moment .date {
		flex: 2 1 12em;
	}

	.moment .time {
		flex: 1 1 8em;
	}
`})))()}var K,q;function J(){return(J=e((()=>{a(),O(),u(),ne(),G(),h(),S(),g(),y(),K=`input`,q=class extends w{static properties={...w.properties,withTime:{type:Boolean,attribute:`with-time`,reflect:!0},timeRequired:{type:Boolean,attribute:`time-required`,reflect:!0},timeStep:{type:Number,attribute:`time-step`,reflect:!0},min:{reflect:!0},max:{reflect:!0},firstDayOfWeek:te,isDateDisabled:{attribute:!1}};static styles=[b,re,v,ae,W];calendar=new D(this,()=>this,e=>{this.chooseDay(e)});entry=new U(this,{date:K,time:`time`},()=>this,{...this.entryListener,onOpen:this.calendar.open});constructor(){super(),this.withTime=!1,this.timeRequired=!1,this.timeStep=30,this.min=``,this.max=``,this.firstDayOfWeek=void 0,this.isDateDisabled=void 0,ie(this)}willUpdate(e){this.warnUnreadableLimits(e,l),e.has(`withTime`)&&this.acceptValue(),super.willUpdate(e)}readValue(){return this.entry.value}showValue(e){this.entry.set(e)}get texts(){return this.entry.texts}render(){let e=n`${this.renderClear(!this.entry.isEmpty)} ${this.calendar.renderButton()}
		${this.calendar.render({value:this.entry.date.text.value})}`;return this.renderField(n`<div class="moment">
				<span id="time-label" hidden lang=${this.localize.lang()}>${this.localize.term(`time`)}</span>
				${this.entry.render({time:{ids:`label time-label`}},e)}
			</div>`)}chooseDay(e){this.entry.date.text.set(e),this.shadowRoot?.getElementById(K)?.focus(),this.calendar.close(),this.handleChoice()}findProblem(){let e=this.entry.findProblem();return e||this.value||!this.required?e:{flags:{valueMissing:!0},message:this.localize.adsTerm(`valueMissing`),inputIds:[K]}}},customElements.define(`ads-date-time-picker`,q)})))()}var Y,X,Z,Q;function $(){return($=e((()=>{a(),J(),Y=e=>[0,6].includes(new Date(`${e}T00:00Z`).getUTCDay()),X={title:`Composants/ads-date-time-picker`,component:`ads-date-time-picker`,args:{label:`Début de l'intervention`,hint:`Du lundi au vendredi, à partir du 1er octobre`,error:``,name:`debut`,value:`2026-10-14`,withTime:!0,timeRequired:!1,timeStep:30,min:`2026-10-01`,max:``,isDateDisabled:`Week-ends`,required:!0,disabled:!1,readonly:!1,size:`medium`,withClear:!0,withoutLabel:!1,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},withTime:{control:`boolean`},timeRequired:{control:`boolean`},timeStep:{control:{type:`number`,min:5}},min:{control:`text`},max:{control:`text`},firstDayOfWeek:{control:`select`,options:[void 0,0,1,6]},isDateDisabled:{control:`select`,options:[`Aucun jour`,`Week-ends`],mapping:{"Aucun jour":void 0,"Week-ends":Y}},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},withClear:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`,`en-GB`]}},render:e=>n`<ads-date-time-picker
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
			first-day-of-week=${e.firstDayOfWeek??i}
			.isDateDisabled=${e.isDateDisabled}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			?with-clear=${e.withClear}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
		></ads-date-time-picker>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};