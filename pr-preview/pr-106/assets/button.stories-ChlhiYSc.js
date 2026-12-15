import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-KIxaYGcg.js";import{c as r,h as i,n as a,t as o}from"./lit-C-yi4tJF.js";import{a as s,r as c}from"./chunk.F5GCMWEA-DfDhUkWX.js";import{t as l}from"./icon-D2w5k61I.js";import{t as u}from"./button-B06mXLRU.js";var d;function f(){return(f=e((()=>{o(),d=i`
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
`})))()}var p;function m(){return(m=e((()=>{o(),p=i`
	:host {
		position: relative;
		display: inline-flex;
		max-width: 100%;
		vertical-align: middle;
	}

	:host([block]) {
		display: flex;
	}

	:host([hidden]) {
		display: none;
	}

	wa-button {
		flex: 1;
		min-width: 0;
		font-family: var(--wa-font-family-heading);
	}

	/* Un libellé long passe à la ligne au lieu de déborder (WCAG 1.4.10) */
	wa-button::part(button) {
		height: auto;
		min-height: var(--wa-form-control-height);
		white-space: normal;
	}

	wa-button[disabled] {
		opacity: 1;
	}

	wa-button[disabled]::part(button) {
		color: var(--ads-disabled-content);
	}

	wa-button[disabled][appearance="accent"]::part(button) {
		background-color: var(--ads-disabled-fill);
	}

	wa-button[disabled][appearance="outlined"]::part(button) {
		border-color: var(--ads-disabled-border);
	}

	/* Un lien en chargement ne s'ouvre pas non plus au clic du milieu */
	wa-button[loading]::part(button) {
		pointer-events: none;
	}

	@media (prefers-reduced-motion: reduce) {
		wa-button::part(spinner) {
			--speed: 0s;
			--indicator-color: transparent;
			--track-color: currentColor;
		}
	}
`})))()}function h(e,t){return b.includes(t.toLowerCase())?e:[...new Set([...e.split(/\s+/).filter(Boolean),...y])].join(` `)}function g(e){let t=e.closest(`fieldset:disabled`);return t!==null&&!t.querySelector(`:scope > legend`)?.contains(e)}var _,v,y,b,x;function S(){return(S=e((()=>{u(),o(),c(),n(),f(),m(),_={outlined:`outlined`,text:`plain`},v={small:`s`,large:`l`},y=[`noopener`,`noreferrer`],b=[``,`_self`,`_parent`,`_top`],x=class extends a{static formAssociated=!0;static shadowRootOptions={...a.shadowRootOptions,delegatesFocus:!0};static properties={variant:{reflect:!0},appearance:{reflect:!0},size:{reflect:!0},type:{reflect:!0},disabled:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},block:{type:Boolean,reflect:!0},name:{reflect:!0},value:{reflect:!0},href:{reflect:!0},target:{reflect:!0},rel:{reflect:!0},download:{reflect:!0},lang:{reflect:!0}};static styles=[d,p];internals=this.attachInternals();localize=new t(this);constructor(){super(),this.variant=`neutral`,this.appearance=`solid`,this.size=`medium`,this.type=`button`,this.disabled=!1,this.loading=!1,this.block=!1,this.name=``,this.value=``,this.href=``,this.target=``,this.rel=``,this.addEventListener(`click`,this.blockWhenInactive,{capture:!0}),this.addEventListener(`click`,this.activateForm)}click(){this.innerButton?.click()}formDisabledCallback(){this.requestUpdate()}updated(){this.translateSpinner()}async translateSpinner(){await this.innerButton?.updateComplete,this.innerButton?.shadowRoot?.querySelector(`wa-spinner`)?.setAttribute(`lang`,this.localize.lang())}render(){return r`<wa-button
				exportparts="button"
				lang=${this.localize.lang()}
				variant=${this.variant}
				appearance=${_[this.appearance]??`accent`}
				size=${v[this.size]??`m`}
				?disabled=${this.isDisabled}
				?loading=${this.loading}
				href=${s(this.href||void 0)}
				target=${s(this.target||void 0)}
				rel=${s(h(this.rel,this.target)||void 0)}
				download=${s(this.download)}
				><slot name="start" slot="start"></slot><slot></slot><slot name="end" slot="end"></slot></wa-button
			><span class="visually-hidden" role="status" lang=${this.localize.lang()}
				>${this.loading?this.localize.term(`loading`):``}</span
			>`}get innerButton(){return this.shadowRoot?.querySelector(`wa-button`)??null}get isDisabled(){return this.disabled||g(this)}blockWhenInactive=e=>{(this.isDisabled||this.loading)&&(e.preventDefault(),e.stopImmediatePropagation())};activateForm=e=>{setTimeout(()=>{let{form:t}=this.internals;e.defaultPrevented||this.href||!t||(this.type===`submit`&&this.submit(t),this.type===`reset`&&t.reset())})};submit(e){let t=document.createElement(`button`);t.hidden=!0,t.name=this.name,t.value=this.value,e.append(t),e.requestSubmit(t),t.remove()}},customElements.define(`ads-button`,x)})))()}var C,w,T;function E(){return(E=e((()=>{o(),c(),l(),S(),C={title:`Composants/ads-button`,component:`ads-button`,args:{label:`Enregistrer`,startIcon:``,endIcon:``,variant:`brand`,appearance:`solid`,size:`medium`,type:`button`,disabled:!1,loading:!1,block:!1,name:``,value:``,href:``,target:``,rel:``},argTypes:{label:{control:`text`,description:`Slot par défaut : libellé`,table:{category:`slots`}},startIcon:{control:`text`,description:"Slot `start` : nom d'une icône",table:{category:`slots`}},endIcon:{control:`text`,description:"Slot `end` : nom d'une icône",table:{category:`slots`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},appearance:{control:`inline-radio`,options:[`solid`,`outlined`,`text`]},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},type:{control:`inline-radio`,options:[`button`,`submit`,`reset`]},target:{control:`select`,options:[``,`_self`,`_blank`,`_parent`,`_top`]},download:{control:`text`},lang:{control:`inline-radio`,options:[`fr`,`en`]}},render:e=>r`<ads-button
			variant=${e.variant}
			appearance=${e.appearance}
			size=${e.size}
			type=${e.type}
			?disabled=${e.disabled}
			?loading=${e.loading}
			?block=${e.block}
			name=${e.name}
			value=${e.value}
			href=${e.href}
			target=${e.target}
			rel=${e.rel}
			download=${s(e.download)}
			lang=${s(e.lang)}
			>${e.startIcon?r`<ads-icon slot="start" name=${e.startIcon}></ads-icon>`:``}${e.label}${e.endIcon?r`<ads-icon slot="end" name=${e.endIcon}></ads-icon>`:``}</ads-button
		>`},w={},T=[`Playground`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}}})))()}E();export{w as Playground,T as __namedExportsOrder,C as default};