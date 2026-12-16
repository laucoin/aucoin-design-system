import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t,n,t as r}from"./lit-C-yi4tJF.js";import{a as i,i as a,n as o,t as s}from"./form-field-1q_oAWeh.js";import{n as c,t as l}from"./form-associated-group-D8HGlp2d.js";var u,d,f;function p(){return(p=e((()=>{r(),c(),o(),i(),u=class extends n{internals=this.attachInternals();customStates={set:(e,t)=>{t?this.internals.states.add(e):this.internals.states.delete(e)}};hasSlotController={test:e=>this.querySelector(`:scope > [slot="${e}"]`)!==null};firstUpdated(e){super.firstUpdated(e),this.shadowRoot?.addEventListener(`slotchange`,()=>{this.requestUpdate()})}},d=s(l(u)),f=t`
	${a}

	:host {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		color: var(--wa-color-text-normal);
		font-size: var(--wa-form-control-value-font-size, var(--wa-font-size-m));
	}

	:host([size="small"]) {
		font-size: var(--wa-font-size-s);
	}

	:host([size="large"]) {
		font-size: var(--wa-font-size-l);
	}

	#label {
		margin-block-end: 0.5em;
		color: var(--wa-form-control-label-color);
		font-weight: var(--wa-form-control-label-font-weight);
		line-height: var(--wa-form-control-label-line-height);
		overflow-wrap: anywhere;
	}

	:host([required]) #label::after {
		content: var(--wa-form-control-required-content);
		margin-inline-start: var(--wa-form-control-required-content-offset);
		color: var(--wa-form-control-required-content-color);
	}

	#hint {
		margin-block-start: 0.5em;
		color: var(--wa-form-control-hint-color);
		font-size: var(--wa-font-size-xs);
		font-weight: var(--wa-form-control-hint-font-weight);
		line-height: var(--wa-form-control-hint-line-height);
		overflow-wrap: anywhere;
	}

	:is(#label, #hint, ads-field-error) {
		max-inline-size: 100%;
	}
`})))()}export{p as n,f as r,d as t};