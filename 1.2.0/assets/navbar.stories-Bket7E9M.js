import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,t as n}from"./lit-C-yi4tJF.js";import{t as r}from"./icon-DM4pWXLP.js";import{t as i}from"./button-BNYkHumx.js";import{t as a}from"./navbar-B8tASjeH.js";var o,s,c;function l(){return(l=e((()=>{i(),r(),n(),a(),o={title:`Composants/ads-navbar`,component:`ads-navbar`,args:{label:``,subnavLabel:``,moreLabel:``,appearance:`solid`,lang:``},argTypes:{label:{control:`text`},subnavLabel:{control:`text`},moreLabel:{control:`text`},appearance:{control:`select`,options:[`solid`,`soft`]},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>t`<ads-navbar
			label=${e.label}
			subnav-label=${e.subnavLabel}
			more-label=${e.moreLabel}
			appearance=${e.appearance}
			lang=${e.lang}
		>
			<strong slot="brand">Atelier</strong>
			<span slot="context">Rue des Lilas</span>
			<ads-nav-item href="#devis" current>Devis</ads-nav-item>
			<ads-nav-item href="#clients">Clients</ads-nav-item>
			<ads-nav-item href="#chantiers">Chantiers</ads-nav-item>
			<ads-nav-item slot="end" href="#aide">Aide</ads-nav-item>
			<wa-button slot="actions" appearance="filled" variant="neutral">
				<wa-icon name="circle-user" label="Mon compte"></wa-icon>
			</wa-button>
			<ads-nav-item slot="subnav" href="#en-cours" current>En cours</ads-nav-item>
			<ads-nav-item slot="subnav" href="#signes">Signés</ads-nav-item>
		</ads-navbar>`},s={},c=[`Playground`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}}})))()}l();export{s as Playground,c as __namedExportsOrder,o as default};