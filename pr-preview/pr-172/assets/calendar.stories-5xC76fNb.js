import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-CBV1hcZ7.js";import{c as r,h as i,i as a,n as o,t as s}from"./lit-C-yi4tJF.js";import{n as c,t as l}from"./class-map-BKyJsXrQ.js";import{n as u,r as d,t as f}from"./civil-date-CC2RUpuh.js";import{t as p}from"./icon-button-0pcHWW9M.js";function m(e){return e<j(`0001-01-01`)?M:e>j(`9999-12-31`)?N:e.toISOString().slice(0,D)}function h(e){return d(e)?.hasTime===!1&&e>=`0001-01-01`}function g(e){return h(`${e}-01`)}function _(){let e=new Date;return m(new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())))}function v(e){return e.slice(0,O)}function y(e,t){let n=j(e);return n.setUTCDate(n.getUTCDate()+t),m(n)}function b(e,t){return m(f(j(e),t))}function x(e,t){let n=j(`${e}-01`),r=j(t);return b(t,(n.getUTCFullYear()-r.getUTCFullYear())*12+n.getUTCMonth()-r.getUTCMonth())}function S(e,t){return y(e,-C(e,t))}function C(e,t){return(j(e).getUTCDay()-t+7)%7}function w(e,t){let n=j(`${e}-01`);n.setUTCDate(1-C(`${e}-01`,t));let r=e=>{let t=new Date(n.getTime()+e*A),r=m(t);return j(r).getTime()===t.getTime()?r:void 0};return Array.from({length:k},(e,t)=>Array.from({length:7},(e,n)=>r(t*7+n)))}function T(e,t,n){return new Intl.DateTimeFormat(t,{...n,calendar:`gregory`,timeZone:`UTC`}).format(j(e))}function E(e){let t=new Intl.Locale(e).maximize();return(t.getWeekInfo?.().firstDay??+!F.includes(t.region??``))%7}var D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{u(),D=10,O=7,k=6,A=864e5,j=e=>new Date(`${e}T00:00Z`),M=`0001-01-01`,N=`9999-12-31`,P={attribute:`first-day-of-week`,reflect:!0,converter:e=>e?Number(e):void 0},F=[`US`,`CA`,`MX`,`BR`,`JP`,`IN`,`IL`]})))()}var L;function R(){return(R=e((()=>{s(),L=i`
	:host {
		display: inline-block;
		box-sizing: border-box;
		max-inline-size: 100%;
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-condensed);
	}

	:host([hidden]) {
		display: none;
	}

	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--wa-space-xs);
	}

	.title {
		font-weight: var(--wa-font-weight-bold);
		text-align: center;
	}

	.title::first-letter {
		text-transform: uppercase;
	}

	ads-icon-button:dir(rtl) {
		scale: -1 1;
	}

	.row {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, var(--wa-form-control-height)));
		margin-block-start: var(--wa-space-2xs);
	}

	.weekday {
		overflow: hidden;
		padding-block: var(--wa-space-2xs);
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-xs);
		text-align: center;
	}

	.day {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		min-block-size: var(--wa-form-control-height);
		border: var(--wa-border-width-s) solid transparent;
		border-radius: var(--wa-border-radius-s);
		cursor: pointer;
		user-select: none;
	}

	.outside {
		color: var(--wa-color-text-quiet);
	}

	@media (hover: hover) {
		.day:not([aria-disabled]):hover {
			background-color: var(--wa-color-brand-fill-quiet);
			color: var(--wa-color-brand-on-quiet);
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.in-range {
		border-color: var(--wa-color-brand-border-loud) transparent;
		border-radius: 0;
		background-color: var(--wa-color-brand-fill-quiet);
		color: var(--wa-color-brand-on-quiet);
	}

	.day[aria-current] {
		border-color: currentColor;
		font-weight: var(--wa-font-weight-bold);
	}

	.day.chosen,
	.day.chosen:hover {
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
		font-weight: var(--wa-font-weight-bold);
	}

	.day.chosen[aria-current] {
		border-color: var(--wa-color-brand-fill-loud);
		box-shadow: inset 0 0 0 var(--wa-border-width-m) var(--wa-color-brand-on-loud);
	}

	.range-start {
		border-start-end-radius: 0;
		border-end-end-radius: 0;
	}

	.range-end {
		border-start-start-radius: 0;
		border-end-start-radius: 0;
	}

	.day[aria-disabled] {
		color: var(--ads-disabled-content);
		text-decoration: line-through;
		cursor: not-allowed;
	}

	.day.chosen[aria-disabled] {
		background-color: var(--ads-disabled-content);
		color: var(--wa-color-surface-default);
	}

	.day:focus-visible {
		z-index: 1;
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	@media (forced-colors: active) {
		/* Un contour transparent y devient visible */
		.day {
			border-color: Canvas;
		}

		.in-range {
			border-color: Highlight Canvas;
		}

		.day[aria-current] {
			border-color: CanvasText;
		}

		.day.chosen,
		.day.chosen:hover {
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		.day[aria-disabled] {
			color: GrayText;
		}

		.day.chosen[aria-disabled] {
			background-color: GrayText;
			color: Canvas;
		}

		.day:focus-visible {
			outline-color: Highlight;
		}
	}
`})))()}function z(e){return e&&h(e)?e:void 0}var B,V,H;function U(){return(U=e((()=>{s(),l(),I(),n(),p(),R(),B=6,V=[`value`,`min`,`max`,`rangeStart`,`rangeEnd`],H=class extends o{static properties={value:{reflect:!0},min:{reflect:!0},max:{reflect:!0},month:{reflect:!0},rangeStart:{attribute:`range-start`,reflect:!0},rangeEnd:{attribute:`range-end`,reflect:!0},firstDayOfWeek:P,disabled:{type:Boolean,reflect:!0},isDateDisabled:{attribute:!1},lang:{reflect:!0},reachedDay:{state:!0}};static styles=L;hadDayFocus=!1;localize=new t(this);constructor(){super(),this.value=``,this.min=``,this.max=``,this.month=``,this.rangeStart=``,this.rangeEnd=``,this.disabled=!1,this.reachedDay=``}focus(e){this.updateComplete.then(()=>{this.focusReachedDay(e)})}willUpdate(e){for(let t of V){let n=this[t];e.has(t)&&n&&!h(n)&&console.warn(`ads-calendar : ${t} « ${n} » n'est pas un jour AAAA-MM-JJ.`,this)}let t=e.has(`month`);t&&this.month&&!g(this.month)&&console.warn(`ads-calendar : month « ${this.month} » n'est pas un mois AAAA-MM.`,this);let n=z(this.value);n&&e.has(`value`)&&(this.reachedDay=n,t&&g(this.month||``)||(this.month=v(n))),this.settleMonth(t),this.hadDayFocus=this.focusedDay!==void 0}updated(){this.hadDayFocus&&this.focusedDay!==this.reachedDay&&this.focusReachedDay()}settleMonth(e){let t=[this.reachedDay,this.value,this.rangeStart].map(z).find(Boolean)??this.keepInLimits(_());g(this.month||``)||(this.month=v(t));let n=(e?v(t)===this.month:this.weeks.flat().includes(t))?t:this.reachedDay?x(this.month,t):`${this.month}-01`,r=this.keepInLimits(n);this.reachedDay=v(r)===this.month?r:n}get weeks(){return w(this.month,this.weekStart)}get focusedDay(){return this.shadowRoot?.activeElement?.getAttribute(`data-day`)??void 0}focusReachedDay(e){this.shadowRoot?.querySelector(`.day[tabindex="0"]`)?.focus(e)}render(){let e=this.localize.lang(),{weeks:t}=this;return r`<div class="calendar" lang=${e}>
			<div class="header">
				${this.renderMonthButton(-1)}
				<div id="title" class="title" aria-live="polite" aria-atomic="true">
					${T(`${this.month}-01`,e,{month:`long`,year:`numeric`})}
				</div>
				${this.renderMonthButton(1)}
			</div>
			<div
				role="grid"
				aria-labelledby="title"
				aria-multiselectable=${this.range.some(Boolean)?`true`:a}
				aria-disabled=${this.disabled?`true`:a}
				@keydown=${this.handleKeydown}
				@focusin=${this.handleFocus}
			>
				<div class="row" role="row">${t[1]?.map(t=>t&&this.renderWeekday(t,e))}</div>
				${t.map(t=>r`<div class="row" role="row">${t.map(t=>this.renderDay(t,e))}</div>`)}
			</div>
		</div>`}renderMonthButton(e){let t=e===1;return r`<ads-icon-button
			icon=${t?`chevron-right`:`chevron-left`}
			label=${this.localize.term(t?`nextMonth`:`previousMonth`)}
			lang=${this.localize.lang()}
			?disabled=${this.disabled||!this.hasMonth(e)}
			@click=${()=>this.turnMonth(e)}
		></ads-icon-button>`}renderWeekday(e,t){return r`<div class="weekday" role="columnheader" aria-label=${T(e,t,{weekday:`long`})}>
			${T(e,t,{weekday:`short`})}
		</div>`}renderDay(e,t){if(!e)return r`<div role="gridcell"></div>`;let[n,i]=this.range,o=[this.value,n,i].includes(e),s=n<e&&e<i,l={day:!0,outside:v(e)!==this.month,chosen:o,"in-range":s,"range-start":e===n&&n<i,"range-end":e===i&&n<i};return r`<div
			class=${c(l)}
			role="gridcell"
			tabindex=${e===this.reachedDay?`0`:`-1`}
			aria-label=${T(e,t,{dateStyle:`full`})}
			aria-selected=${o||s?`true`:`false`}
			aria-current=${e===_()?`date`:a}
			aria-disabled=${this.isForbidden(e)?`true`:a}
			data-day=${e}
			@click=${()=>{this.choose(e)}}
		>
			${Number(e.slice(-2))}
		</div>`}get weekStart(){let e=this.firstDayOfWeek??NaN;return Number.isInteger(e)&&e>=0&&e<=B?e:E(this.localize.lang())}get range(){return[z(this.rangeStart)??``,z(this.rangeEnd)??``]}isForbidden(e){return this.disabled||this.keepInLimits(e)!==e||this.isDateDisabled?.(e)===!0}get limits(){return{min:z(this.min)??`0001-01-01`,max:z(this.max)??`9999-12-31`}}keepInLimits(e){let{min:t,max:n}=this.limits;return e<t?t:e>n?n:e}hasMonth(e){let{min:t,max:n}=this.limits;return e===1?v(n)>this.month:v(t)<this.month}reach(e){let t=this.keepInLimits(e),n=v(t);this.disabled&&n!==this.month||(this.reachedDay=t,n!==this.month&&(this.month=n,this.dispatchEvent(new CustomEvent(`ads-month-change`,{detail:{month:n},bubbles:!0}))))}async turnMonth(e){this.reach(b(this.reachedDay,e)),await this.updateComplete,this.hasMonth(e)||this.focus()}choose(e){this.isForbidden(e)||(this.reach(e),this.value=e,this.dispatchEvent(new Event(`change`,{bubbles:!0})))}handleKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.key===`Enter`||e.key===` `){e.preventDefault(),this.choose(this.reachedDay);return}let t=this.dayReachedWith(e);t&&(e.preventDefault(),this.reach(t))};handleFocus=()=>{this.reachedDay=this.focusedDay??this.reachedDay};dayReachedWith({key:e,shiftKey:t}){let n=this.reachedDay,r=this.localize.dir()===`rtl`?-1:1,i=t?12:1;return{ArrowLeft:()=>y(n,-r),ArrowRight:()=>y(n,r),ArrowUp:()=>y(n,-7),ArrowDown:()=>y(n,7),Home:()=>S(n,this.weekStart),End:()=>y(S(n,this.weekStart),B),PageUp:()=>b(n,-i),PageDown:()=>b(n,i)}[e]?.()}},customElements.define(`ads-calendar`,H)})))()}var W,G,K,q;function J(){return(J=e((()=>{s(),U(),W=e=>[0,6].includes(new Date(`${e}T00:00Z`).getUTCDay()),G={title:`Composants/ads-calendar`,component:`ads-calendar`,args:{value:``,month:`2026-10`,min:`2026-10-05`,max:``,rangeStart:`2026-10-13`,rangeEnd:`2026-10-16`,disabled:!1,isDateDisabled:`Week-ends`,lang:``},argTypes:{value:{control:`text`},month:{control:`text`},min:{control:`text`},max:{control:`text`},rangeStart:{control:`text`},rangeEnd:{control:`text`},firstDayOfWeek:{control:`select`,options:[void 0,0,1,6]},disabled:{control:`boolean`},isDateDisabled:{control:`select`,options:[`Aucun jour`,`Week-ends`],mapping:{"Aucun jour":void 0,"Week-ends":W}},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>r`<ads-calendar
			value=${e.value}
			month=${e.month}
			min=${e.min}
			max=${e.max}
			range-start=${e.rangeStart}
			range-end=${e.rangeEnd}
			first-day-of-week=${e.firstDayOfWeek??a}
			?disabled=${e.disabled}
			.isDateDisabled=${e.isDateDisabled}
			lang=${e.lang}
		></ads-calendar>`},K={},q=[`Playground`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source}}}})))()}J();export{K as Playground,q as __namedExportsOrder,G as default};