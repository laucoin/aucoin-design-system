import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-D1nBiKal.js";import{c as i,h as a,i as o,t as s}from"./lit-C-yi4tJF.js";import{f as c,g as l,h as u,i as ee,m as d,r as te,s as ne,u as re}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{i as f,t as ie}from"./chunk.GLCHG5AS-ll_k7azz.js";import{n as ae}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{t as oe}from"./icon-DeMNfZXn.js";import{r as p,t as m}from"./if-defined-BWhk_Lh8.js";import{n as se}from"./default-options-CATmW9KE.js";import{t as ce}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{n as h,t as le}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{i as ue,n as de,r as fe,t as g}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as pe,t as me}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as he,r as ge}from"./chunk.UTUZX7MH-EF2PBoQ2.js";import{n as _,t as _e}from"./class-map-BAdROByN.js";import{n as v,t as y}from"./chunk.F5GCMWEA-DPuUpEDP.js";import{n as b,t as x}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as S,t as C}from"./live-Cq27OSzt.js";import{a as w,i as T,n as E,r as D,t as O}from"./form-field-DzXUpRvn.js";import{n as k,t as A}from"./chunk.HEEBTYY6-HEEfd5iY.js";import{n as j,t as M}from"./chunk.JTOY5KP3-BOiEcCHK.js";import{r as N,t as P}from"./chunk.MHRYUHI3-tFwGKIoh.js";import{n as F,t as I}from"./chunk.YQNBAO2Z-Ct27RRZw.js";import{n as ve}from"./number-or-DFSp2e02.js";import{n as ye,t as be}from"./chunk.JLZLYRTM-FsDxhEM_.js";var L;function R(){return(R=e((()=>{L=class extends Event{constructor(e){super(`wa-create`,{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}}})))()}var z;function B(){return(B=e((()=>{s(),z=a`
  @layer wa-component {
    :host {
      border-width: 0;
    }

    :host(:focus) {
      outline: none;
    }

    /* The bordered box. Tags and the text box wrap together inside it. */
    .tag-input {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25em;
      position: relative;
      width: 100%;
      min-height: var(--wa-form-control-height);
      padding: 0 var(--wa-form-control-padding-inline);
      background-color: var(--wa-form-control-background-color);
      border-color: var(--wa-form-control-border-color);
      border-radius: var(--wa-form-control-border-radius);
      border-style: var(--wa-form-control-border-style);
      border-width: var(--wa-form-control-border-width);
      color: var(--wa-form-control-value-color);
      font-size: var(--wa-form-control-value-font-size);
      font-family: inherit;
      font-weight: var(--wa-form-control-value-font-weight);
      line-height: var(--wa-form-control-value-line-height);
      cursor: text;
      transition:
        background-color var(--wa-transition-normal),
        border-color var(--wa-transition-normal),
        outline-color var(--wa-transition-fast);
      transition-timing-function: var(--wa-transition-easing);
      outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
      outline-offset: var(--wa-focus-ring-offset);

      /* Only ring the box when the text box has focus. A focused tag draws its own ring. */
      &:has(input:focus) {
        outline-color: var(--wa-color-focus);
      }

      /* Tighten the padding around tags, using the same math as multiple selects */
      &.has-tags {
        --_padding-with-tags: calc(var(--wa-form-control-height) * 0.1 - var(--wa-form-control-border-width));

        padding-block: var(--_padding-with-tags);
        padding-inline-start: var(--_padding-with-tags);
      }

      /* Show autofill styles over the entire box, not just the native input */
      &:has(:autofill),
      &:has(:-webkit-autofill) {
        background-color: var(--wa-color-brand-fill-quiet) !important;
      }
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) .tag-input {
      background-color: var(--wa-form-control-background-color);
      border-color: var(--wa-form-control-border-color);
    }

    :host([appearance='filled']) .tag-input {
      background-color: var(--wa-color-neutral-fill-quiet);
      border-color: var(--wa-color-neutral-fill-quiet);
    }

    :host([appearance='filled-outlined']) .tag-input {
      background-color: var(--wa-color-neutral-fill-quiet);
      border-color: var(--wa-form-control-border-color);
    }

    :host([pill]) .tag-input {
      border-radius: var(--wa-border-radius-pill);
    }

    /* States */
    :host(:state(disabled)) .tag-input {
      opacity: 0.5;
      cursor: not-allowed;
    }

    :host(:state(disabled)) .tags {
      pointer-events: none;
    }

    :host(:state(readonly)) .tag-input {
      cursor: default;
    }

    /*
     * Tags. The list has no box of its own so each tag is laid out as a sibling of the text box and the text box
     * flows right after the last tag instead of dropping to its own line.
     */
    .tags {
      display: contents;
    }

    wa-tag {
      min-width: 0;
      max-width: 100%;
      cursor: default;

      /* Nested inside the box, so a step down from the box's radius */
      &:not([pill]) {
        border-radius: var(--wa-border-radius-s);
      }

      &::part(content) {
        display: block;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      &:focus {
        outline: none;
      }

      /* Drawn inward: a ring outside the tag would sit on the box's border */
      &:focus-visible,
      &.tag--focused {
        outline: var(--wa-focus-ring);
        outline-offset: calc(-1 * var(--wa-focus-ring-width));
      }
    }

    /* Text box */
    input {
      flex: 1 1 8ch;
      min-width: 8ch;
      width: auto;
      height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      margin: 0;
      padding: 0;
      border: none;
      outline: none;
      box-shadow: none;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: inherit;
      -webkit-appearance: none;

      /*
       * With tags present, match their height so lines stay even when the box wraps, and inset the text so it sits
       * 0.75em from the last tag (0.25em gap + 0.5em), the same inset a tag gives its own text. Without tags, the box's
       * inline padding positions the text and the input has none of its own.
       */
      .has-tags & {
        height: calc(var(--wa-form-control-height) * 0.8);
        padding-inline-start: 0.5em;
      }

      &:autofill {
        &,
        &:hover,
        &:focus,
        &:active {
          box-shadow: none;
          caret-color: var(--wa-form-control-value-color);
        }
      }

      /* Turn off Safari's autofill styles */
      &:-webkit-autofill,
      &:-webkit-autofill:hover,
      &:-webkit-autofill:focus,
      &:-webkit-autofill:active {
        -webkit-background-clip: text;
        background-color: transparent;
        -webkit-text-fill-color: inherit;
      }

      &::placeholder {
        color: var(--wa-form-control-placeholder-color);
        user-select: none;
        -webkit-user-select: none;
      }
    }

    /*
     * Start and end decorations. The slots keep their default display of contents, so the slotted element is the flex
     * item and an empty slot adds no gap. This also sidesteps slot detection, which can't run on the server.
     */
    .start::slotted(*),
    .end::slotted(*) {
      flex: 0 0 auto;
      cursor: default;
    }

    .start::slotted(wa-icon),
    .end::slotted(wa-icon) {
      color: var(--wa-color-neutral-on-quiet);
    }

    /* The box's gap already contributes 0.25em, so subtract it to match other form controls */
    .start::slotted(*) {
      margin-inline-end: calc(var(--wa-form-control-padding-inline) - 0.25em);
    }

    .end::slotted(*) {
      margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.25em);
    }

    /* Keep the start decoration aligned with the tighter padding that tags bring */
    .has-tags .start::slotted(*) {
      margin-inline-start: calc(var(--wa-form-control-padding-inline) - var(--_padding-with-tags));
    }

    /* Clear button */
    .clear {
      position: relative;
      display: inline-flex;
      align-self: center;
      align-items: center;
      justify-content: center;
      aspect-ratio: 1;
      height: 1.5em;
      font-size: inherit;
      color: var(--wa-color-neutral-on-quiet);
      border: none;
      border-radius: var(--wa-border-radius-s);
      background: none;
      padding: 0;
      transition: var(--wa-transition-normal) color;
      cursor: pointer;
      /* The button box is wider than the glyph, so overhang half of that growth on each side. Keeps the glyph
         flush with the box's trailing padding edge, like every other form control. */
      margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.375em);
      margin-inline-end: -0.125em;

      /* Enlarge the hit area to the full height of the box */
      &::after {
        content: '';
        position: absolute;
        inset-inline: 0;
        height: var(--wa-form-control-height);
      }

      @media (hover: hover) {
        &:hover {
          color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
        }
      }

      &:active {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
      }

      &:focus {
        outline: none;
      }

      &:focus-visible {
        outline: var(--wa-focus-ring);
        outline-offset: var(--wa-focus-ring-offset);
      }
    }
  }
