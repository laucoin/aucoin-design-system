import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,i as n,t as r}from"./lit-C-yi4tJF.js";import{t as i}from"./button-qhIeuan4.js";import{t as a}from"./menu-fc03AOTe.js";var o,s,c;function l(){return(l=e((()=>{i(),r(),a(),o={title:`Composants/ads-menu-item`,component:`ads-menu-item`,parameters:{docs:{story:{height:`240px`}}},args:{content:`Dupliquer`,details:`⌘D`,submenu:``,value:`duplicate`,variant:`neutral`,type:`normal`,checked:!1,disabled:!1,href:``,target:``,rel:``},argTypes:{content:{control:`text`,description:`Slot par défaut : texte`,table:{category:`slots`}},icon:{control:`select`,options:[`Aucune`,`Copier`,`Corbeille`],mapping:{Aucune:n,Copier:t`<wa-icon slot="icon" name="copy"></wa-icon>`,Corbeille:t`<wa-icon slot="icon" name="trash"></wa-icon>`},description:`Slot icon`,table:{category:`slots`}},details:{control:`text`,description:`Slot details`,table:{category:`slots`}},submenu:{control:`text`,description:`Slot submenu : une action`,table:{category:`slots`}},value:{control:`text`},variant:{control:`select`,options:[`neutral`,`danger`]},type:{control:`select`,options:[`normal`,`checkbox`]},checked:{control:`boolean`},disabled:{control:`boolean`},href:{control:`text`},target:{control:`select`,options:[``,`_blank`,`_self`]},rel:{control:`text`}},render:e=>t`<ads-menu open>
			<wa-button slot="trigger">Actions</wa-button>
			<ads-menu-item
				value=${e.value??n}
				variant=${e.variant}
				type=${e.type}
				?checked=${e.checked}
				?disabled=${e.disabled}
				href=${e.href??n}
				target=${e.target??n}
				rel=${e.rel??n}
				>${e.icon}${e.content}${e.details?t`<span slot="details">${e.details}</span>`:n}${e.submenu?t`<ads-menu-item slot="submenu">${e.submenu}</ads-menu-item>`:n}</ads-menu-item
			>
		</ads-menu>`},s={args:{icon:`Copier`},play:async()=>{await new Promise(e=>requestAnimationFrame(e)),await Promise.all(document.getAnimations().map(e=>e.finished))}},c=[`Playground`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	args: { icon: "Copier" },
	// Contraste mesuré une fois le menu affiché
	play: async () => {
		await new Promise((resolve) => requestAnimationFrame(resolve));
		await Promise.all(document.getAnimations().map((animation) => animation.finished));
	},
}`,...s.parameters?.docs?.source}}}})))()}l();export{s as Playground,c as __namedExportsOrder,o as default};