import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,n as r,o as i,s as a,u as o}from"./iframe-B4fsi96x.js";import{c as s,h as c,i as l,t as u}from"./lit-C-yi4tJF.js";import{f as d,g as f,h as p,i as m,m as h,r as g,s as _,t as v}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{n as y}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{t as b}from"./icon-_Eq6lPWL.js";import{r as x,t as S}from"./if-defined-BWhk_Lh8.js";import{n as C}from"./default-options-CATmW9KE.js";import{n as w,t as T}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{r as E,t as D}from"./style-map-XFYZL9IW.js";import{n as O,r as k}from"./chunk.LLYR675Q-BV47NJ4u.js";import{n as A,t as j}from"./chunk.ZWQCGLB5-DvuiEQTe.js";import{n as M,t as N}from"./pointer-drag-CLgrL_r1.js";var P;function F(){return(F=e((()=>{u(),P=c`
  :host {
    --divider-width: 0.25rem;
    --divider-hit-area: 0.75rem;
    --min: 0%;
    --max: 100%;

    display: grid;
  }

  .start,
  .end {
    overflow: hidden;
  }

  .divider {
    flex: 0 0 var(--divider-width);
    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    background-color: var(--wa-color-neutral-border-normal);
    color: var(--wa-color-neutral-on-normal);
    z-index: 1;
    touch-action: none;
  }

  .divider:focus {
    outline: none;
  }

  :host(:not([disabled])) .divider:focus-visible {
    outline: var(--wa-focus-ring);
  }

  :host([disabled]) .divider {
    cursor: not-allowed;
  }

  /* Horizontal */
  :host(:not([orientation='vertical'], [disabled])) .divider {
    cursor: col-resize;
  }

  :host(:not([orientation='vertical'])) .divider::after {
    display: flex;
    content: '';
    position: absolute;
    height: 100%;
    left: calc(var(--divider-hit-area) / -2 + var(--divider-width) / 2);
    width: var(--divider-hit-area);
  }

  /* Vertical */
  :host([orientation='vertical']) {
    flex-direction: column;
  }

  :host([orientation='vertical']:not([disabled])) .divider {
    cursor: row-resize;
  }

  :host([orientation='vertical']) .divider::after {
    content: '';
    position: absolute;
    width: 100%;
    top: calc(var(--divider-hit-area) / -2 + var(--divider-width) / 2);
    height: var(--divider-hit-area);
  }

  @media (forced-colors: active) {
    .divider {
      outline: solid 1px transparent;
    }
  }
`})))()}var I;function L(){return(L=e((()=>{F(),A(),k(),w(),n(),g(),f(),u(),m(),S(),I=class extends v{constructor(){super(...arguments),this.isCollapsed=!1,this.localize=new t(this),this.positionBeforeCollapsing=0,this.position=50,this.orientation=`horizontal`,this.disabled=!1,this.snapThreshold=12}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(e=>this.handleResize(e)),this.updateComplete.then(()=>this.resizeObserver.observe(this)),this.detectSize(),this.cachedPositionInPixels=this.percentageToPixels(this.position)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.unobserve(this)}detectSize(){let{width:e,height:t}=this.getBoundingClientRect();this.size=this.orientation===`vertical`?t:e}percentageToPixels(e){return this.size*(e/100)}pixelsToPercentage(e){return e/this.size*100}handleDrag(e){let t=this.didSSR&&!this.hasUpdated?this.dir===`rtl`:this.localize.dir()===`rtl`;this.disabled||(e.cancelable&&e.preventDefault(),O(this,{onMove:(e,n)=>{let r=this.orientation===`vertical`?n:e;this.primary===`end`&&(r=this.size-r),this.snap&&this.snap.split(` `).forEach(e=>{let n;n=e.endsWith(`%`)?this.size*(parseFloat(e)/100):parseFloat(e),t&&this.orientation===`horizontal`&&(n=this.size-n),r>=n-this.snapThreshold&&r<=n+this.snapThreshold&&(r=n)}),this.position=T(this.pixelsToPercentage(r),0,100)},initialEvent:e}))}handleKeyDown(e){if(!this.disabled&&[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Home`,`End`,`Enter`].includes(e.key)){let t=this.position,n=(e.shiftKey?10:1)*(this.primary===`end`?-1:1);if(e.preventDefault(),(e.key===`ArrowLeft`&&this.orientation===`horizontal`||e.key===`ArrowUp`&&this.orientation===`vertical`)&&(t-=n),(e.key===`ArrowRight`&&this.orientation===`horizontal`||e.key===`ArrowDown`&&this.orientation===`vertical`)&&(t+=n),e.key===`Home`&&(t=this.primary===`end`?100:0),e.key===`End`&&(t=this.primary===`end`?0:100),e.key===`Enter`){if(this.isCollapsed)t=this.positionBeforeCollapsing,this.isCollapsed=!1;else{let e=this.position;t=0,requestAnimationFrame(()=>{this.isCollapsed=!0,this.positionBeforeCollapsing=e})}}this.position=T(t,0,100)}}handleResize(e){let{width:t,height:n}=e[0].contentRect;if(this.size=this.orientation===`vertical`?n:t,(isNaN(this.cachedPositionInPixels)||this.position===1/0)&&(this.cachedPositionInPixels=Number(this.getAttribute(`position-in-pixels`)),this.positionInPixels=Number(this.getAttribute(`position-in-pixels`)),this.position=this.pixelsToPercentage(this.positionInPixels)),this.primary){let e=this.pixelsToPercentage(this.cachedPositionInPixels);this.position!==e&&(this.position=e)}}handlePositionChange(){this.cachedPositionInPixels=this.percentageToPixels(this.position);let e=this.percentageToPixels(this.position);this.positionInPixels!==e&&(this.positionInPixels=e),this.isCollapsed=!1,this.positionBeforeCollapsing=0,this.dispatchEvent(new j)}handlePositionInPixelsChange(){let e=this.pixelsToPercentage(this.positionInPixels);this.position!==e&&(this.position=e)}handleVerticalChange(){this.detectSize()}updateStyles(){let e=this.orientation===`vertical`?`gridTemplateRows`:`gridTemplateColumns`,t=this.orientation===`vertical`?`gridTemplateColumns`:`gridTemplateRows`,n=this.hasUpdated?this.localize.dir()===`rtl`:this.dir===`rtl`,r=`
      clamp(
        0%,
        clamp(
          var(--min),
          ${this.position}% - var(--divider-width) / 2,
          var(--max)
        ),
        calc(100% - var(--divider-width))
      )
    `,i=`auto`;this.primary===`end`?n&&this.orientation===`horizontal`?this.setStyle(e,`${r} var(--divider-width) ${i}`):this.setStyle(e,`${i} var(--divider-width) ${r}`):n&&this.orientation===`horizontal`?this.setStyle(e,`${i} var(--divider-width) ${r}`):this.setStyle(e,`${r} var(--divider-width) ${i}`),this.setStyle(t,`unset`)}willUpdate(e){this.style||this.updateStyles(),super.willUpdate(e)}updated(e){super.updated(e)}render(){return this.style&&this.updateStyles(),s`
      <slot name="start" part="panel start" class="start"></slot>

      <div
        part="divider"
        class="divider"
        tabindex=${x(this.disabled?void 0:`0`)}
        role="separator"
        aria-valuenow=${this.position}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label=${this.localize.term(`resize`)}
        @keydown=${this.handleKeyDown}
        @pointerdown=${this.handleDrag}
      >
        <slot name="divider"></slot>
      </div>

      <slot name="end" part="panel end" class="end"></slot>
    `}},I.css=P,p([_(`.divider`)],I.prototype,`divider`,2),p([d({type:Number,reflect:!0})],I.prototype,`position`,2),p([d({attribute:`position-in-pixels`,type:Number})],I.prototype,`positionInPixels`,2),p([d({reflect:!0})],I.prototype,`orientation`,2),p([d({type:Boolean,reflect:!0})],I.prototype,`disabled`,2),p([d()],I.prototype,`primary`,2),p([d()],I.prototype,`snap`,2),p([d({type:Number,attribute:`snap-threshold`})],I.prototype,`snapThreshold`,2),p([y(`position`)],I.prototype,`handlePositionChange`,1),p([y(`positionInPixels`)],I.prototype,`handlePositionInPixelsChange`,1),p([y(`vertical`)],I.prototype,`handleVerticalChange`,1),I=p([h(`wa-split-panel`)],I)})))()}function R(){return(R=e((()=>{L(),F(),k(),n(),o(),g()})))()}var z;function B(){return(B=e((()=>{u(),z=c`
	:host {
		--divider-width: var(--wa-space-l);
		--divider-hit-area: var(--wa-space-l);
		--min: var(--ads-split-panel-min, 0%);
		--max: var(--ads-split-panel-max, 100%);
	}

	:host([hidden]) {
		display: none;
	}

	/* Les bornes d'un ensemble ne valent pas pour celui placé dans un de ses panneaux */
	::slotted(*) {
		--ads-split-panel-min: initial;
		--ads-split-panel-max: initial;
	}

	.start,
	.end {
		min-inline-size: 0;
		min-block-size: 0;
		overflow: auto;
		overflow-wrap: anywhere;
	}

	/* Laisse voir en entier l'anneau de focus d'un élément au bord ; sur le slot, pour qu'un panneau puisse se fermer */
	:is(.start, .end) slot {
		display: block;
		box-sizing: border-box;
		block-size: 100%;
		padding: calc(var(--wa-focus-ring-width) + var(--wa-focus-ring-offset));
	}

	/* Une page embarquée dans un panneau prendrait les mouvements du pointeur */
	:host(:state(dragging)) :is(.start, .end) {
		pointer-events: none;
		user-select: none;
	}

	.divider {
		background-color: transparent;
		color: var(--wa-color-text-normal);
		user-select: none;
	}

	.divider::before {
		position: absolute;
		inset-block: 0;
		inline-size: var(--wa-space-2xs);
		border-radius: var(--wa-border-radius-pill);
		background-color: var(--wa-form-control-border-color);
		content: "";
	}

	:host([orientation="vertical"]) .divider::before {
		inset-block: auto;
		inset-inline: 0;
		inline-size: auto;
		block-size: var(--wa-space-2xs);
	}

	:host(:not([disabled])) .divider:focus-visible {
		outline-offset: calc(var(--wa-focus-ring-width) * -1);
	}

	.grip {
		position: relative;
		padding-block: var(--wa-space-xs);
		background-color: var(--wa-color-surface-default);
	}

	:host([orientation="vertical"]) .grip {
		rotate: 90deg;
	}

	@media (hover: hover) {
		:host(:not([disabled])) .divider:hover::before {
			background-color: var(--wa-color-text-normal);
		}
	}

	:host(:state(dragging)) .divider::before {
		background-color: var(--wa-color-brand-fill-loud);
	}

	:host(:state(dragging)) .divider {
		color: var(--wa-color-brand-on-quiet);
	}

	:host([disabled]) .divider::before {
		background-color: var(--ads-disabled-border);
	}

	@media (forced-colors: active) {
		.divider::before {
			background-color: CanvasText;
			forced-color-adjust: none;
		}

		:host(:state(dragging)) .divider::before {
			background-color: Highlight;
		}

		:host([disabled]) .divider::before {
			background-color: GrayText;
		}
	}
`})))()}function V(e){e.stopPropagation()}var H,U,W,G,K,q;function J(){return(J=e((()=>{b(),R(),u(),a(),r(),M(),B(),H=I,U=1,W=10,G=12,K=.1,q=class extends H{static properties={position:{type:Number,reflect:!0},orientation:{reflect:!0},primary:{reflect:!0},snap:{reflect:!0},disabled:{type:Boolean,reflect:!0},label:{reflect:!0},lang:{reflect:!0},positionInPixels:{attribute:!1}};static css=[I.css,z];shownPosition=50;positionBeforeMove;drag=new N(this,({startValue:e,horizontal:t,vertical:n})=>{this.disabled?this.drag.stop():this.follow(e,this.orientation===`vertical`?n:t*this.inlineDirection)});constructor(){super(),this.localize=new i(this),this.label=``,C(this)}get inlineDirection(){return this.localize.dir()===`rtl`?-1:1}get growth(){return this.primary===`end`?-1:1}updated(e){super.updated(e),e.has(`orientation`)&&(this.detectSize(),this.cachedPositionInPixels=this.percentageToPixels(this.position)),this.readShownPosition()}handlePositionChange(){this.detectSize(),this.cachedPositionInPixels=this.percentageToPixels(this.position)}detectSize(){let{paddingTop:e,paddingBottom:t,paddingLeft:n,paddingRight:r}=getComputedStyle(this),[i,...a]=this.orientation===`vertical`?[this.clientHeight,e,t]:[this.clientWidth,n,r];this.size=Math.max(a.reduce((e,t)=>e-Number.parseFloat(t),i),0)}updateStyles(){let e=`var(--divider-width)`,t=`clamp(0%, clamp(var(--min), ${String(this.position)}% - ${e} / 2, var(--max)), 100% - ${e})`,n=this.primary===`end`?`auto ${e} ${t}`:`${t} ${e} auto`;this.style.gridTemplateRows=this.orientation===`vertical`?n:``,this.style.gridTemplateColumns=this.orientation===`vertical`?``:n}handleResize(e){let{width:t=0,height:n=0}=e[0]?.contentRect??{},r=this.orientation===`vertical`?n:t;r!==0&&(this.cachedPositionInPixels||=(this.size=r,this.percentageToPixels(this.position)),super.handleResize(e),this.primary||(this.cachedPositionInPixels=this.percentageToPixels(this.position)),this.requestUpdate())}readShownPosition(){let e=this.measurePosition();if(e===void 0)return;let t=this.positionBeforeMove;this.positionBeforeMove=void 0,Math.abs(e-this.shownPosition)>K&&(this.shownPosition=e,this.requestUpdate()),t!==void 0&&(Math.abs(e-this.position)>K&&(this.position=e),Math.abs(e-t)<=K||this.dispatchEvent(new CustomEvent(`ads-reposition`,{detail:{position:this.position}})))}measurePosition(){let e=this.orientation===`vertical`?`height`:`width`,[t=0,n=0,r=0]=Array.from(this.shadowRoot?.querySelectorAll(`.start, .divider, .end`)??[],t=>t.getBoundingClientRect()[e]),i=t+n+r;if(i!==0)return((this.primary===`end`?r:t)+n/2)/i*100}moveTo(e){this.positionBeforeMove??=this.shownPosition,this.position=Math.min(Math.max(e,0),100)}follow(e,t){let n=this.percentageToPixels(e)+t*this.growth,r=(this.snap??``).split(/\s+/).filter(Boolean).map(e=>e.endsWith(`%`)?this.percentageToPixels(Number.parseFloat(e)):Number.parseFloat(e)).find(e=>Math.abs(e-n)<=G);this.moveTo((r??n)/this.size*100)}render(){this.updateStyles();let e=Math.round(this.shownPosition);return s`
			<div class="start" id="start"><slot name="start"></slot></div>
			<div
				class="divider"
				role="separator"
				tabindex=${this.disabled?l:`0`}
				lang=${this.localize.langOf(this.label)}
				aria-label=${this.label||this.localize.term(`resize`)}
				aria-orientation=${this.orientation===`vertical`?`horizontal`:`vertical`}
				aria-controls=${this.primary===`end`?`end`:`start`}
				aria-disabled=${this.disabled?`true`:l}
				aria-valuemin="0"
				aria-valuemax="100"
				aria-valuenow=${e}
				aria-valuetext=${this.localize.number(e/100,{style:`percent`})}
				@keydown=${this.handleDividerKeyDown}
				@pointerdown=${this.handleDividerPress}
			>
				${this.disabled?l:s`<wa-icon
								class="grip"
								library="system"
								name="grip-vertical"
								@wa-load=${V}
								@wa-error=${V}
							></wa-icon>`}
			</div>
			<div class="end" id="end"><slot name="end"></slot></div>
		`}handleDividerKeyDown=e=>{if(this.disabled)return;let t=(e.shiftKey?W:U)*this.growth,n=t*this.inlineDirection,r={...this.orientation===`vertical`?{ArrowUp:this.shownPosition-t,ArrowDown:this.shownPosition+t}:{ArrowLeft:this.shownPosition-n,ArrowRight:this.shownPosition+n},Home:0,End:100}[e.key];r!==void 0&&(e.preventDefault(),this.moveTo(r))};handleDividerPress=e=>{this.disabled||(this.shadowRoot?.querySelector(`.divider`)?.focus({preventScroll:!0}),this.drag.start(e,this.shownPosition))}},customElements.define(`ads-split-panel`,q)})))()}function Y(e){let t=e.target.parentElement?.querySelector(`ads-split-panel`);t&&(t.position=50)}var X,Z,Q;function $(){return($=e((()=>{u(),S(),D(),J(),X={title:`Composants/ads-split-panel`,component:`ads-split-panel`,args:{position:50,orientation:`horizontal`,snap:``,disabled:!1,label:``,lang:``},argTypes:{position:{control:{type:`range`,min:0,max:100}},orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},primary:{control:`inline-radio`,options:[void 0,`start`,`end`]},snap:{control:`text`},disabled:{control:`boolean`},label:{control:`text`},lang:{control:`select`,options:[``,`fr`,`en`]},minimum:{control:`text`,name:`--ads-split-panel-min`,description:"Plus petite taille du panneau `primary`, ou du premier sans `primary`.",table:{category:`css custom properties`}},maximum:{control:`text`,name:`--ads-split-panel-max`,description:`Plus grande taille de ce même panneau.`,table:{category:`css custom properties`}}},render:e=>s`<ads-split-panel
				style=${E({blockSize:`16rem`,"--ads-split-panel-min":e.minimum||null,"--ads-split-panel-max":e.maximum||null})}
				position=${e.position}
				orientation=${e.orientation}
				primary=${x(e.primary)}
				snap=${x(e.snap)}
				?disabled=${e.disabled}
				label=${e.label}
				lang=${e.lang}
			>
				<p slot="start">Liste des devis</p>
				<p slot="end">Devis n° 12</p>
			</ads-split-panel>
			<button type="button" @click=${Y}>Partager l'espace en deux</button>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};