`})))()}var V,H;function U(){return(U=e((()=>{R(),B(),F(),j(),P(),A(),b(),h(),fe(),pe(),g(),n(),l(),s(),ee(),_e(),m(),C(),V=()=>{let e=typeof document<`u`&&`createElement`in document?Object.assign(document.createElement(`input`),{required:!0}):void 0;return{observedAttributes:[`required`,`min-tags`,`max-tags`],checkValidity(t){let n={message:``,isValid:!0,invalidKeys:[]},r=t.value.length;return t.required&&r===0?(n.isValid=!1,n.invalidKeys.push(`valueMissing`),n.message=e?.validationMessage||`Please fill out this field.`,n):t.minTags!=null&&r>0&&r<t.minTags?(n.isValid=!1,n.invalidKeys.push(`rangeUnderflow`),n.message=t.localize.term(`tooFewTags`,t.minTags),n):(t.maxTags!=null&&r>t.maxTags&&(n.isValid=!1,n.invalidKeys.push(`rangeOverflow`),n.message=t.localize.term(`tooManyTags`,t.maxTags)),n)}}},H=class extends le{constructor(){super(...arguments),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new me(this,`hint`,`label`),this.localize=new t(this),this.focusedTagIndex=-1,this._value=null,this.defaultValue=this.getAttribute(`value`)??null,this.inputValue=``,this.delimiter=`,`,this.allowDuplicates=!1,this.withClear=!1,this.placeholder=``,this.label=``,this.hint=``,this.withLabel=!1,this.withHint=!1,this.size=`m`,this.appearance=`outlined`,this.pill=!1,this.readonly=!1,this.required=!1,this.spellcheck=!0}static get validators(){return[...super.validators,V()]}get value(){return[...this._value??this.parseDelimited(this.defaultValue)]}set value(e){e instanceof FormData&&(e=this.name?e.getAll(this.name):[]),typeof e==`string`&&(e=this.parseDelimited(e));let t=e?[...e]:[],n=this._value;n&&n.length===t.length&&n.every((e,n)=>e===t[n])||(this._value=t,this.valueHasChanged=!0)}handleSizeChange(){ue(this.localName,this.size)}get delimiterRegex(){return this.delimiter?RegExp(`[${this.delimiter.replace(/[.*+?^${}()|[\]\\-]/g,`\\$&`)}]`):null}get isAtMax(){return this.maxTags!=null&&this.value.length>=this.maxTags}parseDelimited(e){if(!e)return[];let t=this.delimiter||`,`,n=RegExp(`[${t.replace(/[.*+?^${}()|[\]\\-]/g,`\\$&`)}]`);return e.split(n).map(e=>e.trim()).filter(Boolean)}get tagElements(){return[...this.shadowRoot?.querySelectorAll(`[part~="tag"]`)??[]]}getTagIndex(e){let t=e?.closest?.(`[part~="tag"]`);return t?Number(t.dataset.index):-1}setInputText(e){this.inputValue=e,this.input&&(this.input.value=e)}emitInputAndChange(){this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})}tryAddTag(e){if(this.disabled||this.readonly)return!1;let t=e.trim();if(!t||this.isAtMax)return!1;let n=this.value;if(!this.allowDuplicates&&n.includes(t))return this.shakeTag(n.indexOf(t)),I(this.localize.term(`tagAlreadyAdded`,t)),!1;let r=new L({inputValue:t});return this.dispatchEvent(r),!r.defaultPrevented&&(this.value=[...n,t],I(this.localize.term(`tagAdded`,t)),!0)}addTags(e){let t=[],n=!1;for(let r of e)this.tryAddTag(r)?n=!0:r.trim()&&t.push(r.trim());return n&&(this.hasInteracted=!0,this.emitInputAndChange()),t}removeTagAt(e){let t=this.value;if(this.disabled||this.readonly||e<0||e>=t.length)return!1;let[n]=t.splice(e,1);return this.hasInteracted=!0,this.value=t,I(this.localize.term(`tagRemoved`,n)),this.emitInputAndChange(),!0}shakeTag(e){let t=this.tagElements[e];t&&typeof t.animate==`function`&&(typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches||t.animate([{translate:`0`},{translate:`-0.2em`},{translate:`0.2em`},{translate:`-0.2em`},{translate:`0.2em`},{translate:`0`}],{duration:300,easing:`ease-in-out`}))}async focusTag(e){this.focusedTagIndex=e,await this.updateComplete,this.tagElements[e]?.focus()}handleInput(e){let t=this.input.value,n=this.delimiterRegex;if(n&&!e.isComposing&&n.test(t)){let e=t.split(n),r=e.pop()??``,i=this.addTags(e);this.setInputText([...i,r].filter(Boolean).join(this.delimiter[0]))}else this.inputValue=t}handlePaste(e){let t=this.delimiterRegex;if(this.disabled||this.readonly||!t)return;let n=e.clipboardData?.getData(`text/plain`)??``;if(!t.test(n))return;e.preventDefault();let r=this.input.selectionStart??this.input.value.length,i=this.input.selectionEnd??r,a=this.input.value.slice(0,r)+n+this.input.value.slice(i),o=this.addTags(a.split(t));this.setInputText(o.join(this.delimiter[0]))}handleKeyDown(e){if(e.isComposing)return;let t=this.input.value,n=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey,r=this.localize.dir()===`rtl`?`ArrowRight`:`ArrowLeft`;e.key===`Enter`&&!n?t?(e.preventDefault(),this.addTags([t]).length===0&&this.setInputText(``)):N(e,this):this.disabled||this.readonly?e.key===`Backspace`&&e.preventDefault():e.key===`Backspace`&&t===``&&this.value.length>0?(e.preventDefault(),this.removeTagAt(this.value.length-1)):e.key===r&&!n&&t===``&&this.input.selectionStart===0&&this.value.length>0?(e.preventDefault(),this.focusTag(this.value.length-1)):e.key===`Escape`&&t&&(e.preventDefault(),this.setInputText(``),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})))}handleInputFocus(){this.focusedTagIndex=-1}handleInputBlur(){this.input.value&&!this.readonly&&!this.disabled&&(this.addTags([this.input.value]),this.setInputText(``))}handleTagKeyDown(e){let t=this.getTagIndex(e.target);if((e.key===`Backspace`||e.key===`Delete`)&&e.preventDefault(),this.disabled||this.readonly||t<0)return;let n=this.value.length,r=e.metaKey||e.ctrlKey||e.altKey,i=this.localize.dir()===`rtl`,a=i?`ArrowRight`:`ArrowLeft`,o=i?`ArrowLeft`:`ArrowRight`;switch(e.key){case a:e.preventDefault(),this.focusTag(Math.max(0,t-1));break;case o:e.preventDefault(),t<n-1?this.focusTag(t+1):this.input.focus();break;case`Home`:e.preventDefault(),this.focusTag(0);break;case`End`:e.preventDefault(),this.input.focus();break;case`Backspace`:e.preventDefault(),this.removeTagAt(t),t>0?this.focusTag(t-1):this.input.focus();break;case`Delete`:e.preventDefault(),this.removeTagAt(t),t<n-1?this.focusTag(t):t>0?this.focusTag(t-1):this.input.focus();break;case`Escape`:this.input.focus();break;default:e.key.length===1&&!r&&this.input.focus()}}handleTagClick(e){let t=this.getTagIndex(e.target);this.disabled||t<0||e.composedPath().some(e=>e instanceof Element&&e.localName===`wa-button`)||this.focusTag(t)}handleTagFocusIn(e){this.focusedTagIndex=this.getTagIndex(e.target)}handleTagFocusOut(){this.focusedTagIndex=-1}handleTagRemove(e){e.stopPropagation(),this.removeTagAt(this.getTagIndex(e.target))&&this.input.focus()}handleWrapperMouseDown(e){let t=e.target;t===this.input||t.closest?.(`[slot="start"], [slot="end"]`)||e.preventDefault()}handleWrapperClick(e){let t=e.target;this.disabled||t===this.input||t.closest?.(`[slot="start"], [slot="end"], [part~="tag"], [part~="clear-button"]`)||this.input.focus()}handleClearMouseDown(e){e.preventDefault(),e.stopPropagation()}handleClearClick(e){e.stopPropagation(),this.value.length>0&&(this.hasInteracted=!0,this.value=[],this.setInputText(``),I(this.localize.term(`allTagsRemoved`)),this.updateComplete.then(()=>{this.dispatchEvent(new M),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))})),this.input.focus()}updated(e){super.updated(e),this.customStates.set(`blank`,this.value.length===0),this.customStates.set(`readonly`,this.readonly),(e.has(`value`)||e.has(`defaultValue`)||e.has(`required`)||e.has(`minTags`)||e.has(`maxTags`))&&this.updateValidity()}formResetCallback(){this._value=null,this.setInputText(``),super.formResetCallback(),this.requestUpdate(`value`)}focus(e){this.input.focus(e)}blur(){this.input.blur()}render(){let e=this.hasSlotController.test(`label`,`withLabel`),t=this.hasSlotController.test(`hint`,`withHint`),n=this.label?!0:!!e,r=this.hint?!0:!!t,a=this.value,o=this.isAtMax,s=(!this.didSSR||this.hasUpdated)&&this.withClear&&!this.disabled&&!this.readonly&&a.length>0;return i`
      <label
        id="label"
        part="form-control-label"
        class=${_({label:!0,"has-label":n})}
        for="input"
        aria-hidden=${n?`false`:`true`}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div
        part="tag-input"
        class=${_({"tag-input":!0,"has-tags":a.length>0})}
        @mousedown=${this.handleWrapperMouseDown}
        @click=${this.handleWrapperClick}
      >
        <slot name="start" part="start" class="start"></slot>

        ${a.length>0?i`
              ${this.readonly?``:i`
                    <span id="tag-help" class="wa-visually-hidden-force">
                      ${this.localize.term(`tagInputKeyboardHelp`)}
                    </span>
                  `}
              <div
                part="tags"
                class="tags"
                role="list"
                aria-labelledby="label"
                @keydown=${this.handleTagKeyDown}
                @click=${this.handleTagClick}
                @focusin=${this.handleTagFocusIn}
                @focusout=${this.handleTagFocusOut}
                @wa-remove=${this.handleTagRemove}
              >
                ${a.map((e,t)=>i`
                    <wa-tag
                      part="tag"
                      class=${_({tag:!0,"tag--focused":this.focusedTagIndex===t})}
                      exportparts="
                        content:tag__content,
                        remove-button:tag__remove-button,
                        remove-button__base:tag__remove-button__base,
                        remove-button__button:tag__remove-button__button
                      "
                      role="listitem"
                      tabindex="-1"
                      aria-describedby=${p(this.readonly?void 0:`tag-help`)}
                      size=${this.size}
                      ?pill=${this.pill}
                      ?with-remove=${!this.readonly}
                      data-index=${t}
                      >${e}</wa-tag
                    >
                  `)}
              </div>
            `:``}

        <input
          part="input"
          id="input"
          class="control"
          type="text"
          .value=${S(this.inputValue)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly||o}
          placeholder=${p(o?void 0:this.placeholder||void 0)}
          autocapitalize=${p(this.autocapitalize)}
          autocomplete=${this.autocomplete??`off`}
          autocorrect=${this.autocorrect?`on`:`off`}
          spellcheck=${this.spellcheck}
          enterkeyhint=${p(this.enterkeyhint)}
          inputmode=${p(this.inputmode)}
          aria-describedby="hint"
          aria-invalid=${this.validity.valid?`false`:`true`}
          @input=${this.handleInput}
          @paste=${this.handlePaste}
          @keydown=${this.handleKeyDown}
          @focus=${this.handleInputFocus}
          @blur=${this.handleInputBlur}
        />

        ${s?i`
              <button
                part="clear-button"
                class="clear"
                type="button"
                tabindex="-1"
                aria-label=${this.localize.term(`clearEntry`)}
                @mousedown=${this.handleClearMouseDown}
                @click=${this.handleClearClick}
              >
                <slot name="clear-icon">
                  <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                </slot>
              </button>
            `:``}

        <slot name="end" part="end" class="end"></slot>
      </div>

      <slot
        id="hint"
        part="hint"
        name="hint"
        class=${_({"has-slotted":r})}
        aria-hidden=${r?`false`:`true`}
        >${this.hint}</slot
      >
    `}},H.css=[de,x,k,z],u([ne(`.control`)],H.prototype,`input`,2),u([re()],H.prototype,`focusedTagIndex`,2),u([c({attribute:!1})],H.prototype,`value`,1),u([c({attribute:`value`,reflect:!0})],H.prototype,`defaultValue`,2),u([c({attribute:!1})],H.prototype,`inputValue`,2),u([c()],H.prototype,`delimiter`,2),u([c({attribute:`max-tags`,type:Number})],H.prototype,`maxTags`,2),u([c({attribute:`min-tags`,type:Number})],H.prototype,`minTags`,2),u([c({attribute:`allow-duplicates`,type:Boolean,reflect:!0})],H.prototype,`allowDuplicates`,2),u([c({attribute:`with-clear`,type:Boolean})],H.prototype,`withClear`,2),u([c()],H.prototype,`placeholder`,2),u([c()],H.prototype,`label`,2),u([c({attribute:`hint`})],H.prototype,`hint`,2),u([c({attribute:`with-label`,type:Boolean})],H.prototype,`withLabel`,2),u([c({attribute:`with-hint`,type:Boolean})],H.prototype,`withHint`,2),u([c({reflect:!0})],H.prototype,`size`,2),u([ae(`size`)],H.prototype,`handleSizeChange`,1),u([c({reflect:!0})],H.prototype,`appearance`,2),u([c({type:Boolean,reflect:!0})],H.prototype,`pill`,2),u([c({type:Boolean,reflect:!0})],H.prototype,`readonly`,2),u([c({type:Boolean,reflect:!0})],H.prototype,`required`,2),u([c()],H.prototype,`autocapitalize`,2),u([c({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`off`),toAttribute:e=>e?`on`:`off`}})],H.prototype,`autocorrect`,2),u([c()],H.prototype,`autocomplete`,2),u([c()],H.prototype,`enterkeyhint`,2),u([c({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],H.prototype,`spellcheck`,2),u([c()],H.prototype,`inputmode`,2),H=u([d(`wa-tag-input`)],H),H.disableWarning?.(`change-in-update`)})))()}function W(){return(W=e((()=>{U(),B(),be(),ye(),A(),b(),he(),y(),v(),h(),g(),ce(),ge(),ie(),f(),n(),r(),te()})))()}var G,K,q;function J(){return(J=e((()=>{W(),s(),E(),w(),G=100,K=O(H),q=class extends K{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0},placeholder:{reflect:!0},delimiter:{reflect:!0},maxTags:{type:Number,attribute:`max-tags`,reflect:!0},minTags:{type:Number,attribute:`min-tags`,reflect:!0},allowDuplicates:{type:Boolean,attribute:`allow-duplicates`,reflect:!0},withClear:{type:Boolean,attribute:`with-clear`,reflect:!0},notice:{state:!0}};static css=[H.css,T,D,a`
			/* Un mot-clé long passe à la ligne au lieu d'être coupé (WCAG 1.4.10) */
			wa-tag {
				block-size: auto;
				min-block-size: calc(var(--wa-form-control-height) * 0.8);
			}

			wa-tag:not([pill]) {
				border-radius: var(--ads-border-radius-chip);
			}

			wa-tag::part(content) {
				padding-block: var(--wa-space-2xs);
				font-size: var(--wa-font-size-smaller);
				line-height: var(--wa-line-height-condensed);
				white-space: normal;
				overflow-wrap: anywhere;
			}

			wa-tag::part(remove-button__button) {
				inline-size: var(--wa-space-l);
				block-size: var(--wa-space-l);
				padding: 0;
			}

			:host(:disabled) wa-tag::part(content),
			:host(:disabled) wa-tag::part(remove-button__button) {
				color: var(--ads-disabled-content);
			}

			input {
				min-inline-size: min(8ch, 100%);
			}

			#notice:not(:empty) {
				margin-block-start: 0.5em;
				color: var(--wa-form-control-hint-color);
				font-size: var(--wa-font-size-xs);
				overflow-wrap: anywhere;
			}
		`];constructor(){super(),this.notice=``,this.addEventListener(`wa-create`,this.relayCreate),this.withoutLabel=!1,this.maxTags=G,se(this)}get isAtMax(){return!1}tryAddTag(e){let t=e.trim();if(!t)return!1;let n=this.refusalOf(t);return n?(this.notice=n,this.shakeTag(this.value.indexOf(t)),!1):super.tryAddTag(t)}refusalOf(e){let{maxTags:t,value:n}=this;return n.length>=t?this.localize.adsTerm(`tagLimitReached`,t):!this.allowDuplicates&&n.includes(e)?this.localize.term(`tagAlreadyAdded`,e):``}handleInput(e){this.notice=``,super.handleInput(e)}handlePaste(e){this.notice=``,super.handlePaste(e)}handleKeyDown(e){e.key===`Enter`&&(this.notice=``),super.handleKeyDown(e)}handleInputBlur(){let e=this.input?.value;!e||this.readonly||this.disabled||(this.notice=``,this.setInputText(this.addTags([e]).join(``)))}formResetCallback(){this.notice=``,super.formResetCallback()}willUpdate(e){this.maxTags=ve(this.maxTags,0)||G,this.minTags=Number(this.minTags)||void 0,e.has(`value`)&&!e.has(`notice`)&&(this.notice=``),super.willUpdate(e)}render(){return i`${super.render()}
			<div id="notice" role="status" lang=${this.localize.lang()}>${this.notice}</div>`}updated(e){super.updated(e),this.input?.setAttribute(`aria-required`,String(this.required)),this.shadowRoot?.querySelector(`#tag-help`)?.setAttribute(`lang`,this.localize.lang()),this.shadowRoot?.querySelector(`[part="clear-button"]`)?.removeAttribute(`tabindex`),this.nameRemoveButtons()}async nameRemoveButtons(){let{tagElements:e}=this;for(let t of e)t.lang=this.localize.lang();await Promise.all(e.map(e=>e.updateComplete));for(let t of e){let e=this.localize.adsTerm(`removeOption`,t.textContent.trim());t.shadowRoot?.querySelector(`wa-icon`)?.setAttribute(`label`,e)}}relayCreate=e=>{if(e.target!==this)return;e.stopImmediatePropagation();let{inputValue:t}=e.detail,n=new CustomEvent(`ads-create`,{detail:{value:t},bubbles:!0,cancelable:!0});this.dispatchEvent(n)||e.preventDefault()}},customElements.define(`ads-tag-input`,q)})))()}var Y,X,Z,Q;function $(){return($=e((()=>{s(),oe(),J(),Y=(e,t)=>t?i`<ads-icon slot=${e} name=${t}></ads-icon>`:o,X={title:`Composants/ads-tag-input`,component:`ads-tag-input`,args:{label:`Mots-clés`,hint:`Séparés par une virgule ou Entrée`,error:``,name:`mots-cles`,value:`toiture,façade`,required:!1,disabled:!1,readonly:!1,size:`medium`,withoutLabel:!1,lang:``,placeholder:`Ajouter un mot-clé`,delimiter:`,`,maxTags:5,minTags:0,allowDuplicates:!1,withClear:!0,labelSlot:``,hintSlot:``,start:``,end:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`select`,options:[`small`,`medium`,`large`]},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]},placeholder:{control:`text`},delimiter:{control:`text`},maxTags:{control:`number`},minTags:{control:`number`},allowDuplicates:{control:`boolean`},withClear:{control:`boolean`},labelSlot:{control:`text`,description:`Slot label`,table:{category:`slots`}},hintSlot:{control:`text`,description:`Slot hint`,table:{category:`slots`}},start:{control:`text`,description:`Slot start : nom d'icône`,table:{category:`slots`}},end:{control:`text`,description:`Slot end : nom d'icône`,table:{category:`slots`}}},render:e=>i`<ads-tag-input
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??o}
			value=${e.value}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
			placeholder=${e.placeholder}
			delimiter=${e.delimiter}
			max-tags=${e.maxTags}
			min-tags=${e.minTags??o}
			?allow-duplicates=${e.allowDuplicates}
			?with-clear=${e.withClear}
			>${e.labelSlot?i`<span slot="label">${e.labelSlot}</span>`:o}${e.hintSlot?i`<span slot="hint">${e.hintSlot}</span>`:o}${Y(`start`,e.start)}${Y(`end`,e.end)}</ads-tag-input
		>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};