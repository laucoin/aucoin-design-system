import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,o as n,s as r,u as i}from"./iframe-kbSgLgZy.js";import{c as a,h as o,n as s,t as c}from"./lit-C-yi4tJF.js";import{r as l}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{r as u,t as d}from"./if-defined-BWhk_Lh8.js";import{n as f,t as p}from"./chunk.F5GCMWEA-RZa7U63r.js";function m(){return(m=e((()=>{p(),f(),t(),i(),l()})))()}var h;function g(){return(g=e((()=>{m(),c(),r(),h=class extends s{static properties={label:{reflect:!0},lang:{reflect:!0}};static styles=o`
		:host {
			display: inline-flex;
			vertical-align: -0.125em;
		}

		:host([hidden]) {
			display: none;
		}

		[role="progressbar"] {
			display: inline-flex;
		}

		wa-spinner {
			--indicator-color: currentColor;
			--track-color: color-mix(in oklab, currentColor, transparent 80%);
			--track-width: var(--wa-border-width-m);
		}

		/* L'arc de Web Awesome s'anime même sans rotation : seul l'anneau, plein et immobile, reste dessiné */
		@media (prefers-reduced-motion: reduce) {
			wa-spinner {
				--speed: 0s;
				--indicator-color: transparent;
				--track-color: currentColor;
			}
		}
	`;localize=new n(this);constructor(){super(),this.label=``}render(){return a`<span
			role="progressbar"
			aria-label=${this.label||this.localize.term(`loading`)}
			lang=${this.localize.lang()}
			><wa-spinner aria-hidden="true"></wa-spinner
		></span>`}},customElements.define(`ads-spinner`,h)})))()}var _,v,y;function b(){return(b=e((()=>{c(),d(),g(),_={title:`Composants/ads-spinner`,component:`ads-spinner`,args:{label:``},argTypes:{label:{control:`text`},lang:{control:`inline-radio`,options:[`fr`,`en`]}},render:({label:e,lang:t})=>a`<ads-spinner label=${e} lang=${u(t)}></ads-spinner>`},v={},y=[`Playground`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Playground,y as __namedExportsOrder,_ as default};