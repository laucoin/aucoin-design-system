import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,g as n}from"./chunk.NX2QTWKA-C_jTHK8c.js";import{t as r}from"./stepper-uyRp9zYB.js";var i,a,o;function s(){return(s=e((()=>{n(),r(),i={title:`Composants/ads-stepper`,component:`ads-stepper`,args:{active:`travaux`,orientation:`horizontal`,linear:!1,clickable:!1,label:`Demande de devis`,lang:``},argTypes:{active:{control:`select`,options:[`client`,`travaux`,`photos`,`envoi`]},orientation:{control:`select`,options:[`horizontal`,`vertical`]},linear:{control:`boolean`},clickable:{control:`boolean`},label:{control:`text`},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>t`<ads-stepper
			active=${e.active}
			orientation=${e.orientation}
			?linear=${e.linear}
			?clickable=${e.clickable}
			label=${e.label}
			lang=${e.lang}
		>
			<ads-step name="client" completed>Client</ads-step>
			<ads-step name="travaux">Travaux<span slot="description">Charpente et couverture</span></ads-step>
			<ads-step name="photos">Photos</ads-step>
			<ads-step name="envoi">Envoi</ads-step>
		</ads-stepper>`},a={},o=[`Playground`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source}}}})))()}s();export{a as Playground,o as __namedExportsOrder,i as default};