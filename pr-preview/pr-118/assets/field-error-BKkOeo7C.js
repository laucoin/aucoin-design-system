import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Cdhft9fR.js";import{C as n,_ as r,d as i,u as a}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{t as o}from"./icon-D7v4iX5E.js";function s(e){return c[e]??`circle-info`}var c;function l(){return(l=e((()=>{c={success:`circle-check`,warning:`triangle-exclamation`,danger:`circle-xmark`}})))()}var u;function d(){return(d=e((()=>{o(),a(),t(),l(),u=class extends i{static styles=n`
		:host {
			display: block;
			color: var(--wa-color-danger-on-quiet);
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-xs);
			line-height: var(--wa-line-height-normal);
			overflow-wrap: anywhere;
		}

		:host([hidden]) {
			display: none;
		}

		.message {
			display: flex;
			gap: var(--wa-space-2xs);
			margin-block-start: var(--wa-space-2xs);
		}

		.empty {
			margin: 0;
		}

		/* L'icône se centre sur la première ligne du message */
		wa-icon {
			flex: none;
			block-size: 1lh;
		}
	`;hasMessage=!1;textObserver=new MutationObserver(()=>{this.updateHasMessage()});connectedCallback(){super.connectedCallback(),this.textObserver.observe(this,{characterData:!0,childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.textObserver.disconnect()}render(){return r`<div class=${this.hasMessage?`message`:`empty`} aria-live="polite">
			${this.hasMessage?this.renderIcon():``}<span><slot @slotchange=${this.updateHasMessage}></slot></span>
		</div>`}renderIcon(){return r`<wa-icon
			family="classic"
			variant="solid"
			name=${s(`danger`)}
			@wa-load=${this.stopInnerEvent}
			@wa-error=${this.stopInnerEvent}
		></wa-icon>`}updateHasMessage=()=>{let e=this.shadowRoot?.querySelector(`slot`)?.assignedNodes({flatten:!0})??[];this.hasMessage=e.some(e=>e.textContent?.trim()),this.requestUpdate()};stopInnerEvent=e=>{e.stopPropagation()}},customElements.define(`ads-field-error`,u)})))()}export{d as t};