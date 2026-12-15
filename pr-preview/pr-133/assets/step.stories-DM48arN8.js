import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,g as n,y as r}from"./chunk.NX2QTWKA-C_jTHK8c.js";import{t as i}from"./stepper-BmI-ANv7.js";var a,o,s;function c(){return(c=e((()=>{n(),i(),a={title:`Composants/ads-step`,component:`ads-step`,args:{content:`Travaux`,name:`travaux`,completed:!1,loading:!1,disabled:!1,variant:`brand`,description:`Charpente et couverture`,icon:``},argTypes:{content:{control:`text`,description:`Slot par défaut : titre`,table:{category:`slots`}},name:{control:`text`},completed:{control:`boolean`},loading:{control:`boolean`},disabled:{control:`boolean`},variant:{control:`select`,options:[`brand`,`danger`]},description:{control:`text`,description:`Slot description`,table:{category:`slots`}},icon:{control:`select`,options:[``,`hammer`,`camera`,`file`],description:`Slot icon`,table:{category:`slots`}}},render:e=>t`<ads-stepper label="Demande de devis" active="travaux">
			<ads-step name="client" completed>Client</ads-step>
			<ads-step
				name=${e.name}
				?completed=${e.completed}
				?loading=${e.loading}
				?disabled=${e.disabled}
				variant=${e.variant}
				>${e.icon?t`<wa-icon slot="icon" name=${e.icon}></wa-icon>`:r}${e.content}${e.description?t`<span slot="description">${e.description}</span>`:r}</ads-step
			>
			<ads-step name="envoi">Envoi</ads-step>
		</ads-stepper>`},o={},s=[`Playground`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}}})))()}c();export{o as Playground,s as __namedExportsOrder,a as default};