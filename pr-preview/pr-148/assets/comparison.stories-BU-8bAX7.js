import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,n as r,o as i,s as a,u as o}from"./iframe-BegAZqzN.js";import{c as s,h as c,t as l}from"./lit-C-yi4tJF.js";import{a as u,f as d,i as f,m as p,p as m,r as h,t as g,u as _}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as v,t as y}from"./chunk.GLCHG5AS-OoUgQQEw.js";import{n as b}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as x}from"./default-options-CATmW9KE.js";import{n as S,t as C}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{r as w,t as T}from"./style-map-XFYZL9IW.js";import{n as E,r as D}from"./chunk.LLYR675Q-BV47NJ4u.js";var O;function k(){return(k=e((()=>{l(),O=c`
  :host {
    --divider-width: 0.125rem;
    --handle-size: 2.5rem;

    display: block;
    position: relative;
    max-width: 100%;
    max-height: 100%;
    overflow: hidden;
  }

  .before,
  .after {
    display: block;

    &::slotted(img),
    &::slotted(svg) {
      display: block;
      max-width: 100% !important;
      height: auto;
    }

    &::slotted(:not(img, svg)) {
      isolation: isolate;
    }
  }

  .after {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
  }

  /* Disable pointer-events while dragging. This is especially important for iframes. */
  :host(:state(dragging)) {
    .before,
    .after {
      pointer-events: none;
    }
  }

  .divider {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    width: var(--divider-width);
    height: 100%;
    background-color: var(--wa-color-surface-default);
    translate: calc(var(--divider-width) / -2);
    cursor: ew-resize;
    touch-action: none;
  }

  .handle {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: calc(50% - (var(--handle-size) / 2));
    width: var(--handle-size);
    height: var(--handle-size);
    background-color: var(--wa-color-surface-default);
    border-radius: var(--wa-border-radius-circle);
    font-size: calc(var(--handle-size) * 0.4);
    color: var(--wa-color-neutral-on-quiet);
    cursor: inherit;
    z-index: 10;
  }

  .handle:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }
`})))()}var A;function j(){return(j=e((()=>{D(),k(),S(),n(),h(),p(),l(),f(),T(),A=class extends g{constructor(){super(...arguments),this.localize=new t(this),this.position=50}handleDrag(e){let{width:t}=this.getBoundingClientRect(),n=this.localize.dir()===`rtl`;e.preventDefault(),E(this,{onMove:e=>{this.customStates.set(`dragging`,!0),this.position=parseFloat(C(e/t*100,0,100).toFixed(2)),n&&(this.position=100-this.position)},onStop:()=>{this.customStates.set(`dragging`,!1)},initialEvent:e})}handleKeyDown(e){let t=this.matches(`:dir(ltr)`),n=this.localize.dir()===`rtl`;if([`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key)){let r=e.shiftKey?10:1,i=this.position;e.preventDefault(),(t&&e.key===`ArrowLeft`||n&&e.key===`ArrowRight`)&&(i-=r),(t&&e.key===`ArrowRight`||n&&e.key===`ArrowLeft`)&&(i+=r),e.key===`Home`&&(i=0),e.key===`End`&&(i=100),i=C(i,0,100),this.position=i}}handlePositionChange(){this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}render(){let e=this.hasUpdated?this.localize.dir()===`rtl`:this.dir===`rtl`;return s`
      <div id="comparison" class="image" part="base comparison">
        <div part="before" class="before">
          <slot name="before"></slot>
        </div>

        <div
          part="after"
          class="after"
          style=${w({clipPath:e?`inset(0 0 0 ${100-this.position}%)`:`inset(0 ${100-this.position}% 0 0)`})}
        >
          <slot name="after"></slot>
        </div>
      </div>

      <div
        part="divider"
        class="divider"
        style=${w({left:e?`${100-this.position}%`:`${this.position}%`})}
        @keydown=${this.handleKeyDown}
        @pointerdown=${this.handleDrag}
      >
        <div
          part="handle"
          class="handle"
          role="scrollbar"
          aria-valuenow=${this.position}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-controls="comparison"
          tabindex="0"
        >
          <slot name="handle">
            <wa-icon library="system" name="grip-vertical" variant="solid"></wa-icon>
          </slot>
        </div>
      </div>
    `}},A.css=O,m([u(`.handle`)],A.prototype,`handle`,2),m([_({type:Number,reflect:!0})],A.prototype,`position`,2),m([b(`position`,{waitUntilFirstUpdate:!0})],A.prototype,`handlePositionChange`,1),A=m([d(`wa-comparison`)],A)})))()}function M(){return(M=e((()=>{j(),D(),k(),y(),v(),n(),o(),h()})))()}var N;function P(){return(P=e((()=>{N=class{host;move;press;startValue=0;constructor(e,t){this.host=e,this.move=t,e.addController(this)}hostDisconnected(){this.stop()}start(e,t){e.button!==0||this.press||(this.press=e,this.startValue=t,this.host.customStates.set(`dragging`,!0),document.addEventListener(`pointermove`,this.handleMove),document.addEventListener(`pointerup`,this.handleEnd),document.addEventListener(`pointercancel`,this.handleEnd))}stop(){this.press=void 0,this.host.customStates.set(`dragging`,!1),document.removeEventListener(`pointermove`,this.handleMove),document.removeEventListener(`pointerup`,this.handleEnd),document.removeEventListener(`pointercancel`,this.handleEnd)}handleEnd=({pointerId:e})=>{e===this.press?.pointerId&&this.stop()};handleMove=e=>{let{press:t}=this;if(t?.pointerId!==e.pointerId)return;if(e.buttons===0){this.stop();return}let n=this.host.offsetWidth/this.host.getBoundingClientRect().width;this.move({startValue:this.startValue,horizontal:(e.clientX-t.clientX)*n,vertical:(e.clientY-t.clientY)*n})}}})))()}function F(e){e.preventDefault()}function I(e){e.stopPropagation()}var L,R,z,B,V;function H(){return(H=e((()=>{M(),l(),T(),a(),r(),P(),L=A,R=1,z=10,B=`a[href], button, input, select, textarea, summary, label`,V=class extends L{static properties={position:{type:Number,reflect:!0},handleLabel:{attribute:`handle-label`,reflect:!0},lang:{reflect:!0}};static css=[A.css,c`
			:host {
				--handle-size: var(--wa-form-control-height);
				/* La poignée et son anneau de focus restent entiers quand la limite est au bord */
				--handle-margin: calc(var(--handle-size) / 2 + var(--wa-focus-ring-width) + var(--wa-focus-ring-offset));

				min-block-size: calc(var(--handle-margin) * 2);
				max-block-size: none;
				cursor: pointer;
			}

			:host([hidden]) {
				display: none;
			}

			#comparison {
				display: grid;
				min-block-size: inherit;
			}

			.before,
			.after {
				position: static;
				display: grid;
				grid-area: 1 / 1;
				min-inline-size: 0;
				block-size: auto;
				background-color: var(--wa-color-surface-default);
			}

			/* L'image d'avant, lue en premier, passe devant celle d'après */
			.before {
				z-index: 1;
			}

			/* En échec, le texte de remplacement d'une image reste de son côté de la limite */
			.after {
				text-align: end;
			}

			:is(.before, .after) ::slotted(*) {
				min-inline-size: 0;
			}

			:is(.before, .after) ::slotted(:is(img, svg)) {
				inline-size: 100%;
				block-size: 100% !important;
				object-fit: contain;
			}

			/* Un filet de chaque côté garde la limite visible sur une image claire comme sur une sombre */
			.divider {
				z-index: 2;
				box-sizing: content-box;
				border-inline: var(--wa-border-width-s) solid var(--wa-color-text-normal);
				translate: -50%;
				pointer-events: none;
			}

			.handle {
				top: 50%;
				z-index: 3;
				box-sizing: border-box;
				border: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
				box-shadow: 0 0 0 var(--wa-focus-ring-offset) var(--wa-color-surface-default);
				color: var(--wa-color-text-normal);
				cursor: ew-resize;
				touch-action: none;
				user-select: none;
				translate: -50% -50%;
			}

			.handle:focus-visible {
				box-shadow: 0 0 0 calc(var(--wa-focus-ring-width) * 2 + var(--wa-focus-ring-offset))
					var(--wa-color-surface-default);
			}

			:host(:state(dragging)) .handle {
				border-color: var(--wa-color-brand-fill-loud);
				background-color: var(--wa-color-brand-fill-loud);
				color: var(--wa-color-brand-on-loud);
			}

			@media (hover: hover) {
				.handle:hover {
					border-color: var(--wa-color-text-normal);
				}
			}
		`];isMovedByUser=!1;drag=new N(this,({startValue:e,horizontal:t})=>{let n=t/this.clientWidth*100;this.moveTo(e+(this.localize.dir()===`rtl`?-n:n))});constructor(){super(),this.localize=new i(this),this.handleLabel=``,x(this)}get limit(){return Math.min(Math.max(this.position,0),100)||0}handlePositionChange(){this.isMovedByUser&&this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.isMovedByUser=!1}handleKeyDown(e){let t=e.shiftKey?z:R,n=this.localize.dir()===`rtl`?-t:t,r={ArrowUp:this.limit+t,ArrowDown:this.limit-t,ArrowRight:this.limit+n,ArrowLeft:this.limit-n,Home:0,End:100}[e.key];r!==void 0&&(e.preventDefault(),this.moveTo(r))}moveTo(e){let t=Math.min(Math.max(e,0),100);t!==this.position&&(this.isMovedByUser=!0,this.position=t)}render(){let e=this.localize.dir()===`rtl`,t=`${String(100-this.limit)}%`,n=e?t:`${String(this.limit)}%`;return s`
			<div id="comparison" @click=${this.handleClick} @dragstart=${F}>
				<div
					class="before"
					style=${w({clipPath:e?`inset(0 0 0 ${t})`:`inset(0 ${t} 0 0)`})}
				>
					<slot name="before"></slot>
				</div>
				<div class="after"><slot name="after"></slot></div>
			</div>
			<div class="divider" style=${w({left:n})}></div>
			<div
				class="handle"
				style=${w({left:`clamp(var(--handle-margin), ${n}, 100% - var(--handle-margin))`})}
				role="slider"
				tabindex="0"
				lang=${this.localize.langOf(this.handleLabel)}
				aria-label=${this.handleLabel||this.localize.adsTerm(`compareImages`)}
				aria-valuemin="0"
				aria-valuemax="100"
				aria-valuenow=${Math.round(this.limit)}
				aria-valuetext=${this.localize.number(this.limit/100,{style:`percent`})}
				@keydown=${this.handleHandleKeyDown}
				@pointerdown=${this.handleHandlePress}
			>
				<wa-icon
					library="system"
					name="grip-vertical"
					@wa-load=${I}
					@wa-error=${I}
				></wa-icon>
			</div>
		`}handleHandleKeyDown=e=>{this.handleKeyDown(e)};handleHandlePress=e=>{this.shadowRoot?.querySelector(`.handle`)?.focus({preventScroll:!0}),this.drag.start(e,this.limit)};handleClick=e=>{let t=e.composedPath().some(e=>e instanceof Element&&e.matches(B));if(e.detail===0||t)return;let{left:n,width:r}=e.currentTarget.getBoundingClientRect(),i=(e.clientX-n)/r*100;this.moveTo(this.localize.dir()===`rtl`?100-i:i)}},customElements.define(`ads-comparison`,V)})))()}function U(e,t){let n=`<rect width="800" height="450" fill="${e}"/><path d="M100 400V200L400 60l300 140v200z" fill="${t}"/>`;return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">${n}</svg>`)}`}var W,G,K;function q(){return(q=e((()=>{l(),H(),W={title:`Composants/ads-comparison`,component:`ads-comparison`,args:{position:50,handleLabel:``,lang:``},argTypes:{position:{control:{type:`range`,min:0,max:100}},handleLabel:{control:`text`},lang:{control:`select`,options:[``,`fr`,`en`]},before:{control:!1},after:{control:!1}},render:e=>s`<ads-comparison position=${e.position} handle-label=${e.handleLabel} lang=${e.lang}>
			<img slot="before" src=${U(`gainsboro`,`dimgray`)} alt="Façade avant les travaux" />
			<img slot="after" src=${U(`lightblue`,`brown`)} alt="Façade repeinte" />
		</ads-comparison>`},G={},K=[`Playground`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{}`,...G.parameters?.docs?.source}}}})))()}q();export{G as Playground,K as __namedExportsOrder,W as default};