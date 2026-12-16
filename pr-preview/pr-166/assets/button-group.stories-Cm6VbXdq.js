import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{r as a}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{t as o}from"./button-DKloFY80.js";import{n as s,t as c}from"./chunk.7MDK5UKJ-Bgi45WF9.js";function l(){return(l=e((()=>{c(),s(),a()})))()}var u;function d(){return(d=e((()=>{l(),i(),u=class extends r{static properties={label:{reflect:!0},orientation:{reflect:!0}};static styles=n`
		:host {
			display: inline-flex;
			max-width: 100%;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		wa-button-group {
			min-width: 0;
		}

		/* Sur plusieurs lignes, les coins arrondis ne seraient plus ceux du bord du groupe */
		wa-button-group::part(button-group) {
			flex-wrap: nowrap;
		}
	`;constructor(){super(),this.label=``,this.orientation=`horizontal`}render(){return t`<wa-button-group
			label=${this.label}
			orientation=${this.orientation===`vertical`?`vertical`:`horizontal`}
			><slot></slot
		></wa-button-group>`}},customElements.define(`ads-button-group`,u)})))()}var f,p,m;function h(){return(h=e((()=>{i(),o(),d(),f={title:`Composants/ads-button-group`,component:`ads-button-group`,args:{label:`Mise en forme`,orientation:`horizontal`},argTypes:{label:{control:`text`},orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]}},render:e=>t`<ads-button-group label=${e.label} orientation=${e.orientation}>
			<ads-button appearance="outlined">Gras</ads-button>
			<ads-button appearance="outlined">Italique</ads-button>
			<ads-button appearance="outlined">Barré</ads-button>
		</ads-button-group>`},p={},m=[`Playground`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Playground,m as __namedExportsOrder,f as default};