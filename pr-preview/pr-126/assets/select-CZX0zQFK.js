import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-ByAEp_gC.js";import{a as i,c as a,h as o,i as s,l as c,o as ee,t as l}from"./lit-C-yi4tJF.js";import{a as u,c as d,f,i as p,m,p as h,r as g,t as _,u as v}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as y,t as te}from"./chunk.QZIJJDLY-DPqT2etc.js";import{a as b,i as ne,n as x,o as S,r as re,t as C}from"./chunk.G5ZZIGWB-B_Kn2BdU.js";import{a as ie,i as ae,n as oe,o as se,r as ce,t as le}from"./button-BhbIFYWU.js";import{i as w,o as T,t as E}from"./chunk.GLCHG5AS-CyKO2uCg.js";import{a as ue,i as de,n as D,o as fe,s as pe,t as me}from"./class-map-BKyJsXrQ.js";import{n as he,t as ge}from"./chunk.F5GCMWEA-e0EznY8Z.js";import{n as _e,t as ve}from"./chunk.GWSUX3V5-vJHu_zbp.js";import{n as O,t as ye}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as be,t as xe}from"./live-C5txgPEe.js";import{a as Se,i as Ce,n as we,r as Te,t as Ee}from"./form-field-CzuvRuZE.js";import{n as k}from"./default-options-C6gECsDl.js";import{a as De,c as Oe,i as ke,n as Ae,o as je,r as Me,s as Ne,t as Pe,u as Fe}from"./chunk.PX3HMKF7-CSh_PuXj.js";import{i as A,n as Ie,o as Le,r as Re,s as ze,t as Be}from"./chunk.3H2FQERJ-DbmkXD2Z.js";import{n as Ve,t as He}from"./chunk.JTOY5KP3-BOiEcCHK.js";import{t as Ue}from"./spinner-DMgTVDYr.js";import{n as We,t as Ge}from"./required-choice-CG7NaWsb.js";var j;function M(){return(M=e((()=>{l(),j=o`
  :host {
    --tag-max-size: 10ch;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
  }

  /* Add ellipses to multi select options */
  :host wa-tag::part(content) {
    display: initial;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: var(--tag-max-size);
  }

  :host .disabled [part~='combobox'] {
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  :host .enabled:is(.open, :focus-within) [part~='combobox'] {
    outline-color: var(--wa-color-focus);
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;

    /* Pass through from select to the popup */
    --show-duration: inherit;
    --hide-duration: inherit;

    &::part(popup) {
      z-index: 900;
    }

    &[data-current-placement^='top']::part(popup) {
      transform-origin: bottom;
    }

    &[data-current-placement^='bottom']::part(popup) {
      transform-origin: top;
    }
  }

  /* Combobox */
  .combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    align-items: center;
    justify-content: start;

    min-height: var(--wa-form-control-height);

    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    color: var(--wa-form-control-value-color);
    cursor: pointer;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    overflow: hidden;
    padding: 0 var(--wa-form-control-padding-inline);
    position: relative;
    vertical-align: middle;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Pills */
    :host([pill]) & {
      border-radius: var(--wa-border-radius-pill);
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .combobox {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  .display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    line-height: var(--wa-form-control-value-line-height);
    color: var(--wa-form-control-value-color);
    /* The input is readonly, so Chrome would otherwise draw a text caret while it has focus. */
    caret-color: transparent;
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
    }
  }

  /*
   * Tags can be any content, so check for a non-empty container rather than wa-tag. has-selection forces a restyle
   * when the selection changes, since WebKit doesn't re-evaluate :has(:not(:empty)) when tags are cleared.
   */
  .select.multiple.has-selection {
    --_padding-with-tags: calc(var(--wa-form-control-height) * 0.1 - var(--wa-form-control-border-width));

    & .combobox:has(.tags:not(:empty)) {
      padding-block: var(--_padding-with-tags);
      padding-inline-start: var(--_padding-with-tags);
    }
  }

  /* Visually hide the display input when multiple is enabled */
  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .value-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    padding: 0;
    margin: 0;
  }

  .tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25em;

    /* Nested inside the box, so a step down from the box's radius */
    & wa-tag:not([pill]) {
      border-radius: var(--wa-border-radius-s);
    }

    .disabled & {
      cursor: not-allowed !important;
    }
  }

  /* Start and End */

  .start,
  .end {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .start::slotted(*) {
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - var(--_padding-with-tags));
  }

  /* Clear button */
  [part~='clear-button'] {
    flex: 0 0 auto;
    display: inline-flex;
    align-self: stretch;
    align-items: center;
    justify-content: center;
    inline-size: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    background: none;
    padding: 0;
    transition: color var(--wa-transition-normal);
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half that growth on each side. Keeps the glyph
       on the same trailing axis as the segmented-field pickers' clear buttons. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &:focus {
      outline: none;
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }
  }

  /* Expand icon */
  .expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
    transition: rotate var(--wa-transition-slow) var(--wa-transition-easing);
    rotate: 0deg;
    margin-inline-start: var(--wa-form-control-padding-inline);

    .open & {
      rotate: -180deg;
    }
  }

  /* Listbox */
  .listbox {
    display: block;
    position: relative;
    font: inherit;
    box-shadow: var(--wa-shadow-m);
    background: var(--wa-color-surface-raised);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    padding: 0.25em;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);

    &::slotted(wa-divider) {
      --spacing: 0.5em;
    }
  }

  /* Space options with half the listbox's padding */
  .listbox slot:not([name]) {
    display: flex;
    flex-direction: column;
    gap: 0.125em;
  }

  slot:not([name])::slotted(small) {
    display: block;
    font-size: var(--wa-font-size-smaller);
    font-weight: var(--wa-font-weight-semibold);
    color: var(--wa-color-text-quiet);
    padding-block: 0.5em;
    padding-inline: 2.25em;
  }
