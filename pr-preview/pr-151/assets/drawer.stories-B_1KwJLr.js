import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-iU7Lopo6.js";import{c as i,h as a,i as o,t as s}from"./lit-C-yi4tJF.js";import{f as c,g as l,h as u,i as d,m as ee,r as f,s as te,t as ne}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{r as p,t as m}from"./if-defined-BWhk_Lh8.js";import{n as h}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as g}from"./default-options-CATmW9KE.js";import{i as _,t as re}from"./chunk.GLCHG5AS-ipo7FQkb.js";import{t as ie}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{n as ae}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{t as oe}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as se,t as ce}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{i as le,r as ue,t as de}from"./button-BQ5lehh-.js";import{n as v,t as y}from"./class-map-BAdROByN.js";import{n as b,t as x}from"./chunk.F5GCMWEA-DypTUgbH.js";import{n as S}from"./chunk.JATN5J6W-CVtbcoWb.js";import{a as C,c as w,i as T,n as E,o as D,r as O,s as k,t as A}from"./chunk.PX3HMKF7-PeiLKTj8.js";import{i as j,n as M,r as N,t as P}from"./chunk.3H2FQERJ-Dhy4jYP-.js";import{a as F,i as I,n as L,r as fe,t as R}from"./modal-window-DjQB0Wn9.js";import{a as z,n as B,r as V,t as pe}from"./chunk.GJHWGHPP---b7XbAX.js";import{n as me}from"./chunk.RMZ7BVDM-Czf3qwFd.js";var H;function U(){return(U=e((()=>{s(),H=a`
  :host {
    --size: 25rem;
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

  .drawer {
    display: flex;
    flex-direction: column;
    top: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    overflow: hidden;
    color: inherit;
    background-color: var(--wa-color-surface-raised);
    border: none;
    box-shadow: var(--wa-shadow-l);
    overflow: auto;
    padding: 0;
    margin: 0;
    animation-duration: var(--show-duration);
    animation-timing-function: ease;

    &.show::backdrop {
      animation: show-backdrop var(--show-duration, 200ms) ease;
    }

    &.hide::backdrop {
      animation: show-backdrop var(--hide-duration, 200ms) ease reverse;
    }

    &.show.top {
      animation: show-drawer-from-top var(--show-duration) ease;
    }

    &.hide.top {
      animation: show-drawer-from-top var(--hide-duration) ease reverse;
    }

    &.show.end {
      animation: show-drawer-from-end var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.hide.end {
      animation: show-drawer-from-end var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.show.bottom {
      animation: show-drawer-from-bottom var(--show-duration) ease;
    }

    &.hide.bottom {
      animation: show-drawer-from-bottom var(--hide-duration) ease reverse;
    }

    &.show.start {
      animation: show-drawer-from-start var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.hide.start {
      animation: show-drawer-from-start var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.pulse {
      animation: pulse 250ms ease;
    }
  }

  .drawer:focus {
    outline: none;
  }

  .top {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .end {
    top: 0;
    inset-inline-end: 0;
    bottom: auto;
    inset-inline-start: auto;
    width: var(--size);
    height: 100%;
  }

  .bottom {
    top: auto;
    inset-inline-end: auto;
    bottom: 0;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .start {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: var(--size);
    height: 100%;
  }

  .header {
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
    font: inherit;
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
    display: flex;
    flex-wrap: wrap;
    gap: var(--wa-space-xs);
    justify-content: end;
    padding: var(--spacing);
    padding-block-start: 0;
  }

  .footer ::slotted(wa-button:not(:last-of-type)) {
    margin-inline-end: var(--wa-spacing-xs);
  }

  .drawer::backdrop {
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
      scale: 1.01;
    }
    100% {
      scale: 1;
    }
  }

  @keyframes show-drawer {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }

  @keyframes show-drawer-from-top {
    from {
      opacity: 0;
      translate: 0 -100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-end {
    from {
      opacity: 0;
      translate: 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-bottom {
    from {
      opacity: 0;
      translate: 0 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-start {
    from {
      opacity: 0;
      translate: -100% 0;
    }
    to {
      opacity: 1;
      translate: 0 0;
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
    .drawer {
      border: solid 1px white;
    }
  }
`})))()}var W;function G(){return(G=e((()=>{U(),F(),pe(),w(),D(),T(),E(),P(),se(),n(),f(),l(),s(),d(),y(),m(),W=class extends ne{constructor(){super(...arguments),this.localize=new t(this),this.hasSlotController=new ce(this,`footer`,`header-actions`,`label`),this.renderedWatcher=new I(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label=``,this.placement=`end`,this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.open&&M(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.drawer))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.drawer.showModal(),V(this),this.renderedWatcher.start(this.drawer))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),z(this),this.removeOpenListeners()}async requestClose(e){let t=new C({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,S(this.drawer,`pulse`);return}this.removeOpenListeners(),await S(this.drawer,`hide`),this.open=!1,this.drawer.close(),z(this),this.renderedWatcher.stop();let n=this.originalTrigger;typeof n?.focus==`function`&&setTimeout(()=>n.focus()),this.dispatchEvent(new O)}addOpenListeners(){document.addEventListener(`keydown`,this.handleDocumentKeyDown),N(this)}removeOpenListeners(){document.removeEventListener(`keydown`,this.handleDocumentKeyDown),j(this)}handleDialogCancel(e){e.preventDefault(),!this.drawer.classList.contains(`hide`)&&e.target===this.drawer&&M(this)&&this.requestClose(this.drawer)}handleDialogClick(e){let t=e.target.closest(`[data-drawer="close"]`);t&&(e.stopPropagation(),this.requestClose(t))}async handleDialogPointerDown(e){e.target===this.drawer&&!B(e,this.drawer)&&(this.lightDismiss?this.requestClose(this.drawer):await S(this.drawer,`pulse`))}handleRenderedChange(e){this.open?!e&&this.drawer.open?(this.removeOpenListeners(),this.drawer.close(),z(this)):e&&!this.drawer.open&&(this.addOpenListeners(),this.drawer.showModal(),V(this)):this.renderedWatcher.stop()}handleOpenChange(){this.open&&!this.drawer.open?this.show():this.drawer.open?(this.open=!0,this.requestClose(this.drawer)):this.open||this.renderedWatcher.stop()}async show(){let e=new k;this.dispatchEvent(e),e.defaultPrevented?this.open=!1:(this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.drawer.showModal(),V(this),this.renderedWatcher.start(this.drawer),requestAnimationFrame(()=>{let e=this.querySelector(`[autofocus]`);e&&typeof e.focus==`function`?e.focus():this.drawer.focus()}),await S(this.drawer,`show`),this.dispatchEvent(new A))}render(){let e=!this.withoutHeader,t=this.hasSlotController.test(`footer`,`withFooter`),n=this.label.length>0||this.hasSlotController.test(`label`,`withLabel`);return i`
      <dialog
        part="dialog"
        aria-labelledby=${p(e&&n?`title`:void 0)}
        aria-label=${p(!e&&this.label?this.label:void 0)}
        class=${v({drawer:!0,open:this.open,top:this.placement===`top`,end:this.placement===`end`,bottom:this.placement===`bottom`,start:this.placement===`start`})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?i`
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

        <div part="footer" class="footer" ?hidden=${!t}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}},W.css=H,u([te(`.drawer`)],W.prototype,`drawer`,2),u([c({type:Boolean,reflect:!0})],W.prototype,`open`,2),u([c({reflect:!0})],W.prototype,`label`,2),u([c({reflect:!0})],W.prototype,`placement`,2),u([c({attribute:`without-header`,type:Boolean,reflect:!0})],W.prototype,`withoutHeader`,2),u([c({attribute:`light-dismiss`,type:Boolean})],W.prototype,`lightDismiss`,2),u([c({attribute:`with-footer`,type:Boolean})],W.prototype,`withFooter`,2),u([c({attribute:`with-label`,type:Boolean})],W.prototype,`withLabel`,2),u([h(`open`,{waitUntilFirstUpdate:!0})],W.prototype,`handleOpenChange`,1),W=u([ee(`wa-drawer`)],W),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-drawer]`);if(t instanceof Element){let[e,n]=me(t.getAttribute(`data-drawer`)||``);if(e===`open`&&n?.length){let e=t.getRootNode().getElementById(n);e?.localName===`wa-drawer`?e.open=!0:console.warn(`A drawer with an ID of "${n}" could not be found in this document.`)}}}),document.addEventListener(`pointerdown`,()=>{})})))()}function K(){return(K=e((()=>{G(),U(),F(),ue(),x(),b(),ae(),oe(),ie(),le(),re(),_(),n(),r(),f()})))()}var q;function J(){return(J=e((()=>{K(),s(),R(),q=class extends L(W){static properties={open:{type:Boolean,reflect:!0},title:{reflect:!0},placement:{reflect:!0},lightDismiss:{type:Boolean,attribute:`light-dismiss`,reflect:!0},closeLabel:{attribute:`close-label`,reflect:!0},lang:{reflect:!0}};static css=a`
		${W.css}
		${fe}

		:host {
			--show-duration: var(--wa-transition-slow);
			--hide-duration: var(--wa-transition-slow);
		}

		.start,
		.end {
			width: var(--ads-drawer-size, var(--size));
		}

		.top,
		.bottom {
			height: var(--ads-drawer-size, var(--size));
		}

		/* Seul le bord qui touche la page a un contour, visible en sombre où l'ombre ne l'est pas */
		.start {
			border-inline-end: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
		}

		.end {
			border-inline-start: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
		}

		.top {
			border-block-end: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
		}

		.bottom {
			border-block-start: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
		}
	`;constructor(){super(),this.placement=`end`,g(this)}windowClass(){return`drawer ${this.placement}`}},customElements.define(`ads-drawer`,q)})))()}function Y(e){return e.target.closest(`div`)?.querySelector(`ads-drawer`)}function he(e){let t=Y(e);t&&(t.open=!0)}function ge(e){let t=Y(e);t&&(t.open=!1)}var X,Z,Q;function $(){return($=e((()=>{de(),s(),m(),J(),X={title:`Composants/ads-drawer`,component:`ads-drawer`,args:{content:`Chauffe-eau 200 L, pose comprise. Envoyé le 12 mars, accepté le 15.`,titleSlot:``,headerActions:``,footer:`Modifier le devis`,open:!1,title:`Devis de Mme Durand`,placement:`end`,lightDismiss:!1,"--ads-drawer-size":``},argTypes:{content:{control:`text`,description:`Slot par défaut : contenu`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title` : remplace l'attribut `title`",table:{category:`slots`}},headerActions:{control:`text`,description:"Slot `header-actions` : un bouton avant la croix",table:{category:`slots`}},"header-actions":{table:{disable:!0}},footer:{control:`text`,description:"Slot `footer` : bouton d'action",table:{category:`slots`}},open:{control:`boolean`},title:{control:`text`,description:`Titre du panneau.`,table:{category:`attributes`}},placement:{control:`select`,options:[`end`,`start`,`top`,`bottom`]},lightDismiss:{name:`light-dismiss`,control:`boolean`},"light-dismiss":{table:{disable:!0}},closeLabel:{name:`close-label`,control:`text`},"close-label":{table:{disable:!0}},lang:{control:`inline-radio`,options:[`fr`,`en`]},"--ads-drawer-size":{control:`text`}},render:e=>i`<div>
			<wa-button @click=${he}>Voir le devis</wa-button>
			<ads-drawer
				?open=${e.open}
				title=${e.title}
				placement=${e.placement}
				?light-dismiss=${e.lightDismiss}
				close-label=${p(e.closeLabel)}
				lang=${p(e.lang)}
				style=${e[`--ads-drawer-size`]?`--ads-drawer-size: ${e[`--ads-drawer-size`]}`:o}
				>${e.titleSlot?i`<span slot="title">${e.titleSlot}</span>`:o}
				${e.headerActions?i`<wa-button slot="header-actions" appearance="plain">${e.headerActions}</wa-button>`:o}
				${e.content}
				${e.footer?i`<wa-button slot="footer" variant="brand" @click=${ge}>${e.footer}</wa-button>`:o}
			</ads-drawer>
		</div>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};