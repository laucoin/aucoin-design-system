import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,t as n}from"./lit-C-yi4tJF.js";import{t as r}from"./button-YWtEsx6E.js";import{t as i}from"./divider-MDmVC1Ma.js";import{t as a}from"./menu-D41Hnu9J.js";var o,s,c;function l(){return(l=e((()=>{r(),i(),n(),a(),o={title:`Composants/ads-menu`,component:`ads-menu`,parameters:{docs:{story:{height:`320px`}}},args:{trigger:`Actions du devis`,content:`Dupliquer`,open:!1,placement:`bottom-start`,size:`medium`},argTypes:{trigger:{control:`text`,description:`Slot trigger : le bouton`,table:{category:`slots`}},content:{control:`text`,description:`Slot par défaut : texte de la première action`,table:{category:`slots`}},open:{control:`boolean`},placement:{control:`select`,options:[`bottom-start`,`bottom`,`bottom-end`,`top-start`,`top`,`top-end`,`right-start`,`right`,`right-end`,`left-start`,`left`,`left-end`]},size:{control:`select`,options:[`small`,`medium`,`large`]}},render:e=>t`<ads-menu ?open=${e.open} placement=${e.placement} size=${e.size}>
			<wa-button slot="trigger">${e.trigger}</wa-button>
			<ads-menu-item value="duplicate">${e.content}</ads-menu-item>
			<ads-menu-item value="pdf" href="#devis" target="_blank">Ouvrir le PDF</ads-menu-item>
			<ads-menu-item value="archive" disabled>Archiver</ads-menu-item>
			<ads-menu-item value="follow" type="checkbox" checked>Suivre</ads-menu-item>
			<ads-menu-item
				>Envoyer
				<ads-menu-item slot="submenu" value="client">Au client</ads-menu-item>
				<ads-menu-item slot="submenu" value="accountant">Au comptable</ads-menu-item>
			</ads-menu-item>
			<wa-divider></wa-divider>
			<ads-menu-item value="delete" variant="danger">Supprimer le devis</ads-menu-item>
		</ads-menu>`},s={},c=[`Playground`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}}})))()}l();export{s as Playground,c as __namedExportsOrder,o as default};