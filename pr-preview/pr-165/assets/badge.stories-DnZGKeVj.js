import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{t as a}from"./icon-BWQN4shT.js";import{t as o}from"./badge-DYtWN9_5.js";var s,c;function l(){return(l=e((()=>{o(),i(),s={solid:`accent`,outlined:`outlined`},c=class extends r{static properties={variant:{reflect:!0},appearance:{reflect:!0}};static styles=n`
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
			appearance=${s[this.appearance]??`filled-outlined`}
			><slot name="start" slot="start"></slot><slot></slot><slot name="end" slot="end"></slot
		></wa-badge>`}},customElements.define(`ads-badge`,c)})))()}var u,d,f;function p(){return(p=e((()=>{a(),i(),l(),u={title:`Composants/ads-badge`,component:`ads-badge`,args:{text:`En retard`,startIcon:``,endIcon:``,variant:`danger`,appearance:`soft`},argTypes:{text:{control:`text`,description:`Slot par défaut : texte court`,table:{category:`slots`}},startIcon:{control:`text`,description:"Slot `start` : nom d'une icône",table:{category:`slots`}},endIcon:{control:`text`,description:"Slot `end` : nom d'une icône",table:{category:`slots`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},appearance:{control:`inline-radio`,options:[`solid`,`soft`,`outlined`]}},render:e=>t`<ads-badge variant=${e.variant} appearance=${e.appearance}
			>${e.startIcon?t`<wa-icon slot="start" name=${e.startIcon}></wa-icon>`:``}${e.text}${e.endIcon?t`<wa-icon slot="end" name=${e.endIcon}></wa-icon>`:``}</ads-badge
		>`},d={},f=[`Playground`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Playground,f as __namedExportsOrder,u as default};