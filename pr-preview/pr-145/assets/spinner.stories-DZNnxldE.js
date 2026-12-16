import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{i as a,n as o}from"./chunk.I44XFDAB-55LtOtLy.js";import{r as s}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as c,t as l}from"./i18n-CoblQs6v.js";import{r as u,t as d}from"./if-defined-BWhk_Lh8.js";import{n as f,t as p}from"./chunk.F5GCMWEA-Bpx9TfBL.js";function m(){return(m=e((()=>{p(),f(),o(),a(),s()})))()}var h;function g(){return(g=e((()=>{m(),i(),c(),h=class extends r{static properties={label:{reflect:!0},lang:{reflect:!0}};static styles=n`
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
	`;localize=new l(this);constructor(){super(),this.label=``}render(){return t`<span
			role="progressbar"
			aria-label=${this.label||this.localize.term(`loading`)}
			lang=${this.localize.lang()}
			><wa-spinner aria-hidden="true"></wa-spinner
		></span>`}},customElements.define(`ads-spinner`,h)})))()}var _,v,y;function b(){return(b=e((()=>{i(),d(),g(),_={title:`Composants/ads-spinner`,component:`ads-spinner`,args:{label:``},argTypes:{label:{control:`text`},lang:{control:`inline-radio`,options:[`fr`,`en`]}},render:({label:e,lang:n})=>t`<ads-spinner label=${e} lang=${u(n)}></ads-spinner>`},v={},y=[`Playground`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Playground,y as __namedExportsOrder,_ as default};