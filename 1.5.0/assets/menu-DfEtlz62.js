import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,n as r,u as i}from"./iframe-h11FPDdL.js";import{c as a,h as o,t as s}from"./lit-C-yi4tJF.js";import{f as c,g as l,h as u,i as d,m as f,r as p,s as m,t as h,u as ee}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{i as g,t as _}from"./chunk.GLCHG5AS-ChyaeJih.js";import{n as v}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{r as y,t as te}from"./if-defined-BWhk_Lh8.js";import{n as b}from"./default-options-CATmW9KE.js";import{i as x,n as ne,r as S,t as C}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as re,t as ie}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as ae,r as oe}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as w}from"./chunk.JATN5J6W-CVtbcoWb.js";import{i as T,n as se,r as ce,t as le}from"./chunk.3H2FQERJ-Dhy4jYP-.js";import{a as ue,c as de,i as fe,l as pe,n as me,o as he,r as ge,s as _e}from"./chunk.VPYLFBIX-CGvHHNCl.js";import{a as ve,c as ye,i as be,n as xe,o as E,r as D,s as O,t as k}from"./chunk.PX3HMKF7-PeiLKTj8.js";import{t as A}from"./restore-focus-BRWm7uMy.js";import{n as j,r as Se}from"./native-control-CvtHHAeG.js";import{t as M}from"./chunk.4LIBWWJL-CIuBEftr.js";var N;function P(){return(P=e((()=>{N=class extends Event{constructor(e){super(`wa-select`,{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}}})))()}var F;function I(){return(I=e((()=>{s(),F=o`
  :host {
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
    display: contents;
  }

  /* Pass through from dropdown to the popup */
  wa-popup {
    --show-duration: inherit;
    --hide-duration: inherit;
  }

  #menu {
    display: flex;
    flex-direction: column;
    width: max-content;
    margin: 0;
    padding: 0.25em;
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    background-color: var(--wa-color-surface-raised);
    box-shadow: var(--wa-shadow-m);
    color: var(--wa-color-text-normal);
    text-align: start;
    user-select: none;
    overflow: auto;
    overscroll-behavior: none;
    max-width: var(--auto-size-available-width) !important;
    max-height: var(--auto-size-available-height) !important;

    &.show {
      animation: show var(--show-duration) ease;
    }

    &.hide {
      animation: show var(--hide-duration) ease reverse;
    }

    ::slotted(h1),
    ::slotted(h2),
    ::slotted(h3),
    ::slotted(h4),
    ::slotted(h5),
    ::slotted(h6) {
      display: block !important;
      margin: 0.25em 0 !important;
      padding: 0.25em 0.75em !important;
      color: var(--wa-color-text-quiet);
      font-family: var(--wa-font-family-body) !important;
      font-weight: var(--wa-font-weight-semibold) !important;
      font-size: var(--wa-font-size-smaller) !important;
    }

    ::slotted(wa-divider) {
      --spacing: 0.25em; /* Component-specific, left as-is */
    }
  }

  wa-popup[data-current-placement^='top'] #menu {
    transform-origin: bottom;
  }

  wa-popup[data-current-placement^='bottom'] #menu {
    transform-origin: top;
  }

  wa-popup[data-current-placement^='left'] #menu {
    transform-origin: right;
  }

  wa-popup[data-current-placement^='right'] #menu {
    transform-origin: left;
  }

  wa-popup[data-current-placement='left-start'] #menu {
    transform-origin: right top;
  }

  wa-popup[data-current-placement='left-end'] #menu {
    transform-origin: right bottom;
  }

  wa-popup[data-current-placement='right-start'] #menu {
    transform-origin: left top;
  }

  wa-popup[data-current-placement='right-end'] #menu {
    transform-origin: left bottom;
  }

  @keyframes show {
    from {
      scale: 0.9;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
`})))()}var L,R;function z(){return(z=e((()=>{P(),I(),ye(),E(),be(),xe(),le(),ae(),S(),C(),n(),p(),l(),he(),s(),d(),L=new Set,R=class extends h{constructor(){super(...arguments),this.submenuCleanups=new Map,this.localize=new t(this),this.userTypedQuery=``,this.openSubmenuStack=[],this.originalTrigger=null,this.open=!1,this.size=`m`,this.placement=`bottom-start`,this.distance=0,this.skidding=0,this.handleDocumentKeyDown=e=>{let t=this.localize.dir()===`rtl`;if(e.key===`Escape`&&this.open&&se(this)){let t=this.getTrigger();e.preventDefault(),e.stopPropagation(),this.originalTrigger=t,this.open=!1;return}let n=[...M()].find(e=>e.localName===`wa-dropdown-item`),r=n?.localName===`wa-dropdown-item`,i=this.getCurrentSubmenuItem(),a=!!i,o=a?this.getSubmenuItems(i):this.getItems(),s=o.find(e=>e===n)??o.find(e=>e.active),c=s?o.indexOf(s):-1,l;if(e.key===`ArrowUp`&&(e.preventDefault(),e.stopPropagation(),l=c>0?o[c-1]:o[o.length-1]),e.key===`ArrowDown`&&(e.preventDefault(),e.stopPropagation(),l=c!==-1&&c<o.length-1?o[c+1]:o[0]),e.key===(t?`ArrowLeft`:`ArrowRight`)&&r&&s&&s.hasSubmenu)e.preventDefault(),e.stopPropagation(),s.submenuOpen=!0,this.addToSubmenuStack(s),setTimeout(()=>{let e=this.getSubmenuItems(s);e.length>0&&(e.forEach((e,t)=>e.active=t===0),e[0].focus({preventScroll:!0}))},0);else if(e.key===(t?`ArrowRight`:`ArrowLeft`)&&a){e.preventDefault(),e.stopPropagation();let t=this.removeFromSubmenuStack();t&&(t.submenuOpen=!1,setTimeout(()=>{t.focus({preventScroll:!0}),t.active=!0,(t.slot===`submenu`?this.getSubmenuItems(t.parentElement):this.getItems()).forEach(e=>{e!==t&&(e.active=!1)})},0))}else(e.key===`Home`||e.key===`End`)&&(e.preventDefault(),e.stopPropagation(),l=e.key===`Home`?o[0]:o[o.length-1]),e.key===`Tab`&&(this.open=!1),e.key.length!==1||e.metaKey||e.ctrlKey||e.altKey||e.key===` `&&this.userTypedQuery===``||(clearTimeout(this.userTypedTimeout),this.userTypedTimeout=setTimeout(()=>{this.userTypedQuery=``},1e3),this.userTypedQuery+=e.key,o.some(e=>{let t=(e.textContent||``).trim().toLowerCase(),n=this.userTypedQuery.trim().toLowerCase();return t.startsWith(n)?(l=e,!0):!1})),l?(e.preventDefault(),e.stopPropagation(),o.forEach(e=>e.active=e===l),l.focus({preventScroll:!0}),l.scrollIntoView({block:`nearest`})):(e.key===`Enter`||e.key===` `&&this.userTypedQuery===``)&&r&&s&&(e.preventDefault(),e.stopPropagation(),s.hasSubmenu?(s.submenuOpen=!0,this.addToSubmenuStack(s),setTimeout(()=>{let e=this.getSubmenuItems(s);e.length>0&&(e.forEach((e,t)=>e.active=t===0),e[0].focus({preventScroll:!0}))},0)):this.makeSelection(s,e))},this.handleDocumentPointerDown=e=>{e.composedPath().some(e=>e instanceof HTMLElement?e===this||e.closest(`wa-dropdown, [part="submenu"]`):!1)||(this.open=!1)},this.handleGlobalMouseMove=e=>{let t=this.getCurrentSubmenuItem();if(!t?.submenuOpen||!t.submenuElement)return;let n=t.submenuElement.getBoundingClientRect(),r=this.isSubmenuOnLeft(t),i=r?n.right:n.left,a=r?Math.max(e.clientX,i):Math.min(e.clientX,i),o=Math.max(n.top,Math.min(e.clientY,n.bottom));t.submenuElement.style.setProperty(`--safe-triangle-cursor-x`,`${a}px`),t.submenuElement.style.setProperty(`--safe-triangle-cursor-y`,`${o}px`);let s=e.composedPath(),c=()=>t.matches(`:hover`),l=()=>!!t.submenuElement?.matches(`:hover`),u=c()||!!s.find(e=>e===t),d=l()||!!s.find(e=>e instanceof HTMLElement&&e.closest(`[part="submenu"]`)===t.submenuElement);!u&&!d&&setTimeout(()=>{!c()&&!l()&&(t.submenuOpen=!1)},100)}}handleSizeChange(){x(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.open&&this.addOpenListeners()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.userTypedTimeout),this.closeAllSubmenus(),this.submenuCleanups.forEach(e=>e()),this.submenuCleanups.clear(),document.removeEventListener(`mousemove`,this.handleGlobalMouseMove),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown),T(this)}firstUpdated(e){super.firstUpdated(e),this.syncAriaAttributes()}async updated(e){if(e.has(`open`)){let t=e.get(`open`);if(t===this.open||t===void 0&&this.open===!1)return;this.customStates.set(`open`,this.open),this.open?await this.showMenu():await this.hideMenu()}e.has(`size`)&&this.syncItemSizes()}getItems(e=!1){let t=(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(e=>e.localName===`wa-dropdown-item`);return e?t:t.filter(e=>!e.disabled)}getSubmenuItems(e,t=!1){let n=e.shadowRoot?.querySelector(`slot[name="submenu"]`)||e.querySelector(`slot[name="submenu"]`);if(!n)return[];let r=n.assignedElements({flatten:!0}).filter(e=>e.localName===`wa-dropdown-item`);return t?r:r.filter(e=>!e.disabled)}syncItemSizes(){(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(e=>e.localName===`wa-dropdown-item`).forEach(e=>e.size=this.size)}addToSubmenuStack(e){let t=this.openSubmenuStack.indexOf(e);t===-1?this.openSubmenuStack.push(e):this.openSubmenuStack=this.openSubmenuStack.slice(0,t+1)}removeFromSubmenuStack(){return this.openSubmenuStack.pop()}getCurrentSubmenuItem(){let e=this.openSubmenuStack.findIndex(e=>!e.submenuOpen||!e.isConnected);return e!==-1&&this.openSubmenuStack.splice(e).forEach(e=>e.submenuOpen=!1),this.openSubmenuStack[this.openSubmenuStack.length-1]}closeAllSubmenus(){[...this.getItems(!0),...this.openSubmenuStack].forEach(e=>e.submenuOpen=!1),this.openSubmenuStack=[]}getTrigger(){return this.querySelector(`[slot="trigger"]`)}async showMenu(){if(!this.getTrigger()||!this.popup||!this.menu)return;let e=[...M()].pop(),t=new O;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}if(this.popup.active&&!this.menu.classList.contains(`hide`))return;L.forEach(e=>e.open=!1),this.popup.active=!0,this.open=!0,this.addOpenListeners(),this.syncAriaAttributes(),this.menu.classList.remove(`hide`);let n=w(this.menu,`show`);if(await this.popup.updateComplete,await new Promise(e=>requestAnimationFrame(()=>e())),!this.open||!this.isConnected)return;let r=this.getCurrentSubmenuItem(),i=r?this.getSubmenuItems(r):this.getItems(),a=this.defaultSlot.assignedElements({flatten:!0}),o=[...M()],s=o.find(e=>e instanceof HTMLElement&&e.closest(`wa-dropdown`)===this&&!e.matches(`:disabled, [disabled]`)&&a.some(t=>t.contains(e)));if(s||o.pop()===e){let e=s??i[0];i.forEach(t=>t.active=t===e),s||i[0]?.focus({preventScroll:!0})}await n,this.open&&this.isConnected&&this.dispatchEvent(new k)}async hideMenu(){if(!this.popup||!this.menu)return;let e=new ve({source:this});if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0,this.originalTrigger=null;return}this.closeAllSubmenus();let t=this.originalTrigger;this.originalTrigger=null,this.open=!1,L.delete(this),T(this),this.syncAriaAttributes(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown),document.removeEventListener(`mousemove`,this.handleGlobalMouseMove),this.menu.classList.remove(`show`),await w(this.menu,`hide`),this.open||(this.popup.active=this.open,this.dispatchEvent(new D),t?.focus({preventScroll:!0}))}addOpenListeners(){L.add(this),ce(this),document.addEventListener(`keydown`,this.handleDocumentKeyDown),document.addEventListener(`pointerdown`,this.handleDocumentPointerDown),document.addEventListener(`mousemove`,this.handleGlobalMouseMove)}handleMenuClick(e){let t=e.target.closest(`wa-dropdown-item`);t&&!t.disabled&&(t.hasSubmenu?(t.submenuOpen||=!0,e.stopPropagation()):this.makeSelection(t,e))}async handleMenuSlotChange(){let e=this.getItems(!0);await Promise.all(e.map(e=>e.updateComplete)),this.syncItemSizes();let t=e.some(e=>e.type===`checkbox`),n=e.some(e=>e.hasSubmenu);e.forEach((r,i)=>{r.setAttribute(`aria-posinset`,String(i+1)),r.setAttribute(`aria-setsize`,String(e.length)),r.active=i===0,r.checkboxAdjacent=t,r.submenuAdjacent=n})}handleTriggerClick(){this.open=!this.open}handleSubmenuOpening(e){let t=e.detail.item,n=e.composedPath(),r=n.slice(0,n.indexOf(this)).filter(e=>e instanceof Element&&e.localName===`wa-dropdown-item`).reverse();r.every((e,t)=>this.openSubmenuStack[t]===e)||(this.openSubmenuStack.filter(e=>!r.includes(e)).forEach(e=>e.submenuOpen=!1),this.openSubmenuStack=r),this.setupSubmenuPosition(t),this.processSubmenuItems(t)}setupSubmenuPosition(e){if(!e.submenuElement)return;this.cleanupSubmenuPosition(e);let t=ge(e,e.submenuElement,()=>this.positionSubmenu(e));this.submenuCleanups.set(e,t);let n=e.submenuElement.querySelector(`slot[name="submenu"]`);n&&(n.removeEventListener(`slotchange`,R.handleSubmenuSlotChange),n.addEventListener(`slotchange`,R.handleSubmenuSlotChange),R.handleSubmenuSlotChange({target:n}))}static handleSubmenuSlotChange(e){let t=e.target;if(!t)return;let n=t.assignedElements().filter(e=>e.localName===`wa-dropdown-item`);if(n.length===0)return;let r=n.some(e=>e.hasSubmenu),i=n.some(e=>e.type===`checkbox`);n.forEach(e=>{e.submenuAdjacent=r,e.checkboxAdjacent=i})}processSubmenuItems(e){if(!e.submenuElement)return;let t=this.getSubmenuItems(e,!0),n=t.some(e=>e.hasSubmenu);t.forEach(e=>{e.submenuAdjacent=n})}cleanupSubmenuPosition(e){let t=this.submenuCleanups.get(e);t&&(t(),this.submenuCleanups.delete(e))}positionSubmenu(e){if(!e.submenuElement)return;let t=this.localize.dir()===`rtl`?`left-start`:`right-start`;fe(e,e.submenuElement,{placement:t,middleware:[_e({mainAxis:0,crossAxis:-5}),ue({fallbackStrategy:`bestFit`}),de({padding:8,crossAxis:!0})]}).then(({x:t,y:n,placement:r})=>{e.submenuElement.setAttribute(`data-placement`,r),Object.assign(e.submenuElement.style,{left:`${t}px`,top:`${n}px`}),this.updateSafeTriangleCoordinates(e)})}isSubmenuOnLeft(e){return e.submenuElement.getAttribute(`data-placement`)?.startsWith(`left`)??!1}updateSafeTriangleCoordinates(e){if(!e.submenuElement||!e.submenuOpen)return;if(document.activeElement?.matches(`:focus-visible`)){e.submenuElement.style.setProperty(`--safe-triangle-visible`,`none`);return}e.submenuElement.style.setProperty(`--safe-triangle-visible`,`block`);let t=e.submenuElement.getBoundingClientRect(),n=this.isSubmenuOnLeft(e)?t.right:t.left;e.submenuElement.style.setProperty(`--safe-triangle-submenu-start-x`,`${n}px`),e.submenuElement.style.setProperty(`--safe-triangle-submenu-start-y`,`${t.top}px`),e.submenuElement.style.setProperty(`--safe-triangle-submenu-end-x`,`${n}px`),e.submenuElement.style.setProperty(`--safe-triangle-submenu-end-y`,`${t.bottom}px`)}makeSelection(e,t){let n=this.getTrigger();if(e.disabled)return;e.type===`checkbox`&&(e.checked=!e.checked);let r=new N({item:e});this.dispatchEvent(r),r.defaultPrevented||(e.navigate(t),this.open=!1,n?.focus({preventScroll:!0}))}async syncAriaAttributes(){let e=this.getTrigger(),t;e&&(e.localName===`wa-button`?(await customElements.whenDefined(`wa-button`),await e.updateComplete,t=e.shadowRoot.querySelector(`[part~="button"]`)):t=e,t.hasAttribute(`id`)||t.setAttribute(`id`,oe(`wa-dropdown-trigger-`)),t.setAttribute(`aria-haspopup`,`menu`),t.setAttribute(`aria-expanded`,this.open?`true`:`false`),this.menu?.setAttribute(`aria-expanded`,`false`))}render(){let e=this.didSSR&&!this.hasUpdated?this.open:this.popup?.active;return a`
      <wa-popup
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        ?active=${e}
        flip
        flip-fallback-strategy="best-fit"
        shift
        shift-padding="10"
        auto-size="both"
        auto-size-padding="10"
      >
        <slot
          name="trigger"
          slot="anchor"
          @click=${this.handleTriggerClick}
          @slotchange=${this.syncAriaAttributes}
        ></slot>
        <div
          id="menu"
          part="menu"
          role="menu"
          tabindex="-1"
          aria-orientation="vertical"
          @click=${this.handleMenuClick}
          @submenu-opening=${this.handleSubmenuOpening}
        >
          <slot @slotchange=${this.handleMenuSlotChange}></slot>
        </div>
      </wa-popup>
    `}},R.css=[ne,F],u([m(`slot:not([name])`)],R.prototype,`defaultSlot`,2),u([m(`#menu`)],R.prototype,`menu`,2),u([m(`wa-popup`)],R.prototype,`popup`,2),u([c({type:Boolean,reflect:!0})],R.prototype,`open`,2),u([c({reflect:!0})],R.prototype,`size`,2),u([v(`size`)],R.prototype,`handleSizeChange`,1),u([c({reflect:!0})],R.prototype,`placement`,2),u([c({type:Number})],R.prototype,`distance`,2),u([c({type:Number})],R.prototype,`skidding`,2),R=u([f(`wa-dropdown`)],R)})))()}var B;function V(){return(V=e((()=>{s(),B=o`
  :host {
    display: flex;
    position: relative;
    align-items: center;
    padding: 0.5em 1em;
    border-radius: var(--wa-border-radius-s);
    isolation: isolate;
    color: var(--wa-color-text-normal);
    line-height: var(--wa-line-height-condensed);
    cursor: pointer;
    transition:
      var(--wa-transition-fast) background-color var(--wa-transition-easing),
      var(--wa-transition-fast) color var(--wa-transition-easing);
  }

  @media (hover: hover) {
    :host(:hover:not(:state(disabled))) {
      background-color: var(--wa-color-neutral-fill-normal);
    }
  }

  :host(:state(submenu-open)) {
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host(:focus-visible) {
    z-index: 1;
    outline: var(--wa-focus-ring);
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host(:state(disabled)),
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Danger variant */
  :host([variant='danger']),
  :host([variant='danger']) #details {
    color: var(--wa-color-danger-on-quiet);
  }

  @media (hover: hover) {
    :host([variant='danger']:hover) {
      background-color: var(--wa-color-danger-fill-normal);
      color: var(--wa-color-danger-on-normal);
    }
  }

  :host([variant='danger']:state(submenu-open)),
  :host([variant='danger']:focus-visible) {
    background-color: var(--wa-color-danger-fill-normal);
    color: var(--wa-color-danger-on-normal);
  }

  :host([checkbox-adjacent]) {
    padding-inline-start: 2em;
  }

  /* Only add padding when item actually has a submenu */
  :host([submenu-adjacent]:not(:state(has-submenu))) #details {
    padding-inline-end: 0;
  }

  :host(:state(has-submenu)[submenu-adjacent]) #details {
    padding-inline-end: 1.75em;
  }

  /* The link only exists to be clicked programmatically. */
  #link {
    display: none;
  }

  /* The start margin cancels the check's width (1.25em) and end margin, so checked and unchecked items line up */
  #check {
    visibility: hidden;
    margin-inline-start: -1.75em;
    margin-inline-end: 0.5em;
    font-size: var(--wa-font-size-smaller);
  }

  :host(:state(checked)) #check {
    visibility: visible;
  }

  #icon ::slotted(*) {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    margin-inline-end: 0.75em !important;
    font-size: var(--wa-font-size-smaller);
  }

  #label {
    flex: 1 1 auto;
    min-width: 0;
  }

  #details {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: end;
    color: var(--wa-color-text-quiet);
    font-size: var(--wa-font-size-smaller) !important;
  }

  #details ::slotted(*) {
    margin-inline-start: 2em !important;
  }

  /* Submenu indicator icon */
  #submenu-indicator {
    position: absolute;
    inset-inline-end: 1em;
    color: var(--wa-color-neutral-on-quiet);
    font-size: var(--wa-font-size-smaller);
  }

  /* Flip chevron icon when RTL */
  :host(:dir(rtl)) #submenu-indicator {
    transform: scaleX(-1);
  }

  /* Submenu styles */
  #submenu {
    display: flex;
    z-index: 10;
    position: absolute;
    top: 0;
    left: 0;
    flex-direction: column;
    width: max-content;
    margin: 0;
    padding: 0.25em;
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    background-color: var(--wa-color-surface-raised);
    box-shadow: var(--wa-shadow-m);
    color: var(--wa-color-text-normal);
    text-align: start;
    user-select: none;

    /* Override default popover styles */
    &[popover] {
      margin: 0;
      inset: auto;
      padding: 0.25em;
      overflow: visible;
      border-radius: var(--wa-border-radius-m);
    }

    &.show {
      animation: submenu-show var(--show-duration, var(--wa-transition-fast)) ease;
    }

    &.hide {
      animation: submenu-show var(--hide-duration, var(--wa-transition-fast)) ease reverse;
    }

    /* Submenu placement transform origins */
    &[data-placement^='top'] {
      transform-origin: bottom;
    }

    &[data-placement^='bottom'] {
      transform-origin: top;
    }

    &[data-placement^='left'] {
      transform-origin: right;
    }

    &[data-placement^='right'] {
      transform-origin: left;
    }

    &[data-placement='left-start'] {
      transform-origin: right top;
    }

    &[data-placement='left-end'] {
      transform-origin: right bottom;
    }

    &[data-placement='right-start'] {
      transform-origin: left top;
    }

    &[data-placement='right-end'] {
      transform-origin: left bottom;
    }

    /* Safe triangle styling */
    &::before {
      display: none;
      z-index: 9;
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background-color: transparent;
      content: '';
      clip-path: polygon(
        var(--safe-triangle-cursor-x, 0) var(--safe-triangle-cursor-y, 0),
        var(--safe-triangle-submenu-start-x, 0) var(--safe-triangle-submenu-start-y, 0),
        var(--safe-triangle-submenu-end-x, 0) var(--safe-triangle-submenu-end-y, 0)
      );
      pointer-events: auto; /* Enable mouse events on the triangle */
    }

    &[data-visible]::before {
      display: block;
    }
  }

  ::slotted(wa-dropdown-item) {
    font-size: inherit;
  }

  ::slotted(wa-divider) {
    --spacing: 0.25em;
  }

  @keyframes submenu-show {
    from {
      scale: 0.9;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
`})))()}var H;function U(){return(U=e((()=>{V(),S(),re(),p(),l(),s(),d(),te(),H=class extends h{constructor(){super(...arguments),this.hasSlotController=new ie(this,`[default]`,`start`,`end`),this.active=!1,this.variant=`default`,this.size=`m`,this.checkboxAdjacent=!1,this.submenuAdjacent=!1,this.type=`normal`,this.checked=!1,this.disabled=!1,this.submenuOpen=!1,this.hasSubmenu=!1,this.handleSlotChange=()=>{this.hasSubmenu=this.hasSlotController.test(`submenu`),this.updateHasSubmenuState(),this.hasSubmenu?(this.setAttribute(`aria-haspopup`,`menu`),this.setAttribute(`aria-expanded`,this.submenuOpen?`true`:`false`)):(this.removeAttribute(`aria-haspopup`),this.removeAttribute(`aria-expanded`))},this.handleHostClick=e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())},this.handleClick=e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())},this.handlePointerEnter=e=>{e.pointerType===`mouse`&&this.hasSubmenu&&!this.disabled&&(this.notifyParentOfOpening(),this.submenuOpen=!0)}}handleSizeChange(){x(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener?.(`click`,this.handleHostClick),this.addEventListener?.(`pointerenter`,this.handlePointerEnter),this.shadowRoot?.addEventListener?.(`click`,this.handleClick,{capture:!0}),this.shadowRoot?.addEventListener?.(`slotchange`,this.handleSlotChange)}disconnectedCallback(){super.disconnectedCallback(),this.closeSubmenu(),this.removeEventListener?.(`click`,this.handleHostClick),this.removeEventListener?.(`pointerenter`,this.handlePointerEnter),this.shadowRoot?.removeEventListener?.(`click`,this.handleClick,{capture:!0}),this.shadowRoot?.removeEventListener?.(`slotchange`,this.handleSlotChange)}firstUpdated(e){super.firstUpdated(e),this.setAttribute(`tabindex`,`-1`),this.hasSubmenu=this.hasSlotController.test(`submenu`),this.updateHasSubmenuState()}updated(e){e.has(`active`)&&(this.setAttribute(`tabindex`,this.active?`0`:`-1`),this.customStates.set(`active`,this.active)),e.has(`checked`)&&(this.type===`checkbox`?this.setAttribute(`aria-checked`,this.checked?`true`:`false`):this.removeAttribute(`aria-checked`),this.customStates.set(`checked`,this.checked)),e.has(`disabled`)&&(this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`),this.customStates.set(`disabled`,this.disabled)),e.has(`type`)&&(this.type===`checkbox`?(this.setAttribute(`role`,`menuitemcheckbox`),this.setAttribute(`aria-checked`,this.checked?`true`:`false`)):(this.setAttribute(`role`,`menuitem`),this.removeAttribute(`aria-checked`))),(e.has(`href`)||e.has(`hasSubmenu`))&&this.customStates.set(`link`,this.isLink()),e.has(`submenuOpen`)&&(this.customStates.set(`submenu-open`,this.submenuOpen),this.submenuOpen?this.openSubmenu():this.closeSubmenu())}updateHasSubmenuState(){this.customStates.set(`has-submenu`,this.hasSubmenu)}async openSubmenu(){let e=this.submenuElement;this.hasSubmenu&&e&&this.isConnected&&(this.notifyParentOfOpening(),e.classList.remove(`hide`),e.showPopover?.(),e.hidden=!1,e.setAttribute(`data-visible`,``),this.submenuOpen=!0,this.setAttribute(`aria-expanded`,`true`),await w(e,`show`),this.submenuOpen&&setTimeout(()=>{if(this.closest(`wa-dropdown-item:not([submenuopen])`)||this.hasFocusInSubmenu())return;let e=this.getSubmenuItems();e.length>0&&(e.forEach((e,t)=>e.active=t===0),e[0].focus({preventScroll:!0}))},0))}notifyParentOfOpening(){let e=new CustomEvent(`submenu-opening`,{bubbles:!0,composed:!0,detail:{item:this}});this.dispatchEvent(e);let t=this.parentElement;t&&[...t.children].filter(e=>e!==this&&e.localName===`wa-dropdown-item`&&e.getAttribute(`slot`)===this.getAttribute(`slot`)&&e.submenuOpen).forEach(e=>{e.submenuOpen=!1})}async closeSubmenu(){let e=this.submenuElement;this.hasSubmenu&&e&&(this.submenuOpen=!1,this.setAttribute(`aria-expanded`,`false`),this.hasFocusInSubmenu()&&this.focus({preventScroll:!0}),e.hidden||(await w(e,`hide`),this.submenuOpen||(e.hidden=!0,e.removeAttribute(`data-visible`),e.isConnected&&e.hidePopover?.())))}hasFocusInSubmenu(){return this.getSubmenuItems().some(e=>e.contains(e.getRootNode().activeElement))}isLink(){return!!this.href&&!this.hasSubmenu}navigate(e){let t=this.linkElement;if(!this.isLink()||this.disabled||!t)return;let n=!1,r=()=>{n||(n=!0,e?.type&&window.removeEventListener(e.type,i),e instanceof MouseEvent&&e.defaultPrevented||t.dispatchEvent(new MouseEvent(`click`,{bubbles:!1,cancelable:!0,composed:!1,altKey:e?.altKey??!1,ctrlKey:e?.ctrlKey??!1,metaKey:e?.metaKey??!1,shiftKey:e?.shiftKey??!1})))},i=t=>{t===e&&r()};!e||!e.bubbles||e.eventPhase===Event.NONE?r():(window.addEventListener(e.type,i),setTimeout(r))}getSubmenuItems(){return((this.submenuElement?.querySelector(`slot[name="submenu"]`))?.assignedElements({flatten:!0})??[]).filter(e=>e.localName===`wa-dropdown-item`&&!e.disabled)}render(){return a`
      ${this.href?a`
            <a
              id="link"
              href=${this.href}
              target=${y(this.target)}
              rel=${y(this.rel)}
              download=${y(this.download)}
              tabindex="-1"
              aria-hidden="true"
            ></a>
          `:``}
      ${this.type===`checkbox`?a`
            <wa-icon
              id="check"
              part="checkmark"
              exportparts="svg:checkmark__svg"
              library="system"
              name="check"
            ></wa-icon>
          `:``}

      <span id="icon" part="icon">
        <slot name="icon"></slot>
      </span>

      <span id="label" part="label">
        <slot></slot>
      </span>

      <span id="details" part="details">
        <slot name="details"></slot>
      </span>

      ${this.hasSubmenu?a`
            <wa-icon
              id="submenu-indicator"
              part="submenu-icon"
              exportparts="svg:submenu-icon__svg"
              library="system"
              name="chevron-right"
            ></wa-icon>
          `:``}
      ${this.hasSubmenu?a`
            <div
              id="submenu"
              part="submenu"
              popover="manual"
              role="menu"
              tabindex="-1"
              aria-orientation="vertical"
              hidden
            >
              <slot name="submenu"></slot>
            </div>
          `:a`<slot name="submenu" hidden></slot>`}
    `}},H.css=B,u([m(`#submenu`)],H.prototype,`submenuElement`,2),u([m(`#link`)],H.prototype,`linkElement`,2),u([c({type:Boolean})],H.prototype,`active`,2),u([c({reflect:!0})],H.prototype,`variant`,2),u([c({reflect:!0})],H.prototype,`size`,2),u([v(`size`)],H.prototype,`handleSizeChange`,1),u([c({attribute:`checkbox-adjacent`,type:Boolean,reflect:!0})],H.prototype,`checkboxAdjacent`,2),u([c({attribute:`submenu-adjacent`,type:Boolean,reflect:!0})],H.prototype,`submenuAdjacent`,2),u([c()],H.prototype,`value`,2),u([c({reflect:!0})],H.prototype,`type`,2),u([c({type:Boolean})],H.prototype,`checked`,2),u([c({type:Boolean,reflect:!0})],H.prototype,`disabled`,2),u([c({type:Boolean,reflect:!0})],H.prototype,`submenuOpen`,2),u([c({reflect:!0})],H.prototype,`href`,2),u([c()],H.prototype,`target`,2),u([c()],H.prototype,`rel`,2),u([c()],H.prototype,`download`,2),u([ee()],H.prototype,`hasSubmenu`,2),H=u([f(`wa-dropdown-item`)],H)})))()}function W(){return(W=e((()=>{z(),U(),V(),I(),me(),pe(),C(),_(),g(),n(),i(),p()})))()}function G(){return(G=e((()=>{U(),V(),_(),g(),p()})))()}function Ce(e,t){return J.includes((t??``).toLowerCase())?e??``:[...new Set([...(e??``).split(/\s+/).filter(Boolean),...q])].join(` `)}var K,q,J,Y;function X(){return(X=e((()=>{G(),s(),r(),K=H,q=[`noopener`,`noreferrer`],J=[``,`_self`,`_parent`,`_top`],Y=class extends K{static properties={value:{reflect:!0},variant:{reflect:!0},type:{reflect:!0},checked:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},href:{reflect:!0},target:{reflect:!0},rel:{reflect:!0}};static css=o`
		${H.css}

		:host {
			box-sizing: border-box;
			min-block-size: var(--wa-form-control-height);
			border-radius: var(--ads-menu-item-radius);
			overflow-wrap: anywhere;
		}

		:host([hidden]) {
			display: none;
		}

		:host(:state(disabled)),
		:host([disabled]),
		:host([disabled]) #details {
			opacity: 1;
			color: var(--ads-disabled-content);
		}

		/* Aussi précis que le survol d'une action dangereuse dans Web Awesome, pour l'emporter */
		:host([disabled][variant="danger"]:hover) {
			background-color: transparent;
			color: var(--ads-disabled-content);
		}

		@media (forced-colors: active) {
			:host([disabled]),
			:host([disabled][variant="danger"]:hover),
			:host([disabled]) #details {
				color: GrayText;
			}
		}

		#details {
			flex: 0 1 auto;
		}

		#submenu[popover] {
			box-sizing: border-box;
			min-width: min(var(--ads-menu-min-width), 100vw - 2 * var(--wa-space-m));
			max-width: calc(100vw - 2 * var(--wa-space-m));
			max-height: calc(100dvh - 2 * var(--wa-space-m));
			overflow: auto;
			box-shadow: var(--ads-shadow-menu);
		}

		::slotted(ads-menu-item) {
			font-size: inherit;
		}
	`;constructor(){super(),this.variant=`neutral`,b(this)}connectedCallback(){super.connectedCallback(),this.shadowRoot?.addEventListener(`wa-load`,this.stopInnerEvent),this.shadowRoot?.addEventListener(`wa-error`,this.stopInnerEvent)}get localName(){return`wa-dropdown-item`}handleSizeChange(){}getSubmenuItems(){return super.getSubmenuItems().filter(e=>!e.hidden)}updated(e){super.updated(e);let t=this.shadowRoot?.querySelector(`#label`);this.submenuElement&&t&&(this.submenuElement.ariaLabelledByElements=[t]),this.linkElement&&(this.linkElement.rel=Ce(this.rel??``,this.target??``))}stopInnerEvent=e=>{e.stopPropagation()}},customElements.define(`ads-menu-item`,Y)})))()}var Z,Q;function $(){return($=e((()=>{W(),s(),X(),Z=R,Q=class extends Z{static properties={open:{type:Boolean,reflect:!0},placement:{reflect:!0},size:{reflect:!0}};static css=[R.css,o`
			#menu {
				box-sizing: border-box;
				min-width: min(var(--ads-menu-min-width), var(--auto-size-available-width, 100vw));
				font-family: var(--wa-font-family-body);
				font-weight: var(--wa-font-weight-body);
				box-shadow: var(--ads-shadow-menu);
			}
		`];lastSelected=null;isHideCancelled=!1;constructor(){super(),this.size=`medium`,this.addEventListener(`wa-show`,this.handleShow),this.addEventListener(`wa-after-show`,this.handleAfterShow),this.addEventListener(`wa-hide`,this.handleHide),this.addEventListener(`wa-after-hide`,this.handleAfterHide),this.addEventListener(`wa-select`,this.handleSelect),this.addEventListener(`wa-reposition`,this.stopOwnEvent),this.addEventListener(`submenu-opening`,this.stopSubmenuEvent),b(this)}willUpdate(e){super.willUpdate(e),e.has(`open`)&&this.open&&!this.hasItem&&(this.open=!1)}get hasItem(){return Array.from(this.children).flatMap(e=>e instanceof HTMLSlotElement?e.assignedElements({flatten:!0}):[e]).some(e=>e instanceof Y&&!e.hidden)}getItems(e){return super.getItems(e).filter(e=>!e.hidden)}getSubmenuItems(e,t){return super.getSubmenuItems(e,t).filter(e=>!e.hidden)}async handleMenuSlotChange(){this.hasItem||(this.open=!1),await super.handleMenuSlotChange()}handleSizeChange(){}handleMenuClick(e){let t=e.target.closest(`ads-menu-item`);t&&!t.disabled&&(t.hasSubmenu?t.submenuOpen=!0:this.makeSelection(t,e))}async syncAriaAttributes(){let e=this.getTrigger();if(!e)return;await Se(e);let t=j(e);t.setAttribute(`aria-haspopup`,`menu`),t.setAttribute(`aria-expanded`,String(this.open)),this.menu.ariaLabelledByElements=[e]}get hasFocusInside(){return A().includes(this.menu)}stopSubmenuEvent=e=>{e.stopImmediatePropagation()};stopOwnEvent=e=>{let t=e.target===this;return t&&e.stopImmediatePropagation(),t};handleShow=e=>{this.stopOwnEvent(e)&&(this.isHideCancelled||this.dispatchEvent(new CustomEvent(`ads-show`)),this.isHideCancelled=!1)};handleAfterShow=e=>{this.stopOwnEvent(e)&&this.dispatchEvent(new CustomEvent(`ads-after-show`))};handleHide=e=>{if(!this.stopOwnEvent(e))return;let t=this.lastSelected;this.lastSelected=null,this.isHideCancelled=!this.dispatchEvent(new CustomEvent(`ads-hide`,{cancelable:!0})),this.isHideCancelled?(e.preventDefault(),t?.focus({preventScroll:!0})):this.originalTrigger=null};handleAfterHide=e=>{this.stopOwnEvent(e)&&(this.hasFocusInside&&this.getTrigger()?.focus({preventScroll:!0}),this.dispatchEvent(new CustomEvent(`ads-after-hide`)))};handleSelect=e=>{this.stopOwnEvent(e)&&(this.lastSelected=e.detail.item,this.dispatchEvent(new CustomEvent(`ads-select`,{detail:{item:this.lastSelected}})))}},customElements.define(`ads-menu`,Q)})))()}export{$ as t};