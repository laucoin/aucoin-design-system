import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{t as a}from"./skeleton-DpyGgtoR.js";var o;function s(){return(s=e((()=>{a(),i(),o=class extends r{static properties={shape:{reflect:!0}};static styles=n`
		:host {
			display: block;
			height: var(--wa-font-size-m);
		}

		:host([shape="rectangle"]) {
			height: var(--wa-space-3xl);
		}

		:host([shape="circle"]) {
			width: var(--wa-space-3xl);
			height: auto;
			aspect-ratio: 1;
		}

		:host([hidden]) {
			display: none;
		}

		wa-skeleton {
			min-height: 0;
		}

		wa-skeleton::part(indicator) {
			border-radius: var(--wa-border-radius-pill);
		}

		:host([shape="rectangle"]) wa-skeleton::part(indicator) {
			border-radius: var(--wa-border-radius-m);
		}

		:host([shape="circle"]) wa-skeleton::part(indicator) {
			border-radius: var(--wa-border-radius-circle);
		}

		/* En contraste forcé, Web Awesome choisit déjà une couleur du système */
		@media (forced-colors: none) {
			wa-skeleton {
				--color: var(--wa-color-neutral-border-quiet);
			}
		}

		@media (prefers-reduced-motion: reduce) {
			wa-skeleton::part(indicator) {
				animation: none;
			}
		}
	`;constructor(){super(),this.shape=`text`}render(){return t`<wa-skeleton effect="pulse" aria-hidden="true"></wa-skeleton>`}},customElements.define(`ads-skeleton`,o)})))()}var c,l,u;function d(){return(d=e((()=>{i(),s(),c={title:`Composants/ads-skeleton`,component:`ads-skeleton`,args:{shape:`text`},argTypes:{shape:{control:`inline-radio`,options:[`text`,`rectangle`,`circle`]}},render:e=>t`<ads-skeleton shape=${e.shape}></ads-skeleton>`},l={},u=[`Playground`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Playground,u as __namedExportsOrder,c as default};