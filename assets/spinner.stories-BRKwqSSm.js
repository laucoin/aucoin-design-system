import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-DWTukn56.js";import{c as r,h as i,n as a,t as o}from"./lit-C-yi4tJF.js";import{r as s,t as c}from"./if-defined-BWhk_Lh8.js";import{t as l}from"./spinner-CsgF9xvN.js";var u;function d(){return(d=e((()=>{l(),o(),n(),u=class extends a{static properties={label:{reflect:!0},lang:{reflect:!0}};static styles=i`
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
	`;localize=new t(this);constructor(){super(),this.label=``}render(){return r`<span
			role="progressbar"
			aria-label=${this.label||this.localize.term(`loading`)}
			lang=${this.localize.lang()}
			><wa-spinner aria-hidden="true"></wa-spinner
		></span>`}},customElements.define(`ads-spinner`,u)})))()}var f,p,m;function h(){return(h=e((()=>{o(),c(),d(),f={title:`Composants/ads-spinner`,component:`ads-spinner`,args:{label:``},argTypes:{label:{control:`text`},lang:{control:`inline-radio`,options:[`fr`,`en`]}},render:({label:e,lang:t})=>r`<ads-spinner label=${e} lang=${s(t)}></ads-spinner>`},p={},m=[`Playground`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Playground,m as __namedExportsOrder,f as default};