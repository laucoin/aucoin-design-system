import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-Bw6USoq3.js";import{c as i,h as a,i as o,t as s}from"./lit-C-yi4tJF.js";import{f as c,g as l,h as u,i as d,m as f,r as ee,u as p}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{i as m,t as h}from"./chunk.GLCHG5AS-DA9MdEYH.js";import{n as g}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as _}from"./default-options-CATmW9KE.js";import{n as v,t as y}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{i as b,n as x,r as S,t as C}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as w,t as T}from"./class-map-BAdROByN.js";import{n as E,t as D}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{r as O,t as k}from"./style-map-XFYZL9IW.js";import{n as A,t as j}from"./chunk.GWSUX3V5-vJHu_zbp.js";import{n as M}from"./number-or-DFSp2e02.js";import{n as N,r as P,t as F}from"./own-field-DUaQ4Epw.js";import{r as I,t as L}from"./unsafe-html-CdmqHjFh.js";var R;function z(){return(z=e((()=>{R=class extends Event{constructor(e){super(`wa-hover`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}var B;function V(){return(V=e((()=>{s(),B=a`
  :host {
    --symbol-color: var(--wa-color-neutral-on-quiet);
    --symbol-color-active: var(--wa-color-yellow-70);
    --symbol-spacing: 0.125em;

    display: inline-flex;
    border-radius: var(--wa-border-radius-m);
    vertical-align: middle;
    touch-action: none;
  }

  :host(:focus) {
    outline: none;
  }

  :host(:focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  .rating {
    position: relative;
    display: inline-flex;
  }

  .symbols {
    display: inline-flex;
    gap: 0.125em;
    position: relative;
    line-height: 0;
    color: var(--symbol-color);
    white-space: nowrap;
    cursor: pointer;
  }

  .symbols > * {
    padding: var(--symbol-spacing);
  }

  .symbol-active,
  .partial-filled {
    color: var(--symbol-color-active);
  }

  .partial-symbol-container {
    position: relative;
  }

  .partial-filled {
    position: absolute;
    top: var(--symbol-spacing);
    left: var(--symbol-spacing);
  }

  .symbol {
    transition: scale var(--wa-transition-normal) var(--wa-transition-easing);
    pointer-events: none;
  }

  .symbol-hover {
    scale: 1.2;
  }

  .rating-readonly .symbols {
    cursor: default;
  }

  :host([disabled]) .symbol-hover,
  .rating-readonly .symbol-hover {
    scale: none;
  }

  :host([disabled]) {
    opacity: 0.5;
  }

  :host([disabled]) .symbols {
    cursor: not-allowed;
  }

  /* Forced colors mode */
  @media (forced-colors: active) {
    .symbol-active {
      color: SelectedItem;
    }
  }
`})))()}var H;function U(){return(U=e((()=>{z(),V(),E(),A(),v(),S(),C(),n(),l(),s(),d(),T(),k(),L(),H=class extends y{constructor(){super(...arguments),this.assumeInteractionOn=[`change`],this.localize=new t(this),this.role=`slider`,this.hoverValue=0,this.isHovering=!1,this.name=null,this.label=``,this.value=0,this.defaultValue=0,this.max=5,this.precision=1,this.readonly=!1,this.required=!1,this.getSymbol=(e,t)=>t?`<wa-icon name="star" library="system" variant="solid"></wa-icon>`:`<wa-icon name="star" library="system" variant="regular"></wa-icon>`,this.size=`m`,this.handleClick=e=>{this.disabled||(this.setRatingValue(this.getValueFromXCoordinate(e.clientX)),this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}))},this.handleKeyDown=e=>{let t=this.matches(`:dir(ltr)`),n=this.localize.dir()===`rtl`,r=this.value;if(!(this.disabled||this.readonly)){if(e.key===`ArrowDown`||t&&e.key===`ArrowLeft`||n&&e.key===`ArrowRight`){let t=e.shiftKey?1:this.precision;this.value=Math.max(0,this.value-t),e.preventDefault()}if(e.key===`ArrowUp`||t&&e.key===`ArrowRight`||n&&e.key===`ArrowLeft`){let t=e.shiftKey?1:this.precision;this.value=Math.min(this.max,this.value+t),e.preventDefault()}e.key===`Home`&&(this.value=0,e.preventDefault()),e.key===`End`&&(this.value=this.max,e.preventDefault()),this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}},this.handlePointerEnter=e=>{this.isHovering=!0,this.hoverValue=this.getValueFromPointerPosition(e)},this.handlePointerMove=e=>{this.hoverValue=this.getValueFromPointerPosition(e)},this.handlePointerLeave=()=>{this.isHovering=!1},this.handlePointerDown=e=>{e.button===0&&(this.isHovering=!0,this.hoverValue=this.getValueFromPointerPosition(e),this.setPointerCapture(e.pointerId),e.preventDefault())},this.handlePointerUp=e=>{this.releasePointerCapture(e.pointerId),this.isHovering=!1}}static get validators(){return[...super.validators,j()]}connectedCallback(){super.connectedCallback(),this.setAttribute(`aria-valuenow`,String(this.value)),this.setAttribute(`aria-valuemin`,`0`),this.setAttribute(`aria-valuemax`,String(this.max)),this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`),this.setAttribute(`aria-readonly`,this.readonly?`true`:`false`),this.label&&this.setAttribute(`aria-label`,this.label),this.tabIndex=!this.disabled&&!this.readonly?0:-1,this.addEventListener(`click`,this.handleClick),this.addEventListener(`keydown`,this.handleKeyDown),this.addEventListener(`pointerenter`,this.handlePointerEnter),this.addEventListener(`pointermove`,this.handlePointerMove),this.addEventListener(`pointerleave`,this.handlePointerLeave),this.addEventListener(`pointerdown`,this.handlePointerDown),this.addEventListener(`pointerup`,this.handlePointerUp)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`click`,this.handleClick),this.removeEventListener(`keydown`,this.handleKeyDown),this.removeEventListener(`pointerenter`,this.handlePointerEnter),this.removeEventListener(`pointermove`,this.handlePointerMove),this.removeEventListener(`pointerleave`,this.handlePointerLeave),this.removeEventListener(`pointerdown`,this.handlePointerDown),this.removeEventListener(`pointerup`,this.handlePointerUp)}updated(e){super.updated(e),e.has(`value`)&&this.setAttribute(`aria-valuenow`,String(this.value)),e.has(`max`)&&this.setAttribute(`aria-valuemax`,String(this.max)),e.has(`disabled`)&&(this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`),this.tabIndex=this.disabled||this.readonly?-1:0),e.has(`readonly`)&&(this.setAttribute(`aria-readonly`,this.readonly?`true`:`false`),this.tabIndex=this.disabled||this.readonly?-1:0),e.has(`label`)&&(this.label?this.setAttribute(`aria-label`,this.label):this.removeAttribute(`aria-label`))}handleSizeChange(){b(this.localName,this.size)}getValueFromPointerPosition(e){return this.getValueFromXCoordinate(e.clientX)}getValueFromXCoordinate(e){let t=this.localize.dir()===`rtl`,{left:n,right:r,width:i}=this.getBoundingClientRect(),a=t?this.roundToPrecision((r-e)/i*this.max,this.precision):this.roundToPrecision((e-n)/i*this.max,this.precision);return D(a,0,this.max)}setRatingValue(e){this.disabled||this.readonly||(this.value=e===this.value?0:e,this.isHovering=!1)}roundToPrecision(e,t=.5){let n=1/t;return Math.ceil(e*n)/n}handleHoverValueChange(){this.dispatchEvent(new R({phase:`move`,value:this.hoverValue}))}handleIsHoveringChange(){this.dispatchEvent(new R({phase:this.isHovering?`start`:`end`,value:this.hoverValue}))}formResetCallback(){this.value=this.defaultValue,super.formResetCallback()}render(){let e=this.didSSR&&!this.hasUpdated?this.dir:this.localize.dir()===`rtl`,t=Array.from(Array(this.max).keys()),n=0;return n=this.disabled||this.readonly?this.value:this.isHovering?this.hoverValue:this.value,i`
      <div
        part="base rating"
        class=${w({rating:!0,"rating-readonly":this.readonly,"rating-disabled":this.disabled})}
      >
        <span class="symbols">
          ${t.map(t=>{let r=n>=t+1;return n>t&&n<t+1?i`
                <span
                  class=${w({symbol:!0,"partial-symbol-container":!0,"symbol-hover":this.isHovering&&Math.ceil(n)===t+1})}
                  role="presentation"
                >
                  <div
                    style=${O({clipPath:e?`inset(0 ${(n-t)*100}% 0 0)`:`inset(0 0 0 ${(n-t)*100}%)`})}
                  >
                    ${I(this.getSymbol(t+1,!1))}
                  </div>
                  <div
                    class="partial-filled"
                    style=${O({clipPath:e?`inset(0 0 0 ${100-(n-t)*100}%)`:`inset(0 ${100-(n-t)*100}% 0 0)`})}
                  >
                    ${I(this.getSymbol(t+1,!0))}
                  </div>
                </span>
              `:i`
              <span
                class=${w({symbol:!0,"symbol-hover":this.isHovering&&Math.ceil(n)===t+1,"symbol-active":n>=t+1})}
                role="presentation"
              >
                ${I(this.getSymbol(t+1,r))}
              </span>
            `})}
        </span>
      </div>
    `}},H.css=[x,B],u([c({reflect:!0})],H.prototype,`role`,2),u([p()],H.prototype,`hoverValue`,2),u([p()],H.prototype,`isHovering`,2),u([c()],H.prototype,`name`,2),u([c()],H.prototype,`label`,2),u([c({type:Number})],H.prototype,`value`,2),u([c({type:Number,attribute:`default-value`})],H.prototype,`defaultValue`,2),u([c({type:Number})],H.prototype,`max`,2),u([c({type:Number})],H.prototype,`precision`,2),u([c({type:Boolean,reflect:!0})],H.prototype,`readonly`,2),u([c({type:Boolean})],H.prototype,`disabled`,2),u([c({type:Boolean,reflect:!0})],H.prototype,`required`,2),u([c()],H.prototype,`getSymbol`,2),u([c({reflect:!0})],H.prototype,`size`,2),u([g(`size`)],H.prototype,`handleSizeChange`,1),u([g(`hoverValue`)],H.prototype,`handleHoverValueChange`,1),u([g(`isHovering`)],H.prototype,`handleIsHoveringChange`,1),H=u([f(`wa-rating`)],H)})))()}function W(){return(W=e((()=>{U(),V(),v(),C(),h(),m(),n(),r(),ee()})))()}function G(e,t){return Number((Math.round(t/e)*e).toFixed(q))}function K(e){e.stopPropagation()}var q,J;function Y(){return(Y=e((()=>{W(),s(),k(),N(),q=3,J=class extends F{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},value:{type:Number},max:{type:Number,reflect:!0},precision:{type:Number,reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0}};static styles=[P,a`
			:host {
				--star-size: var(--wa-font-size-2xl);
			}

			:host([size="small"]) {
				--star-size: var(--wa-font-size-xl);
			}

			:host([size="large"]) {
				--star-size: var(--wa-font-size-3xl);
			}

			wa-rating {
				--symbol-color: var(--wa-form-control-border-color);
				--symbol-color-active: var(--wa-color-warning-fill-loud);
				--star-width: 1.625;

				align-items: center;
				min-block-size: var(--ads-touch-minimum);

				/* Les étoiles rétrécissent plutôt que de sortir d'un petit écran */
				font-size: min(var(--star-size), (100vw - 2 * var(--wa-space-m)) / (var(--star-count) * var(--star-width)));
			}

			:host(:disabled) wa-rating {
				--symbol-color: var(--ads-disabled-border);
				--symbol-color-active: var(--ads-disabled-content);

				opacity: 1;
			}

			@media (forced-colors: active) {
				wa-rating {
					--symbol-color: CanvasText;
					--symbol-color-active: Highlight;
				}

				:host(:disabled) wa-rating {
					--symbol-color: GrayText;
					--symbol-color-active: GrayText;
				}
			}
		`];constructor(){super(),this.label=``,this.hint=``,this.name=null,this.value=0,this.max=5,this.precision=1,this.required=!1,this.readonly=!1,this.withoutLabel=!1,_(this)}get rating(){return this.shadowRoot?.querySelector(`wa-rating`)??null}focus(e){this.rating?.focus(e)}willUpdate(e){this.max=Math.max(1,Math.round(M(this.max,5))),this.value=Math.min(this.max,Math.max(0,M(this.value,0)));let t=M(this.precision,1);this.precision=t>0?t:1,super.willUpdate(e)}render(){return i`<span id="label" @click=${this.handleLabelClick}>${this.label}</span>
			${this.readonly?this.renderReading():this.renderStars()}
			<div id="hint" ?hidden=${!this.hint&&!this.hasSlotController.test(`hint`)}>
				<slot name="hint">${this.hint}</slot>
			</div>
			${super.render()}`}get readValue(){return this.localize.adsTerm(`ratingValue`,this.localize.number(this.value),this.localize.number(this.max))}renderStars(e=!1){return i`<wa-rating
				style=${O({"--star-count":String(this.max)})}
				lang=${this.localize.lang()}
				aria-labelledby=${e?o:`label`}
				aria-valuetext=${this.readValue}
				.value=${this.value}
				.max=${this.max}
				.precision=${this.precision}
				.disabled=${this.disabled}
				.readonly=${e}
				.inert=${e}
				@change=${this.handleChange}
				@wa-hover=${K}
			></wa-rating>
			<span id="required" lang=${this.localize.lang()} hidden
				>${this.required?this.localize.adsTerm(`required`):``}</span
			>`}renderReading(){return i`<div role="img" aria-labelledby="label reading" aria-disabled=${this.disabled?`true`:o}>
			${this.renderStars(!0)}<span id="reading" lang=${this.localize.lang()} hidden>${this.readValue}</span>
		</div>`}get describedControl(){return this.shadowRoot?.querySelector(`[role="img"]`)??this.rating}updated(e){super.updated(e),this.rating?.setAttribute(`aria-describedby`,`required hint error`)}groupFormValue(){let e=new FormData;return this.name&&e.append(this.name,String(this.value)),e}groupState(){let e=new FormData;return e.append(`value`,String(this.value)),e}formStateRestoreCallback(e){this.value=M(e.get(`value`),0)}groupValidity(){return this.required&&!this.readonly&&this.value===0?{valueMissing:!0}:{}}formResetCallback(){this.value=M(this.getAttribute(`value`),0),super.formResetCallback()}handleLabelClick=()=>{this.focus()};handleChange=async e=>{e.stopPropagation(),this.value=G(this.precision,this.rating?.value??0),await this.updateComplete;for(let e of[`input`,`change`])this.dispatchEvent(new Event(e,{bubbles:!0,composed:!0}))}},customElements.define(`ads-rating`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{s(),Y(),X={title:`Composants/ads-rating`,component:`ads-rating`,args:{label:`Qualité de l'accueil`,hint:`De 1 à 5 étoiles`,error:``,name:`accueil`,value:3.5,max:5,precision:.5,required:!1,disabled:!1,readonly:!1,size:`medium`,withoutLabel:!1,lang:``,hintSlot:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`number`},max:{control:`number`},precision:{control:`select`,options:[1,.5]},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`select`,options:[`small`,`medium`,`large`]},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]},hintSlot:{control:`text`,description:`Slot hint`,table:{category:`slots`}}},render:e=>i`<ads-rating
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??o}
			value=${e.value}
			max=${e.max}
			precision=${e.precision}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
			>${e.hintSlot?i`<span slot="hint">${e.hintSlot}</span>`:o}</ads-rating
		>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};