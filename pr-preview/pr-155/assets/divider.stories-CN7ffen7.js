import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{n as a}from"./default-options-CATmW9KE.js";import{t as o}from"./slots-Clsc1GTl.js";import{n as s,t as c}from"./divider-ei-YtGQ_.js";var l,u;function d(){return(d=e((()=>{c(),i(),l=s,u=class extends l{static properties={orientation:{reflect:!0}};static css=[s.css,n`
			:host([orientation="vertical"]) {
				align-self: stretch;
				height: auto;
			}

			@media (forced-colors: active) {
				:host {
					--color: CanvasText;
				}
			}

			:host([with-label]) .label {
				min-width: 0;
				overflow-wrap: anywhere;
			}
		`];constructor(){super(),o(this),a(this)}updated(e){super.updated(e),this.internals.ariaLabel=this.textContent.trim()||null}},customElements.define(`ads-divider`,u)})))()}var f,p,m;function h(){return(h=e((()=>{i(),d(),f={title:`Composants/ads-divider`,component:`ads-divider`,args:{orientation:`horizontal`,text:``},argTypes:{orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},text:{control:`text`,name:`Texte`,table:{category:`slots`}}},render:({orientation:e,text:n})=>t`<div style=${e===`vertical`?`display: flex`:r}>
			<p>Devis en cours</p>
			<ads-divider orientation=${e}>${n||r}</ads-divider>
			<p>Devis signés</p>
		</div>`},p={},m=[`Playground`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Playground,m as __namedExportsOrder,f as default};