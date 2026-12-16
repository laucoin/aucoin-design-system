import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,o as r,s as i,u as a}from"./iframe-CmNnIhmO.js";import{c as o,h as s,i as c,n as l,t as u}from"./lit-C-yi4tJF.js";import{f as d,i as f,m as p,p as m,r as h,t as g,u as _}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as v,o as y,t as b}from"./chunk.GLCHG5AS-DtUYLMal.js";import{t as x}from"./icon-C6Y7JBc5.js";import{n as S,t as C}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{n as w,r as T,t as E}from"./button-9A_asiGe.js";import{n as D}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as O,n as k,r as A,t as j}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{r as M,t as N}from"./if-defined-BWhk_Lh8.js";import{n as P,t as F}from"./chunk.F5GCMWEA-DP_Hx_k6.js";var I;function L(){return(L=e((()=>{I=class extends Event{constructor(){super(`wa-remove`,{bubbles:!0,cancelable:!1,composed:!0})}}})))()}var R;function z(){return(z=e((()=>{u(),R=s`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(button) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(button) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(button) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`})))()}var B;function V(){return(V=e((()=>{L(),z(),A(),j(),C(),n(),h(),p(),u(),f(),B=class extends g{constructor(){super(...arguments),this.localize=new t(this),this.variant=`neutral`,this.appearance=`filled-outlined`,this.size=`m`,this.pill=!1,this.withRemove=!1}handleSizeChange(){O(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new I)}render(){return o`
      <slot part="content" class="content"></slot>

      ${this.withRemove?o`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base, button:remove-button__button"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term(`remove`)}></wa-icon>
            </wa-button>
          `:``}
    `}},B.css=[R,S,k],m([_({reflect:!0})],B.prototype,`variant`,2),m([_({reflect:!0})],B.prototype,`appearance`,2),m([_({reflect:!0})],B.prototype,`size`,2),m([v(`size`)],B.prototype,`handleSizeChange`,1),m([_({type:Boolean,reflect:!0})],B.prototype,`pill`,2),m([_({attribute:`with-remove`,type:Boolean})],B.prototype,`withRemove`,2),B=m([d(`wa-tag`)],B)})))()}function H(){return(H=e((()=>{V(),z(),w(),F(),P(),D(),j(),C(),T(),b(),y(),n(),a(),h()})))()}function U(e){e.stopPropagation()}var W,G,K;function q(){return(q=e((()=>{E(),x(),H(),u(),i(),W={solid:`accent`,outlined:`outlined`},G={small:`s`,large:`l`},K=class extends l{static properties={variant:{reflect:!0},appearance:{reflect:!0},size:{reflect:!0},removable:{type:Boolean,reflect:!0},removeLabel:{attribute:`remove-label`,reflect:!0},lang:{reflect:!0}};static styles=s`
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
			min-height: calc(var(--wa-form-control-height) * 0.8);
			border-radius: var(--wa-border-radius-s);
			line-height: var(--wa-line-height-condensed);
			white-space: normal;
			overflow-wrap: anywhere;
		}

		/* Web Awesome descend sous la plus petite taille de la charte */
		wa-tag::part(content) {
			padding-block: var(--wa-space-2xs);
			font-size: max(var(--wa-font-size-xs), var(--wa-font-size-smaller));
		}

		wa-button {
			flex: none;
		}

		wa-button::part(button) {
			width: var(--wa-space-l);
			height: var(--wa-space-l);
			padding: 0;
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
	`;localize=new r(this);textObserver=new MutationObserver(()=>{this.requestUpdate()});constructor(){super(),this.variant=`neutral`,this.appearance=`soft`,this.size=`medium`,this.removable=!1}connectedCallback(){super.connectedCallback(),this.textObserver.observe(this,{characterData:!0,childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.textObserver.disconnect()}render(){return o`<wa-tag
			variant=${this.variant}
			appearance=${W[this.appearance]??`filled-outlined`}
			size=${G[this.size]??`m`}
			><slot></slot>${this.removable?this.renderCross():c}</wa-tag
		>`}renderCross(){let e=this.removeLabel??``,t=e||`${this.localize.term(`remove`)} ${this.textContent.trim()}`,n=this.lang||document.documentElement.lang,r=e&&n||this.localize.lang();return o`<wa-button appearance="plain" lang=${r} @click=${this.emitRemove}
			><wa-icon library="system" name="xmark" label=${t} @wa-load=${U} @wa-error=${U}></wa-icon
		></wa-button>`}emitRemove=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`ads-remove`))}},customElements.define(`ads-tag`,K)})))()}var J,Y,X;function Z(){return(Z=e((()=>{u(),N(),q(),J={title:`Composants/ads-tag`,component:`ads-tag`,args:{text:`Plomberie`,variant:`neutral`,appearance:`soft`,size:`medium`,removable:!0},argTypes:{text:{control:`text`,description:`Slot par défaut : texte`,table:{category:`slots`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},appearance:{control:`inline-radio`,options:[`solid`,`soft`,`outlined`]},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},removable:{control:`boolean`},removeLabel:{name:`remove-label`,control:`text`},lang:{control:`inline-radio`,options:[`fr`,`en`]},"remove-label":{table:{disable:!0}}},render:e=>o`<ads-tag
			variant=${e.variant}
			appearance=${e.appearance}
			size=${e.size}
			?removable=${e.removable}
			remove-label=${M(e.removeLabel)}
			lang=${M(e.lang)}
			>${e.text}</ads-tag
		>`},Y={},X=[`Playground`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{}`,...Y.parameters?.docs?.source}}}})))()}Z();export{Y as Playground,X as __namedExportsOrder,J as default};