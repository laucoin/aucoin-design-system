import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,t as n}from"./lit-C-yi4tJF.js";import{n as r,r as i,t as a}from"./table-D1s2ue10.js";var o,s,c,l;function u(){return(u=e((()=>{n(),r(),i(),a(),o=[{name:`Peinture`,amounts:[`1 200`,`450`,`980`]},{name:`Plomberie`,amounts:[`300`,`2 150`,`75`]},{name:`Électricité`,amounts:[`640`,`640`,`1 310`]}],s={title:`Composants/ads-table`,component:`ads-table`,args:{label:`Budget par mois, en euros`,appearance:`outlined`},argTypes:{label:{control:`text`},appearance:{control:`inline-radio`,options:[`outlined`,`soft`,`text`]}},render:e=>t`<ads-table label=${e.label} appearance=${e.appearance}>
			<ads-table-row>
				<ads-table-cell header>Poste</ads-table-cell>
				${[`Janvier`,`Février`,`Mars`].map(e=>t`<ads-table-cell header align="end">${e}</ads-table-cell>`)}
			</ads-table-row>
			${o.map(({name:e,amounts:n})=>t`<ads-table-row>
						<ads-table-cell row-header>${e}</ads-table-cell>
						${n.map(e=>t`<ads-table-cell align="end">${e}</ads-table-cell>`)}
					</ads-table-row>`)}
		</ads-table>`},c={},l=[`Playground`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Playground,l as __namedExportsOrder,s as default};