import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-CNfoPFEk.js";import{c as n,h as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{t as o}from"./icon-BsfbcCpV.js";function s(e){e.stopPropagation()}var c;function l(){return(l=e((()=>{o(),a(),t(),c=class extends i{static properties={name:{reflect:!0},variant:{reflect:!0},label:{reflect:!0}};static styles=r`
		:host {
			display: inline-flex;
			vertical-align: -0.125em;
		}

		:host([hidden]) {
			display: none;
		}
	`;constructor(){super(),this.name=``,this.variant=`solid`,this.label=``}render(){return n`<wa-icon
			name=${encodeURIComponent(this.name)}
			family="classic"
			variant=${this.variant===`regular`?`regular`:`solid`}
			.label=${this.label}
			@wa-load=${s}
			@wa-error=${this.signalError}
		></wa-icon>`}signalError=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-error`))}},customElements.define(`ads-icon`,c)})))()}export{l as t};