import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{a as i,r as a}from"./chunk.F5GCMWEA-cISabpel.js";import{n as o,t as s}from"./button-element-tiZdm3pJ.js";import{t as c}from"./icon-CdLXuhBy.js";import{t as l}from"./tooltip-7RGBoIdu.js";var u;function d(){return(d=e((()=>{r(),o(),c(),u=class extends s{static properties={icon:{reflect:!0},iconVariant:{attribute:`icon-variant`,reflect:!0},label:{reflect:!0},appearance:{reflect:!0}};static styles=[s.styles,n`
			wa-button::part(button) {
				min-width: var(--wa-form-control-height);
				padding: 0;
			}

			wa-button::part(label) {
				display: flex;
			}
		`];constructor(){super(),this.icon=``,this.iconVariant=`solid`,this.label=``,this.appearance=`text`}firstUpdated(){this.getAttribute(`label`)?.trim()||console.warn(`ads-icon-button : renseignez « label », sans lui le bouton n'a pas de nom.`,this)}renderContent(){return t`<ads-icon name=${this.icon} variant=${this.iconVariant}></ads-icon
			><span class="visually-hidden" lang=${this.lang||document.documentElement.lang}>${this.label}</span>`}},customElements.define(`ads-icon-button`,u)})))()}var f,p,m;function h(){return(h=e((()=>{r(),a(),l(),d(),f={title:`Composants/ads-icon-button`,component:`ads-icon-button`,args:{icon:`trash`,iconVariant:`solid`,label:`Supprimer`,variant:`neutral`,appearance:`text`,size:`medium`,type:`button`,disabled:!1,loading:!1,name:``,value:``,href:``,target:``,rel:``,tooltip:`Définitif, sans corbeille`,tooltipPlacement:`top`,tooltipOpen:!1,tooltipDisabled:!1},argTypes:{icon:{control:`text`},iconVariant:{name:`icon-variant`,control:`inline-radio`,options:[`solid`,`regular`]},label:{control:`text`},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},appearance:{control:`inline-radio`,options:[`solid`,`outlined`,`text`]},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},type:{control:`inline-radio`,options:[`button`,`submit`,`reset`]},target:{control:`select`,options:[``,`_self`,`_blank`,`_parent`,`_top`]},download:{control:`text`},lang:{control:`inline-radio`,options:[`fr`,`en`]},tooltip:{control:`text`,description:`Texte de l'infobulle`,table:{category:`ads-tooltip`}},tooltipPlacement:{name:`placement`,control:`inline-radio`,options:[`top`,`right`,`bottom`,`left`],table:{category:`ads-tooltip`}},tooltipOpen:{name:`open`,control:`boolean`,table:{category:`ads-tooltip`}},tooltipDisabled:{name:`disabled`,control:`boolean`,table:{category:`ads-tooltip`}},"icon-variant":{table:{disable:!0}}},parameters:{layout:`centered`},render:e=>t`<ads-icon-button
				id="delete"
				icon=${e.icon}
				icon-variant=${e.iconVariant}
				label=${e.label}
				variant=${e.variant}
				appearance=${e.appearance}
				size=${e.size}
				type=${e.type}
				?disabled=${e.disabled}
				?loading=${e.loading}
				name=${e.name}
				value=${e.value}
				href=${e.href}
				target=${e.target}
				rel=${e.rel}
				download=${i(e.download)}
				lang=${i(e.lang)}
			></ads-icon-button>
			<ads-tooltip
				for="delete"
				placement=${e.tooltipPlacement}
				?open=${e.tooltipOpen}
				?disabled=${e.tooltipDisabled}
				>${e.tooltip}</ads-tooltip
			>`},p={},m=[`Playground`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Playground,m as __namedExportsOrder,f as default};