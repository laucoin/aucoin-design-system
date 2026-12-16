import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{t as a}from"./icons-DAjjwery.js";import{t as o}from"./icon-BthwBydh.js";import{n as s,r as c}from"./civil-date-CC2RUpuh.js";import{a as l,i as u,n as d,t as f}from"./calendar-tjG2Ky3T.js";import{r as p,t as m}from"./live-BSuIG7Jm.js";import{t as h}from"./popover-DXkv1tps.js";import{n as g,o as _,s as v,t as y}from"./time-entry-B_0sacab.js";function b(e){e.stopPropagation()}var x,S;function C(){return(C=e((()=>{o(),i(),f(),h(),a(),x=`calendar-button`,S=class{host;options;onChoice;isOpen=!1;opener;constructor(e,t,n){this.host=e,this.options=t,this.onChoice=n,e.addController(this)}hostUpdate(){this.isOpen&&!this.canOpen&&(this.isOpen=!1,this.host.shadowRoot?.activeElement?.localName===`ads-calendar`&&this.host.focus())}hostDisconnected(){this.isOpen=!1}get canOpen(){let{disabled:e,readonly:t}=this.options();return!e&&!t}open=()=>{this.canOpen&&(this.opener=this.host.shadowRoot?.activeElement,this.isOpen=!0,this.host.requestUpdate())};close(){let e=this.host.shadowRoot?.querySelector(`ads-popover`);e&&(e.open=!1)}renderButton(){let{disabled:e,readonly:n}=this.options();return t`<button
			id=${x}
			type="button"
			aria-label=${this.host.localize.term(`chooseDate`)}
			?disabled=${e||n}
		>
			<wa-icon library="system" name="calendar" variant="regular"></wa-icon>
		</button>`}render(e){return t`<ads-popover
			for=${x}
			label=${this.host.localize.term(`chooseDate`)}
			lang=${this.host.localize.lang()}
			.open=${this.isOpen}
			@ads-show=${this.handleShow}
			@ads-after-show=${this.handleAfterShow}
			@ads-hide=${this.handleHide}
			@ads-after-hide=${this.handleAfterHide}
		>
			${this.isOpen?this.renderCalendar(e):r}
		</ads-popover>`}renderCalendar({value:e=``,rangeStart:n=``,rangeEnd:i=``,instruction:a}){let{min:o,max:s,firstDayOfWeek:c,isDateDisabled:l,lang:u}=this.options();return t`<ads-calendar
				value=${e}
				range-start=${n}
				range-end=${i}
				min=${o}
				max=${s}
				lang=${u}
				.firstDayOfWeek=${c}
				.isDateDisabled=${l}
				@input=${b}
				@change=${this.handleChange}
			></ads-calendar>
			${a===void 0?r:t`<p class="instruction" role="status">${a}</p>`}`}handleShow=()=>{this.open(),this.host.dispatchEvent(new CustomEvent(`ads-show`))};handleAfterShow=()=>{this.host.shadowRoot?.querySelector(`ads-calendar`)?.focus()};handleHide=e=>{this.host.dispatchEvent(new CustomEvent(`ads-hide`,{cancelable:this.canOpen}))?this.isOpen=!1:e.preventDefault(),this.host.requestUpdate()};handleAfterHide=()=>{this.host.shadowRoot?.activeElement?.id===x&&this.opener instanceof HTMLInputElement&&this.opener.focus()};handleChange=e=>{e.stopPropagation(),this.onChoice(e.target.value)}}})))()}function w(e,t){return new Intl.DateTimeFormat(t,{calendar:`gregory`,numberingSystem:`latn`,day:`2-digit`,month:`2-digit`,year:`numeric`,timeZone:`UTC`}).formatToParts(new Date(`${e}T00:00Z`))}function T(e){return e in M}function E(e){return w(I,e).map(({type:e})=>e).filter(T)}function D(e){return N.test(e)}function O(e,t){let n=e.trim().replace(F,``);if(l(n))return n;let r=E(t),i=D(n)?k(n,r):n.split(P);if(i.length!==r.length||i.some(e=>!/^\d+$/.test(e)))return;let a=e=>i[r.indexOf(e)]??``;if(a(`year`).length!==M.year)return;let o=`${a(`year`)}-${a(`month`).padStart(2,`0`)}-${a(`day`).padStart(2,`0`)}`;return l(o)?o:void 0}function k(e,t){let n=0;return t.map(t=>e.slice(n,n+=M[t]))}function A(e,t){return w(e,t).map(({type:e,value:t})=>T(e)?t.padStart(M[e],`0`):t).join(``)}function j(e,t){return w(I,e).map(({type:e,value:n})=>T(e)?t[e]:n).join(``)}var M,N,P,F,I;function L(){return(L=e((()=>{u(),M={day:2,month:2,year:4},N=/^\d{8}$/,P=/[\s./-]+/,F=/[\s./-]+$/,I=`2026-10-31`})))()}var R,z;function B(){return(B=e((()=>{i(),m(),u(),v(),L(),R=366,z=class{host;id;options;listener;text=new _({read:O,write:A,isValue:l});constructor(e,t,n,r){this.host=e,this.id=t,this.options=n,this.listener=r}render(e){let{localize:n}=this.host,{required:i,disabled:a,readonly:o}=this.options(),s={day:n.adsTerm(`dayLetters`),month:n.adsTerm(`monthLetters`),year:n.adsTerm(`yearLetters`)};return t`<input
			id=${this.id}
			type="text"
			inputmode="numeric"
			autocomplete="off"
			aria-labelledby=${e??r}
			aria-describedby="hint error"
			placeholder=${j(n.lang(),s)}
			.value=${p(this.text.shown(n.lang()))}
			?required=${i}
			?disabled=${a}
			?readonly=${o}
			@input=${this.handleInput}
			@keydown=${this.handleKeydown}
		/>`}findProblem(){let{localize:e}=this.host,t=(e,t)=>({flags:e,message:t,inputIds:[this.id]}),n=t=>A(t,e.lang()),{value:r}=this.text,{min:i,max:a,isDateDisabled:o}=this.options();if(this.text.isUnreadable)return t({badInput:!0},e.adsTerm(`invalidDate`,n(I)));if(r){if(l(i)&&r<i)return t({rangeUnderflow:!0},e.adsTerm(`dateTooEarly`,n(this.allowedDayFrom(i,1))));if(l(a)&&r>a)return t({rangeOverflow:!0},e.adsTerm(`dateTooLate`,n(this.allowedDayFrom(a,-1))));if(o?.(r))return t({stepMismatch:!0},e.adsTerm(`dateUnavailable`))}}allowedDayFrom(e,t){let{isDateDisabled:n}=this.options();return Array.from({length:R},(n,r)=>d(e,r*t)).find(e=>!n?.(e))??e}handleInput=e=>{let{value:t}=e.target;this.text.type(t,this.host.localize.lang()),D(t)&&this.text.settle(),this.listener.onTyping()};handleKeydown=e=>{e.isComposing||(e.key===`Enter`?(e.preventDefault(),this.listener.onEnter()):e.key===`ArrowDown`&&(e.preventDefault(),this.listener.onOpen()))}}})))()}var V,H;function U(){return(U=e((()=>{i(),s(),B(),g(),V=class{host;options;date;time;constructor(e,t,n,r){this.host=e,this.options=n,this.date=new z(e,t.date,n,r),this.time=new y(e,t.time,()=>this.timeOptions,r)}get timeOptions(){let{timeRequired:e,timeStep:t,disabled:n,readonly:r}=this.options();return{required:e&&!this.isEmpty,step:t,disabled:n,readonly:r}}get value(){let e=this.date.text.value,t=this.options().withTime?this.time.text.value:``;return e&&t?`${e}T${t}`:e}set(e){let[t=``,n=``]=c(e)?e.split(`T`):[];this.date.text.set(t),this.time.text.set(n)}get texts(){return[this.date.text,this.time.text]}get isEmpty(){return this.date.text.isEmpty&&(!this.options().withTime||this.time.text.isEmpty)}render(e,n){return t`<div class="date">
				${e.date?.label}
				<div class="box" part="base">${this.date.render(e.date?.ids)} ${n}</div>
			</div>
			${this.options().withTime?t`<div class="time">${e.time.label} ${this.time.render(e.time.ids)}</div>`:r}`}findProblem(){return this.date.findProblem()??this.findMissingDate()??this.findTimeProblem()}findMissingDate(){if(!(this.isEmpty||this.date.text.value))return{flags:{valueMissing:!0},message:this.host.localize.adsTerm(`dateMissing`),inputIds:[this.date.id]}}findTimeProblem(){let{withTime:e,timeRequired:t}=this.options();if(!e||this.isEmpty)return;let n=this.time.findProblem();return n||!t||this.time.text.value?n:{flags:{valueMissing:!0},message:this.host.localize.adsTerm(`timeMissing`),inputIds:[this.time.id]}}},H=n`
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
`})))()}export{C as a,S as i,U as n,H as r,V as t};