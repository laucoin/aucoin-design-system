import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{h as t,t as n}from"./lit-C-yi4tJF.js";import{n as r,t as i}from"./form-field-BuF-sXV1.js";function a(e){return class extends i(e){get hasLabel(){return this.hasSlotController.test(`[default]`)}setValue(){let e=this.checked?o:s;this.internals.setFormValue(this.checked?this.value:null,e)}formStateRestoreCallback(e){this.parentGroup()||(this.checked=e===o)}}}var o,s;function c(){return(c=e((()=>{r(),o=`checked`,s=`unchecked`})))()}var l;function u(){return(u=e((()=>{n(),l=t`
	/* Avec son libellé, la cible atteint la hauteur d'un contrôle ; le libellé reste aligné sur sa première ligne */
	[part~="base"] {
		align-items: flex-start;
		padding-block: calc((var(--wa-form-control-height) - 1lh) / 2);
		line-height: var(--wa-line-height-normal);
	}

	/* Le contrôle se centre sur la première ligne d'un libellé qui en a plusieurs */
	[part~="control"] {
		margin-block-start: calc((1lh - var(--wa-form-control-toggle-size)) / 2);
	}

	/* Dans un groupe, l'aide et l'erreur restent plus près de leur case que de la suivante */
	[part~="hint"],
	ads-field-error:not(:empty) {
		margin-block: 0 var(--wa-space-s);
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