`})))()}function Ke(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function N(e,t,n=`vertical`,r=`smooth`){let i=Ke(e,t),a=i.top+t.scrollTop,o=i.left+t.scrollLeft,s=t.scrollLeft,c=t.scrollLeft+t.offsetWidth,ee=t.scrollTop,l=t.scrollTop+t.offsetHeight;(n===`horizontal`||n===`both`)&&(o<s?t.scrollTo({left:o,behavior:r}):o+e.clientWidth>c&&t.scrollTo({left:o-t.offsetWidth+e.clientWidth,behavior:r})),(n===`vertical`||n===`both`)&&(a<ee?t.scrollTo({top:a,behavior:r}):a+e.clientHeight>l&&t.scrollTo({top:a-t.offsetHeight+e.clientHeight,behavior:r}))}function P(){return(P=e((()=>{})))()}var F,I;function L(){return(L=e((()=>{c(),fe(),F=class extends ue{constructor(e){if(super(e),this.it=s,e.type!==pe.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===s||e==null)return this._t=void 0,this.it=e;if(e===ee)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}},F.directiveName=`unsafeHTML`,F.resultType=1,I=de(F)})))()}function R(){return(R=e((()=>{L()})))()}var z;function qe(){return(qe=e((()=>{M(),P(),Oe(),je(),ke(),Ae(),Ve(),Be(),_e(),O(),y(),b(),ne(),C(),n(),m(),l(),p(),me(),R(),z=class extends te{constructor(){super(...arguments),this.assumeInteractionOn=[`blur`,`input`],this.cachedOptions=null,this.hasSlotController=new re(this,`hint`,`label`),this.localize=new t(this),this.selectionOrder=new Map,this.typeToSelectString=``,this.slotChangePending=!1,this.openTransition={open:!1},this.displayLabel=``,this.selectedOptions=[],this.name=``,this._defaultValue=null,this.size=`m`,this.placeholder=``,this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance=`outlined`,this.pill=!1,this.label=``,this.placement=`bottom`,this.hint=``,this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>a`
        <wa-tag
          part="tag"
          exportparts="
            content:tag__content,
            remove-button:tag__remove-button,
            remove-button__base:tag__remove-button__base,
            remove-button__button:tag__remove-button__button
          "
          ?pill=${this.pill}
          size=${this.size}
          with-remove
          data-value=${e.value}
          @wa-remove=${t=>this.handleTagRemove(t,e)}
        >
          ${e.label}
        </wa-tag>
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,n=t.closest(`[part~="clear-button"]`)!==null,r=t.closest(`wa-button`)!==null;if(!this.disabled&&!(n||r)){if(e.key===`Escape`&&this.open&&Ie(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key===`Enter`||e.key===` `&&this.typeToSelectString===``){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}else{if([`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key)){let t=this.getAllOptions(),n=t.indexOf(this.currentOption),r=Math.max(0,n);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key===`ArrowDown`?(r=n+1,r>t.length-1&&(r=0)):e.key===`ArrowUp`?(r=n-1,r<0&&(r=t.length-1)):e.key===`Home`?r=0:e.key===`End`&&(r=t.length-1),this.setCurrentOption(t[r])}if(e.key?.length===1||e.key===`Backspace`){let t=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key===`Backspace`)return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString=``,1e3),e.key===`Backspace`?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let e of t)if(e.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(e);break}}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[ve({validationElement:Object.assign(document.createElement(`select`),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((e,n)=>e===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute(`multiple`))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let n=this._value;this._value=e??null,this.rawValuesEqual(n,this._value)||(this.valueHasChanged=!0,this.requestUpdate(`value`,t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(e=>!e.disabled).map(e=>e.value));let t=e;return e!=null&&(t=e.filter(e=>this.optionValues.has(e)),t=this.multiple?t:t[0],t??=null),t}handleSizeChange(){S(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.openTransition.controller?.abort(),this.openTransition={open:!1},this.popup?.popup?.classList.remove(`show`,`hide`),this.listbox&&(this.listbox.hidden=!0),this.popup&&(this.popup.active=!1),A(this),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(e=>e.hasAttribute(`selected`)||e.defaultSelected);if(e.length>0){let t=e.map(e=>e.value);this._defaultValue=this.multiple?t:t[0]}this.hasAttribute(`value`)&&(this._defaultValue=this.getAttribute(`value`)||null)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let t=e.composedPath().some(e=>e instanceof Element&&e.tagName.toLowerCase()===`wa-button`);this.disabled||t||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel=``,this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new He),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let t=e.target.closest(`wa-option`);t&&!t.disabled&&!this.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(t):this.setSelectedOptions(t),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate(`value`),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get(`wa-option`)||customElements.whenDefined(`wa-option`).then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let n=e.filter(e=>t.includes(e.value));this.setSelectedOptions(n)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let n=t;if(!n){let t=e.target.closest(`wa-tag[data-value]`);if(t){let e=t.dataset.value;n=this.selectedOptions.find(t=>t.value===e)}}n&&(this.toggleOptionSelection(n,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll(`wa-option`)],this.cachedOptions):[]}getFirstOption(){return this.querySelector(`wa-option`)}setCurrentOption(e){this.getAllOptions().forEach(e=>{e.current=!1,e.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&N(e,this.listbox,`vertical`,`auto`))}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(e=>{n.includes(e)||(e.selected=!1)}),n.length&&n.forEach(e=>e.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){e.selected=t===!0||t===!1?t:!e.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(e=>{if(!this.hasInteracted&&!this.valueHasChanged){let t=this.defaultValue,n=Array.isArray(t)?t:[t];return e.hasAttribute(`selected`)||e.defaultSelected||e.selected||n?.includes(e.value)}return e.selected}),t=new Set(e.map(e=>e.value));for(let e of this.selectionOrder.keys())t.has(e)||this.selectionOrder.delete(e);let n=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let t of e)this.selectionOrder.has(t.value)||this.selectionOrder.set(t.value,n++);this.selectedOptions=e.sort((e,t)=>(this.selectionOrder.get(e.value)??0)-(this.selectionOrder.get(t.value)??0));let r=new Set(this.selectedOptions.map(e=>e.value));if(r.size>0||this._value){let e=this._value;if(this._value==null){let e=this.defaultValue??[];this._value=Array.isArray(e)?e:[e]}this._value=this._value?.filter(e=>!this.optionValues?.has(e))??null,this._value?.unshift(...r),this.requestUpdate(`value`,e)}if(this.multiple)this.displayLabel=this.placeholder&&!this.value?.length?``:this.localize.term(`numOptionsSelected`,this.selectedOptions.length);else{let e=this.selectedOptions[0];this.displayLabel=e?.label??``}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return n?typeof n==`string`?I(n):n:null}return t===this.maxOptionsVisible?a`
          <wa-tag
            part="tag"
            exportparts="
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base,
              remove-button__button:tag__remove-button__button
            "
            ?pill=${this.pill}
            size=${this.size}
            >+${this.selectedOptions.length-t}</wa-tag
          >
        `:null})}updated(e){super.updated(e),(e.has(`value`)||e.has(`displayLabel`))&&this.customStates.set(`blank`,!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1,this.handleOpenChange())}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],n=e.filter(e=>t.includes(e.value));this.setSelectedOptions(n),this.updateValidity()}async handleOpenChange(){this.disabled&&this.open&&(this.open=!1);let e=this.open&&!this.disabled;if(!this.isConnected||this.openTransition.open===e)return this.openAnimation;e&&this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=e?new Ne:new De(void 0,{cancelable:!this.disabled});if(this.dispatchEvent(t),t.defaultPrevented)return this.open=this.openTransition.open,this.openAnimation;if(!this.isConnected||(this.open&&!this.disabled)!==e)return this.openAnimation;this.disabled&&(this.open=!1),this.openTransition.controller?.abort();let n=new AbortController;this.openTransition={open:e,controller:n};let{signal:r}=n,i=()=>!r.aborted&&this.isConnected&&this.open===e;if(e){document.addEventListener(`focusin`,this.handleDocumentFocusIn,{signal:r}),document.addEventListener(`keydown`,this.handleDocumentKeyDown,{signal:r}),document.addEventListener(`mousedown`,this.handleDocumentMouseDown,{signal:r}),Re(this);let e=this.getRootNode();e!==document&&e.addEventListener(`focusin`,this.handleDocumentFocusIn,{signal:r}),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{i()&&this.setCurrentOption(this.currentOption)})}else A(this);this.popup.popup.classList.remove(`show`,`hide`);let a=this.openAnimation;return this.openAnimation=(async()=>{await a,i()&&(await Fe(this.popup.popup,e?`show`:`hide`),i()&&(e&&this.currentOption&&N(this.currentOption,this.listbox,`vertical`,`auto`),e||(this.listbox.hidden=!0,this.popup.active=!1),this.dispatchEvent(e?new Pe:new Me)))})(),this.openAnimation}async show(){if(this.disabled)this.open=!1;else if(this.isConnected)return this.open=!0,await this.updateComplete,this.handleOpenChange()}async hide(){if(this.open=!1,this.isConnected)return await this.updateComplete,this.openAnimation}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test(`label`,`withLabel`),t=this.hasSlotController.test(`hint`,`withHint`),n=this.label?!0:!!e,r=this.hint?!0:!!t,i=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return a`
      <div
        part="form-control"
        class=${D({"form-control":!0,"form-control-has-label":n})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${D({label:!0,"has-label":n})}
          aria-hidden=${n?`false`:`true`}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${D({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
              @click=${this.handleComboboxClick}
            >
              <slot part="start" name="start" class="start"></slot>

              <input
                part="display-input"
                class="display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                ?required=${this.required}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-invalid=${!this.validity.valid}
                aria-controls="listbox"
                aria-expanded=${this.open?`true`:`false`}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?`true`:`false`}
                aria-describedby="hint"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
              />

              <!-- Tags need to wait for first hydration before populating otherwise it will create a hydration mismatch. -->
              ${this.multiple&&this.hasUpdated?a`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:``}

              <input
                class="value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(`, `):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
              />

              ${i?a`
                    <button
                      part="clear-button"
                      type="button"
                      aria-label=${this.localize.term(`clearEntry`)}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                      </slot>
                    </button>
                  `:``}

              <slot name="end" part="end" class="end"></slot>

              <slot name="expand-icon" part="expand-icon" class="expand-icon">
                <wa-icon library="system" name="chevron-down" variant="solid"></wa-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?`true`:`false`}
              aria-multiselectable=${this.multiple?`true`:`false`}
              aria-labelledby="label"
              part="listbox"
              class="listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
            >
              <slot @slotchange=${this.handleDefaultSlotChange}></slot>
            </div>
          </wa-popup>
        </div>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${D({"has-slotted":r})}
          aria-hidden=${r?`false`:`true`}
          >${this.hint}</slot
        >
      </div>
    `}},z.css=[j,ye,x],h([u(`.select`)],z.prototype,`popup`,2),h([u(`.combobox`)],z.prototype,`combobox`,2),h([u(`.display-input`)],z.prototype,`displayInput`,2),h([u(`.value-input`)],z.prototype,`valueInput`,2),h([u(`.listbox`)],z.prototype,`listbox`,2),h([d()],z.prototype,`displayLabel`,2),h([d()],z.prototype,`currentOption`,2),h([d()],z.prototype,`selectedOptions`,2),h([v({reflect:!0})],z.prototype,`name`,2),h([v({attribute:!1})],z.prototype,`defaultValue`,1),h([v({attribute:`value`,reflect:!1})],z.prototype,`value`,1),h([v({reflect:!0})],z.prototype,`size`,2),h([T(`size`)],z.prototype,`handleSizeChange`,1),h([v()],z.prototype,`placeholder`,2),h([v({type:Boolean,reflect:!0})],z.prototype,`multiple`,2),h([v({attribute:`max-options-visible`,type:Number})],z.prototype,`maxOptionsVisible`,2),h([v({type:Boolean})],z.prototype,`disabled`,2),h([v({attribute:`with-clear`,type:Boolean})],z.prototype,`withClear`,2),h([v({type:Boolean,reflect:!0})],z.prototype,`open`,2),h([v({reflect:!0})],z.prototype,`appearance`,2),h([v({type:Boolean,reflect:!0})],z.prototype,`pill`,2),h([v()],z.prototype,`label`,2),h([v({reflect:!0})],z.prototype,`placement`,2),h([v({attribute:`hint`})],z.prototype,`hint`,2),h([v({attribute:`with-label`,type:Boolean})],z.prototype,`withLabel`,2),h([v({attribute:`with-hint`,type:Boolean})],z.prototype,`withHint`,2),h([v({type:Boolean,reflect:!0})],z.prototype,`required`,2),h([v({attribute:!1})],z.prototype,`getTag`,2),h([T(`disabled`,{waitUntilFirstUpdate:!0})],z.prototype,`handleDisabledChange`,1),h([T(`value`,{waitUntilFirstUpdate:!0})],z.prototype,`handleValueChange`,1),h([T(`open`,{waitUntilFirstUpdate:!0})],z.prototype,`handleOpenChange`,1),z=h([f(`wa-select`)],z),z.disableWarning?.(`change-in-update`)})))()}var B;function V(){return(V=e((()=>{B=class extends Event{constructor(){super(`wa-remove`,{bubbles:!0,cancelable:!1,composed:!0})}}})))()}var H;function U(){return(U=e((()=>{l(),H=o`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(button) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(button) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(button) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`})))()}var W;function G(){return(G=e((()=>{V(),U(),b(),C(),ie(),n(),g(),m(),l(),p(),W=class extends _{constructor(){super(...arguments),this.localize=new t(this),this.variant=`neutral`,this.appearance=`filled-outlined`,this.size=`m`,this.pill=!1,this.withRemove=!1}handleSizeChange(){S(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new B)}render(){return a`
      <slot part="content" class="content"></slot>

      ${this.withRemove?a`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base, button:remove-button__button"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term(`remove`)}></wa-icon>
            </wa-button>
          `:``}
    `}},W.css=[H,se,x],h([v({reflect:!0})],W.prototype,`variant`,2),h([v({reflect:!0})],W.prototype,`appearance`,2),h([v({reflect:!0})],W.prototype,`size`,2),h([T(`size`)],W.prototype,`handleSizeChange`,1),h([v({type:Boolean,reflect:!0})],W.prototype,`pill`,2),h([v({attribute:`with-remove`,type:Boolean})],W.prototype,`withRemove`,2),W=h([f(`wa-tag`)],W)})))()}var K;function q(){return(q=e((()=>{l(),K=o`
  :host {
    --current-text-color: var(--wa-color-brand-on-loud);

    display: block;
    color: var(--wa-color-text-normal);
    -webkit-user-select: none;
    user-select: none;

    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    padding: 0.5em 1em 0.5em 0.25em;
    border-radius: var(--wa-border-radius-s);
    line-height: var(--wa-line-height-condensed);
    transition: var(--wa-transition-fast) background-color var(--wa-transition-easing);
    cursor: pointer;
  }

  :host(:focus) {
    outline: none;
  }

  @media (hover: hover) {
    :host(:not(:state(disabled), :state(current)):is(:state(hover), :hover)) {
      background-color: var(--wa-color-neutral-fill-normal);
      color: var(--wa-color-neutral-on-normal);
    }
  }

  :host(:state(current)),
  :host(:state(disabled):state(current)) {
    background-color: var(--wa-form-control-activated-color);
    color: var(--current-text-color);
    opacity: 1;
  }

  :host(:state(disabled)) {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .label {
    flex: 1 1 auto;
    display: inline-block;
  }

  .check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--wa-font-size-smaller);
    visibility: hidden;
    width: 2em;
  }

  :host(:state(selected)) .check {
    visibility: visible;
  }

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .start::slotted(*) {
    margin-inline-end: 0.5em;
  }

  .end::slotted(*) {
    margin-inline-start: 0.5em;
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`})))()}function J(e,t=0){if(!e||!globalThis.Node)return``;if(typeof e[Symbol.iterator]==`function`)return(Array.isArray(e)?e:[...e]).map(e=>J(e,--t)).join(``);let n=e;if(n.nodeType===Node.TEXT_NODE)return n.textContent??``;if(n.nodeType===Node.ELEMENT_NODE){let e=n;if(e.hasAttribute(`slot`)||e.matches(`style, script`))return``;if(e instanceof HTMLSlotElement){let n=e.assignedNodes({flatten:!0});if(n.length>0)return J(n,--t)}return t>-1?J(e,--t):e.textContent??``}return n.hasChildNodes()?J(n.childNodes,--t):``}var Y;function X(){return(X=e((()=>{q(),n(),g(),m(),l(),p(),Y=class extends _{constructor(){super(...arguments),this.localize=new t(this),this.cachedDefaultLabel=``,this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value=``,this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label=``,this.handleHover=e=>{e.type===`mouseenter`?this.customStates.set(`hover`,!0):e.type===`mouseleave`&&this.customStates.set(`hover`,!1)}}set label(e){let t=this._label;this._label=e||``,this._label!==t&&this.requestUpdate(`label`,t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`option`),this.setAttribute(`aria-selected`,`false`),this.addEventListener(`mouseenter`,this.handleHover),this.addEventListener(`mouseleave`,this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`mouseenter`,this.handleHover),this.removeEventListener(`mouseleave`,this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest(`wa-select, wa-combobox`);e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has(`defaultSelected`)&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if(`closest`in this&&!this.closest(`wa-combobox, wa-select`)?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate(`selected`,e)}}updated(e){e.has(`disabled`)&&(this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`),this.customStates.set(`disabled`,this.disabled)),e.has(`selected`)&&(this.setAttribute(`aria-selected`,this.selected?`true`:`false`),this.customStates.set(`selected`,this.selected)),e.has(`value`)&&(typeof this.value!=`string`&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has(`current`)&&this.customStates.set(`current`,this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated&&await this.updateComplete,this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest(`wa-select, wa-combobox`);e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=J(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate(`label`,e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),s):a`
      ${e?a`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:a`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}},Y.css=K,h([u(`.label`)],Y.prototype,`defaultSlot`,2),h([d()],Y.prototype,`current`,2),h([v({reflect:!0})],Y.prototype,`value`,2),h([v({type:Boolean})],Y.prototype,`disabled`,2),h([v({type:Boolean,attribute:!1})],Y.prototype,`selected`,2),h([v({type:Boolean,attribute:`selected`})],Y.prototype,`defaultSelected`,2),h([v()],Y.prototype,`label`,1),Y=h([f(`wa-option`)],Y)})))()}function Je(){return(Je=e((()=>{qe(),G(),U(),M(),X(),q(),Le(),ze(),O(),ce(),ge(),he(),y(),C(),ie(),ae(),E(),w(),n(),r(),g()})))()}function Ye(){return(Ye=e((()=>{X(),q(),E(),w(),n(),r(),g()})))()}var Xe,Ze;function Z(){return(Z=e((()=>{Ye(),l(),Xe=Y,Ze=class extends Xe{static properties={value:{reflect:!0},disabled:{type:Boolean,reflect:!0}};static css=[Y.css,o`
			:host([hidden]) {
				display: none;
			}

			.label {
				min-inline-size: 0;
				overflow-wrap: anywhere;
			}

			:host(:state(disabled)) {
				color: var(--ads-disabled-content);
				opacity: 1;
			}

			:host(:state(disabled):state(current)) {
				background-color: var(--wa-color-neutral-fill-normal);
				color: var(--wa-color-neutral-on-normal);
			}

			/* Couleurs forcées : le fond de l'option active disparaîtrait */
			@media (forced-colors: active) {
				:host(:state(current)) {
					forced-color-adjust: none;
					background-color: Highlight;
					color: HighlightText;
				}

				:host(:state(disabled):not(:state(current))) {
					color: GrayText;
				}
			}
		`];constructor(){super(),k(this)}updated(e){super.updated(e);let t=this.closest(`ads-select`);e.get(`disabled`)!==void 0&&t?.matches(`:defined`)&&t.handleDefaultSlotChange()}get defaultLabel(){return Array.from(this.childNodes).filter(e=>e instanceof Element?!e.slot:e instanceof Text).map(e=>e.textContent).join(``).replace(/\s+/g,` `).trim()}closest(e){return super.closest(e.replace(`wa-select`,`ads-select`))}},customElements.define(`ads-option`,Ze)})))()}function Qe(e,t){return Q(e).includes(Q(t))}function Q(e){return e.normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase()}var $e;function et(){return(et=e((()=>{l(),$e=o`
	/* Le cadre entoure la recherche, les options et le message ; seules les options défilent */
	.select::part(popup) {
		box-sizing: border-box;
		max-block-size: var(--auto-size-available-height);
		border: var(--wa-border-width-s) var(--wa-border-style) var(--wa-color-surface-border);
		border-radius: var(--wa-border-radius-s);
		background: var(--wa-color-surface-raised);
		box-shadow: var(--wa-shadow-s);
	}

	.select[active]::part(popup) {
		display: flex;
		flex-direction: column;
	}

	.listbox {
		flex: 1 1 auto;
		min-block-size: 0;
		border: none;
		background: none;
		box-shadow: none;
	}

	:host(:state(without-list)) .listbox {
		display: none;
	}

	.search {
		box-sizing: border-box;
		flex: none;
		min-inline-size: 0;
		min-block-size: var(--wa-form-control-height);
		margin: var(--wa-space-2xs);
		padding: 0 var(--wa-form-control-padding-inline);
		border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-s);
		background: var(--wa-form-control-background-color);
		color: var(--wa-form-control-value-color);
		font: inherit;
	}

	.search::placeholder {
		color: var(--wa-form-control-placeholder-color);
		opacity: 1;
	}

	.search:focus-visible {
		outline: var(--wa-focus-ring);
	}

	/* Un seul contour de focus à la fois */
	:host .enabled.open:has(.search:focus) [part~="combobox"] {
		outline-color: transparent;
	}

	.message {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-s);
		margin: 0;
		padding: var(--wa-space-s) var(--wa-space-m);
		color: var(--wa-color-text-quiet);
		overflow-wrap: anywhere;
	}

	@media (prefers-reduced-motion: reduce) {
		.message wa-spinner {
			display: none;
		}
	}

	.status {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	[part~="clear-button"]:focus-visible {
		border-radius: var(--wa-border-radius-s);
		outline: var(--wa-focus-ring);
		outline-offset: calc(-1 * var(--wa-focus-ring-width));
	}

	:host([readonly]) [part~="clear-button"] {
		display: none;
	}

	:host([readonly]) .combobox {
		cursor: default;
	}

	:host(:disabled) :is(.start, .end, .expand-icon) {
		color: inherit;
	}

	:host(:disabled) wa-tag::part(content) {
		color: var(--ads-disabled-content);
	}

	.tags {
		min-inline-size: 0;
	}

	.tags wa-tag {
		min-inline-size: 0;
		max-inline-size: 100%;
	}

	.tag-label {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	:host wa-tag::part(content) {
		display: flex;
		align-items: center;
		max-inline-size: 100%;
		min-inline-size: 0;
	}

	wa-tag button {
		flex: none;
		padding: 0;
		border: none;
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
`})))()}function tt(e){e.preventDefault()}function nt(e){e.stopPropagation()}function rt(e){e.preventDefault(),e.stopPropagation()}var it,at;function $(){return($=e((()=>{le(),Je(),Ue(),l(),xe(),we(),Se(),Ge(),Z(),et(),it=Ee(z),at=class extends it{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},multiple:{type:Boolean,reflect:!0},maxOptionsVisible:{type:Number,attribute:`max-options-visible`,reflect:!0},placeholder:{reflect:!0},withClear:{type:Boolean,attribute:`with-clear`,reflect:!0},open:{type:Boolean,reflect:!0},withSearch:{type:Boolean,attribute:`with-search`,reflect:!0},searchLabel:{attribute:`search-label`,reflect:!0},withoutFilter:{type:Boolean,attribute:`without-filter`,reflect:!0},loading:{type:Boolean,reflect:!0},loadError:{attribute:`load-error`,reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0}};static css=[z.css,Ce,Te,$e];static get validators(){return We(super.validators)}isResetting=!1;valueBeforeChoice;isMoving=!1;isFiltered=!1;searchText=``;isAwaitingResults=!1;isPressInSearch=!1;optionsObserver=new MutationObserver(()=>{this.isAwaitingResults=!1,this.replaceRemovedOption(),this.requestUpdate()});constructor(){super(),this.readonly=!1,this.withoutLabel=!1,this.withSearch=!1,this.searchLabel=``,this.withoutFilter=!1,this.loading=!1,this.loadError=``;let e=this.handleDocumentKeyDown;this.handleDocumentKeyDown=t=>{this.isSearchKey(t)||this.choose(()=>{this.moveWith(t,e)})},this.addEventListener(`input`,this.clearSearch),this.addEventListener(`mousedown`,this.notePress,{capture:!0}),this.addEventListener(`focus`,this.keepInnerFocus),this.addEventListener(`blur`,this.keepInnerFocus),this.addEventListener(`focusout`,this.handleOptionBlur),this.addEventListener(`wa-show`,this.renameEvent),this.addEventListener(`wa-after-show`,this.renameEvent),this.addEventListener(`wa-hide`,this.renameEvent),this.addEventListener(`wa-after-hide`,this.renameEvent),this.addEventListener(`wa-reposition`,this.renameEvent),k(this)}get value(){return super.value}set value(e){if(!e?.length)for(let e of this.getAllOptions())e.selected=!1;super.value=e??[]}get describedControl(){return this.displayInput}connectedCallback(){let e=this.open&&!this.hasUpdated;super.connectedCallback(),this.open=e,this.optionsObserver.observe(this,{subtree:!0,childList:!0,characterData:!0})}disconnectedCallback(){super.disconnectedCallback(),this.optionsObserver.disconnect(),this.searchText=``}willUpdate(e){e.has(`readonly`)&&this.readonly&&this.lock(),this.displayLabel=this.choiceText,e.has(`name`)&&this.updateFormValue(this.value),super.willUpdate(e)}firstUpdated(e){super.firstUpdated(e),this.open&&this.popup.updateComplete.then(()=>this.handleOpenChange())}updated(e){super.updated(e),this.displayInput.ariaReadOnly=String(this.readonly);let t=this.shadowRoot?.querySelector(`[part~="clear-button"]`);t&&(t.tabIndex=0),this.filterOptions(),this.renderPanel(),e.get(`loading`)===!0&&(this.isAwaitingResults=!1);let n=this.shadowRoot?.querySelector(`.status`);n&&n.textContent!==this.announcement&&(n.textContent=this.announcement)}filterOptions(){let e=this.withSearch&&!this.withoutFilter&&this.query!==``;if(e||this.isFiltered){this.isFiltered=e;for(let t of this.getAllOptions())t.hidden=e&&!Qe(t.label,this.query)}}renderPanel(){let{message:e}=this;e&&this.leaveOptions(),this.customStates.set(`without-list`,e!==``),i(this.withSearch?this.renderSearch():``,this.popup,{renderBefore:this.listbox}),i(e?this.renderMessage(e):``,this.popup)}get hasChoice(){return!!this.value?.length}lock(){let{activeElement:e}=this.getRootNode();this.open&&this.contains(e)&&this.displayInput.focus({preventScroll:!0}),this.open=!1}get choiceText(){let{length:e}=this.selectedOptions;return this.multiple?e>0?this.localize.term(`numOptionsSelected`,e):``:this.selectedOptions[0]?.label??``}leaveOptions(){let e=this.currentOption?.matches(`:focus`);this.clearCurrentOption(),e&&(this.searchInput??this.displayInput).focus({preventScroll:!0})}get query(){return this.searchText.trim()}get visibleOptions(){return this.getAllOptions().filter(e=>!e.hidden)}get message(){return this.loading?this.localize.term(`loading`):this.loadError?this.loadError:this.visibleOptions.length>0?``:this.localize.adsTerm(this.query?`noResults`:`noOptions`)}get announcement(){if(!this.open)return``;let e=this.query!==``&&!this.isAwaitingResults?this.localize.adsTerm(`numResults`,this.visibleOptions.length):``;return this.message||e}render(){return a`${super.render()}
			<div class="status" role="status" lang=${this.localize.lang()}></div>`}renderSearch(){let e=this.searchLabel||this.localize.adsTerm(`searchOptions`);return a`<input
			class="search"
			type="search"
			autocomplete="off"
			spellcheck="false"
			aria-controls="listbox"
			aria-label=${e}
			placeholder=${e}
			lang=${this.searchLabel?s:this.localize.lang()}
			.value=${be(this.searchText)}
			@focus=${this.clearCurrentOption}
			@input=${this.handleSearch}
			@change=${nt}
		/>`}renderMessage(e){let t=!this.loading&&this.loadError!==``;return a`<div class="message" @mousedown=${tt} lang=${t?s:this.localize.lang()}>
			${this.loading?a`<wa-spinner aria-hidden="true"></wa-spinner>`:``}
			<span>${e}</span>
			${t?this.renderRetry():``}
		</div>`}renderRetry(){return a`<wa-button size="s" appearance="outlined" lang=${this.localize.lang()} @click=${this.handleRetry}
			>${this.localize.adsTerm(`retry`)}</wa-button
		>`}get tags(){let{selectedOptions:e,maxOptionsVisible:t}=this,n=t>0?e.slice(0,t):e,r=n.map(e=>this.renderTag(e)),i=e.length-n.length;return i>0?[...r,a`<wa-tag size=${this.tagSize}>+${i}</wa-tag>`]:r}get tagSize(){return this.size.charAt(0)}renderTag(e){return a`<wa-tag size=${this.tagSize}>
			<span class="tag-label">${e.label}</span>
			${this.disabled||this.readonly?``:a`<button
							type="button"
							tabindex="-1"
							aria-label=${this.localize.adsTerm(`removeOption`,e.label)}
							@mousedown=${rt}
							@click=${t=>{this.handleTagRemove(t,e),this.focus({preventScroll:!0})}}
						>
							<wa-icon library="system" name="xmark" variant="solid"></wa-icon>
						</button>`}
		</wa-tag>`}getAllOptions(){return this.cachedOptions??=Array.from(this.querySelectorAll(`ads-option`)),this.isMoving?this.cachedOptions.filter(e=>!e.hidden):this.cachedOptions}getFirstOption(){return this.querySelector(`ads-option`)}setCurrentOption(e){this.currentOption&&(this.currentOption.current=!1),this.currentOption=void 0;let t=this.withSearch&&!this.isMoving,n=e?.closest(`ads-select`)===this&&this.message===``;super.setCurrentOption(n&&!t?e:void 0),t&&this.searchInput?.focus({preventScroll:!0})}clearCurrentOption=()=>{this.currentOption&&(this.currentOption.current=!1),this.currentOption=void 0};selectionChanged(){super.selectionChanged(),this.selectedOptions=this.selectedOptions.filter(e=>!e.disabled),this.requestUpdate()}replaceRemovedOption(){if(!this.open||!this.currentOption||this.contains(this.currentOption))return;this.cachedOptions=null;let e=this.selectedOptions.find(e=>this.contains(e))??this.getFirstOption();e||this.displayInput.focus({preventScroll:!0}),this.setCurrentOption(e)}choose(e){this.valueBeforeChoice=JSON.stringify(this.value),e(),JSON.stringify(this.value)!==this.valueBeforeChoice&&this.forgetAbsentValues()}forgetAbsentValues(){let{value:e}=this;this.value=e}setValue(e,t){super.setValue(e,t??``)}handleClearClick(e){this.choose(()=>{super.handleClearClick(e)})}handleTagRemove(e,t){this.choose(()=>{super.handleTagRemove(e,t)})}get searchInput(){return this.shadowRoot?.querySelector(`.search`)??null}isSearchKey(e){let t=e.composedPath(),n=t[0]===this.searchInput;if(e.key===`Escape`)return!1;if(t.some(e=>e instanceof oe))return!0;if(n)return e.isComposing||![`ArrowDown`,`ArrowUp`,`Enter`].includes(e.key);let r=e.altKey||e.ctrlKey||e.metaKey,i=e.key.length===1&&e.key!==` `||e.key===`Backspace`,a=this.disabled||this.readonly||!this.open&&e.key===`Backspace`;return!this.withSearch||!i||r||a?!1:(e.preventDefault(),this.setSearchText(e.key===`Backspace`?this.searchText.slice(0,-1):this.searchText+e.key),this.open?this.searchInput?.focus():this.open=!0,!0)}moveWith(e,t){this.isMoving=[`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key),t(e),this.isMoving=!1}setSearchText(e){let t=this.query;this.searchText=e;let{query:n}=this;n!==t&&(this.isAwaitingResults=this.withoutFilter,this.requestUpdate(),this.dispatchEvent(new CustomEvent(`ads-search`,{detail:{query:n}})))}handleSearch=e=>{e.stopPropagation(),this.setSearchText(e.target.value)};clearSearch=()=>{this.setSearchText(``)};notePress=e=>{this.isPressInSearch=e.composedPath()[0]===this.searchInput};handleRetry=()=>{(this.searchInput??this.displayInput).focus(),this.dispatchEvent(new CustomEvent(`ads-retry`))};async handleOpenChange(){this.readonly&&(this.open=!1),await super.handleOpenChange()}handleOptionClick(e){let t=e.target.closest(`ads-option`),n={closest:()=>t};e.button!==0||this.readonly||this.isPressInSearch||this.choose(()=>{super.handleOptionClick({target:n,button:e.button})})}formResetCallback(){this.isResetting=!0,super.formResetCallback(),this.updateComplete.then(()=>{this.isResetting=!1})}dispatchEvent(e){let t=e.type===`input`||e.type===`change`,n=this.isResetting||JSON.stringify(this.value)===this.valueBeforeChoice;return t&&n?!0:super.dispatchEvent(e)}validationTerm(e){return e.valueMissing?this.localize.adsTerm(`choiceRequired`):super.validationTerm(e)}isInside(e){return e instanceof Node&&this.contains(e)}keepInnerFocus=e=>{this.isInside(e.relatedTarget)&&e.stopImmediatePropagation()};handleOptionBlur=e=>{e.target===this||this.isInside(e.relatedTarget)||this.dispatchEvent(new FocusEvent(`blur`,{relatedTarget:e.relatedTarget,composed:!0}))};renameEvent=e=>{if(e.target!==this||(e.stopImmediatePropagation(),e.type===`wa-reposition`))return;e.type===`wa-after-hide`&&this.clearSearch();let t=e.type===`wa-hide`&&!this.readonly,n=new CustomEvent(e.type.replace(`wa-`,`ads-`),{cancelable:t});this.dispatchEvent(n)||e.preventDefault()}},customElements.define(`ads-select`,at)})))()}export{Z as n,$ as t};