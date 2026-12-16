import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,u as n}from"./iframe-BWRjvciO.js";import{c as r,h as i,i as a,t as o}from"./lit-C-yi4tJF.js";import{a as s,c as ee,f as c,i as l,m as u,p as d,r as f,t as p,u as m}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as h}from"./chunk.GLCHG5AS-1sTRJbnG.js";import{t as g}from"./button-CIPu4nsX.js";import{n as _,t as v}from"./class-map-BKyJsXrQ.js";import{n as y,r as b}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{a as x,c as S,i as C,n as w,o as T,r as E,s as D,t as te,u as O}from"./chunk.PX3HMKF7-zcOhPouL.js";import{n as k,r as A,t as j}from"./chunk.VPYLFBIX-BQZ7A-oL.js";import{i as M,n as N,r as P,t as F}from"./chunk.3H2FQERJ-Dhy4jYP-.js";import{t as I}from"./restore-focus-BRWm7uMy.js";import{n as L}from"./default-options-C6gECsDl.js";import{n as R}from"./chunk.F25QOBDY-Bvk7PCEz.js";var z;function B(){return(B=e((()=>{o(),z=i`
  :host {
    --arrow-size: 0.375rem;
    --max-width: 25rem;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    display: contents;

    /** Defaults for inherited CSS properties */
    font-size: var(--wa-font-size-m);
    line-height: var(--wa-line-height-normal);
    text-align: start;
    white-space: normal;
  }

  /* The native dialog element */
  .dialog {
    display: none;
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    overflow: visible;
    pointer-events: none;

    &:focus {
      outline: none;
    }

    &[open] {
      display: block;
    }
  }

  /* The <wa-popup> element */
  .popover {
    --arrow-size: inherit;
    --popup-border-width: var(--wa-panel-border-width);
    --show-duration: inherit;
    --hide-duration: inherit;

    pointer-events: auto;

    /* Inset box-shadow, not a border: Safari seams a clip-path edge that runs along a border. */
    &::part(arrow) {
      background-color: var(--wa-color-surface-default);
      border: none;
      box-shadow: inset calc(-1 * var(--wa-panel-border-width)) calc(-1 * var(--wa-panel-border-width)) 0 0
        var(--wa-color-surface-border);
    }
  }

  .popover[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .popover[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .popover[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .popover[placement^='right']::part(popup) {
    transform-origin: left;
  }

  /* Body */
  .body {
    display: flex;
    flex-direction: column;
    width: auto;
    max-width: min(var(--max-width), 100vw);
    padding: var(--wa-space-l);
    background-color: var(--wa-color-surface-default);
    border: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
    border-radius: var(--wa-panel-border-radius);
    border-style: var(--wa-panel-border-style);
    box-shadow: var(--wa-shadow-l);
    color: var(--wa-color-text-normal);
  }
`})))()}var V,H;function U(){return(U=e((()=>{B(),S(),T(),C(),w(),k(),F(),y(),f(),u(),o(),l(),v(),V=new Set,H=class extends p{constructor(){super(...arguments),this.anchor=null,this.placement=`top`,this.open=!1,this.distance=8,this.skidding=0,this.for=null,this.withoutArrow=!1,this.eventController=new AbortController,this.pressStartedInside=!1,this.handleAnchorClick=()=>{this.open=!this.open},this.handleBodyClick=e=>{e.target.closest(`[data-popover="close"]`)&&(e.stopPropagation(),this.open=!1,this.focusAnchor())},this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.open&&N(this)&&(e.preventDefault(),e.stopPropagation(),this.open=!1,this.focusAnchor())},this.handleDocumentPointerDown=e=>{this.pressStartedInside=e.composedPath().includes(this)},this.handleDocumentClick=e=>{let t=this.pressStartedInside;this.pressStartedInside=!1,t||this.anchor instanceof Element&&e.composedPath().includes(this.anchor)||e.composedPath().includes(this)||(this.open=!1)}}connectedCallback(){super.connectedCallback(),this.id||=b(`wa-popover-`),this.eventController.signal.aborted&&(this.eventController=new AbortController),this.for&&this.anchor&&(this.anchor=null,this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown,{capture:!0}),M(this),this.eventController.abort(),this.anchor instanceof Element&&this.removeTriggerAria(this.anchor)}firstUpdated(e){super.firstUpdated(e),this.open&&(this.dialog.show(),this.popup.active=!0,this.popup.reposition())}updated(e){e.has(`open`)&&this.customStates.set(`open`,this.open),(e.has(`open`)||e.has(`anchor`))&&this.anchor instanceof Element&&this.syncTriggerAria(this.anchor)}getTriggerAriaTarget(e){return e.localName===`wa-button`?e.shadowRoot?.querySelector(`[part~="button"]`)??e:e}async syncTriggerAria(e){if(e.localName===`wa-button`&&(await customElements.whenDefined(`wa-button`),await e.updateComplete),e!==this.anchor||!this.isConnected)return;let t=this.getTriggerAriaTarget(e);t.setAttribute(`aria-haspopup`,`dialog`),t.setAttribute(`aria-expanded`,this.open?`true`:`false`)}removeTriggerAria(e){let t=this.getTriggerAriaTarget(e);t.removeAttribute(`aria-haspopup`),t.removeAttribute(`aria-expanded`)}focusAnchor(){(this.anchor instanceof HTMLElement||this.anchor instanceof SVGElement)&&this.anchor.focus({preventScroll:!0})}async handleOpenChange(){if(this.open){let e=new D;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}V.forEach(e=>e.open=!1),document.addEventListener(`keydown`,this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener(`pointerdown`,this.handleDocumentPointerDown,{capture:!0,signal:this.eventController.signal}),document.addEventListener(`click`,this.handleDocumentClick,{signal:this.eventController.signal}),this.dialog.setAttribute(`open`,``),this.popup.active=!0,V.add(this),P(this),requestAnimationFrame(()=>{let e=this.querySelector(`[autofocus]`);e&&typeof e.focus==`function`?e.focus({preventScroll:!0}):this.dialog.focus({preventScroll:!0})}),await O(this.popup.popup,`show-with-scale`),this.popup.reposition(),this.dispatchEvent(new te)}else{let e=new x;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown,{capture:!0}),document.removeEventListener(`click`,this.handleDocumentClick),this.pressStartedInside=!1,V.delete(this),M(this),await O(this.popup.popup,`hide-with-scale`),this.popup.active=!1,this.dialog.close(),this.dispatchEvent(new E)}}handleForChange(){let e=this.getRootNode();if(!e)return;let t=this.for?e.getElementById(this.for):null,n=this.anchor;if(t===n)return;let{signal:r}=this.eventController;t&&t.addEventListener(`click`,this.handleAnchorClick,{signal:r}),n instanceof Element&&(n.removeEventListener(`click`,this.handleAnchorClick),this.removeTriggerAria(n)),this.anchor=t,this.for&&!t&&console.warn(`A popover was assigned to an element with an ID of "${this.for}" but the element could not be found.`,this)}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}async show(){if(!this.open)return this.open=!0,R(this,`wa-after-show`)}async hide(){if(this.open)return this.open=!1,R(this,`wa-after-hide`)}render(){return r`
      <dialog part="dialog" class="dialog">
        <wa-popup
          part="popup"
          exportparts="
            popup:popup__popup,
            arrow:popup__arrow
          "
          class=${_({popover:!0,"popover-open":this.open})}
          placement=${this.placement}
          distance=${this.distance}
          skidding=${this.skidding}
          flip
          shift
          shift-padding="8"
          ?arrow=${!this.withoutArrow}
          .anchor=${this.anchor}
        >
          <div part="body" class="body" @click=${this.handleBodyClick}>
            <slot></slot>
          </div>
        </wa-popup>
      </dialog>
    `}},H.css=z,H.dependencies={"wa-popup":j},d([s(`dialog`)],H.prototype,`dialog`,2),d([s(`.body`)],H.prototype,`body`,2),d([s(`wa-popup`)],H.prototype,`popup`,2),d([ee()],H.prototype,`anchor`,2),d([m()],H.prototype,`placement`,2),d([m({type:Boolean,reflect:!0})],H.prototype,`open`,2),d([m({type:Number})],H.prototype,`distance`,2),d([m({type:Number})],H.prototype,`skidding`,2),d([m()],H.prototype,`for`,2),d([m({attribute:`without-arrow`,type:Boolean,reflect:!0})],H.prototype,`withoutArrow`,2),d([h(`open`,{waitUntilFirstUpdate:!0})],H.prototype,`handleOpenChange`,1),d([h(`for`)],H.prototype,`handleForChange`,1),d([h([`distance`,`placement`,`skidding`])],H.prototype,`handleOptionsChange`,1),H=d([c(`wa-popover`)],H)})))()}function W(){return(W=e((()=>{U(),B(),k(),A(),t(),n(),f()})))()}function G(e){let t=e.shadowRoot?.querySelector(`button, a, wa-button`);return t?G(t):e}async function K(e){if(!e.localName.includes(`-`))return;await customElements.whenDefined(e.localName),`updateComplete`in e&&await e.updateComplete;let t=e.shadowRoot?.querySelector(`wa-button`);t&&await K(t)}var q,J;function Y(){return(Y=e((()=>{W(),o(),q=H,J=class extends q{static properties={for:{reflect:!0},open:{type:Boolean,reflect:!0},placement:{reflect:!0},label:{reflect:!0}};static css=i`
		${H.css}

		.body {
			box-sizing: border-box;
			max-width: min(var(--ads-popover-max-width, var(--max-width)), calc(100vw - 2 * var(--wa-space-m)));
			max-height: var(--auto-size-available-height);
			overflow: auto;
			overflow-wrap: anywhere;
			font-family: var(--wa-font-family-body);
			font-weight: var(--wa-font-weight-body);
			box-shadow: var(--wa-shadow-s);
		}
	`;isFocusRequested=!1;isClosing=!1;constructor(){super(),this.placement=`bottom`,this.label=``,this.addEventListener(`wa-show`,this.handleShow),this.addEventListener(`wa-after-show`,this.handleAfterShow),this.addEventListener(`wa-hide`,this.handleHide),this.addEventListener(`wa-after-hide`,this.handleAfterHide),this.addEventListener(`wa-reposition`,this.stopOwnEvent),L(this)}firstUpdated(e){let t=this.open;this.open=!1,super.firstUpdated(e),this.popup.autoSize=`vertical`,this.open=t,t&&this.openOnceRendered()}async openOnceRendered(){await this.popup.updateComplete,this.open&&await this.handleOpenChange()}disconnectedCallback(){super.disconnectedCallback(),this.open=!1}async handleOpenChange(){if(this.isClosing)return;this.isClosing=!this.open;let e=this.isClosing;await super.handleOpenChange(),e&&(this.isClosing=!1,this.open&&!this.popup.active&&await this.handleOpenChange())}updated(e){super.updated(e),this.popup.placement=this.physicalPlacement,this.dialog.ariaLabel=this.label,e.has(`open`)&&this.open&&!this.label&&console.warn(`ads-popover : renseignez « label », sans lui le contenu n'a pas de nom.`,this)}get physicalPlacement(){let e=this.matches(`:dir(rtl)`);return this.placement===`start`?e?`right`:`left`:this.placement===`end`?e?`left`:`right`:this.placement}getTriggerAriaTarget(e){return G(e)}async syncTriggerAria(e){await K(e),await super.syncTriggerAria(e)}focusAnchor(){this.isFocusRequested=!0}get hasFocus(){return I().includes(this)}stopOwnEvent=e=>{let t=e.target===this;return t&&e.stopImmediatePropagation(),t};handleShow=e=>{this.stopOwnEvent(e)&&this.dispatchEvent(new CustomEvent(`ads-show`))};handleAfterShow=e=>{this.stopOwnEvent(e)&&this.open&&this.dispatchEvent(new CustomEvent(`ads-after-show`))};handleHide=e=>{if(!this.stopOwnEvent(e))return;let t=this.isFocusRequested||this.hasFocus;this.isFocusRequested=!1,this.dispatchEvent(new CustomEvent(`ads-hide`,{cancelable:!0}))?t&&super.focusAnchor():e.preventDefault()};handleAfterHide=e=>{this.stopOwnEvent(e)&&this.dispatchEvent(new CustomEvent(`ads-after-hide`))}},customElements.define(`ads-popover`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{g(),o(),Y(),X={title:`Composants/ads-popover`,component:`ads-popover`,args:{content:`Le taux réduit s'applique aux logements de plus de deux ans.`,for:`taux`,open:!1,placement:`bottom`,label:`Taux de TVA`,"--ads-popover-max-width":``},argTypes:{content:{control:`text`,description:`Slot par défaut : contenu`,table:{category:`slots`}},for:{control:`text`},open:{control:`boolean`},placement:{control:`select`,options:[`bottom`,`top`,`start`,`end`]},label:{control:`text`},"--ads-popover-max-width":{control:`text`}},render:e=>r`<wa-button id=${e.for??``}>Quel taux choisir ?</wa-button>
			<ads-popover
				for=${e.for??a}
				?open=${e.open}
				placement=${e.placement}
				label=${e.label}
				style=${e[`--ads-popover-max-width`]?`--ads-popover-max-width: ${e[`--ads-popover-max-width`]}`:a}
				>${e.content}</ads-popover
			>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};