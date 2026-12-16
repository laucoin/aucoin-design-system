import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{o as t,s as n}from"./iframe-BrBZcjTR.js";import{c as r,h as i,i as a,n as o,t as s}from"./lit-C-yi4tJF.js";import{f as c,i as l,m as u,p as d,r as f,t as p,u as m}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as h,t as g}from"./slots-Clsc1GTl.js";import{t as _}from"./icon-PD116WTb.js";import{r as v,t as y}from"./if-defined-BWhk_Lh8.js";import{n as b,t as x}from"./visually-hidden-CsdNQmHh.js";var S;function C(){return(C=e((()=>{s(),S=i`
  :host {
    --color: var(--wa-color-neutral-fill-normal);
    --sheen-color: color-mix(in oklab, var(--color), var(--wa-color-surface-raised));

    display: flex;
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 1rem;
  }

  .indicator {
    flex: 1 1 auto;
    background: var(--color);
    border-radius: var(--wa-border-radius-pill);
  }

  :host([effect='sheen']) .indicator {
    background: linear-gradient(270deg, var(--sheen-color), var(--color), var(--color), var(--sheen-color));
    background-size: 400% 100%;
    animation: sheen 8s ease-in-out infinite;
  }

  :host([effect='pulse']) .indicator {
    animation: pulse 2s ease-in-out 0.5s infinite;
  }

  /* Forced colors mode */
  @media (forced-colors: active) {
    :host {
      --color: GrayText;
    }
  }

  @keyframes sheen {
    0% {
      background-position: 200% 0;
    }
    to {
      background-position: -200% 0;
    }
  }

  @keyframes pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
    100% {
      opacity: 1;
    }
  }
`})))()}var w;function T(){return(T=e((()=>{C(),f(),u(),s(),l(),w=class extends p{constructor(){super(...arguments),this.effect=`none`}render(){return r` <div part="indicator" class="indicator"></div> `}},w.css=S,d([m({reflect:!0})],w.prototype,`effect`,2),w=d([c(`wa-skeleton`)],w)})))()}function E(){return(E=e((()=>{T(),C(),f()})))()}var D;function O(){return(O=e((()=>{s(),D=i`
	:host {
		display: flex;
		min-width: 0;
	}

	:host([hidden]),
	[hidden] {
		display: none !important;
	}

	.stat {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: var(--wa-space-xs);
		min-width: 0;
		padding: var(--wa-space-l);
		border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
		border-radius: var(--wa-panel-border-radius);
		background: var(--wa-color-surface-default);
		box-shadow: var(--wa-shadow-s);
		color: var(--wa-color-text-normal);
		overflow-wrap: anywhere;
	}

	#title,
	.hint,
	.unit {
		color: var(--wa-color-text-quiet);
	}

	.value {
		font-family: var(--wa-font-family-heading);
		font-size: var(--wa-font-size-2xl);
		font-weight: var(--wa-font-weight-bold);
		line-height: var(--wa-line-height-condensed);
	}

	.unit {
		font-size: var(--wa-font-size-l);
	}

	/* La hauteur d'une ligne de la valeur : rien ne bouge quand elle arrive */
	wa-skeleton {
		width: calc(2 * var(--wa-space-3xl));
		max-width: 100%;
		height: 1lh;
		min-height: 0;
	}

	wa-skeleton::part(indicator) {
		border-radius: var(--wa-border-radius-s);
	}

	@media (forced-colors: none) {
		wa-skeleton {
			--color: var(--wa-color-neutral-border-quiet);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		wa-skeleton::part(indicator) {
			animation: none;
		}
	}

	.evolution {
		display: flex;
		flex-wrap: wrap;
		gap: var(--wa-space-2xs) var(--wa-space-xs);
		font-size: var(--wa-font-size-s);
	}

	.trend {
		color: var(--wa-color-neutral-on-quiet);
		font-weight: var(--wa-font-weight-bold);
	}

	.trend[data-variant="brand"] {
		color: var(--wa-color-brand-on-quiet);
	}

	.trend[data-variant="success"] {
		color: var(--wa-color-success-on-quiet);
	}

	.trend[data-variant="warning"] {
		color: var(--wa-color-warning-on-quiet);
	}

	.trend[data-variant="danger"] {
		color: var(--wa-color-danger-on-quiet);
	}

	::slotted([slot="title"]) {
		margin-block: 0;
	}
`})))()}var k,A;function j(){return(j=e((()=>{E(),s(),n(),x(),_(),O(),k={up:{icon:`circle-arrow-up`,term:`trendUp`,variant:`success`},down:{icon:`circle-arrow-down`,term:`trendDown`,variant:`danger`},flat:{icon:`circle-minus`,term:`trendFlat`,variant:`neutral`}},A=class extends o{static properties={title:{reflect:!0},value:{reflect:!0},unit:{reflect:!0},trend:{reflect:!0},delta:{reflect:!0},hint:{reflect:!0},variant:{reflect:!0},loading:{type:Boolean,reflect:!0},lang:{reflect:!0}};static styles=[b,D];localize=new t(this);constructor(){super(),this.title=``,this.unit=``,this.delta=``,this.hint=``,this.loading=!1,g(this)}render(){let e=!!this.title||h(this,`title`);return r`<div
			class="stat"
			title=""
			role="group"
			aria-labelledby=${e?`title`:a}
			aria-busy=${this.loading?`true`:a}
			@slotchange=${this.handleSlotChange}
		>
			<div id="title" ?hidden=${!e}>${this.renderText(`title`,this.title)}</div>
			<div class="value">${this.renderValue()}</div>
			${this.renderEvolution()}
			<div ?hidden=${!h(this,`visual`)}><slot name="visual"></slot></div>
		</div>`}renderText(e,t){return r`${h(this,e)?a:t}<slot name=${e}></slot>`}renderValue(){if(this.loading)return r`<wa-skeleton effect="pulse" aria-hidden="true"></wa-skeleton
				><span class="visually-hidden" lang=${this.localize.lang()}>${this.localize.term(`loading`)}</span
				><slot hidden></slot>`;let e=h(this,``),t=String(this.value??``).trim();return!e&&!t?r`<span aria-hidden="true">—</span
				><span class="visually-hidden" lang=${this.localize.lang()}>${this.localize.adsTerm(`notAvailable`)}</span
				><slot></slot>`:r`<span>${e?a:t}<slot></slot></span
			>${this.unit?r` <span class="unit">${this.unit}</span>`:a}`}renderEvolution(){let e=this.trend&&Object.hasOwn(k,this.trend)?k[this.trend]:void 0,t=!!this.hint||h(this,`hint`);return r`<div class="evolution" ?hidden=${!e&&!this.delta&&!t}>
			<span class="trend" data-variant=${this.variant??e?.variant??`neutral`} ?hidden=${!e&&!this.delta}>
				${e?r`<ads-icon name=${e.icon}></ads-icon>
								<span class=${this.delta?`visually-hidden`:a} lang=${this.localize.lang()}
									>${this.localize.adsTerm(e.term)}</span
								>`:a}
				${this.delta}
			</span>
			<span class="hint" ?hidden=${!t}>${this.renderText(`hint`,this.hint)}</span>
		</div>`}handleSlotChange=()=>{this.requestUpdate()}},customElements.define(`ads-stat`,A)})))()}var M,N,P;function F(){return(F=e((()=>{s(),y(),_(),j(),M={title:`Composants/ads-stat`,component:`ads-stat`,args:{title:`Factures payées`,value:`12`,unit:``,trend:`up`,delta:`8 %`,hint:`depuis le mois dernier`,loading:!1,lang:``,titleSlot:``,valueSlot:``,hintSlot:``,visual:``},argTypes:{title:{control:`text`},value:{control:`text`},unit:{control:`text`},trend:{control:`inline-radio`,options:[void 0,`up`,`down`,`flat`]},delta:{control:`text`},hint:{control:`text`},variant:{control:`select`,options:[void 0,`neutral`,`brand`,`success`,`warning`,`danger`]},loading:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]},titleSlot:{control:`text`,description:"Slot `title`",table:{category:`slots`}},valueSlot:{control:`text`,description:`Slot par défaut : valeur`,table:{category:`slots`}},hintSlot:{control:`text`,description:"Slot `hint`",table:{category:`slots`}},visual:{control:`text`,description:"Slot `visual` : nom d'une icône",table:{category:`slots`}}},render:e=>r`<ads-stat
			title=${e.title}
			value=${v(e.value)}
			unit=${e.unit}
			trend=${v(e.trend)}
			delta=${e.delta}
			hint=${e.hint}
			variant=${v(e.variant)}
			?loading=${e.loading}
			lang=${e.lang}
			style="max-width: 20rem"
			>${e.titleSlot?r`<span slot="title">${e.titleSlot}</span>`:``}${e.valueSlot}${e.hintSlot?r`<span slot="hint">${e.hintSlot}</span>`:``}${e.visual?r`<ads-icon slot="visual" name=${e.visual}></ads-icon>`:``}</ads-stat
		>`},N={},P=[`Playground`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}}})))()}F();export{N as Playground,P as __namedExportsOrder,M as default};