import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{H as t,W as n}from"./iframe-CcmwOIG7.js";import{c as r,i,l as a,t as o}from"./lit-C-yi4tJF.js";import{t as s}from"./icon-Dk9rCMow.js";import{r as c,t as l}from"./if-defined-BWhk_Lh8.js";import{a as u,i as d,o as f}from"./class-map-BKyJsXrQ.js";import{n as p,t as m}from"./toast-0oYOj6Zg.js";var h;function g(){return(g=e((()=>{a(),f(),t(),h=d(class extends u{constructor(){super(...arguments),this.key=i}render(e,t){return this.key=e,t}update(e,[t,r]){return t!==this.key&&(n(e),this.key=t),r}})})))()}function _(){return(_=e((()=>{g()})))()}var v,y,b;function x(){return(x=e((()=>{s(),o(),l(),_(),m(),p(),v={title:`Composants/ads-toast-item`,component:`ads-toast-item`,args:{message:`Le devis est parti chez Mme Durand.`,titleSlot:``,iconSlot:``,title:`Devis envoyé`,variant:`success`,duration:0,withoutIcon:!1},argTypes:{message:{control:`text`,description:`Slot par défaut : message court`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title` : remplace l'attribut `title`",table:{category:`slots`}},iconSlot:{control:`text`,description:"Slot `icon` : nom d'une icône, à la place de celle de la variante",table:{category:`slots`}},title:{control:`text`,description:`Titre de la notification.`,table:{category:`attributes`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},duration:{control:{type:`number`,min:0,step:1e3}},withoutIcon:{name:`without-icon`,control:`boolean`},"without-icon":{table:{disable:!0}},closeLabel:{name:`close-label`,control:`text`},"close-label":{table:{disable:!0}},lang:{control:`inline-radio`,options:[`fr`,`en`]}},render:e=>r`${h({},r`<ads-toast
				><ads-toast-item
					variant=${e.variant}
					title=${e.title}
					duration=${e.duration}
					?without-icon=${e.withoutIcon}
					close-label=${c(e.closeLabel)}
					lang=${c(e.lang)}
					>${e.titleSlot?r`<span slot="title">${e.titleSlot}</span>`:``}${e.iconSlot?r`<wa-icon slot="icon" name=${e.iconSlot}></wa-icon>`:``}${e.message}</ads-toast-item
				></ads-toast
			>`)}`},y={play:async()=>{await Promise.all(document.getAnimations().map(e=>e.finished))}},b=[`Playground`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	// axe mesure le contraste une fois l'apparition finie
	play: async () => {
		await Promise.all(document.getAnimations().map((animation) => animation.finished));
	},
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Playground,b as __namedExportsOrder,v as default};