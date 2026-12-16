import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,t as n}from"./lit-C-yi4tJF.js";import{t as r}from"./icon-Dut1iO7U.js";import{r as i,t as a}from"./if-defined-BWhk_Lh8.js";import{n as o,t as s}from"./keyed-BCp3Y0yU.js";import{n as c,t as l}from"./toast-DwzLDgUM.js";var u,d,f;function p(){return(p=e((()=>{r(),n(),a(),s(),l(),c(),u={title:`Composants/ads-toast-item`,component:`ads-toast-item`,args:{message:`Le devis est parti chez Mme Durand.`,titleSlot:``,iconSlot:``,title:`Devis envoyé`,variant:`success`,duration:0,withoutIcon:!1},argTypes:{message:{control:`text`,description:`Slot par défaut : message court`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title` : remplace l'attribut `title`",table:{category:`slots`}},iconSlot:{control:`text`,description:"Slot `icon` : nom d'une icône, à la place de celle de la variante",table:{category:`slots`}},title:{control:`text`,description:`Titre de la notification.`,table:{category:`attributes`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},duration:{control:{type:`number`,min:0,step:1e3}},withoutIcon:{name:`without-icon`,control:`boolean`},"without-icon":{table:{disable:!0}},closeLabel:{name:`close-label`,control:`text`},"close-label":{table:{disable:!0}},lang:{control:`inline-radio`,options:[`fr`,`en`]}},render:e=>t`${o({},t`<ads-toast
				><ads-toast-item
					variant=${e.variant}
					title=${e.title}
					duration=${e.duration}
					?without-icon=${e.withoutIcon}
					close-label=${i(e.closeLabel)}
					lang=${i(e.lang)}
					>${e.titleSlot?t`<span slot="title">${e.titleSlot}</span>`:``}${e.iconSlot?t`<wa-icon slot="icon" name=${e.iconSlot}></wa-icon>`:``}${e.message}</ads-toast-item
				></ads-toast
			>`)}`},d={play:async()=>{await Promise.all(document.getAnimations().map(e=>e.finished))}},f=[`Playground`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	// axe mesure le contraste une fois l'apparition finie
	play: async () => {
		await Promise.all(document.getAnimations().map((animation) => animation.finished));
	},
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Playground,f as __namedExportsOrder,u as default};