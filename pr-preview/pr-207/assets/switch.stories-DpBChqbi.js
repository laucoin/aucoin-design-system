import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{n as a}from"./default-options-CATmW9KE.js";import{a as o,i as s,r as c}from"./form-field-kCu20ilx.js";import{i as l,n as u,r as d,t as f}from"./toggle-field-styles-C617vUvs.js";import{n as p,t as m}from"./switch-DJnVeJVB.js";var h,g;function _(){return(_=e((()=>{m(),i(),o(),d(),f(),h=l(p),g=class extends h{static properties={name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},hint:{reflect:!0},error:{reflect:!0},size:{reflect:!0},lang:{reflect:!0}};static css=[p.css,s,c,u,n`
			:host {
				--wa-form-control-toggle-size: var(--ads-switch-height);
				--width: var(--ads-switch-width);
				--thumb-size: var(--ads-switch-thumb-size);
			}

			.label {
				line-height: inherit;
			}

			.switch {
				background-color: var(--ads-switch-off-color);
			}

			.switch .thumb,
			.checked .switch .thumb {
				background-color: var(--ads-switch-thumb-color);
			}

			/* Un contour rouge ne ressort pas sur le rail gris (WCAG 1.4.11) : en erreur, tout le rail est rouge */
			:host(:is(:state(user-invalid), [error]:not([error=""]))) [part~="base"] {
				--ads-switch-off-color: var(--wa-color-danger-fill-loud);
			}

			/* Désactivé et coupé, le rail se vide : il ne se confond pas avec un réglage activé puis désactivé */
			:disabled:not(:checked) + .switch {
				background-color: var(--wa-form-control-background-color);
			}

			:disabled:not(:checked) + .switch .thumb {
				background-color: var(--wa-form-control-border-color);
			}

			/* Couleurs forcées : les fonds disparaîtraient, et avec eux le rond et l'état */
			@media (forced-colors: active) {
				.switch .thumb {
					background-color: ButtonText;
				}

				.checked .switch {
					border-color: Highlight;
					background-color: Highlight;
				}

				.checked .switch .thumb,
				:checked:enabled + .switch:hover .thumb {
					background-color: HighlightText;
				}

				:disabled + .switch {
					border-color: GrayText;
				}

				.checked :disabled + .switch {
					background-color: GrayText;
				}

				:disabled:not(:checked) + .switch .thumb {
					background-color: GrayText;
				}
			}
		`];constructor(){super(),a(this)}validationTerm(e){return e.valueMissing?this.localize.adsTerm(`switchRequired`):super.validationTerm(e)}},customElements.define(`ads-switch`,g)})))()}var v,y,b;function x(){return(x=e((()=>{i(),_(),v={title:`Composants/ads-switch`,component:`ads-switch`,args:{content:`Recevoir les alertes`,checked:!1,name:`alertes`,value:`oui`,required:!1,disabled:!1,hint:`Par e-mail, une fois par jour au plus`,error:``,size:`medium`,lang:``},argTypes:{content:{control:`text`,description:`Slot par défaut : libellé`,table:{category:`slots`}},checked:{control:`boolean`},name:{control:`text`},value:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},hint:{control:`text`},error:{control:`text`},size:{control:`select`,options:[`small`,`medium`,`large`]},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>t`<ads-switch
			?checked=${e.checked}
			name=${e.name??r}
			value=${e.value}
			?required=${e.required}
			?disabled=${e.disabled}
			hint=${e.hint}
			error=${e.error}
			size=${e.size}
			lang=${e.lang}
			>${e.content}</ads-switch
		>`},y={},b=[`Playground`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Playground,b as __namedExportsOrder,v as default};