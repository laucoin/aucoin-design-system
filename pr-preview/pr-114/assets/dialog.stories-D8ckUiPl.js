import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,o as ee,s as te,u as ne}from"./iframe-CSC3OVhe.js";import{c as r,h as i,i as a,t as o}from"./lit-C-yi4tJF.js";import{a as s,f as c,i as l,m as re,p as u,r as d,t as ie,u as f}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as p,o as ae,t as oe}from"./chunk.GLCHG5AS-Dd4fns59.js";import{t as se}from"./icon-D9u1nNBA.js";import{t as ce}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{n as le,r as m,t as h}from"./button-BDX748TD.js";import{n as ue}from"./chunk.QZIJJDLY-DPqT2etc.js";import{t as de}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as fe,t as pe}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as g,t as _}from"./class-map-BKyJsXrQ.js";import{r as v,t as y}from"./if-defined-BWhk_Lh8.js";import{n as me,t as he}from"./chunk.F5GCMWEA-Dn08lYSy.js";import{a as ge,c as _e,i as ve,n as b,o as x,r as S,s as C,t as w,u as T}from"./chunk.PX3HMKF7-zcOhPouL.js";import{i as E,n as D,r as O,t as k}from"./chunk.3H2FQERJ-Dhy4jYP-.js";import{n as A}from"./default-options-C6gECsDl.js";import{r as j,t as M}from"./restore-focus-DhABien2.js";var N;function P(){return(P=e((()=>{o(),N=class{constructor(e,t){this.element=e,this.callback=t}start(...e){this.observer??=new ResizeObserver(()=>this.check()),this.observer.observe(this.element);for(let t of e)this.observer.observe(t);this.initialCheckHandle??=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()})}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}}})))()}function F(e,t){let n=t.getBoundingClientRect();return e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom}function ye(){let e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function be(){let e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,``));return isNaN(e)||!e?0:e}function I(e){if(R.add(e),!document.documentElement.classList.contains(`wa-scroll-lock`)){let e=ye()+be(),t=getComputedStyle(document.documentElement).scrollbarGutter,n=t;n&&n!==`auto`||(n=`stable`),e<2&&(n=t||``),document.documentElement.style.setProperty(`--wa-scroll-lock-gutter`,n),document.documentElement.classList.add(`wa-scroll-lock`),document.documentElement.style.setProperty(`--wa-scroll-lock-size`,`${e}px`)}}function L(e){R.delete(e),R.size===0&&(document.documentElement.classList.remove(`wa-scroll-lock`),document.documentElement.style.removeProperty(`--wa-scroll-lock-size`))}var R;function z(){return(z=e((()=>{R=new Set})))()}function xe(e){return e.split(` `).map(e=>e.trim()).filter(e=>e!==``)}var B;function V(){return(V=e((()=>{o(),B=i`
  :host {
    --width: 31rem;
    --spacing: var(--wa-space-l);
    --backdrop-color: var(--wa-color-overlay-modal);
    --backdrop-filter: none;
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: none;
  }

  :host([open]) {
    display: block;
  }

  .dialog {
    display: flex;
    flex-direction: column;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    width: var(--width);
    max-width: calc(100% - var(--wa-space-2xl));
    max-height: calc(100% - var(--wa-space-2xl));
    color: inherit;
    background-color: var(--wa-color-surface-raised);
    border-radius: var(--wa-panel-border-radius);
    border: none;
    box-shadow: var(--wa-shadow-l);
    padding: 0;
    margin: auto;

    &.show {
      animation: show-dialog var(--show-duration) ease;

      &::backdrop {
        animation: show-backdrop var(--show-duration, 200ms) ease;
      }
    }

    &.hide {
      animation: show-dialog var(--hide-duration) ease reverse;

      &::backdrop {
        animation: show-backdrop var(--hide-duration, 200ms) ease reverse;
      }
    }

    &.pulse {
      animation: pulse 250ms ease;
    }
  }

  .dialog:focus {
    outline: none;
  }

  /* Ensure there's enough vertical padding for phones that don't update vh when chrome appears (e.g. iPhone) */
  @media screen and (max-width: 420px) {
    .dialog {
      max-height: 80vh;
    }
  }

  .open {
    display: flex;
    opacity: 1;
  }

  .header {
    flex: 0 0 auto;
    display: flex;
    flex-wrap: nowrap;

    padding-inline-start: var(--spacing);
    padding-block-end: 0;

    /* Subtract the close button's padding so that the X is visually aligned with the edges of the dialog content */
    padding-inline-end: calc(var(--spacing) - var(--wa-form-control-padding-block));
    padding-block-start: calc(var(--spacing) - var(--wa-form-control-padding-block));
  }

  .title {
    align-self: center;
    flex: 1 1 auto;
    font-family: inherit;
    font-size: var(--wa-font-size-l);
    font-weight: var(--wa-font-weight-heading);
    line-height: var(--wa-line-height-condensed);
    margin: 0;
  }

  .header-actions {
    align-self: start;
    display: flex;
    flex-shrink: 0;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--wa-space-2xs);
    padding-inline-start: var(--spacing);
  }

  .header-actions wa-button,
  .header-actions ::slotted(wa-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .body {
    flex: 1 1 auto;
    display: block;
    padding: var(--spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  .footer {
    flex: 0 0 auto;
    display: flex;
    flex-wrap: wrap;
    gap: var(--wa-space-xs);
    justify-content: end;
    padding: var(--spacing);
    padding-block-start: 0;
  }

  .footer ::slotted(wa-button:not(:first-of-type)) {
    margin-inline-start: var(--wa-spacing-xs);
  }

  .dialog::backdrop {
    /*
      NOTE: the ::backdrop element doesn't inherit properly in Safari yet, but it will in 17.4! At that time, we can
      remove the fallback values here.
    */
    background-color: var(--backdrop-color, rgb(0 0 0 / 0.25));
    backdrop-filter: var(--backdrop-filter);
  }

  @keyframes pulse {
    0% {
      scale: 1;
    }
    50% {
      scale: 1.02;
    }
    100% {
      scale: 1;
    }
  }

  @keyframes show-dialog {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }

  @keyframes show-backdrop {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (forced-colors: active) {
    .dialog {
      border: solid 1px white;
    }
  }
`})))()}var H;function U(){return(U=e((()=>{P(),z(),V(),_e(),x(),ve(),b(),k(),fe(),n(),d(),re(),o(),l(),_(),y(),H=class extends ie{constructor(){super(...arguments),this.localize=new t(this),this.hasSlotController=new pe(this,`footer`,`header-actions`,`label`),this.renderedWatcher=new N(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label=``,this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.open&&D(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.dialog))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.dialog.showModal(),I(this),this.renderedWatcher.start(this.dialog))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),L(this),this.removeOpenListeners()}async requestClose(e){let t=new ge({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,T(this.dialog,`pulse`);return}this.removeOpenListeners(),await T(this.dialog,`hide`),this.open=!1,this.dialog.close(),L(this),this.renderedWatcher.stop();let n=this.originalTrigger;typeof n?.focus==`function`&&setTimeout(()=>n.focus()),this.dispatchEvent(new S)}addOpenListeners(){document.addEventListener(`keydown`,this.handleDocumentKeyDown),O(this)}removeOpenListeners(){document.removeEventListener(`keydown`,this.handleDocumentKeyDown),E(this)}handleDialogCancel(e){e.preventDefault(),!this.dialog.classList.contains(`hide`)&&e.target===this.dialog&&D(this)&&this.requestClose(this.dialog)}handleDialogClick(e){let t=e.target.closest(`[data-dialog="close"]`);t&&(e.stopPropagation(),this.requestClose(t))}async handleDialogPointerDown(e){e.target===this.dialog&&!F(e,this.dialog)&&(this.lightDismiss?this.requestClose(this.dialog):await T(this.dialog,`pulse`))}handleRenderedChange(e){this.open?!e&&this.dialog.open?(this.removeOpenListeners(),this.dialog.close(),L(this)):e&&!this.dialog.open&&(this.addOpenListeners(),this.dialog.showModal(),I(this)):this.renderedWatcher.stop()}handleOpenChange(){this.open&&!this.dialog.open?this.show():!this.open&&this.dialog.open?(this.open=!0,this.requestClose(this.dialog)):this.open||this.renderedWatcher.stop()}async show(){let e=new C;this.dispatchEvent(e),e.defaultPrevented?this.open=!1:(this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.dialog.showModal(),I(this),this.renderedWatcher.start(this.dialog),requestAnimationFrame(()=>{let e=this.querySelector(`[autofocus]`);e&&typeof e.focus==`function`?e.focus():this.dialog.focus()}),await T(this.dialog,`show`),this.dispatchEvent(new w))}render(){let e=!this.withoutHeader,t=this.hasSlotController.test(`footer`,`withFooter`),n=this.label.length>0||this.hasSlotController.test(`label`,`withLabel`);return r`
      <dialog
        part="dialog"
        aria-labelledby=${v(e&&n?`title`:void 0)}
        aria-label=${v(!e&&this.label?this.label:void 0)}
        class=${g({dialog:!0,open:this.open})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?r`
              <div part="header" class="header">
                <h2 part="title" class="title" id="title">
                  <!-- If there's no label, use an invisible character to prevent the header from collapsing -->
                  <slot name="label"> ${this.label.length>0?this.label:`​`} </slot>
                </h2>
                <div part="header-actions" class="header-actions">
                  <slot name="header-actions"></slot>
                  <wa-button
                    part="close-button"
                    exportparts="base:close-button__base, button:close-button__button"
                    class="close"
                    appearance="plain"
                    @click="${e=>this.requestClose(e.target)}"
                  >
                    <wa-icon
                      name="xmark"
                      label=${this.localize.term(`close`)}
                      library="system"
                      variant="solid"
                    ></wa-icon>
                  </wa-button>
                </div>
              </div>
            `:``}

        <div part="body" class="body"><slot></slot></div>

        <!-- Use a hidden element so we still get "slotchange" events. -->
        <div part="footer" class="footer" ?hidden=${!t}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}},H.css=B,u([s(`.dialog`)],H.prototype,`dialog`,2),u([f({type:Boolean,reflect:!0})],H.prototype,`open`,2),u([f({reflect:!0})],H.prototype,`label`,2),u([f({attribute:`without-header`,type:Boolean,reflect:!0})],H.prototype,`withoutHeader`,2),u([f({attribute:`light-dismiss`,type:Boolean})],H.prototype,`lightDismiss`,2),u([f({attribute:`with-footer`,type:Boolean})],H.prototype,`withFooter`,2),u([f({attribute:`with-label`,type:Boolean})],H.prototype,`withLabel`,2),u([p(`open`,{waitUntilFirstUpdate:!0})],H.prototype,`handleOpenChange`,1),H=u([c(`wa-dialog`)],H),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-dialog]`);if(t instanceof Element){let[e,n]=xe(t.getAttribute(`data-dialog`)||``);if(e===`open`&&n?.length){let e=t.getRootNode().getElementById(n);e?.localName===`wa-dialog`?e.open=!0:console.warn(`A dialog with an ID of "${n}" could not be found in this document.`)}}}),document.addEventListener(`pointerdown`,()=>{})})))()}function W(){return(W=e((()=>{U(),P(),V(),le(),he(),me(),ue(),de(),ce(),m(),oe(),ae(),n(),ne(),d()})))()}function G(e){e.stopPropagation()}var K,q;function J(){return(J=e((()=>{h(),W(),se(),o(),_(),te(),K=H,q=class extends K{static properties={open:{type:Boolean,reflect:!0},title:{reflect:!0},lightDismiss:{type:Boolean,attribute:`light-dismiss`,reflect:!0},closeLabel:{attribute:`close-label`,reflect:!0},lang:{reflect:!0}};static css=i`
		${H.css}

		.dialog {
			width: var(--ads-dialog-width, var(--width));
			border: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
			overflow-wrap: anywhere;
		}

		.title {
			min-width: 0;
			font-family: var(--wa-font-family-heading);
		}

		@media (max-width: 420px) {
			:host {
				--spacing: var(--wa-space-m);
			}
		}

		/* Écran très bas, ou page agrandie à 400 % : titre et actions ne laisseraient rien au contenu (WCAG 1.4.10) */
		@media (max-height: 320px) {
			.dialog {
				display: block;
			}
		}

		@media (prefers-reduced-motion: reduce) {
			.dialog.pulse {
				animation: none;
			}
		}
	`;localize=new ee(this);closeSource=`escape`;isClosing=!1;pathToTrigger=[];constructor(){super(),this.title=``,this.addEventListener(`wa-show`,this.handleShow),this.addEventListener(`wa-after-show`,this.handleAfterShow),this.addEventListener(`wa-hide`,this.handleHide),this.addEventListener(`wa-after-hide`,this.handleAfterHide),A(this)}firstUpdated(e){let t=this.open;this.open=!1,super.firstUpdated(e),this.open=t,t&&this.handleOpenChange()}updated(e){super.updated(e);let t=this.title!==``||this.querySelector(`:scope > [slot="title"]`)!==null;e.has(`open`)&&this.open&&!t&&console.warn(`ads-dialog : sans titre, la fenêtre n'a pas de nom pour un lecteur d'écran.`,this)}async requestClose(e){this.isClosing||await super.requestClose(e)}handleOpenChange(){this.closeFrom(`application`,()=>{super.handleOpenChange()})}closeFrom(e,t){this.closeSource=e,t(),this.closeSource=`escape`}render(){return r`<dialog
			class=${g({dialog:!0,open:this.open})}
			aria-labelledby="title"
			title=""
			@cancel=${this.handleCancel}
			@pointerdown=${this.handlePointerDown}
		>
			<div class="header">
				<h2 class="title" id="title"><slot name="title">${this.title}</slot></h2>
				<div class="header-actions">
					<slot name="header-actions"></slot>
					${this.renderCloseButton()}
				</div>
			</div>
			<div class="body"><slot></slot></div>
			<div class="footer" ?hidden=${!this.hasSlotController.test(`footer`)}><slot name="footer"></slot></div>
		</dialog>`}renderCloseButton(){let e=this.closeLabel??``;return r`<wa-button
			appearance="plain"
			lang=${this.localize.labelLang(e)}
			@click=${this.handleCloseClick}
			@wa-load=${G}
			@wa-error=${G}
			><wa-icon library="system" name="xmark" label=${e||this.localize.term(`close`)}></wa-icon
		></wa-button>`}async finishClosing(){await j(this.pathToTrigger),this.dispatchEvent(new CustomEvent(`ads-after-hide`))}handleCloseClick=()=>{this.closeFrom(`close-button`,()=>void this.requestClose(this.dialog))};handleCancel=e=>{this.handleDialogCancel(e)};handlePointerDown=e=>{this.closeFrom(`outside`,()=>void this.handleDialogPointerDown(e))};handleShow=e=>{e.target===this&&(e.stopImmediatePropagation(),this.pathToTrigger=M(),this.dispatchEvent(new CustomEvent(`ads-show`)))};handleAfterShow=e=>{e.target===this&&(e.stopImmediatePropagation(),this.dispatchEvent(new CustomEvent(`ads-after-show`)))};handleHide=e=>{if(e.target!==this)return;e.stopImmediatePropagation();let t={source:this.closeSource};this.isClosing=this.dispatchEvent(new CustomEvent(`ads-hide`,{cancelable:!0,detail:t})),this.isClosing||e.preventDefault()};handleAfterHide=e=>{e.target===this&&(e.stopImmediatePropagation(),this.isClosing=!1,this.finishClosing())}},customElements.define(`ads-dialog`,q)})))()}function Y(e){return e.target.closest(`div`)?.querySelector(`ads-dialog`)}function Se(e){let t=Y(e);t&&(t.open=!0)}function Ce(e){let t=Y(e);t&&(t.open=!1)}var X,Z,Q;function $(){return($=e((()=>{h(),o(),y(),J(),X={title:`Composants/ads-dialog`,component:`ads-dialog`,args:{content:`Le client ne pourra plus l'accepter. Cette action est définitive.`,titleSlot:``,headerActions:``,footer:`Supprimer le devis`,open:!1,title:`Supprimer ce devis ?`,lightDismiss:!1,"--ads-dialog-width":``},argTypes:{content:{control:`text`,description:`Slot par défaut : contenu`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title` : remplace l'attribut `title`",table:{category:`slots`}},headerActions:{control:`text`,description:"Slot `header-actions` : un bouton avant la croix",table:{category:`slots`}},"header-actions":{table:{disable:!0}},footer:{control:`text`,description:"Slot `footer` : bouton de réponse",table:{category:`slots`}},open:{control:`boolean`},title:{control:`text`,description:`Titre de la fenêtre.`,table:{category:`attributes`}},lightDismiss:{name:`light-dismiss`,control:`boolean`},"light-dismiss":{table:{disable:!0}},closeLabel:{name:`close-label`,control:`text`},"close-label":{table:{disable:!0}},lang:{control:`inline-radio`,options:[`fr`,`en`]},"--ads-dialog-width":{control:`text`}},render:e=>r`<div>
			<wa-button @click=${Se}>Supprimer</wa-button>
			<ads-dialog
				?open=${e.open}
				title=${e.title}
				?light-dismiss=${e.lightDismiss}
				close-label=${v(e.closeLabel)}
				lang=${v(e.lang)}
				style=${e[`--ads-dialog-width`]?`--ads-dialog-width: ${e[`--ads-dialog-width`]}`:a}
				>${e.titleSlot?r`<span slot="title">${e.titleSlot}</span>`:a}
				${e.headerActions?r`<wa-button slot="header-actions" appearance="plain">${e.headerActions}</wa-button>`:a}
				${e.content}
				${e.footer?r`<wa-button slot="footer" variant="danger" @click=${Ce}>${e.footer}</wa-button>`:a}
			</ads-dialog>
		</div>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};