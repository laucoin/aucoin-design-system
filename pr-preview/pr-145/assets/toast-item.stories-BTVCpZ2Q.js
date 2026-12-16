import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,i as n,l as r,t as i}from"./lit-C-yi4tJF.js";import{c as a,o}from"./chunk.NX2QTWKA-6ecqRz9c.js";import{t as s}from"./icon-BCOF0tO-.js";import{n as c,r as l,t as u}from"./directive-DYJZnM59.js";import{r as d,t as f}from"./if-defined-BWhk_Lh8.js";import{n as p,t as m}from"./toast-BKk4DtDP.js";var h;function g(){return(g=e((()=>{r(),l(),o(),h=u(class extends c{constructor(){super(...arguments),this.key=n}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(a(e),this.key=t),n}})})))()}function _(){return(_=e((()=>{g()})))()}var v,y,b;function x(){return(x=e((()=>{s(),i(),f(),_(),m(),p(),v={title:`Composants/ads-toast-item`,component:`ads-toast-item`,args:{message:`Le devis est parti chez Mme Durand.`,titleSlot:``,iconSlot:``,title:`Devis envoyé`,variant:`success`,duration:0,withoutIcon:!1},argTypes:{message:{control:`text`,description:`Slot par défaut : message court`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title` : remplace l'attribut `title`",table:{category:`slots`}},iconSlot:{control:`text`,description:"Slot `icon` : nom d'une icône, à la place de celle de la variante",table:{category:`slots`}},title:{control:`text`,description:`Titre de la notification.`,table:{category:`attributes`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},duration:{control:{type:`number`,min:0,step:1e3}},withoutIcon:{name:`without-icon`,control:`boolean`},"without-icon":{table:{disable:!0}},closeLabel:{name:`close-label`,control:`text`},"close-label":{table:{disable:!0}},lang:{control:`inline-radio`,options:[`fr`,`en`]}},render:e=>t`${h({},t`<ads-toast
				><ads-toast-item
					variant=${e.variant}
					title=${e.title}
					duration=${e.duration}
					?without-icon=${e.withoutIcon}
					close-label=${d(e.closeLabel)}
					lang=${d(e.lang)}
					>${e.titleSlot?t`<span slot="title">${e.titleSlot}</span>`:``}${e.iconSlot?t`<wa-icon slot="icon" name=${e.iconSlot}></wa-icon>`:``}${e.message}</ads-toast-item
				></ads-toast
			>`)}`},y={play:async()=>{await Promise.all(document.getAnimations().map(e=>e.finished))}},b=[`Playground`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	// axe mesure le contraste une fois l'apparition finie
	play: async () => {
		await Promise.all(document.getAnimations().map((animation) => animation.finished));
	},
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Playground,b as __namedExportsOrder,v as default};