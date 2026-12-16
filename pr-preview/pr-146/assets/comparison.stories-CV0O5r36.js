import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{i,n as a,t as o}from"./chunk.I44XFDAB-55LtOtLy.js";import{a as s,f as c,i as l,m as u,p as d,r as f,t as p,u as m}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as h,t as g}from"./i18n-C1UF_qO8.js";import{t as _}from"./icons-DAjjwery.js";import{i as v,o as y,t as b}from"./chunk.GLCHG5AS-CLcz8NAS.js";import{n as x,t as S}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{r as C,t as w}from"./style-map-XFYZL9IW.js";import{n as T}from"./default-options-C6gECsDl.js";function E(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}function D(e,t){function n(n){let r=e.getBoundingClientRect(),i=e.ownerDocument.defaultView,a=r.left+i.pageXOffset,o=r.top+i.pageYOffset,s=n.pageX-a,c=n.pageY-o;t?.onMove&&t.onMove(s,c)}function r(){document.removeEventListener(`pointermove`,n),document.removeEventListener(`pointerup`,r),t?.onStop&&t.onStop()}if(document.addEventListener(`pointermove`,n,{passive:!0}),document.addEventListener(`pointerup`,r),t?.initialEvent instanceof PointerEvent){let r=t.initialEvent.currentTarget;E(r instanceof Element?r:e,t.initialEvent),n(t.initialEvent)}}function O(){return(O=e((()=>{typeof window<`u`&&`ontouchstart`in window})))()}var k;function A(){return(A=e((()=>{r(),k=n`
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
`})))()}var j;function M(){return(M=e((()=>{O(),A(),x(),a(),f(),u(),r(),l(),w(),j=class extends p{constructor(){super(...arguments),this.localize=new o(this),this.position=50}handleDrag(e){let{width:t}=this.getBoundingClientRect(),n=this.localize.dir()===`rtl`;e.preventDefault(),D(this,{onMove:e=>{this.customStates.set(`dragging`,!0),this.position=parseFloat(S(e/t*100,0,100).toFixed(2)),n&&(this.position=100-this.position)},onStop:()=>{this.customStates.set(`dragging`,!1)},initialEvent:e})}handleKeyDown(e){let t=this.matches(`:dir(ltr)`),n=this.localize.dir()===`rtl`;if([`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key)){let r=e.shiftKey?10:1,i=this.position;e.preventDefault(),(t&&e.key===`ArrowLeft`||n&&e.key===`ArrowRight`)&&(i-=r),(t&&e.key===`ArrowRight`||n&&e.key===`ArrowLeft`)&&(i+=r),e.key===`Home`&&(i=0),e.key===`End`&&(i=100),i=S(i,0,100),this.position=i}}handlePositionChange(){this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}render(){let e=this.hasUpdated?this.localize.dir()===`rtl`:this.dir===`rtl`;return t`
      <div id="comparison" class="image" part="base comparison">
        <div part="before" class="before">
          <slot name="before"></slot>
        </div>

        <div
          part="after"
          class="after"
          style=${C({clipPath:e?`inset(0 0 0 ${100-this.position}%)`:`inset(0 ${100-this.position}% 0 0)`})}
        >
          <slot name="after"></slot>
        </div>
      </div>

      <div
        part="divider"
        class="divider"
        style=${C({left:e?`${100-this.position}%`:`${this.position}%`})}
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
    `}},j.css=k,d([s(`.handle`)],j.prototype,`handle`,2),d([m({type:Number,reflect:!0})],j.prototype,`position`,2),d([y(`position`,{waitUntilFirstUpdate:!0})],j.prototype,`handlePositionChange`,1),j=d([c(`wa-comparison`)],j)})))()}function N(){return(N=e((()=>{M(),O(),A(),b(),v(),a(),i(),f()})))()}var P;function F(){return(F=e((()=>{P=class{host;move;press;startValue=0;constructor(e,t){this.host=e,this.move=t,e.addController(this)}hostDisconnected(){this.stop()}start(e,t){e.button!==0||this.press||(this.press=e,this.startValue=t,this.host.customStates.set(`dragging`,!0),document.addEventListener(`pointermove`,this.handleMove),document.addEventListener(`pointerup`,this.handleEnd),document.addEventListener(`pointercancel`,this.handleEnd))}stop(){this.press=void 0,this.host.customStates.set(`dragging`,!1),document.removeEventListener(`pointermove`,this.handleMove),document.removeEventListener(`pointerup`,this.handleEnd),document.removeEventListener(`pointercancel`,this.handleEnd)}handleEnd=({pointerId:e})=>{e===this.press?.pointerId&&this.stop()};handleMove=e=>{let{press:t}=this;if(t?.pointerId!==e.pointerId)return;if(e.buttons===0){this.stop();return}let n=this.host.offsetWidth/this.host.getBoundingClientRect().width;this.move({startValue:this.startValue,horizontal:(e.clientX-t.clientX)*n,vertical:(e.clientY-t.clientY)*n})}}})))()}function I(e){e.preventDefault()}function L(e){e.stopPropagation()}var R,z,B,V,H;function U(){return(U=e((()=>{N(),r(),w(),h(),_(),F(),R=j,z=1,B=10,V=`a[href], button, input, select, textarea, summary, label`,H=class extends R{static properties={position:{type:Number,reflect:!0},handleLabel:{attribute:`handle-label`,reflect:!0},lang:{reflect:!0}};static css=[j.css,n`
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
		`];isMovedByUser=!1;drag=new P(this,({startValue:e,horizontal:t})=>{let n=t/this.clientWidth*100;this.moveTo(e+(this.localize.dir()===`rtl`?-n:n))});constructor(){super(),this.localize=new g(this),this.handleLabel=``,T(this)}get limit(){return Math.min(Math.max(this.position,0),100)||0}handlePositionChange(){this.isMovedByUser&&this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.isMovedByUser=!1}handleKeyDown(e){let t=e.shiftKey?B:z,n=this.localize.dir()===`rtl`?-t:t,r={ArrowUp:this.limit+t,ArrowDown:this.limit-t,ArrowRight:this.limit+n,ArrowLeft:this.limit-n,Home:0,End:100}[e.key];r!==void 0&&(e.preventDefault(),this.moveTo(r))}moveTo(e){let t=Math.min(Math.max(e,0),100);t!==this.position&&(this.isMovedByUser=!0,this.position=t)}render(){let e=this.localize.dir()===`rtl`,n=`${String(100-this.limit)}%`,r=e?n:`${String(this.limit)}%`;return t`
			<div id="comparison" @click=${this.handleClick} @dragstart=${I}>
				<div
					class="before"
					style=${C({clipPath:e?`inset(0 0 0 ${n})`:`inset(0 ${n} 0 0)`})}
				>
					<slot name="before"></slot>
				</div>
				<div class="after"><slot name="after"></slot></div>
			</div>
			<div class="divider" style=${C({left:r})}></div>
			<div
				class="handle"
				style=${C({left:`clamp(var(--handle-margin), ${r}, 100% - var(--handle-margin))`})}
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
					@wa-load=${L}
					@wa-error=${L}
				></wa-icon>
			</div>
		`}handleHandleKeyDown=e=>{this.handleKeyDown(e)};handleHandlePress=e=>{this.shadowRoot?.querySelector(`.handle`)?.focus({preventScroll:!0}),this.drag.start(e,this.limit)};handleClick=e=>{let t=e.composedPath().some(e=>e instanceof Element&&e.matches(V));if(e.detail===0||t)return;let{left:n,width:r}=e.currentTarget.getBoundingClientRect(),i=(e.clientX-n)/r*100;this.moveTo(this.localize.dir()===`rtl`?100-i:i)}},customElements.define(`ads-comparison`,H)})))()}function W(e,t){let n=`<rect width="800" height="450" fill="${e}"/><path d="M100 400V200L400 60l300 140v200z" fill="${t}"/>`;return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">${n}</svg>`)}`}var G,K,q;function J(){return(J=e((()=>{r(),U(),G={title:`Composants/ads-comparison`,component:`ads-comparison`,args:{position:50,handleLabel:``,lang:``},argTypes:{position:{control:{type:`range`,min:0,max:100}},handleLabel:{control:`text`},lang:{control:`select`,options:[``,`fr`,`en`]},before:{control:!1},after:{control:!1}},render:e=>t`<ads-comparison position=${e.position} handle-label=${e.handleLabel} lang=${e.lang}>
			<img slot="before" src=${W(`gainsboro`,`dimgray`)} alt="Façade avant les travaux" />
			<img slot="after" src=${W(`lightblue`,`brown`)} alt="Façade repeinte" />
		</ads-comparison>`},K={},q=[`Playground`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source}}}})))()}J();export{K as Playground,q as __namedExportsOrder,G as default};