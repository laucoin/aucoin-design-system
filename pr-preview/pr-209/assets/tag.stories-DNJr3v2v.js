import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,o as n,s as r,u as i}from"./iframe-Bw6USoq3.js";import{c as a,h as o,i as s,n as c,t as l}from"./lit-C-yi4tJF.js";import{r as u}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{i as d,t as f}from"./chunk.GLCHG5AS-DA9MdEYH.js";import{t as p}from"./icon-D94eN_fU.js";import{r as m,t as h}from"./if-defined-BWhk_Lh8.js";import{t as g}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{n as _}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{t as v}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as y,r as b}from"./chunk.UTUZX7MH-B1nQP4i8.js";import{n as x,t as S}from"./chunk.F5GCMWEA-CloZgLhF.js";import{t as C}from"./button-CACwbGEG.js";import{n as w,t as T}from"./chunk.JLZLYRTM-DaNGthjo.js";function E(){return(E=e((()=>{T(),w(),y(),S(),x(),_(),v(),g(),b(),f(),d(),t(),i(),u()})))()}function D(e){e.stopPropagation()}var O,k,A;function j(){return(j=e((()=>{C(),p(),E(),l(),r(),O={solid:`accent`,outlined:`outlined`},k={small:`s`,large:`l`},A=class extends c{static properties={variant:{reflect:!0},appearance:{reflect:!0},size:{reflect:!0},removable:{type:Boolean,reflect:!0},removeLabel:{attribute:`remove-label`,reflect:!0},lang:{reflect:!0}};static styles=o`
		:host {
			display: inline-flex;
			max-width: 100%;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		/* Un texte long passe à la ligne au lieu de déborder (WCAG 1.4.10) */
		wa-tag {
			min-width: 0;
			height: auto;
			min-height: calc(1lh + 2 * var(--wa-space-xs));
			border-radius: var(--ads-border-radius-chip);
			font-weight: var(--wa-font-weight-semibold);
			line-height: var(--wa-line-height-condensed);
			white-space: normal;
			overflow-wrap: anywhere;
		}

		/* Web Awesome descend sous la plus petite taille de la charte */
		wa-tag::part(content) {
			padding-block: var(--wa-space-2xs);
			font-size: var(--wa-font-size-smaller);
		}

		wa-button {
			flex: none;
		}

		wa-button::part(button) {
			width: var(--wa-space-l);
			height: var(--wa-space-l);
			padding: 0;
			border-radius: var(--wa-border-radius-pill);
			background-color: transparent;
			color: currentColor;
		}

		@media (hover: hover) {
			wa-button:hover::part(button) {
				color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
			}
		}

		wa-button:active::part(button) {
			color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
		}

		/* L'anneau du thème se confond avec un fond plein (WCAG 1.4.11) */
		wa-tag[appearance="accent"] wa-button::part(button) {
			outline-color: currentColor;
		}
	`;localize=new n(this);textObserver=new MutationObserver(()=>{this.requestUpdate()});constructor(){super(),this.variant=`neutral`,this.appearance=`soft`,this.size=`medium`,this.removable=!1}connectedCallback(){super.connectedCallback(),this.textObserver.observe(this,{characterData:!0,childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.textObserver.disconnect()}render(){return a`<wa-tag
			variant=${this.variant}
			appearance=${O[this.appearance]??`filled-outlined`}
			size=${k[this.size]??`m`}
			><slot></slot>${this.removable?this.renderCross():s}</wa-tag
		>`}renderCross(){let e=this.removeLabel??``,t=e||`${this.localize.term(`remove`)} ${this.textContent.trim()}`;return a`<wa-button appearance="plain" lang=${this.localize.labelLang(e)} @click=${this.emitRemove}
			><wa-icon library="system" name="xmark" label=${t} @wa-load=${D} @wa-error=${D}></wa-icon
		></wa-button>`}emitRemove=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-remove`))}},customElements.define(`ads-tag`,A)})))()}var M,N,P;function F(){return(F=e((()=>{l(),h(),j(),M={title:`Composants/ads-tag`,component:`ads-tag`,args:{text:`Plomberie`,variant:`neutral`,appearance:`soft`,size:`medium`,removable:!0},argTypes:{text:{control:`text`,description:`Slot par défaut : texte`,table:{category:`slots`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},appearance:{control:`inline-radio`,options:[`solid`,`soft`,`outlined`]},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},removable:{control:`boolean`},removeLabel:{name:`remove-label`,control:`text`},lang:{control:`inline-radio`,options:[`fr`,`en`]},"remove-label":{table:{disable:!0}}},render:e=>a`<ads-tag
			variant=${e.variant}
			appearance=${e.appearance}
			size=${e.size}
			?removable=${e.removable}
			remove-label=${m(e.removeLabel)}
			lang=${m(e.lang)}
			>${e.text}</ads-tag
		>`},N={},P=[`Playground`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}}})))()}F();export{N as Playground,P as __namedExportsOrder,M as default};