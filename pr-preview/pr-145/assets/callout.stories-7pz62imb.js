import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{t as o}from"./icons-DAjjwery.js";import{t as s}from"./icon-BCOF0tO-.js";import{t as c}from"./callout-CLSAKBDA.js";import{n as l,t as u}from"./variant-icons-DOQ2yVis.js";function d(e){e.stopPropagation()}var f;function p(){return(p=e((()=>{c(),s(),a(),o(),u(),f=class extends i{static properties={variant:{reflect:!0},title:{reflect:!0},icon:{reflect:!0},withoutIcon:{type:Boolean,attribute:`without-icon`,reflect:!0},contentShown:{state:!0}};static styles=n`
		:host {
			display: block;
		}

		:host([hidden]) {
			display: none;
		}

		/* Web Awesome coupe ce qui dépasse, dont l'anneau de focus d'un lien (WCAG 2.4.7) */
		wa-callout::part(message) {
			min-width: 0;
			overflow: visible;
			overflow-wrap: anywhere;
		}

		wa-callout::part(icon) {
			align-items: flex-start;
		}

		wa-icon,
		::slotted([slot="icon"]) {
			margin-inline-end: var(--wa-space-s);
		}

		slot[name="title"] {
			display: block;
			font-family: var(--wa-font-family-heading);
			font-weight: var(--wa-font-weight-heading);
		}
	`;isInitial=this.isConnected||document.readyState!==`complete`;constructor(){super(),this.variant=`brand`,this.title=``,this.icon=``,this.withoutIcon=!1,this.contentShown=!0}connectedCallback(){super.connectedCallback(),!this.isInitial&&!this.hasUpdated&&(this.contentShown=!1)}updated(e){super.updated(e),this.contentShown||requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.contentShown=!0})})}render(){let e=this.variant===`danger`?`alert`:`status`;return t`<div role=${this.isInitial?r:e}>
			${this.contentShown?this.renderContent():r}
		</div>`}renderContent(){return t`<wa-callout variant=${this.variant} title=""
			>${this.withoutIcon?r:this.renderIcon()}<slot name="title">${this.title}</slot><slot></slot
		></wa-callout>`}renderIcon(){let e=this.icon||l(this.variant);return t`<slot name="icon" slot="icon"
			><wa-icon
				family="classic"
				variant="solid"
				name=${encodeURIComponent(e)}
				@wa-load=${d}
				@wa-error=${d}
			></wa-icon
		></slot>`}},customElements.define(`ads-callout`,f)})))()}var m,h,g;function _(){return(_=e((()=>{s(),a(),p(),m={title:`Composants/ads-callout`,component:`ads-callout`,args:{message:`Les modifications des dix dernières minutes seront perdues si vous quittez cette page.`,titleSlot:``,iconSlot:``,title:`Saisie non enregistrée`,variant:`warning`,icon:``,withoutIcon:!1},argTypes:{message:{control:`text`,description:`Slot par défaut : message`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title` : remplace l'attribut `title`",table:{category:`slots`}},iconSlot:{control:`text`,description:"Slot `icon` : nom d'une icône, à la place de celle de la variante",table:{category:`slots`}},title:{control:`text`,description:`Titre du message.`,table:{category:`attributes`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},icon:{control:`text`,description:`Nom d'une icône pleine de Font Awesome Free. Par défaut, celle de la variante.`,table:{category:`attributes`}},withoutIcon:{name:`without-icon`,control:`boolean`},"without-icon":{table:{disable:!0}}},render:e=>t`<ads-callout variant=${e.variant} title=${e.title} icon=${e.icon} ?without-icon=${e.withoutIcon}
			>${e.titleSlot?t`<h3 slot="title">${e.titleSlot}</h3>`:``}${e.iconSlot?t`<wa-icon slot="icon" name=${e.iconSlot}></wa-icon>`:``}${e.message}</ads-callout
		>`},h={},g=[`Playground`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Playground,g as __namedExportsOrder,m as default};