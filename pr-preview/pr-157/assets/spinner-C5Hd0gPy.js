import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,o as n,s as r,u as i}from"./iframe-BrBZcjTR.js";import{c as a,h as o,n as s,t as c}from"./lit-C-yi4tJF.js";import{r as l}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as u,t as d}from"./chunk.F5GCMWEA-BQTVlrMm.js";function f(){return(f=e((()=>{d(),u(),t(),i(),l()})))()}var p;function m(){return(m=e((()=>{f(),c(),r(),p=class extends s{static properties={label:{reflect:!0},lang:{reflect:!0}};static styles=o`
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
		></span>`}},customElements.define(`ads-spinner`,p)})))()}export{m as t};