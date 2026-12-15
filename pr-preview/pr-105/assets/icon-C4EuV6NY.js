import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Dvuo8Cnk.js";import{C as n,_ as r,d as i,u as a}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{i as o,t as s,v as c}from"./chunk.GLCHG5AS-QzmsImAS.js";function l(){return(l=e((()=>{s(),c(),o()})))()}function u(e){e.stopPropagation()}var d;function f(){return(f=e((()=>{l(),a(),t(),d=class extends i{static properties={name:{reflect:!0},variant:{reflect:!0},label:{reflect:!0}};static styles=n`
		:host {
			display: inline-flex;
			vertical-align: -0.125em;
		}

		:host([hidden]) {
			display: none;
		}
	`;constructor(){super(),this.name=``,this.variant=`solid`,this.label=``}render(){return r`<wa-icon
			name=${encodeURIComponent(this.name)}
			family="classic"
			variant=${this.variant===`regular`?`regular`:`solid`}
			.label=${this.label}
			@wa-load=${u}
			@wa-error=${this.signalError}
		></wa-icon>`}signalError=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-error`))}},customElements.define(`ads-icon`,d)})))()}export{f as t};