import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,p as n,u as r}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{n as i,t as a}from"./select-CjFWOJGY.js";var o,s,c;function l(){return(l=e((()=>{r(),i(),a(),o={title:`Composants/ads-select`,component:`ads-select`,args:{label:`Métier`,hint:`Celui de votre activité principale`,error:``,name:`metier`,value:null,required:!0,disabled:!1,readonly:!1,size:`medium`,multiple:!1,maxOptionsVisible:3,placeholder:`Choisir un métier`,withClear:!1,open:!1,withoutLabel:!1,withSearch:!1,searchLabel:``,withoutFilter:!1,loading:!1,loadError:``,lang:``,start:``,end:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`select`,options:[null,`charpente`,`electricite`,`maconnerie`,`plomberie`]},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`select`,options:[`small`,`medium`,`large`]},multiple:{control:`boolean`},maxOptionsVisible:{control:`number`},placeholder:{control:`text`},withClear:{control:`boolean`},open:{control:`boolean`},withoutLabel:{control:`boolean`},withSearch:{control:`boolean`},searchLabel:{control:`text`},withoutFilter:{control:`boolean`},loading:{control:`boolean`},loadError:{control:`text`},lang:{control:`select`,options:[``,`fr`,`en`]},start:{control:`text`,description:`Slot start`,table:{category:`slots`}},end:{control:`text`,description:`Slot end`,table:{category:`slots`}}},render:e=>t`<ads-select
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??n}
			value=${e.value??n}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			?multiple=${e.multiple}
			max-options-visible=${e.maxOptionsVisible}
			placeholder=${e.placeholder}
			?with-clear=${e.withClear}
			?open=${e.open}
			?without-label=${e.withoutLabel}
			?with-search=${e.withSearch}
			search-label=${e.searchLabel}
			?without-filter=${e.withoutFilter}
			?loading=${e.loading}
			load-error=${e.loadError}
			lang=${e.lang}
		>
			${e.start?t`<span slot="start">${e.start}</span>`:n}
			${e.end?t`<span slot="end">${e.end}</span>`:n}
			<ads-option value="charpente">Charpente</ads-option>
			<ads-option value="electricite">Électricité</ads-option>
			<ads-option value="maconnerie">Maçonnerie</ads-option>
			<ads-option value="plomberie">Plomberie</ads-option>
			<ads-option value="ramonage" disabled>Ramonage</ads-option>
		</ads-select>`},s={},c=[`Playground`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}}})))()}l();export{s as Playground,c as __namedExportsOrder,o as default};