import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,o as r,s as i,u as a}from"./iframe-D7iHsuRE.js";import{c as o,h as s,n as c,t as l}from"./lit-C-yi4tJF.js";import{f as u,i as d,m as f,p,r as m,t as h,u as g}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as _,t as v}from"./class-map-BKyJsXrQ.js";import{r as y,t as b}from"./if-defined-BWhk_Lh8.js";import{n as x,t as S}from"./chunk.KNJT7KBU-0XKjF-wE.js";var C;function w(){return(w=e((()=>{l(),C=s`
  :host {
    --track-height: 1rem;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);

    display: flex;
  }

  .progress-bar {
    flex: 1 1 auto;
    display: flex;
    position: relative;
    overflow: hidden;
    height: var(--track-height);
    border-radius: var(--wa-border-radius-pill);
    background-color: var(--track-color);
    color: var(--wa-color-brand-on-loud);
    font-size: var(--wa-font-size-s);
  }

  .indicator {
    width: var(--percentage);
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--indicator-color);
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    line-height: 1;
    font-weight: var(--wa-font-weight-semibold);
    transition: all var(--wa-transition-slow, 200ms) var(--wa-transition-easing, ease);
    user-select: none;
    -webkit-user-select: none;
  }

  /* Indeterminate */
  :host([indeterminate]) .indicator {
    position: absolute;
    inset-block: 0;
    inline-size: 50%;
    animation: wa-progress-indeterminate 2.5s infinite cubic-bezier(0.37, 0, 0.63, 1);
  }

  @media (forced-colors: active) {
    .progress-bar {
      outline: solid 1px SelectedItem;
      background-color: var(--wa-color-surface-default);
    }

    .indicator {
      outline: solid 1px SelectedItem;
      background-color: SelectedItem;
    }
  }

  @keyframes wa-progress-indeterminate {
    0% {
      inset-inline-start: -50%;
    }

    75%,
    100% {
      inset-inline-start: 100%;
    }
  }
`})))()}var T;function E(){return(E=e((()=>{w(),x(),n(),m(),f(),l(),d(),b(),T=class extends h{constructor(){super(...arguments),this.localize=new t(this),this.value=0,this.indeterminate=!1,this.label=``}willUpdate(e){this.style??this.setStyleProperty(`--percentage`,`${S(this.value,0,100)}%`),super.willUpdate(e)}updated(e){e.has(`value`)&&requestAnimationFrame(()=>{this.style.setProperty(`--percentage`,`${S(this.value,0,100)}%`)}),super.updated(e)}render(){return o`
      <div
        part="base progress-bar"
        class="progress-bar"
        role="progressbar"
        title=${y(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term(`progress`)}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?`0`:this.value}
      >
        <div part="indicator" class="indicator">
          ${this.indeterminate?``:o` <slot part="label" class="label"></slot> `}
        </div>
      </div>
    `}},T.css=C,p([g({type:Number,reflect:!0})],T.prototype,`value`,2),p([g({type:Boolean,reflect:!0})],T.prototype,`indeterminate`,2),p([g()],T.prototype,`label`,2),T=p([u(`wa-progress-bar`)],T)})))()}function D(){return(D=e((()=>{E(),w(),n(),a(),m()})))()}function O(e){return Math.min(k,Math.max(0,e))||0}var k,A;function j(){return(j=e((()=>{D(),l(),v(),b(),i(),k=100,A=class extends c{static properties={value:{type:Number,reflect:!0},indeterminate:{type:Boolean,reflect:!0},label:{reflect:!0},variant:{reflect:!0},lang:{reflect:!0}};static styles=s`
		:host {
			display: block;
		}

		:host([hidden]) {
			display: none;
		}

		wa-progress-bar {
			--track-height: var(--wa-space-m);
			--text-color: var(--wa-color-brand-on-loud);
		}

		:host([variant="success"]) wa-progress-bar {
			--indicator-color: var(--wa-color-success-fill-loud);
			--text-color: var(--wa-color-success-on-loud);
		}

		:host([variant="warning"]) wa-progress-bar {
			--indicator-color: var(--wa-color-warning-fill-loud);
			--text-color: var(--wa-color-warning-on-loud);
		}

		:host([variant="danger"]) wa-progress-bar {
			--indicator-color: var(--wa-color-danger-fill-loud);
			--text-color: var(--wa-color-danger-on-loud);
		}

		/* Sans contour, rien ne montre ce qui reste à faire (WCAG 1.4.11) */
		wa-progress-bar::part(progress-bar) {
			box-sizing: border-box;
			border: var(--wa-border-width-s) solid var(--wa-color-neutral-border-loud);
		}

		wa-progress-bar::part(indicator) {
			color: var(--text-color);
		}

		/* Texte agrandi seul par l'utilisateur : la barre grandit avec lui (WCAG 1.4.4) */
		.with-text::part(progress-bar) {
			height: auto;
			min-height: var(--wa-space-l);
		}

		/* Au début, la partie remplie est plus étroite que le texte : elle s'élargit plutôt que de le couper */
		.with-text::part(indicator) {
			box-sizing: border-box;
			min-width: max-content;
			line-height: var(--wa-line-height-condensed);
			padding-inline: var(--wa-space-xs);
		}

		.empty.with-text::part(indicator) {
			background-color: transparent;
			color: var(--wa-color-text-normal);
		}

		/* Rayée sur toute la longueur : immobile, elle ne se lit ni comme une moitié ni comme une fin (WCAG 2.2.2) */
		@media (prefers-reduced-motion: reduce) {
			wa-progress-bar[indeterminate]::part(indicator) {
				inline-size: 100%;
				animation: none;
			}
		}

		/* En contraste forcé, un dégradé disparaît : la barre garde la couleur pleine du système */
		@media (prefers-reduced-motion: reduce) and (forced-colors: none) {
			wa-progress-bar[indeterminate]::part(indicator) {
				background: repeating-linear-gradient(
					135deg,
					var(--indicator-color) 0 var(--wa-space-xs),
					var(--track-color) 0 var(--wa-space-m)
				);
			}
		}
	`;localize=new r(this);constructor(){super(),this.value=0,this.indeterminate=!1,this.label=``,this.variant=`brand`}render(){let e=O(this.value),t=!this.indeterminate&&this.textContent.trim()!==``;return o`<div
			role="progressbar"
			lang=${this.localize.lang()}
			aria-label=${this.label||this.localize.term(`progress`)}
			aria-valuemin="0"
			aria-valuemax=${k}
			aria-valuenow=${y(this.indeterminate?void 0:e)}
		>
			<wa-progress-bar
				aria-hidden="true"
				class=${_({"with-text":t,empty:e===0})}
				.value=${e}
				?indeterminate=${this.indeterminate}
				><slot @slotchange=${this.handleSlotChange}></slot
			></wa-progress-bar>
		</div>`}handleSlotChange=()=>{this.requestUpdate()}},customElements.define(`ads-progress-bar`,A)})))()}var M,N,P;function F(){return(F=e((()=>{l(),b(),j(),M={title:`Composants/ads-progress-bar`,component:`ads-progress-bar`,args:{text:`40 %`,value:40,indeterminate:!1,label:`Envoi des photos`,variant:`brand`},argTypes:{text:{control:`text`,description:`Slot par défaut : texte affiché`,table:{category:`slots`}},value:{control:{type:`range`,min:0,max:100}},indeterminate:{control:`boolean`},label:{control:`text`},variant:{control:`select`,options:[`brand`,`success`,`warning`,`danger`]},lang:{control:`inline-radio`,options:[`fr`,`en`]}},render:e=>o`<ads-progress-bar
			value=${e.value}
			?indeterminate=${e.indeterminate}
			label=${e.label}
			variant=${e.variant}
			lang=${y(e.lang)}
			>${e.text}</ads-progress-bar
		>`},N={},P=[`Playground`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}}})))()}F();export{N as Playground,P as __namedExportsOrder,M as default};