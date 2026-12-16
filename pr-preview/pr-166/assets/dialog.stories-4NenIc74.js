import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{i as ee,n as a,t as te}from"./chunk.I44XFDAB-55LtOtLy.js";import{a as o,f as s,i as c,m as ne,p as l,r as u,t as re,u as d}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as f,t as p}from"./chunk.GLCHG5AS-admwikUh.js";import{n as m}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{t as h}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{n as ie}from"./chunk.QZIJJDLY-DPqT2etc.js";import{t as ae}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as oe,t as se}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as ce,r as le}from"./chunk.UTUZX7MH-Cqa2opiL.js";import{n as ue,t as de}from"./class-map-BAdROByN.js";import{r as g,t as _}from"./if-defined-BWhk_Lh8.js";import{n as v,t as y}from"./chunk.F5GCMWEA-Bpx9TfBL.js";import{t as b}from"./button-BekyFCES.js";import{n as x}from"./default-options-CATmW9KE.js";import{i as S,n as C,r as w,t as T}from"./chunk.3H2FQERJ-Dhy4jYP-.js";import{n as E}from"./chunk.JATN5J6W-CVtbcoWb.js";import{a as D,c as O,i as k,n as A,o as j,r as M,s as N,t as P}from"./chunk.PX3HMKF7-PeiLKTj8.js";import{i as F,n as I,r as fe}from"./chunk.RMZ7BVDM-jVJUyzPC.js";import{a as L,n as R,r as z,t as B}from"./chunk.GJHWGHPP---b7XbAX.js";import{n as V,r as pe,t as me}from"./modal-window-D7_vG6LI.js";var H;function U(){return(U=e((()=>{i(),H=n`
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
`})))()}var W;function G(){return(G=e((()=>{F(),B(),U(),O(),j(),k(),A(),T(),oe(),a(),u(),ne(),i(),c(),de(),_(),W=class extends re{constructor(){super(...arguments),this.localize=new te(this),this.hasSlotController=new se(this,`footer`,`header-actions`,`label`),this.renderedWatcher=new fe(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label=``,this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.open&&C(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.dialog))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.dialog.showModal(),z(this),this.renderedWatcher.start(this.dialog))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),L(this),this.removeOpenListeners()}async requestClose(e){let t=new D({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,E(this.dialog,`pulse`);return}this.removeOpenListeners(),await E(this.dialog,`hide`),this.open=!1,this.dialog.close(),L(this),this.renderedWatcher.stop();let n=this.originalTrigger;typeof n?.focus==`function`&&setTimeout(()=>n.focus()),this.dispatchEvent(new M)}addOpenListeners(){document.addEventListener(`keydown`,this.handleDocumentKeyDown),w(this)}removeOpenListeners(){document.removeEventListener(`keydown`,this.handleDocumentKeyDown),S(this)}handleDialogCancel(e){e.preventDefault(),!this.dialog.classList.contains(`hide`)&&e.target===this.dialog&&C(this)&&this.requestClose(this.dialog)}handleDialogClick(e){let t=e.target.closest(`[data-dialog="close"]`);t&&(e.stopPropagation(),this.requestClose(t))}async handleDialogPointerDown(e){e.target===this.dialog&&!R(e,this.dialog)&&(this.lightDismiss?this.requestClose(this.dialog):await E(this.dialog,`pulse`))}handleRenderedChange(e){this.open?!e&&this.dialog.open?(this.removeOpenListeners(),this.dialog.close(),L(this)):e&&!this.dialog.open&&(this.addOpenListeners(),this.dialog.showModal(),z(this)):this.renderedWatcher.stop()}handleOpenChange(){this.open&&!this.dialog.open?this.show():!this.open&&this.dialog.open?(this.open=!0,this.requestClose(this.dialog)):this.open||this.renderedWatcher.stop()}async show(){let e=new N;this.dispatchEvent(e),e.defaultPrevented?this.open=!1:(this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.dialog.showModal(),z(this),this.renderedWatcher.start(this.dialog),requestAnimationFrame(()=>{let e=this.querySelector(`[autofocus]`);e&&typeof e.focus==`function`?e.focus():this.dialog.focus()}),await E(this.dialog,`show`),this.dispatchEvent(new P))}render(){let e=!this.withoutHeader,n=this.hasSlotController.test(`footer`,`withFooter`),r=this.label.length>0||this.hasSlotController.test(`label`,`withLabel`);return t`
      <dialog
        part="dialog"
        aria-labelledby=${g(e&&r?`title`:void 0)}
        aria-label=${g(!e&&this.label?this.label:void 0)}
        class=${ue({dialog:!0,open:this.open})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?t`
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
        <div part="footer" class="footer" ?hidden=${!n}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}},W.css=H,l([o(`.dialog`)],W.prototype,`dialog`,2),l([d({type:Boolean,reflect:!0})],W.prototype,`open`,2),l([d({reflect:!0})],W.prototype,`label`,2),l([d({attribute:`without-header`,type:Boolean,reflect:!0})],W.prototype,`withoutHeader`,2),l([d({attribute:`light-dismiss`,type:Boolean})],W.prototype,`lightDismiss`,2),l([d({attribute:`with-footer`,type:Boolean})],W.prototype,`withFooter`,2),l([d({attribute:`with-label`,type:Boolean})],W.prototype,`withLabel`,2),l([m(`open`,{waitUntilFirstUpdate:!0})],W.prototype,`handleOpenChange`,1),W=l([s(`wa-dialog`)],W),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-dialog]`);if(t instanceof Element){let[e,n]=I(t.getAttribute(`data-dialog`)||``);if(e===`open`&&n?.length){let e=t.getRootNode().getElementById(n);e?.localName===`wa-dialog`?e.open=!0:console.warn(`A dialog with an ID of "${n}" could not be found in this document.`)}}}),document.addEventListener(`pointerdown`,()=>{})})))()}function K(){return(K=e((()=>{G(),F(),U(),ce(),y(),v(),ie(),ae(),h(),le(),p(),f(),a(),ee(),u()})))()}var q;function J(){return(J=e((()=>{K(),i(),me(),q=class extends V(W){static properties={open:{type:Boolean,reflect:!0},title:{reflect:!0},lightDismiss:{type:Boolean,attribute:`light-dismiss`,reflect:!0},closeLabel:{attribute:`close-label`,reflect:!0},lang:{reflect:!0}};static css=n`
		${W.css}

		${pe}

		.dialog {
			width: var(--ads-dialog-width, var(--width));
			border: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
		}
	`;constructor(){super(),x(this)}},customElements.define(`ads-dialog`,q)})))()}function Y(e){return e.target.closest(`div`)?.querySelector(`ads-dialog`)}function he(e){let t=Y(e);t&&(t.open=!0)}function ge(e){let t=Y(e);t&&(t.open=!1)}var X,Z,Q;function $(){return($=e((()=>{b(),i(),_(),J(),X={title:`Composants/ads-dialog`,component:`ads-dialog`,args:{content:`Le client ne pourra plus l'accepter. Cette action est définitive.`,titleSlot:``,headerActions:``,footer:`Supprimer le devis`,open:!1,title:`Supprimer ce devis ?`,lightDismiss:!1,"--ads-dialog-width":``},argTypes:{content:{control:`text`,description:`Slot par défaut : contenu`,table:{category:`slots`}},titleSlot:{control:`text`,description:"Slot `title` : remplace l'attribut `title`",table:{category:`slots`}},headerActions:{control:`text`,description:"Slot `header-actions` : un bouton avant la croix",table:{category:`slots`}},"header-actions":{table:{disable:!0}},footer:{control:`text`,description:"Slot `footer` : bouton de réponse",table:{category:`slots`}},open:{control:`boolean`},title:{control:`text`,description:`Titre de la fenêtre.`,table:{category:`attributes`}},lightDismiss:{name:`light-dismiss`,control:`boolean`},"light-dismiss":{table:{disable:!0}},closeLabel:{name:`close-label`,control:`text`},"close-label":{table:{disable:!0}},lang:{control:`inline-radio`,options:[`fr`,`en`]},"--ads-dialog-width":{control:`text`}},render:e=>t`<div>
			<wa-button @click=${he}>Supprimer</wa-button>
			<ads-dialog
				?open=${e.open}
				title=${e.title}
				?light-dismiss=${e.lightDismiss}
				close-label=${g(e.closeLabel)}
				lang=${g(e.lang)}
				style=${e[`--ads-dialog-width`]?`--ads-dialog-width: ${e[`--ads-dialog-width`]}`:r}
				>${e.titleSlot?t`<span slot="title">${e.titleSlot}</span>`:r}
				${e.headerActions?t`<wa-button slot="header-actions" appearance="plain">${e.headerActions}</wa-button>`:r}
				${e.content}
				${e.footer?t`<wa-button slot="footer" variant="danger" @click=${ge}>${e.footer}</wa-button>`:r}
			</ads-dialog>
		</div>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};