import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{f as a,g as o,h as s,i as c,m as l,r as u,s as d,u as f}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{n as p}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as m}from"./default-options-CATmW9KE.js";import{n as h,t as g}from"./chunk.R7QX4M6R-Dai-OGUT.js";import{n as _,t as v}from"./chunk.QZIJJDLY-BcpOcwMr.js";import{i as y,n as b,r as x,t as S}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as C,t as w}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as T,t as E}from"./class-map-BAdROByN.js";import{n as D,t as O}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as ee,t as te}from"./live-TRW4suV-.js";import{a as ne,i as re,n as ie,r as ae,t as k}from"./form-field-X1zjvC26.js";import{n as A,t as j}from"./chunk.JTOY5KP3-BOiEcCHK.js";import{n as M,r as N,t as P}from"./chunk.MHRYUHI3-tFwGKIoh.js";import{n as F}from"./number-or-DFSp2e02.js";import{i as I,t as L}from"./chunk.GJHWGHPP---b7XbAX.js";var R;function z(){return(z=e((()=>{R=class extends Event{constructor(){super(`wa-complete`,{bubbles:!0,cancelable:!0,composed:!0})}}})))()}var B;function V(){return(V=e((()=>{i(),B=n`
  :host(:focus) {
    outline: none;
  }

  /* Segments container */
  .segments {
    position: relative;
    /* Codes read left-to-right regardless of locale — keep segment order and caret movement LTR
       even when the surrounding page is RTL. */
    direction: ltr;
    display: inline-flex;
    align-items: center;
    align-self: start;
    gap: var(--segment-gap, var(--wa-space-xs));
    cursor: text;
    /* overflow-x clips overflow-y too, which would cut off the focus ring. The padding makes room
       for the ring and the negative margin cancels it out. */
    --focus-ring-bleed: calc(var(--wa-focus-ring-offset) + var(--wa-focus-ring-width));
    padding: var(--focus-ring-bleed);
    margin: calc(-1 * var(--focus-ring-bleed));
    /* Scroll instead of overflowing the host. The cap counts the bleed, or a host sized to its
       content (like inside .wa-frame) clips the last segment. */
    max-width: calc(100% + 2 * var(--focus-ring-bleed));
    overflow-x: auto;
    scrollbar-width: none;
  }

  .segments::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  :host(:state(disabled)) .segments {
    cursor: not-allowed;
    opacity: 0.5;
  }

  :host(:state(readonly)) .segments {
    cursor: default;
  }

  /* Focus ring on the active segment, and on every segment in a multi-character selection */
  .segments:focus-within .segment--active,
  .segments:focus-within .segment--selected {
    outline-color: var(--wa-color-focus);
  }

  /* Readonly has no per-segment active/selected state (see render()), so every segment rings
     at once to show the control as a whole has focus. */
  :host(:state(readonly)) .segments:focus-within .segment {
    outline-color: var(--wa-color-focus);
  }

  /* Hidden but focusable. Chromium needs a nonzero width, and validation popups anchor to its height. */
  .hidden-input {
    position: absolute;
    inset-block: var(--focus-ring-bleed);
    /* No height needed. inset-block sets it. */
    width: 1px;
    opacity: 0;
    overflow: hidden;
    pointer-events: none;
    border: none;
    padding: 0;
    margin: 0;
  }

  /* Individual visual segment */
  .segment {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: var(--segment-size, 2.5em);
    height: var(--segment-size, 2.5em);
    border-radius: var(--segment-border-radius, var(--wa-form-control-border-radius));
    font-size: 1em;
    font-family: inherit;
    font-variant-numeric: tabular-nums;
    position: relative;
    user-select: none;
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
  }

  /* Blinking caret in the active segment */
  .caret {
    position: absolute;
    width: 1.5px;
    height: 60%;
    background-color: currentColor;
    animation: wa-otp-caret-blink 1s step-end infinite;
  }

  @keyframes wa-otp-caret-blink {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0;
    }
  }

  /* Literal separator character between segment groups */
  .segment-literal {
    display: inline-block;
    flex-shrink: 0;
    color: var(--wa-color-text-quiet);
    white-space: pre;
    user-select: none;
  }

  /* Appearance: outlined (default) */
  :host([appearance='outlined']) .segment,
  :host(:not([appearance])) .segment {
    background-color: var(--wa-form-control-background-color);
    border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
  }

  /* Appearance: filled */
  :host([appearance='filled']) .segment {
    background-color: var(--wa-color-neutral-fill-quiet);
    border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) transparent;
  }

  /* Appearance: filled-outlined */
  :host([appearance='filled-outlined']) .segment {
    background-color: var(--wa-color-neutral-fill-quiet);
    border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
  }

  /* Appearance: contained */
  :host([appearance='contained']) .segments {
    gap: 0;
    border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
    border-radius: var(--segment-border-radius, var(--wa-form-control-border-radius));
    background-color: var(--wa-form-control-background-color);
    overflow: hidden;
    /* No bleed: the ring draws inward here, and padding would inflate this visible box.
       0px, not 0: calc() can't add a unitless 0 to a length. */
    --focus-ring-bleed: 0px;
  }

  :host([appearance='contained']) .segment {
    border: none;
    border-radius: 0;
    /* Contained segments sit flush with zero gap and have no border of their own, so a ring drawn
       outside the segment edge (the default, positive offset) bleeds into the neighboring segment.
       Draw it inward instead so it stays within this segment's own box. */
    outline-offset: calc(-1 * var(--wa-focus-ring-width));
  }

  /* Dividers between contained segments */
  :host([appearance='contained']) .segment + .segment,
  :host([appearance='contained']) .segment-literal + .segment {
    border-left: var(--wa-form-control-border-width) var(--wa-form-control-border-style)
      var(--wa-form-control-border-color);
  }

  /* ── Active segment (where next char will go), and every segment in a multi-character
     selection (e.g. from Cmd/Ctrl+A) — same border + focus-ring treatment for both.
     :host(...) wrapper matches the specificity of the appearance rules above so this
     border-color isn't silently lost to the cascade. ── */
  :host(:not(:state(readonly))) .segment--active,
  :host(:not(:state(readonly))) .segment--selected {
    border-color: var(--wa-color-focus);
  }

  /* Masked filled character, and the empty-segment hint shown when with-mask is set, both draw
     --mask-char via a pseudo-element instead of real text, so a masked value never touches the
     DOM as plain text (nothing to find via view-source or copy). */
  .segment--masked::before,
  .segment--mask-hint::before {
    content: var(--mask-char, '•');
  }

  .segment--mask-hint::before {
    opacity: 0.35;
  }
`})))()}var H;function U(){return(U=e((()=>{z(),V(),L(),A(),P(),D(),h(),_(),x(),C(),S(),o(),i(),c(),E(),te(),H=class extends v{constructor(){super(...arguments),this.hasSlotController=new w(this,`label`,`hint`),this._focused=!1,this._activeIndex=-1,this._selectionAnchor=-1,this._pendingClickIndex=null,this._value=``,this.initialValue=null,this.defaultValue=this.getAttribute(`value`)??null,this.length=6,this.appearance=`outlined`,this.type=`numeric`,this.mask=!1,this.case=`preserve`,this.size=`m`,this.label=``,this.hint=``,this.format=``,this.autocomplete=`one-time-code`,this.required=!1,this.readonly=!1,this.autosubmit=!1,this.autofocus=!1,this.withMask=!1,this.assumeInteractionOn=[`blur`,`input`],this._lastChangeValue=``}static get validators(){return[...super.validators,g()]}get hasSelection(){return this._selectionAnchor>=0&&this._selectionAnchor!==this._activeIndex}setCaretIndex(e){this._activeIndex=e,this._selectionAnchor=-1}get value(){return this._value}set value(e){this.hasUpdated||(this.initialValue=e);let t=this.filterAndTransform(e).slice(0,this.effectiveLength);if(this._value===t)return;let n=this._value;this._value=t,this.setValue(t),this.input&&(this.input.value=t),this._focused&&this.setCaretIndex(Math.min(t.length,this.effectiveLength-1)),this.requestUpdate(`value`,n)}handleSizeChange(){y(this.localName,this.size)}get effectiveLength(){return this.format?[...this.format].filter(e=>e===`#`).length:this.length}get parsedFormat(){return[...this.format||`#`.repeat(this.length)].map(e=>({type:e===`#`?`segment`:`separator`,char:e}))}filterAndTransform(e){let t=e;return this.type===`numeric`?t=t.replace(/\D/g,``):this.type===`alpha`?t=t.replace(/[^a-zA-Z]/g,``):this.type===`alphanumeric`&&(t=t.replace(/[^a-zA-Z0-9]/g,``)),this.case===`upper`?t=t.toUpperCase():this.case===`lower`&&(t=t.toLowerCase()),t}willUpdate(e){if(super.willUpdate(e),!this.hasUpdated){let e=this.filterAndTransform(this.initialValue??this.defaultValue??``).slice(0,this.effectiveLength);this.initialValue=null,this._value!==e&&(this._value=e,this.setValue(e)),this._lastChangeValue=e}if(this.hasUpdated&&(e.has(`type`)||e.has(`case`)||e.has(`length`)||e.has(`format`))){let e=this.filterAndTransform(this._value).slice(0,this.effectiveLength);e!==this._value&&(this._value=e,this.setValue(e),this.input&&(this.input.value=e))}}updated(e){super.updated(e);let t=this._value;this.customStates.set(`--blank`,t.length===0),this.customStates.set(`--filled`,t.length===this.effectiveLength),this.customStates.set(`readonly`,this.readonly),(e.has(`value`)||e.has(`required`)||e.has(`length`)||e.has(`format`))&&this.updateValidity(),this.syncCursor();let n=this.segmentsContainer?.querySelector(`.segment--active, .segment--selected`);n&&this.segmentsContainer&&I(n,this.segmentsContainer,`horizontal`,`auto`)}syncCursor(){if(!this._focused||!this.input||this._activeIndex<0||this.hasSelection)return;let e=this._value.length,t=Math.min(this._activeIndex,e),n=this._activeIndex<e?t+1:t;this.input.setSelectionRange(t,n)}formResetCallback(){super.formResetCallback();let e=this.filterAndTransform(this.defaultValue??``).slice(0,this.effectiveLength),t=this._value;this._value=e,this.setValue(e),this._lastChangeValue=e,this.input&&(this.input.value=e),this.requestUpdate(`value`,t)}handleInput(e){if(this.readonly)return;let t=e.target,n=t.value,r=t.selectionStart??n.length,i=this.filterAndTransform(n).slice(0,this.effectiveLength),a=r;if(n!==i){t.value=i;let e=n.slice(0,r);a=Math.min(this.filterAndTransform(e).length,this.effectiveLength)}this.setCaretIndex(Math.min(a,this.effectiveLength-1));let o=this._value.length,s=this._value;this._value=i,this.setValue(i),this.maybeDispatchComplete(i.length===this.effectiveLength&&o<this.effectiveLength),this.requestUpdate(`value`,s)}maybeDispatchComplete(e){if(!e)return;let t=this.dispatchEvent(new R);this.autosubmit&&t&&setTimeout(()=>M(this))}handleKeyDown(e){if(e.isComposing)return;let t=this.effectiveLength;if(e.key===`Enter`)N(e,this);else if(this.readonly)(e.key===`Backspace`||e.key===`Delete`)&&e.preventDefault();else if(e.key===`ArrowRight`)e.preventDefault(),this.hasSelection?this.setCaretIndex(Math.min(Math.max(this._selectionAnchor,this._activeIndex),t-1)):this._activeIndex=Math.min(this._activeIndex+1,t-1);else if(e.key===`ArrowLeft`)e.preventDefault(),this.hasSelection?this.setCaretIndex(Math.max(Math.min(this._selectionAnchor,this._activeIndex),0)):this._activeIndex=Math.max(this._activeIndex-1,0);else if(e.key===`Backspace`){if(e.preventDefault(),this.hasSelection){let e=Math.min(this._selectionAnchor,this._activeIndex),n=Math.max(this._selectionAnchor,this._activeIndex);this.spliceValue(e,n),this.setCaretIndex(Math.min(e,t-1))}else{let e=this._activeIndex;e<this._value.length&&this.spliceValue(e),this.setCaretIndex(Math.max(e-1,0))}}else if(e.key===`Delete`){if(e.preventDefault(),this.hasSelection){let e=Math.min(this._selectionAnchor,this._activeIndex),n=Math.max(this._selectionAnchor,this._activeIndex);this.spliceValue(e,n),this.setCaretIndex(Math.min(e,t-1))}else{let e=this._activeIndex;e<this._value.length&&this.spliceValue(e)}}}spliceValue(e,t=e+1){let n=this._value.slice(0,e)+this._value.slice(t),r=this._value;this._value=n,this.setValue(n),this.input&&(this.input.value=n),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.requestUpdate(`value`,r)}handlePaste(e){if(e.preventDefault(),this.readonly)return;let t=e.clipboardData?.getData(`text/plain`)??``,n=this.filterAndTransform(t);if(!n)return;let r=this._activeIndex,i=this.effectiveLength,a=Array.from({length:i},(e,t)=>this._value[t]??``);for(let e=0;e<n.length&&r+e<i;e++)a[r+e]=n[e];let o=i-1;for(;o>=0&&!a[o];)o--;let s=o>=0?a.slice(0,o+1).join(``):``,c=this._value.length,l=this._value;this._value=s,this.setValue(s),this.input&&(this.input.value=s),this.setCaretIndex(Math.min(r+n.length,i-1)),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.maybeDispatchComplete(s.length===i&&c<i),this.requestUpdate(`value`,l)}handleFocus(){this._focused=!0,this.setCaretIndex(this._pendingClickIndex??Math.min(this._value.length,this.effectiveLength-1))}handleSelect(){if(!this.input)return;let e=this.input.selectionStart??0,t=this.input.selectionEnd??e;t-e>1?(this._selectionAnchor=e,this._activeIndex=t):this._selectionAnchor!==-1&&(this._selectionAnchor=-1)}handleBlur(){this._focused=!1,this.setCaretIndex(-1),this._value!==this._lastChangeValue&&(this._lastChangeValue=this._value,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})))}segmentIndexAt(e){let t=e.closest(`[part~="segment"]`);if(!t||!this.shadowRoot)return null;let n=[...this.shadowRoot.querySelectorAll(`[part~="segment"]`)].indexOf(t);return n>=0?Math.min(n,this._value.length):null}handleSegmentsPointerDown(e){this.disabled||(this._pendingClickIndex=this.segmentIndexAt(e.target))}handleSegmentsClick(e){if(this.disabled)return;this.input?.focus();let t=this.segmentIndexAt(e.target);t!==null&&this.setCaretIndex(t),this._pendingClickIndex=null}clear(){this.value=``,this.dispatchEvent(new j),this.focus()}focus(e){this.input?.focus(e)}blur(){this.input?.blur()}select(){this.input?.select()}render(){let e=this.hasSlotController.test(`label`),n=this.hasSlotController.test(`hint`),r=this.label?!0:!!e,i=this.hint?!0:!!n,a=[...this._value],o=this.parsedFormat,s=this._activeIndex,c=this.hasSelection?[Math.min(this._selectionAnchor,s),Math.max(this._selectionAnchor,s)]:null,l=0;return t`
      <label
        id="label"
        part="label"
        class=${T({label:!0,"has-label":r})}
        for="hidden-input"
        aria-hidden=${r?`false`:`true`}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div
        part="segments"
        class="segments"
        role="group"
        aria-labelledby="label"
        @pointerdown=${this.handleSegmentsPointerDown}
        @click=${this.handleSegmentsClick}
      >
        ${o.map(e=>{if(e.type===`separator`)return t`<span part="segment-literal" class="segment-literal" aria-hidden="true">${e.char}</span>`;let n=l++,r=a[n]??``,i=!!r,o=!this.readonly&&c!==null&&n>=c[0]&&n<c[1],u=!this.readonly&&c===null&&n===s,d=i&&this.mask;return t`
            <div
              part="segment"
              class=${T({segment:!0,"segment--active":u,"segment--selected":o,"segment--filled":i,"segment--masked":d,"segment--mask-hint":!i&&this.withMask})}
              aria-hidden="true"
            >
              ${d?``:r} ${u&&!r?t`<span class="caret"></span>`:``}
            </div>
          `})}

        <input
          id="hidden-input"
          class="hidden-input"
          type="text"
          .value=${ee(this._value)}
          minlength=${this.effectiveLength}
          autocomplete=${this.autocomplete}
          inputmode=${this.type===`numeric`?`numeric`:`text`}
          aria-describedby="hint"
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?autofocus=${this.autofocus}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
          @paste=${this.handlePaste}
          @focus=${this.handleFocus}
          @blur=${this.handleBlur}
          @select=${this.handleSelect}
        />
      </div>

      <slot
        id="hint"
        part="hint"
        name="hint"
        class=${T({hint:!0,"has-slotted":i})}
        aria-hidden=${i?`false`:`true`}
        >${this.hint}</slot
      >
    `}},H.shadowRootOptions={...v.shadowRootOptions,delegatesFocus:!0},H.css=[b,O,B],s([d(`.hidden-input`)],H.prototype,`input`,2),s([d(`.segments`)],H.prototype,`segmentsContainer`,2),s([f()],H.prototype,`_focused`,2),s([f()],H.prototype,`_activeIndex`,2),s([f()],H.prototype,`_selectionAnchor`,2),s([a({attribute:`value`,reflect:!0})],H.prototype,`defaultValue`,2),s([a({type:Number,reflect:!0})],H.prototype,`length`,2),s([a({reflect:!0})],H.prototype,`appearance`,2),s([a({reflect:!0})],H.prototype,`type`,2),s([a({type:Boolean,reflect:!0})],H.prototype,`mask`,2),s([a({reflect:!0})],H.prototype,`case`,2),s([a({reflect:!0})],H.prototype,`size`,2),s([p(`size`)],H.prototype,`handleSizeChange`,1),s([a()],H.prototype,`label`,2),s([a()],H.prototype,`hint`,2),s([a()],H.prototype,`format`,2),s([a({reflect:!0})],H.prototype,`autocomplete`,2),s([a({type:Boolean,reflect:!0})],H.prototype,`required`,2),s([a({type:Boolean,reflect:!0})],H.prototype,`readonly`,2),s([a({type:Boolean,reflect:!0})],H.prototype,`autosubmit`,2),s([a({type:Boolean})],H.prototype,`autofocus`,2),s([a({type:Boolean,attribute:`with-mask`,reflect:!0})],H.prototype,`withMask`,2),H=s([l(`wa-otp-input`)],H),H.disableWarning?.(`change-in-update`)})))()}function W(){return(W=e((()=>{U(),V(),D(),_(),S(),u()})))()}var G,K,q,J;function Y(){return(Y=e((()=>{W(),i(),ie(),ne(),G=6,K=k(H),q={checkValidity(e){let{value:t,length:n}=e,r=t===``||t.length>=n;return{isValid:r,message:r?``:`incomplete`,invalidKeys:r?[]:[`tooShort`]}}},J=class extends K{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0},length:{type:Number,reflect:!0},type:{reflect:!0},autosubmit:{type:Boolean,reflect:!0}};static css=[H.css,re,ae,n`
			.has-label {
				display: block;
				overflow-wrap: anywhere;
			}

			/* Les cases rétrécissent avant de défiler sur un petit écran */
			.segments {
				display: flex;
				/* La place de l'anneau de focus, à droite, élargirait la page quand les cases la remplissent */
				max-inline-size: calc(100% + var(--focus-ring-bleed));
			}

			.segment {
				flex: 0 1 var(--segment-size, var(--wa-form-control-height));
				inline-size: var(--segment-size, var(--wa-form-control-height));
				block-size: var(--segment-size, var(--wa-form-control-height));
				min-inline-size: var(--wa-space-l);
				color: var(--wa-form-control-value-color);
			}

			@media (prefers-reduced-motion: reduce) {
				.caret {
					animation: none;
				}
			}

			@media (forced-colors: active) {
				.segments:not(:focus-within) .segment,
				.segment:not(.segment--active, .segment--selected) {
					outline: none;
				}
			}
		`];static get validators(){return[...super.validators,q]}constructor(){super(),this.addEventListener(`wa-complete`,this.relayComplete),this.withoutLabel=!1,m(this)}willUpdate(e){this.length=Math.max(1,Math.round(F(this.length,G))),super.willUpdate(e)}updated(e){super.updated(e);let t=this.shadowRoot?.querySelector(`.segments`);t?.removeAttribute(`role`),t?.removeAttribute(`aria-labelledby`)}filterAndTransform(e){return super.filterAndTransform(String(e??``))}handleKeyDown(e){let t=this.value.length-1,n=this._activeIndex>=t&&!this.hasSelection;e.key!==`Backspace`||e.isComposing||this.readonly||!n?super.handleKeyDown(e):(e.preventDefault(),t<0||(this.spliceValue(t),this.setCaretIndex(t)))}handlePaste(e){let t=this.filterAndTransform(e.clipboardData?.getData(`text/plain`)),n=t.length>=this.length;if(t&&!this.readonly&&(n||this.hasSelection)){let e=n?0:Math.min(this._selectionAnchor,this._activeIndex);this._value=this.value.slice(0,e),this.setCaretIndex(e)}super.handlePaste(e)}validationTerm(e){if(!e.tooShort)return super.validationTerm(e);let t=this.length-this.value.length;return this.localize.adsTerm(this.type===`numeric`?`missingDigits`:`missingCharacters`,t)}relayComplete=e=>{if(e.target!==this)return;e.stopImmediatePropagation();let t=new CustomEvent(`ads-complete`,{detail:{value:this.value},bubbles:!0,cancelable:!0}),n=this.dispatchEvent(t);if(n&&this.autosubmit&&!this.hasSubmitButton)this.submitForm();else if(n)return;e.preventDefault()};get hasSubmitButton(){return Array.from(this.form?.elements??[]).some(e=>`type`in e&&e.type===`submit`)}async submitForm(){await this.updateComplete,this.updateValidity(),this.form?.requestSubmit()}},customElements.define(`ads-otp-input`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{i(),Y(),X={title:`Composants/ads-otp-input`,component:`ads-otp-input`,args:{label:`Code de connexion`,hint:`Envoyé par SMS au 06 •• •• •• 42`,error:``,name:`code`,value:``,required:!0,disabled:!1,readonly:!1,size:`medium`,length:6,type:`numeric`,autosubmit:!1,withoutLabel:!1,lang:``,labelSlot:``,hintSlot:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`select`,options:[`small`,`medium`,`large`]},length:{control:`number`},type:{control:`select`,options:[`numeric`,`alphanumeric`]},autosubmit:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]},labelSlot:{control:`text`,description:`Slot label`,table:{category:`slots`}},hintSlot:{control:`text`,description:`Slot hint`,table:{category:`slots`}}},render:e=>t`<ads-otp-input
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??r}
			value=${e.value}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			length=${e.length}
			type=${e.type}
			?autosubmit=${e.autosubmit}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
			>${e.labelSlot?t`<span slot="label">${e.labelSlot}</span>`:r}${e.hintSlot?t`<span slot="hint">${e.hintSlot}</span>`:r}</ads-otp-input
		>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};