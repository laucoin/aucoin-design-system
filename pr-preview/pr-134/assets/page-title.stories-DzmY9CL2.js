import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,n,r}from"./iframe-D8K30Ybi.js";import{C as i,_ as a,g as o,k as s,y as c}from"./chunk.NX2QTWKA-C_jTHK8c.js";import{t as l}from"./icon-Bc-SAHtM.js";import{t as u}from"./button-Z6sX-Kyo.js";function d(e,t){return Array.from(e.childNodes).filter(e=>e instanceof Element?e.slot===t:t===``).flatMap(e=>e instanceof HTMLSlotElement?e.assignedNodes({flatten:!0}):[e]).some(e=>e instanceof Element||e instanceof Text&&e.data.trim()!==``)}function f(e){e.target===e.currentTarget&&e.stopPropagation()}var p,m,h;function g(){return(g=e((()=>{u(),l(),o(),t(),n(),p=1,m=6,h=class extends a{static properties={title:{reflect:!0},level:{type:Number,reflect:!0},eyebrow:{reflect:!0},lede:{reflect:!0},withBack:{type:Boolean,attribute:`with-back`,reflect:!0},backLabel:{attribute:`back-label`,reflect:!0},lang:{reflect:!0}};static styles=s`
		:host {
			display: block;
			color: var(--wa-color-text-normal);
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-m);
			line-height: var(--wa-line-height-normal);
		}

		:host([hidden]),
		[hidden] {
			display: none !important;
		}

		.page-title {
			display: flex;
			flex-wrap: wrap;
			align-items: end;
			justify-content: space-between;
			gap: var(--wa-space-m);
		}

		.texts {
			display: grid;
			flex: 1 1 0;
			justify-items: start;
			gap: var(--wa-space-xs);
			min-inline-size: min(calc(var(--wa-space-3xl) * 4), 100%);
			overflow-wrap: anywhere;
		}

		p {
			margin: 0;
			color: var(--wa-color-text-quiet);
		}

		.eyebrow {
			font-size: var(--wa-font-size-s);
		}

		.heading {
			font-family: var(--wa-font-family-heading);
			font-size: var(--wa-font-size-xl);
			font-weight: var(--wa-font-weight-heading);
			line-height: var(--wa-line-height-condensed);
		}

		.actions {
			display: flex;
			flex-wrap: wrap;
			gap: var(--wa-space-xs);
		}

		wa-button {
			max-inline-size: 100%;
		}

		wa-button::part(base) {
			block-size: auto;
			min-block-size: var(--wa-form-control-height);
			white-space: normal;
		}

		wa-icon:dir(rtl) {
			scale: -1 1;
		}
	`;localize=new r(this);constructor(){super(),this.title=``,this.level=p,this.eyebrow=``,this.lede=``,this.withBack=!1,this.backLabel=``}firstUpdated(e){super.firstUpdated(e),!this.title&&!d(this,`title`)&&console.warn(`ads-page-title : le titre est absent.`,this)}render(){let e=Math.min(Math.max(Math.trunc(this.level)||p,p),m),t=d(this,`title`);return i`<div class="page-title" title="">
			<div class="texts">
				${this.withBack?this.renderBack():c}
				${this.eyebrow?i`<p class="eyebrow">${this.eyebrow}</p>`:c}
				<div class="heading" role="heading" aria-level=${e} ?hidden=${!this.title&&!t}>
					${t?c:this.title}<slot name="title" @slotchange=${this.handleSlotChange}></slot>
				</div>
				${this.lede?i`<p class="lede">${this.lede}</p>`:c}
			</div>
			<div class="actions" ?hidden=${!d(this,`actions`)}>
				<slot name="actions" @slotchange=${this.handleSlotChange}></slot>
			</div>
		</div>`}renderBack(){return i`<wa-button
			appearance="plain"
			variant="brand"
			lang=${this.localize.langOf(this.backLabel)}
			@click=${this.handleBack}
		>
			<wa-icon
				slot="start"
				library="system"
				name="chevron-left"
				@wa-load=${f}
				@wa-error=${f}
			></wa-icon>
			${this.backLabel||this.localize.adsTerm(`back`)}
		</wa-button>`}handleSlotChange=()=>{this.requestUpdate()};handleBack=()=>{this.dispatchEvent(new CustomEvent(`ads-back`,{bubbles:!0}))}},customElements.define(`ads-page-title`,h)})))()}var _,v,y;function b(){return(b=e((()=>{u(),o(),g(),_={title:`Composants/ads-page-title`,component:`ads-page-title`,args:{title:`Rue des Lilas`,level:1,eyebrow:`Chantier`,lede:`Rénovation de la cuisine, du 3 au 21 mars.`,withBack:!0,backLabel:``,lang:``,titleSlot:``,hasActions:!0},argTypes:{title:{control:`text`},level:{control:{type:`number`,min:1,max:6}},eyebrow:{control:`text`},lede:{control:`text`},withBack:{control:`boolean`},backLabel:{control:`text`},lang:{control:`select`,options:[``,`fr`,`en`]},titleSlot:{control:`text`,name:`title`,description:`Slot title`,table:{category:`slots`}},hasActions:{control:`boolean`,name:`actions`,description:`Slot actions`,table:{category:`slots`}}},render:e=>i`<ads-page-title
			title=${e.title}
			level=${e.level}
			eyebrow=${e.eyebrow}
			lede=${e.lede}
			?with-back=${e.withBack}
			back-label=${e.backLabel}
			lang=${e.lang}
		>
			${e.titleSlot?i`<em slot="title">${e.titleSlot}</em>`:c}
			${e.hasActions?i`<wa-button slot="actions" variant="neutral">Archiver</wa-button>
							<wa-button slot="actions" variant="brand">Modifier</wa-button>`:c}
		</ads-page-title>`},v={},y=[`Playground`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Playground,y as __namedExportsOrder,_ as default};