import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-DjZOkx--.js";import{C as n,_ as r,d as i,p as a,u as o}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{t as s}from"./icon-D7v4iX5E.js";import{t as c}from"./callout-JI-Mwedj.js";function l(e){e.stopPropagation()}var u,d;function f(){return(f=e((()=>{c(),s(),o(),t(),u={success:`circle-check`,warning:`triangle-exclamation`,danger:`circle-xmark`},d=class extends i{static properties={variant:{reflect:!0},title:{reflect:!0},icon:{reflect:!0},withoutIcon:{type:Boolean,attribute:`without-icon`,reflect:!0},contentShown:{state:!0}};static styles=n`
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
	`;isInitial=this.isConnected||document.readyState!==`complete`;constructor(){super(),this.variant=`brand`,this.title=``,this.icon=``,this.withoutIcon=!1,this.contentShown=!0}connectedCallback(){super.connectedCallback(),!this.isInitial&&!this.hasUpdated&&(this.contentShown=!1)}updated(e){super.updated(e),this.contentShown||requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.contentShown=!0})})}render(){let e=this.variant===`danger`?`alert`:`status`;return r`<div role=${this.isInitial?a:e}>
			${this.contentShown?this.renderContent():a}
		</div>`}renderContent(){return r`<wa-callout variant=${this.variant} title=""
			>${this.withoutIcon?a:this.renderIcon()}<slot name="title">${this.title}</slot><slot></slot
		></wa-callout>`}renderIcon(){let e=this.icon||(u[this.variant]??`circle-info`);return r`<slot name="icon" slot="icon"
			><wa-icon
				family="classic"
				variant="solid"
				name=${encodeURIComponent(e)}
				@wa-load=${l}
				@wa-error=${l}
			></wa-icon
		></slot>`}},customElements.define(`ads-callout`,d)})))()}var p,m,h;function g(){return(g=e((()=>{s(),o(),f(),p={title:`Composants/ads-callout`,component:`ads-callout`,args:{message:`Les modifications des dix dernières minutes seront perdues si vous quittez cette page.`,titleSlot:``,iconSlot:``,title:`Saisie non enregistrée`,variant:`warning`,icon:``,withoutIcon:!1},argTypes:{message:{control:`text`,description:`Slot par défaut : message`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title` : remplace l'attribut `title`",table:{category:`slots`}},iconSlot:{control:`text`,description:"Slot `icon` : nom d'une icône, à la place de celle de la variante",table:{category:`slots`}},title:{control:`text`,description:`Titre du message.`,table:{category:`attributes`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},icon:{control:`text`,description:`Nom d'une icône pleine de Font Awesome Free. Par défaut, celle de la variante.`,table:{category:`attributes`}},withoutIcon:{name:`without-icon`,control:`boolean`},"without-icon":{table:{disable:!0}}},render:e=>r`<ads-callout variant=${e.variant} title=${e.title} icon=${e.icon} ?without-icon=${e.withoutIcon}
			>${e.titleSlot?r`<h3 slot="title">${e.titleSlot}</h3>`:``}${e.iconSlot?r`<wa-icon slot="icon" name=${e.iconSlot}></wa-icon>`:``}${e.message}</ads-callout
		>`},m={},h=[`Playground`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Playground,h as __namedExportsOrder,p as default};