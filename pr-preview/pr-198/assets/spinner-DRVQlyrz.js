import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-DZb3_hFV.js";import{c as r,h as i,n as a,t as o}from"./lit-C-yi4tJF.js";import{t as s}from"./spinner-D_6-U8pV.js";var c;function l(){return(l=e((()=>{s(),o(),n(),c=class extends a{static properties={label:{reflect:!0},lang:{reflect:!0}};static styles=i`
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
		></span>`}},customElements.define(`ads-spinner`,c)})))()}export{l as t};