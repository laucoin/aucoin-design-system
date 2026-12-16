import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{n as a,t as o}from"./i18n-BrMhdgXp.js";import{t as s}from"./spinner-1lEbPmyR.js";var c;function l(){return(l=e((()=>{s(),i(),a(),c=class extends r{static properties={label:{reflect:!0},lang:{reflect:!0}};static styles=n`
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
	`;localize=new o(this);constructor(){super(),this.label=``}render(){return t`<span
			role="progressbar"
			aria-label=${this.label||this.localize.term(`loading`)}
			lang=${this.localize.lang()}
			><wa-spinner aria-hidden="true"></wa-spinner
		></span>`}},customElements.define(`ads-spinner`,c)})))()}export{l as t};