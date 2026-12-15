import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,u as n}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{i as r,r as i}from"./default-options-DYnqkYpj.js";function a(e){return class extends i(e){get hasLabel(){return this.hasSlotController.test(`[default]`)}setValue(){let e=this.checked?o:s;this.internals.setFormValue(this.checked?this.value:null,e)}formStateRestoreCallback(e){this.parentGroup()||(this.checked=e===o)}}}var o,s;function c(){return(c=e((()=>{r(),o=`checked`,s=`unchecked`})))()}var l;function u(){return(u=e((()=>{n(),l=t`
	/* Avec son libellé, la cible fait au moins 24 pixels de haut (WCAG 2.5.8) */
	[part~="base"] {
		align-items: flex-start;
		min-block-size: var(--wa-space-l);
		line-height: var(--wa-line-height-normal);
	}

	/* Le contrôle se centre sur la première ligne d'un libellé qui en a plusieurs */
	[part~="control"] {
		margin-block-start: calc((1lh - var(--wa-form-control-toggle-size)) / 2);
	}

	[part~="label"] {
		min-inline-size: 0;
		overflow-wrap: anywhere;
	}

	:host(:is(:state(user-invalid), [error]:not([error=""]))) [part~="base"] {
		--wa-form-control-activated-color: var(--wa-color-danger-fill-loud);
	}

	:host(:disabled) [part~="base"]:has(:disabled) {
		--checked-icon-color: var(--wa-color-surface-default);
		--wa-form-control-activated-color: var(--ads-disabled-content);
		--wa-form-control-border-color: var(--ads-disabled-content);

		color: var(--ads-disabled-content);
	}

	@media (forced-colors: active) {
		:host(:disabled) [part~="base"]:has(:disabled) {
			color: GrayText;
		}
	}
`})))()}export{a as i,l as n,c as r,u as t};