import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,t as n}from"./lit-C-yi4tJF.js";import{n as r,t as i}from"./carousel-Cb-7j2FO.js";import{r as a,t as o}from"./style-map-XFYZL9IW.js";var s,c,l;function u(){return(u=e((()=>{n(),o(),r(),i(),s={title:`Composants/ads-carousel`,component:`ads-carousel`,args:{label:`Photos du chantier`,navigation:!0,pagination:!0,loop:!1,autoplay:!1,autoplayInterval:5e3,slidesPerPage:1,lang:``,count:4,aspectRatio:``},argTypes:{label:{control:`text`},navigation:{control:`boolean`},pagination:{control:`boolean`},loop:{control:`boolean`},autoplay:{control:`boolean`},autoplayInterval:{control:`number`},slidesPerPage:{control:{type:`number`,min:1}},lang:{control:`select`,options:[``,`fr`,`en`]},count:{control:{type:`number`,min:1},description:`Nombre de vues`,table:{category:`slots`}},aspectRatio:{control:`text`,name:`--ads-carousel-aspect-ratio`,description:`Proportions minimales d'une vue, largeur sur hauteur.`,table:{category:`css custom properties`}}},render:e=>t`<ads-carousel
			label=${e.label}
			?navigation=${e.navigation}
			?pagination=${e.pagination}
			?loop=${e.loop}
			?autoplay=${e.autoplay}
			autoplay-interval=${e.autoplayInterval}
			slides-per-page=${e.slidesPerPage}
			lang=${e.lang}
			style=${a({"--ads-carousel-aspect-ratio":e.aspectRatio||null})}
		>
			${Array.from({length:e.count},(e,n)=>t`<ads-carousel-item><p>Photo ${n+1}</p></ads-carousel-item>`)}
		</ads-carousel>`},c={},l=[`Playground`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Playground,l as __namedExportsOrder,s as default};