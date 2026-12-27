import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{r as a,t as o}from"./if-defined-BWhk_Lh8.js";import{n as s}from"./default-options-CATmW9KE.js";import{t as c}from"./button-DqUJVf77.js";import{n as l,r as u,t as d}from"./modal-window-CCHY-vyq.js";import{n as f,t as p}from"./drawer-C8-2TlZv.js";var m;function h(){return(h=e((()=>{p(),i(),d(),m=class extends l(f){static properties={open:{type:Boolean,reflect:!0},title:{reflect:!0},placement:{reflect:!0},lightDismiss:{type:Boolean,attribute:`light-dismiss`,reflect:!0},closeLabel:{attribute:`close-label`,reflect:!0},lang:{reflect:!0}};static css=n`
		${f.css}
		${u}

		:host {
			--show-duration: var(--wa-transition-slow);
			--hide-duration: var(--wa-transition-slow);
		}

		.start,
		.end {
			width: var(--ads-drawer-size, var(--size));
		}

		.top,
		.bottom {
			height: var(--ads-drawer-size, var(--size));
		}

		/* Seul le bord qui touche la page a un contour, visible en sombre où l'ombre ne l'est pas */
		.start {
			border-inline-end: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			border-start-end-radius: var(--wa-border-radius-l);
			border-end-end-radius: var(--wa-border-radius-l);
		}

		.end {
			border-inline-start: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			border-start-start-radius: var(--wa-border-radius-l);
			border-end-start-radius: var(--wa-border-radius-l);
		}

		.top {
			border-block-end: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			border-end-start-radius: var(--wa-border-radius-l);
			border-end-end-radius: var(--wa-border-radius-l);
		}

		.bottom {
			border-block-start: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			border-start-start-radius: var(--wa-border-radius-l);
			border-start-end-radius: var(--wa-border-radius-l);
		}
	`;constructor(){super(),this.placement=`end`,s(this)}windowClass(){return`drawer ${this.placement}`}},customElements.define(`ads-drawer`,m)})))()}function g(e){return e.target.closest(`div`)?.querySelector(`ads-drawer`)}function _(e){let t=g(e);t&&(t.open=!0)}function v(e){let t=g(e);t&&(t.open=!1)}var y,b,x;function S(){return(S=e((()=>{c(),i(),o(),h(),y={title:`Composants/ads-drawer`,component:`ads-drawer`,args:{content:`Chauffe-eau 200 L, pose comprise. Envoyé le 12 mars, accepté le 15.`,titleSlot:``,headerActions:``,footer:`Modifier le devis`,open:!1,title:`Devis de Mme Durand`,placement:`end`,lightDismiss:!1,"--ads-drawer-size":``},argTypes:{content:{control:`text`,description:`Slot par défaut : contenu`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title` : remplace l'attribut `title`",table:{category:`slots`}},headerActions:{control:`text`,description:"Slot `header-actions` : un bouton avant la croix",table:{category:`slots`}},"header-actions":{table:{disable:!0}},footer:{control:`text`,description:"Slot `footer` : bouton d'action",table:{category:`slots`}},open:{control:`boolean`},title:{control:`text`,description:`Titre du panneau.`,table:{category:`attributes`}},placement:{control:`select`,options:[`end`,`start`,`top`,`bottom`]},lightDismiss:{name:`light-dismiss`,control:`boolean`},"light-dismiss":{table:{disable:!0}},closeLabel:{name:`close-label`,control:`text`},"close-label":{table:{disable:!0}},lang:{control:`inline-radio`,options:[`fr`,`en`]},"--ads-drawer-size":{control:`text`}},render:e=>t`<div>
			<wa-button @click=${_}>Voir le devis</wa-button>
			<ads-drawer
				?open=${e.open}
				title=${e.title}
				placement=${e.placement}
				?light-dismiss=${e.lightDismiss}
				close-label=${a(e.closeLabel)}
				lang=${a(e.lang)}
				style=${e[`--ads-drawer-size`]?`--ads-drawer-size: ${e[`--ads-drawer-size`]}`:r}
				>${e.titleSlot?t`<span slot="title">${e.titleSlot}</span>`:r}
				${e.headerActions?t`<wa-button slot="header-actions" appearance="plain">${e.headerActions}</wa-button>`:r}
				${e.content}
				${e.footer?t`<wa-button slot="footer" variant="brand" @click=${v}>${e.footer}</wa-button>`:r}
			</ads-drawer>
		</div>`},b={},x=[`Playground`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}}})))()}S();export{b as Playground,x as __namedExportsOrder,y as default};