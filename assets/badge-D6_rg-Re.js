import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{t as a}from"./badge-id5eDs3-.js";var o,s;function c(){return(c=e((()=>{a(),i(),o={solid:`accent`,outlined:`outlined`},s=class extends r{static properties={variant:{reflect:!0},appearance:{reflect:!0}};static styles=n`
		:host {
			display: inline-flex;
			max-width: 100%;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		/* Un texte long passe à la ligne au lieu de déborder (WCAG 1.4.10) */
		wa-badge {
			min-width: 0;
			border-radius: var(--ads-border-radius-chip);
			line-height: var(--wa-line-height-condensed);
			white-space: normal;
			overflow-wrap: anywhere;
		}

		/* Les marges de Web Awesome n'atteignent pas un slot transmis */
		::slotted([slot="start"]) {
			margin-inline-end: var(--wa-space-2xs);
		}

		::slotted([slot="end"]) {
			margin-inline-start: var(--wa-space-2xs);
		}
	`;constructor(){super(),this.variant=`neutral`,this.appearance=`soft`}updated(){this.silence()}async silence(){let e=this.shadowRoot?.querySelector(`wa-badge`);await e?.updateComplete,e?.shadowRoot?.querySelector(`[role="status"]`)?.removeAttribute(`role`)}render(){return t`<wa-badge
			variant=${this.variant}
			appearance=${o[this.appearance]??`filled-outlined`}
			><slot name="start" slot="start"></slot><slot></slot><slot name="end" slot="end"></slot
		></wa-badge>`}},customElements.define(`ads-badge`,s)})))()}export{c as t};