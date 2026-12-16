import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,n as r,o as i,s as a,u as o}from"./iframe-D8uJiMec.js";import{c as s,h as c,i as l,t as u}from"./lit-C-yi4tJF.js";import{a as d,c as f,f as p,i as ee,m,p as h,r as g,t as _,u as v}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as y,t as b}from"./chunk.GLCHG5AS-Bu8dFHPB.js";import{n as te}from"./default-options-CATmW9KE.js";import{r as x,t as S}from"./if-defined-BWhk_Lh8.js";import{n as ne,t as re}from"./visually-hidden-CsdNQmHh.js";import{n as C,t as w}from"./announcer-D8y3slVc.js";import{n as T}from"./chunk.RMZ7BVDM-Czf3qwFd.js";import{t as E}from"./spinner-DXFcHLO_.js";import{n as D,t as O}from"./keyed-DjEwiR9L.js";var k;function A(){return(A=e((()=>{u(),k=c`
  :host {
    display: block;
    position: relative;
    aspect-ratio: 16 / 9;
    width: 100%;
    overflow: hidden;
    border-radius: var(--wa-border-radius-m);
  }

  #frame-container {
    position: absolute;
    top: 0;
    left: 0;
    width: calc(100% / var(--zoom));
    height: calc(100% / var(--zoom));
    transform: scale(var(--zoom));
    transform-origin: 0 0;
  }

  #iframe {
    width: 100%;
    height: 100%;
    border: none;
    border-radius: inherit;
    /* Prevent the iframe from being selected, e.g. by a double click. Doesn't affect selection withing the iframe. */
    user-select: none;
    -webkit-user-select: none;
  }

  #controls {
    display: flex;
    position: absolute;
    bottom: 0.5em;
    align-items: center;
    font-weight: var(--wa-font-weight-semibold);
    padding: 0.25em 0.5em;
    gap: 0.5em;
    border-radius: var(--wa-border-radius-s);
    background: #000b;
    color: white;
    font-size: min(12px, 0.75em);
    user-select: none;
    -webkit-user-select: none;

    &:dir(ltr) {
      right: 0.5em;
    }

    &:dir(rtl) {
      left: 0.5em;
    }

    button {
      display: flex;
      align-items: center;
      padding: 0.25em;
      border: none;
      background: none;
      color: inherit;
      cursor: pointer;

      &:focus {
        outline: none;
      }

      &:focus-visible {
        outline: var(--wa-focus-ring);
        outline-offset: var(--wa-focus-ring-offset);
      }

      &:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    }

    span {
      min-width: 4.5ch; /* extra space so numbers don't shift */
      font-variant-numeric: tabular-nums;
      text-align: center;
    }
  }
`})))()}var j,M;function N(){return(N=e((()=>{A(),n(),g(),m(),u(),ee(),S(),j=class{constructor(e,t){this.handleTransitionEnd=()=>{this.onThemeChange()},(this.host=e).addController(this),this.onThemeChange=t,typeof document<`u`&&(this.hiddenElement=document.createElement(`div`),this.hiddenElement.setAttribute(`aria-hidden`,`true`),Object.assign(this.hiddenElement.style,{position:`absolute`,width:`0`,height:`0`,overflow:`hidden`,pointerEvents:`none`,opacity:`0`,color:`var(--wa-color-surface-default, transparent)`,transition:`color 0.001ms`}))}hostConnected(){this.hiddenElement&&(this.host.appendChild(this.hiddenElement),this.hiddenElement.addEventListener(`transitionend`,this.handleTransitionEnd))}hostDisconnected(){this.hiddenElement&&(this.hiddenElement.removeEventListener(`transitionend`,this.handleTransitionEnd),this.hiddenElement.remove())}},M=class extends _{constructor(){super(),this.localize=new t(this),this.themeObserver=new MutationObserver(()=>this.syncTheme()),this.availableZoomLevels=[],this.allowfullscreen=!1,this.loading=`eager`,this.label=``,this.zoom=1,this.zoomLevels=`25% 50% 75% 100% 125% 150% 175% 200%`,this.withoutControls=!1,this.withoutInteraction=!1,this.withThemeSync=!1,new j(this,()=>this.syncTheme())}get contentWindow(){return this.iframe?.contentWindow||null}get contentDocument(){return this.iframe?.contentDocument||null}parseZoomLevels(e){let t=T(e),n=[];for(let e of t){let t;if(e.endsWith(`%`)){let n=parseFloat(e.slice(0,-1));if(!isNaN(n))t=Math.max(0,n/100);else continue}else if(t=parseFloat(e),!isNaN(t))t=Math.max(0,t);else continue;n.push(t)}return[...new Set(n)].sort((e,t)=>e-t)}getCurrentZoomIndex(){if(this.availableZoomLevels.length===0)return-1;let e=0,t=Math.abs(this.availableZoomLevels[0]-this.zoom);for(let n=1;n<this.availableZoomLevels.length;n++){let r=Math.abs(this.availableZoomLevels[n]-this.zoom);r<t&&(t=r,e=n)}return e}isZoomInDisabled(){return this.availableZoomLevels.length!==0&&this.getCurrentZoomIndex()>=this.availableZoomLevels.length-1}isZoomOutDisabled(){return this.availableZoomLevels.length!==0&&this.getCurrentZoomIndex()<=0}willUpdate(e){e.has(`zoom`)&&this.setStyleProperty(`--zoom`,`${this.zoom}`),super.willUpdate(e)}updated(e){if(e.has(`zoomLevels`)&&(this.availableZoomLevels=this.parseZoomLevels(this.zoomLevels),this.availableZoomLevels.length>0)){let e=this.getCurrentZoomIndex();Math.abs(this.availableZoomLevels[e]-this.zoom)>.001&&(this.zoom=this.availableZoomLevels[e])}e.has(`withThemeSync`)&&(this.withThemeSync?(this.themeObserver?.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]}),this.syncTheme()):this.themeObserver?.disconnect()),super.updated(e)}zoomIn(){if(this.availableZoomLevels.length===0){this.zoom=Math.min(this.zoom+.05,2);return}let e=this.getCurrentZoomIndex();e<this.availableZoomLevels.length-1&&(this.zoom=this.availableZoomLevels[e+1])}zoomOut(){if(this.availableZoomLevels.length===0){this.zoom=Math.max(this.zoom-.05,0);return}let e=this.getCurrentZoomIndex();e>0&&(this.zoom=this.availableZoomLevels[e-1])}disconnectedCallback(){super.disconnectedCallback(),this.themeObserver?.disconnect()}syncTheme(){if(this.withThemeSync)try{let e=this.contentDocument?.documentElement;if(!e)return;let t=[`wa-theme-`,`wa-brand-`,`wa-palette-`],n=new Set,r=new Set,i=this,a=!1;for(;i;){a||(i.classList.contains(`wa-dark`)?(n.add(`wa-dark`),a=!0):i.classList.contains(`wa-light`)&&(n.add(`wa-light`),a=!0));for(let e of i.classList)t.some(t=>e.startsWith(t))&&r.add(e);i=i.parentElement}e.classList.toggle(`wa-dark`,n.has(`wa-dark`)),e.classList.toggle(`wa-light`,n.has(`wa-light`));let o=Array.from(e.classList).filter(e=>t.some(t=>e.startsWith(t)));e.classList.remove(...o),e.classList.add(...r)}catch{}}handleLoad(){this.withThemeSync&&this.syncTheme(),this.dispatchEvent(new Event(`load`,{bubbles:!1,cancelable:!1,composed:!0}))}handleError(){this.dispatchEvent(new Event(`error`,{bubbles:!1,cancelable:!1,composed:!0}))}render(){return s`
      <div id="frame-container">
        <iframe
          id="iframe"
          part="iframe"
          ?inert=${this.withoutInteraction}
          ?allowfullscreen=${this.allowfullscreen}
          allow=${x(this.allow??void 0)}
          sandbox=${x(this.sandbox??void 0)}
          referrerpolicy=${x(this.referrerpolicy??void 0)}
          name=${x(this.name??void 0)}
          title=${x(this.label||void 0)}
          loading=${this.loading}
          src=${x(this.src??void 0)}
          srcdoc=${x(this.srcdoc??void 0)}
          @load=${this.handleLoad}
          @error=${this.handleError}
        ></iframe>
      </div>

      ${this.withoutControls?``:s`
            <div id="controls" part="controls">
              <button
                part="zoom-out-button"
                aria-label=${this.localize.term(`zoomOut`)}
                @click=${this.zoomOut}
                ?disabled=${this.isZoomOutDisabled()}
              >
                <slot name="zoom-out-icon">
                  <wa-icon name="minus" label="Zoom out"></wa-icon>
                </slot>
              </button>
              <span>${this.localize.number(this.zoom,{style:`percent`,maximumFractionDigits:1})}</span>
              <button
                part="zoom-in-button"
                aria-label=${this.localize.term(`zoomIn`)}
                @click=${this.zoomIn}
                ?disabled=${this.isZoomInDisabled()}
              >
                <slot name="zoom-in-icon">
                  <wa-icon name="plus" label="Zoom in"></wa-icon>
                </slot>
              </button>
            </div>
          `}
    `}},M.css=k,h([f()],M.prototype,`availableZoomLevels`,2),h([d(`#iframe`)],M.prototype,`iframe`,2),h([v()],M.prototype,`src`,2),h([v()],M.prototype,`srcdoc`,2),h([v()],M.prototype,`allow`,2),h([v({type:Boolean})],M.prototype,`allowfullscreen`,2),h([v()],M.prototype,`loading`,2),h([v()],M.prototype,`name`,2),h([v()],M.prototype,`referrerpolicy`,2),h([v()],M.prototype,`sandbox`,2),h([v()],M.prototype,`label`,2),h([v({type:Number,reflect:!0})],M.prototype,`zoom`,2),h([v({attribute:`zoom-levels`})],M.prototype,`zoomLevels`,2),h([v({type:Boolean,attribute:`without-controls`,reflect:!0})],M.prototype,`withoutControls`,2),h([v({type:Boolean,attribute:`without-interaction`,reflect:!0})],M.prototype,`withoutInteraction`,2),h([v({type:Boolean,attribute:`with-theme-sync`,reflect:!0})],M.prototype,`withThemeSync`,2),M=h([p(`wa-zoomable-frame`)],M)})))()}function P(){return(P=e((()=>{N(),A(),b(),y(),n(),o(),g()})))()}var F;function I(){return(I=e((()=>{u(),F=c`
	:host {
		display: flex;
		flex-direction: column;
		aspect-ratio: auto;
		box-sizing: border-box;
		border: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		background-color: var(--wa-color-surface-default);
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
	}

	:host([hidden]) {
		display: none;
	}

	/* Focus dans la page embarquée : le navigateur ne l'y montre pas toujours */
	:host(:state(page-focused)) {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	.frame {
		position: relative;
		flex: 1 1 auto;
		min-block-size: 0;
		overflow: hidden;
		aspect-ratio: 16 / 9;
	}

	.state {
		position: absolute;
		inset: 0;
		display: flex;
		flex-wrap: wrap;
		align-content: center;
		align-items: center;
		justify-content: center;
		gap: var(--wa-space-xs);
		padding: var(--wa-space-m);
		overflow: auto;
		text-align: center;
		pointer-events: none;
	}

	/* Une page qui se dessine peu à peu ne passe pas sous le texte */
	.loading {
		background-color: var(--wa-color-surface-default);
	}

	.refused {
		background-color: var(--wa-color-danger-fill-quiet);
		color: var(--wa-color-danger-on-quiet);
	}

	#controls {
		position: static;
		flex: none;
		justify-content: flex-end;
		padding: var(--wa-space-xs);
		gap: var(--wa-space-xs);
		border-block-start: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		border-radius: 0;
		background: none;
		color: inherit;
		font-size: var(--wa-font-size-s);
	}

	#controls button {
		justify-content: center;
		inline-size: var(--wa-form-control-height);
		block-size: var(--wa-form-control-height);
		padding: 0;
		border: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-s);
		background-color: var(--wa-color-surface-default);
		color: var(--wa-color-text-normal);
		font: inherit;
	}

	#controls button:active {
		box-shadow: inset 0 0 0 var(--wa-border-width-m) currentColor;
	}

	@media (hover: hover) {
		#controls button:hover {
			border-color: var(--wa-color-text-normal);
		}
	}

	#controls button[aria-disabled="true"] {
		border-color: var(--ads-disabled-border);
		background-color: var(--ads-disabled-fill);
		box-shadow: none;
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	@media (forced-colors: active) {
		#controls button[aria-disabled="true"] {
			border-color: GrayText;
			color: GrayText;
		}
	}
`})))()}function L(e){return e??``}function R(e){let t=URL.canParse(e,document.baseURI)?new URL(e,document.baseURI):void 0;return t!==void 0&&V.includes(t.protocol)}function z(e){e.stopPropagation()}var B,V,H,U,W,G,K;function q(){return(q=e((()=>{E(),P(),u(),S(),O(),C(),a(),r(),re(),I(),B=M,V=[`http:`,`https:`,`blob:`,`data:`],H=100,U=`no-referrer`,W=`25% 50% 75% 100% 125% 150% 175% 200%`,G=[`src`,`srcdoc`,`sandbox`,`allow`,`referrerpolicy`],K=class extends B{static properties={src:{reflect:!0},srcdoc:{reflect:!0},label:{reflect:!0},sandbox:{reflect:!0},allow:{reflect:!0},referrerpolicy:{reflect:!0},zoom:{type:Number,reflect:!0},zoomLevels:{attribute:`zoom-levels`,reflect:!0},withoutControls:{type:Boolean,attribute:`without-controls`,reflect:!0},withoutInteraction:{type:Boolean,attribute:`without-interaction`,reflect:!0},loading:{reflect:!0},lang:{reflect:!0}};static css=[M.css,ne,F];announcer=new w(this);frameState=`empty`;frameKey=0;focusWatch;constructor(){super(),this.localize=new i(this),this.sandbox=``,this.referrerpolicy=U,te(this)}connectedCallback(){super.connectedCallback(),window.addEventListener(`blur`,this.handleWindowBlur),window.addEventListener(`focus`,this.handleWindowFocus),this.frameState===`loaded`&&(this.frameState=`loading`)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`blur`,this.handleWindowBlur),window.removeEventListener(`focus`,this.handleWindowFocus),this.handleWindowFocus()}willUpdate(e){this.zoom>0&&Number.isFinite(this.zoom)||(this.zoom=1),super.willUpdate(e),G.some(t=>e.has(t))&&(this.frameKey++,this.frameState=this.startingState())}updated(e){super.updated(e),G.some(t=>e.has(t))&&this.frameState===`refused`&&this.dispatchEvent(new CustomEvent(`ads-error`))}parseZoomLevels(e){let t=super.parseZoomLevels(e).filter(e=>e>0&&Number.isFinite(e));return t.length>0?t:super.parseZoomLevels(W)}startingState(){return typeof this.srcdoc==`string`?`loading`:this.src?R(this.src)?`loading`:`refused`:`empty`}render(){return s`
			<div class="frame">
				${this.frameState===`loading`||this.frameState===`loaded`?this.renderFrame():l}
				${this.renderState()}
			</div>
			${this.withoutControls?l:this.renderControls()}
			<div class="visually-hidden" role="status" lang=${this.localize.lang()}>${this.announcer.message}</div>
		`}renderFrame(){let e=this.withoutInteraction;return s`<div
			id="frame-container"
			role=${e?`img`:l}
			aria-label=${e?this.label:l}
		>
			${D(this.frameKey,s`<iframe
					id="iframe"
					sandbox=${L(this.sandbox)}
					allow=${x(this.allow??void 0)}
					referrerpolicy=${this.referrerpolicy||U}
					title=${this.label}
					loading=${this.loading}
					?inert=${this.withoutInteraction}
					src=${x(typeof this.srcdoc==`string`?void 0:this.src)}
					srcdoc=${x(this.srcdoc??void 0)}
					@load=${this.handleFrameLoad}
				></iframe>`)}
		</div>`}renderState(){let e={empty:l,loaded:l,loading:s`<wa-spinner aria-hidden="true"></wa-spinner>${this.localize.term(`loading`)}`,refused:s`${this.localize.adsTerm(`previewFailed`)}`};return s`<div class="state ${this.frameState}" role="status" lang=${this.localize.lang()}>
			${e[this.frameState]}
		</div>`}renderControls(){return s`<div
			id="controls"
			role="group"
			lang=${this.localize.lang()}
			aria-label=${this.localize.adsTerm(`previewZoom`)}
		>
			${this.renderButton(this.localize.term(`zoomOut`),`minus`,this.reduce,this.isZoomOutDisabled())}
			<span>${this.level}</span>
			${this.renderButton(this.localize.term(`zoomIn`),`plus`,this.enlarge,this.isZoomInDisabled())}
		</div>`}renderButton(e,t,n,r){return s`<button
			type="button"
			aria-label=${e}
			aria-disabled=${r?`true`:l}
			@click=${r?l:n}
		>
			<wa-icon library="system" name=${t} @wa-load=${z} @wa-error=${z}></wa-icon>
		</button>`}get level(){return this.localize.number(this.zoom,{style:`percent`,maximumFractionDigits:1})}enlarge=()=>{this.zoomIn(),this.announcer.announce(this.level)};reduce=()=>{this.zoomOut(),this.announcer.announce(this.level)};handleWindowBlur=()=>{clearInterval(this.focusWatch),this.focusWatch=setInterval(()=>{this.customStates.set(`page-focused`,this.shadowRoot?.activeElement?.localName===`iframe`)},H)};handleWindowFocus=()=>{clearInterval(this.focusWatch),this.customStates.set(`page-focused`,!1)};handleFrameLoad=()=>{this.frameState=`loaded`,this.requestUpdate(),this.dispatchEvent(new CustomEvent(`ads-load`))}},customElements.define(`ads-zoomable-frame`,K)})))()}function J(e){return x(e===``?void 0:e)}var Y,X,Z,Q;function $(){return($=e((()=>{u(),S(),q(),Y=`<!doctype html><html lang="fr"><title>Devis n° 12</title><h1>Devis n° 12</h1><p>Peinture de la façade : 1 200 €</p>`,X={title:`Composants/ads-zoomable-frame`,component:`ads-zoomable-frame`,args:{src:``,srcdoc:Y,label:`Devis n° 12`,sandbox:``,allow:``,referrerpolicy:`no-referrer`,zoom:1,zoomLevels:`25% 50% 75% 100% 125% 150% 175% 200%`,withoutControls:!1,withoutInteraction:!1,loading:`eager`,lang:``},argTypes:{src:{control:`text`},srcdoc:{control:`text`},label:{control:`text`},sandbox:{control:`text`},allow:{control:`text`},referrerpolicy:{control:`text`},zoom:{control:{type:`number`,min:.25,max:2,step:.25}},zoomLevels:{control:`text`},withoutControls:{control:`boolean`},withoutInteraction:{control:`boolean`},loading:{control:`inline-radio`,options:[`eager`,`lazy`]},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>s`<ads-zoomable-frame
			src=${J(e.src)}
			srcdoc=${J(e.srcdoc)}
			label=${e.label}
			sandbox=${e.sandbox}
			allow=${J(e.allow)}
			referrerpolicy=${e.referrerpolicy}
			zoom=${e.zoom}
			zoom-levels=${e.zoomLevels}
			?without-controls=${e.withoutControls}
			?without-interaction=${e.withoutInteraction}
			loading=${e.loading}
			lang=${e.lang}
		></ads-zoomable-frame>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};