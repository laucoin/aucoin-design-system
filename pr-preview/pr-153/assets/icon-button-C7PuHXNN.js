import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{n as i,t as a}from"./button-element-P9gpANsb.js";import{t as o}from"./icon-CCauqtfB.js";var s;function c(){return(c=e((()=>{r(),i(),o(),s=class extends a{static properties={icon:{reflect:!0},iconVariant:{attribute:`icon-variant`,reflect:!0},label:{reflect:!0},appearance:{reflect:!0}};static styles=[a.styles,n`
			wa-button::part(button) {
				min-width: var(--wa-form-control-height);
				padding: 0;
			}

			wa-button::part(label) {
				display: flex;
			}
		`];constructor(){super(),this.icon=``,this.iconVariant=`solid`,this.label=``,this.appearance=`text`}firstUpdated(){this.getAttribute(`label`)?.trim()||console.warn(`ads-icon-button : renseignez « label », sans lui le bouton n'a pas de nom.`,this)}renderContent(){return t`<ads-icon name=${this.icon} variant=${this.iconVariant}></ads-icon
			><span class="visually-hidden" lang=${this.lang||document.documentElement.lang}>${this.label}</span>`}},customElements.define(`ads-icon-button`,s)})))()}export{c as t};