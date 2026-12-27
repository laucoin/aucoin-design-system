import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-B37ALzl1.js";import{c as r,h as i,i as a,n as o,t as s}from"./lit-C-yi4tJF.js";import{r as c,t as l}from"./style-map-XFYZL9IW.js";import{a as u,i as d,r as f,t as p}from"./period-Xx19F2-2.js";import{n as m}from"./known-option-B65gJzt7.js";import{t as h}from"./tooltip-u-eGvFfH.js";function g(e,t){let[n,r]=_(e),[i,a]=_(t);if(a<=n||i>=r)return;let o=e=>100*(Math.min(Math.max(e,n),r)-n)/(r-n);return y({from:o(i),to:o(a)})}function _({start:e,end:t}){let n=e.moment.getTime();return[n,Math.max(v(t),n+x)]}function v({moment:e,hasTime:t}){return e.getTime()+(t?0:S)}function y({from:e,to:t}){if(t-e>=C)return{from:e,to:t};let n=Math.min(e,98);return{from:n,to:n+C}}function b(e){let t=[];for(let n of[...e].sort((e,t)=>e.place.from-t.place.from)){let e=t.find(e=>(e.at(-1)?.place.to??0)<=n.place.from);e?e.push(n):t.push([n])}return t}var x,S,C;function w(){return(w=e((()=>{x=6e4,S=1440*x,C=2})))()}var T;function E(){return(E=e((()=>{s(),T=i`
	:host {
		display: block;
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-s);
	}

	:host([hidden]) {
		display: none;
	}

	.track {
		display: grid;
		gap: var(--wa-space-2xs);
		min-block-size: 2lh;
		padding-block: var(--wa-space-2xs);
		border-radius: var(--wa-border-radius-s);
		background-color: var(--wa-color-neutral-fill-normal);
	}

	.row {
		position: relative;
		min-block-size: 1.5lh;
	}

	.period {
		position: absolute;
		inset-block-start: 0;
		box-sizing: border-box;
		block-size: 1.5lh;
		/* Sépare deux périodes qui se suivent, et les dessine quand le système impose ses couleurs */
		border: var(--wa-border-width-s) solid transparent;
		border-radius: var(--ads-border-radius-inner);
		background-clip: padding-box;
		align-content: center;
		overflow: hidden;
	}

	/* À part : sur la période même, cette marge élargirait les plus courtes */
	.name {
		padding-inline: var(--wa-space-2xs);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.period:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	/* La marge rétrécit avant le texte : les dates restent dans la frise, même au bord */
	.dates {
		display: flex;
		padding-block-start: 1.5lh;
	}

	.dates > :last-child {
		flex: none;
		max-inline-size: 100%;
		padding-inline: var(--wa-space-2xs);
		box-sizing: border-box;
	}

	.bounds {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		column-gap: var(--wa-space-m);
		margin-block-start: var(--wa-space-2xs);
		color: var(--wa-color-text-quiet);
	}

	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--wa-space-2xs) var(--wa-space-m);
		margin: var(--wa-space-s) 0 0;
		padding: 0;
		list-style: none;
	}

	.legend li {
		display: flex;
		gap: var(--wa-space-2xs);
		overflow-wrap: anywhere;
	}

	.swatch {
		flex: none;
		box-sizing: border-box;
		inline-size: 1em;
		block-size: 1em;
		margin-block-start: calc((1lh - 1em) / 2);
		border: var(--wa-border-width-s) solid transparent;
		border-radius: var(--ads-border-radius-inner);
	}

	.neutral {
		background-color: var(--wa-color-neutral-fill-loud);
		color: var(--wa-color-neutral-on-loud);
	}

	.brand {
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}

	.success {
		background-color: var(--wa-color-success-fill-loud);
		color: var(--wa-color-success-on-loud);
	}

	.warning {
		background-color: var(--wa-color-warning-fill-loud);
		color: var(--wa-color-warning-on-loud);
	}

	.danger {
		background-color: var(--wa-color-danger-fill-loud);
		color: var(--wa-color-danger-on-loud);
	}
