import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{t as a}from"./icons-DAjjwery.js";import{t as o}from"./icon-BthwBydh.js";function s(e){e.stopPropagation()}var c;function l(){return(l=e((()=>{o(),i(),a(),c=class extends r{static properties={name:{reflect:!0},variant:{reflect:!0},label:{reflect:!0}};static styles=n`
		:host {
			display: inline-flex;
			vertical-align: -0.125em;
		}

		:host([hidden]) {
			display: none;
		}
	`;constructor(){super(),this.name=``,this.variant=`solid`,this.label=``}render(){return t`<wa-icon
			name=${encodeURIComponent(this.name)}
			family="classic"
			variant=${this.variant===`regular`?`regular`:`solid`}
			.label=${this.label}
			@wa-load=${s}
			@wa-error=${this.signalError}
		></wa-icon>`}signalError=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-error`))}},customElements.define(`ads-icon`,c)})))()}export{l as t};