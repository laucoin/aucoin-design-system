import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-DZj_xgaq.js";import{c as r,h as i,n as a,t as o}from"./lit-C-yi4tJF.js";import{t as s}from"./button-CCAL0H8s.js";import{r as c,t as l}from"./if-defined-BWhk_Lh8.js";var u;function d(){return(d=e((()=>{o(),u=i`
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
`})))()}var f;function p(){return(p=e((()=>{o(),f=i`
	:host {
		position: relative;
		display: inline-flex;
		max-width: 100%;
		vertical-align: middle;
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
		height: 100%;
		min-height: var(--wa-form-control-height);
		white-space: normal;
	}

	/* Détache l'anneau de focus d'un voisin de la même couleur, dans un ads-button-group (WCAG 2.4.7) */
	wa-button::part(button):focus-visible {
		box-shadow: 0 0 0 var(--wa-focus-ring-offset) var(--wa-color-surface-default);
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
`})))()}function m(e,t){return b.includes((t??``).toLowerCase())?e??``:[...new Set([...(e??``).split(/\s+/).filter(Boolean),...y])].join(` `)}function h(e){return e??``}function g(e){let t=e.closest(`fieldset:disabled`);return t!==null&&!t.querySelector(`:scope > legend`)?.contains(e)}var _,v,y,b,x;function S(){return(S=e((()=>{s(),o(),l(),n(),d(),p(),_={outlined:`outlined`,text:`plain`},v={small:`s`,large:`l`},y=[`noopener`,`noreferrer`],b=[``,`_self`,`_parent`,`_top`],x=class extends a{static formAssociated=!0;static shadowRootOptions={...a.shadowRootOptions,delegatesFocus:!0};static properties={variant:{reflect:!0},appearance:{reflect:!0},size:{reflect:!0},type:{reflect:!0},disabled:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},name:{reflect:!0},value:{reflect:!0},href:{reflect:!0},target:{reflect:!0},rel:{reflect:!0},download:{reflect:!0},lang:{reflect:!0}};static styles=[u,f];internals=this.attachInternals();localize=new t(this);constructor(){super(),this.variant=`neutral`,this.appearance=`solid`,this.size=`medium`,this.type=`button`,this.disabled=!1,this.loading=!1,this.name=``,this.value=``,this.href=``,this.target=``,this.rel=``,this.addEventListener(`click`,this.blockWhenInactive,{capture:!0}),this.addEventListener(`click`,this.activateForm)}click(){this.innerButton?.click()}formDisabledCallback(){this.requestUpdate()}updated(){this.translateSpinner()}async translateSpinner(){await this.innerButton?.updateComplete,this.innerButton?.shadowRoot?.querySelector(`wa-spinner`)?.setAttribute(`lang`,this.localize.lang())}render(){return r`<wa-button
				exportparts="button"
				lang=${this.localize.lang()}
				variant=${this.variant}
				appearance=${_[this.appearance]??`accent`}
				size=${v[this.size]??`m`}
				?disabled=${this.isDisabled}
				?loading=${this.loading}
				href=${c(this.href||void 0)}
				target=${c(this.target||void 0)}
				rel=${c(m(this.rel,this.target)||void 0)}
				download=${c(this.download)}
				>${this.renderContent()}</wa-button
			><span class="visually-hidden" role="status" lang=${this.localize.lang()}
				>${this.loading?this.localize.term(`loading`):``}</span
			>`}get innerButton(){return this.shadowRoot?.querySelector(`wa-button`)??null}get isDisabled(){return this.disabled||g(this)}blockWhenInactive=e=>{(this.isDisabled||this.loading)&&(e.preventDefault(),e.stopImmediatePropagation())};activateForm=e=>{setTimeout(()=>{let{form:t}=this.internals;e.defaultPrevented||this.href||!t||(this.type===`submit`&&this.submit(t),this.type===`reset`&&t.reset())})};submit(e){let t=document.createElement(`button`);t.hidden=!0,t.name=h(this.name),t.value=h(this.value),e.append(t),e.requestSubmit(t),t.remove()}}})))()}export{S as n,x as t};