`})))()}function D(e){return e.place!==void 0}var O,k;function A(){return(A=e((()=>{s(),l(),n(),p(),h(),w(),E(),O=[`neutral`,`brand`,`success`,`warning`,`danger`],k=class extends o{static properties={start:{reflect:!0},end:{reflect:!0},ranges:{attribute:!1},label:{reflect:!0},withLegend:{type:Boolean,attribute:`with-legend`,reflect:!0},withDates:{type:Boolean,attribute:`with-dates`,reflect:!0},lang:{reflect:!0}};static styles=T;localize=new t(this);constructor(){super(),this.start=``,this.end=``,this.ranges=[],this.label=``,this.withLegend=!1,this.withDates=!1}updated(e){e.has(`ranges`)&&this.warnIgnoredRanges(),(e.has(`start`)||e.has(`end`))&&(this.start||this.end)&&!this.frame&&this.warnIgnored(`cadre`,this)}warnIgnoredRanges(){for(let e of this.givenRanges)f(e.start,e.end)||this.warnIgnored(`intervalle`,e)}warnIgnored(e,{start:t,end:n}){console.warn(`ads-timeline : ${e} ignoré, du « ${t} » au « ${n} » illisible ou inversé.`,this)}get frame(){return f(this.start,this.end)}get givenRanges(){return Array.isArray(this.ranges)?this.ranges:[]}render(){let{frame:e,localize:t}=this;if(!e)return a;let n=this.givenRanges.flatMap(t=>this.toShown(t,e));return r`<div
			role="group"
			aria-label=${this.label||t.adsTerm(`timeline`)}
			lang=${t.langOf(this.label)}
		>
			${this.renderTrack(n.filter(D))}
			<div class="bounds" lang=${t.lang()}>${this.renderBound(e.start)}${this.renderBound(e.end)}</div>
			${this.withLegend&&n.length>0?this.renderLegend(n):a}
		</div>`}toShown(e,t){let n=f(e.start,e.end);return n?[{label:e.label??``,dates:d(n,this.localize.lang()),variant:m(e.variant,O,`brand`),place:g(t,n)}]:[]}renderTrack(e){let t=this.withDates?e.map(e=>[e]):b(e);return r`<div class="track">
			${t.map((e,t)=>r`<div class="row">
						${e.map((e,n)=>this.renderRange(e,`period-${String(t)}-${String(n)}`))}
						${this.withDates?e.map(e=>this.renderDates(e)):a}
					</div>`)}
		</div>`}renderRange(e,t){let{label:n,dates:i,variant:o,place:s}=e;return r`<div
				id=${t}
				class="period ${o}"
				style=${c({insetInlineStart:`${String(s.from)}%`,inlineSize:`${String(s.to-s.from)}%`})}
				lang=${this.localize.langOf(n)}
				role=${this.withLegend?a:`img`}
				tabindex=${this.withLegend?a:0}
				aria-label=${this.withLegend?a:n?`${n}, ${i}`:i}
				aria-hidden=${this.withLegend?`true`:a}
			>
				<div class="name">${n}</div>
			</div>
			<ads-tooltip for=${t}>${this.renderText(e)}</ads-tooltip>`}renderText({label:e,dates:t}){let{localize:n}=this,i=e?r`<span lang=${n.langOf(e)}>${e}</span>, `:a;return r`${i}<span lang=${n.lang()}>${t}</span>`}renderDates({place:e,dates:t}){return r`<div class="dates" aria-hidden="true">
			<span style=${c({flexBasis:`${String(e.from)}%`})}></span
			><span lang=${this.localize.lang()}>${t}</span>
		</div>`}renderBound(e){return r`<span>${u(e,this.localize.lang())}</span>`}renderLegend(e){return r`<ul class="legend" role="list">
			${e.map(e=>r`<li>
						<span class="swatch ${e.variant}" aria-hidden="true"></span><span>${this.renderText(e)}</span>
					</li>`)}
		</ul>`}},customElements.define(`ads-timeline`,k)})))()}var j,M,N;function P(){return(P=e((()=>{s(),A(),j={title:`Composants/ads-timeline`,component:`ads-timeline`,args:{start:`2026-10-01`,end:`2026-10-31`,ranges:[{start:`2026-09-25`,end:`2026-10-05`,label:`Camille`,variant:`brand`},{start:`2026-10-03`,end:`2026-10-14`,label:`Dominique`,variant:`success`},{start:`2026-10-10`,end:`2026-10-20`,label:`Alix`,variant:`warning`},{start:`2026-10-28`,end:`2026-10-30`,label:`Claude`,variant:`danger`},{start:`2026-11-02`,end:`2026-11-08`,label:`Sacha`,variant:`neutral`}],label:`Disponibilités en octobre`,withLegend:!0,withDates:!1,lang:``},argTypes:{start:{control:`text`},end:{control:`text`},ranges:{control:`object`},label:{control:`text`},withLegend:{control:`boolean`},withDates:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>r`<ads-timeline
			start=${e.start}
			end=${e.end}
			.ranges=${e.ranges}
			label=${e.label}
			?with-legend=${e.withLegend}
			?with-dates=${e.withDates}
			lang=${e.lang}
		></ads-timeline>`},M={},N=[`Playground`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{}`,...M.parameters?.docs?.source}}}})))()}P();export{M as Playground,N as __namedExportsOrder,j as default};