import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{n as o,t as s}from"./slots-Clsc1GTl.js";import{t as c}from"./icon-DXy7-soj.js";import{t as l}from"./badge-D6_rg-Re.js";import{n as u,r as d,t as f}from"./link-CofLteQ3.js";var p;function m(){return(m=e((()=>{a(),p=n`
	:host {
		display: block;
		min-inline-size: 0;
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([hidden]),
	[hidden] {
		display: none !important;
	}

	.tile {
		display: flex;
		align-items: flex-start;
		gap: var(--wa-space-s);
		box-sizing: border-box;
		inline-size: 100%;
		block-size: 100%;
		margin: 0;
		padding: var(--wa-space-m);
		border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--ads-interactive-border-color);
		border-radius: var(--wa-panel-border-radius);
		background: var(--wa-color-surface-default);
		color: var(--wa-color-text-normal);
		font: inherit;
		text-align: start;
		text-decoration: none;
		overflow-wrap: anywhere;
		cursor: pointer;
	}

	.tile:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	.icon {
		display: flex;
		flex: none;
		align-items: center;
		justify-content: center;
		inline-size: var(--wa-form-control-height);
		block-size: var(--wa-form-control-height);
		border-radius: var(--wa-border-radius-s);
		background: var(--wa-color-brand-fill-quiet);
		color: var(--wa-color-brand-on-quiet);
		font-size: var(--wa-font-size-xl);
	}

	.texts {
		display: block;
		flex: 1 1 0;
		min-inline-size: 0;
	}

	.title {
		display: block;
		color: var(--wa-color-brand-on-quiet);
		font-weight: var(--wa-font-weight-bold);
	}

	.description {
		display: block;
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
	}

	.badge {
		flex: none;
		max-inline-size: 50%;
	}

	@media (hover: hover) {
		.tile:not([aria-disabled]):hover {
			border-color: var(--wa-color-brand-border-loud);
		}

		.tile:not([aria-disabled]):hover .title {
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	.tile:not([aria-disabled]):active {
		background: var(--wa-color-brand-fill-quiet);
	}

	.tile:not([aria-disabled]):active .title {
		text-decoration: underline var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	.tile[aria-disabled] {
		border-color: var(--ads-disabled-border);
		background: var(--ads-disabled-fill);
		cursor: not-allowed;
	}

	.tile[aria-disabled] :is(.title, .description, .icon) {
		color: var(--ads-disabled-content);
	}

	.tile[aria-disabled] .icon {
		background: transparent;
	}

	@media (forced-colors: active) {
		.tile[aria-disabled],
		.tile[aria-disabled] :is(.title, .description, .icon) {
			border-color: GrayText;
			color: GrayText;
		}
	}
`})))()}var h;function g(){return(g=e((()=>{a(),u(),m(),h=class extends i{static properties={title:{reflect:!0},href:{reflect:!0},target:{reflect:!0},rel:{reflect:!0},disabled:{type:Boolean,reflect:!0}};static shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0};static styles=p;constructor(){super(),this.title=``,this.href=null,this.target=null,this.rel=null,this.disabled=!1,s(this)}click(){this.shadowRoot?.querySelector(`.tile`)?.click()}firstUpdated(e){super.firstUpdated(e),!this.title&&!o(this,`title`)&&console.warn(`ads-tile : le titre est absent.`,this)}render(){return(this.href??null)===null?this.renderButton():this.renderLink()}renderLink(){return t`<a
			class="tile"
			title=""
			href=${this.disabled?r:this.href??r}
			target=${this.target??r}
			rel=${d(this.rel??``,this.target??``)||r}
			role=${this.disabled?`link`:r}
			tabindex=${this.disabled?`0`:r}
			aria-disabled=${this.disabled?`true`:r}
			@click=${this.handleClick}
			>${this.renderContent()}</a
		>`}renderButton(){return t`<button
			class="tile"
			type="button"
			title=""
			aria-disabled=${this.disabled?`true`:r}
			@click=${this.handleClick}
		>
			${this.renderContent()}
		</button>`}renderContent(){let e=o(this,`title`);return t`<span class="icon" aria-hidden="true" ?hidden=${!o(this,`icon`)}
				>${this.renderSlot(`icon`)}</span
			>
			<span class="texts">
				<span class="title">${e?r:this.title}${this.renderSlot(`title`)}</span>
				<span class="description" ?hidden=${!o(this,``)}
					><slot @slotchange=${this.handleSlotChange}></slot
				></span>
			</span>
			<span class="badge" ?hidden=${!o(this,`badge`)}>${this.renderSlot(`badge`)}</span>`}renderSlot(e){return t`<slot name=${e} @slotchange=${this.handleSlotChange}></slot>`}handleSlotChange=()=>{this.requestUpdate()};handleClick=e=>{this.disabled?(e.preventDefault(),e.stopImmediatePropagation()):f(this,e)}},customElements.define(`ads-tile`,h)})))()}var _,v,y;function b(){return(b=e((()=>{a(),l(),c(),g(),_={title:`Composants/ads-tile`,component:`ads-tile`,args:{title:`Devis`,href:`#devis`,target:null,rel:null,disabled:!1,description:`Créer et suivre vos devis`,titleSlot:``,icon:`file-lines`,badge:`3 à relire`},argTypes:{title:{control:`text`},href:{control:`select`,options:[`#devis`,null]},target:{control:`select`,options:[null,`_blank`]},rel:{control:`text`},disabled:{control:`boolean`},description:{control:`text`,description:`Slot par défaut`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title`",table:{category:`slots`}},icon:{control:`text`,description:"Slot `icon` : nom d'une icône",table:{category:`slots`}},badge:{control:`text`,description:"Slot `badge`",table:{category:`slots`}}},render:e=>t`<ads-tile
			title=${e.title}
			href=${e.href??r}
			target=${e.target??r}
			rel=${e.rel??r}
			?disabled=${e.disabled}
			style="max-width: 24rem"
			>${e.titleSlot?t`<span slot="title">${e.titleSlot}</span>`:``}${e.icon?t`<ads-icon slot="icon" name=${e.icon}></ads-icon>`:``}${e.description}${e.badge?t`<ads-badge slot="badge">${e.badge}</ads-badge>`:``}</ads-tile
		>`},v={},y=[`Playground`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Playground,y as __namedExportsOrder,_ as default};