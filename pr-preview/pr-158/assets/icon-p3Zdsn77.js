import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Z8zSh2Dw.js";import{c as n,h as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{r as o}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as s,t as c}from"./chunk.GLCHG5AS-D1AUeVaM.js";function l(){return(l=e((()=>{c(),s(),o()})))()}function u(e){e.stopPropagation()}var d;function f(){return(f=e((()=>{l(),a(),t(),d=class extends i{static properties={name:{reflect:!0},variant:{reflect:!0},label:{reflect:!0}};static styles=r`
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
			@wa-load=${u}
			@wa-error=${this.signalError}
		></wa-icon>`}signalError=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-error`))}},customElements.define(`ads-icon`,d)})))()}export{f as t};