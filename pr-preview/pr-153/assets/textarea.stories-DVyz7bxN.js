import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{i as a,n as o,t as s}from"./chunk.I44XFDAB-55LtOtLy.js";import{a as c,c as l,f as u,i as d,m as f,p,r as m,u as h}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as g}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as _,t as v}from"./chunk.R7QX4M6R-Dai-OGUT.js";import{n as y,t as b}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as ee,n as x,r as S,t as C}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as w,t as T}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as E,t as D}from"./class-map-BAdROByN.js";import{r as O,t as k}from"./if-defined-BWhk_Lh8.js";import{n as A,t as j}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{r as M,t as N}from"./live-BSuIG7Jm.js";import{a as P,i as F,n as I,r as L,t as R}from"./form-field-BqCF802f.js";import{n as z}from"./default-options-CATmW9KE.js";import{n as B,t as V}from"./chunk.HEEBTYY6-HEEfd5iY.js";var H;function U(){return(U=e((()=>{i(),H=n`
  :host {
    border-width: 0;
  }

  .textarea {
    display: grid;
    align-items: center;
    margin: 0;
    border: none;
    outline: none;
    cursor: inherit;
    font: inherit;
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    -webkit-appearance: none;
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    &:focus-within {
      outline-color: var(--wa-color-focus);
    }

    /* Style disabled textareas */
    &:has(:disabled) {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .textarea {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .textarea {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .textarea {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  textarea {
    display: block;
    width: 100%;
    border: none;
    background: transparent;
    font: inherit;
    color: inherit;
    cursor: inherit;
    scroll-padding-block: var(--wa-form-control-padding-block);
    padding: calc(var(--wa-form-control-padding-block) - ((1lh - 1em) / 2)) var(--wa-form-control-padding-inline); /* accounts for the larger line height of textarea content */
    min-height: calc(var(--wa-form-control-height) - var(--border-width) * 2);
    box-shadow: none;
    margin: 0;

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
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

    &:focus {
      outline: none;
    }
  }

  /* Shared textarea and size-adjuster positioning */
  .control,
  .size-adjuster {
    grid-area: 1 / 1 / 2 / 2;
  }

  .size-adjuster {
    visibility: hidden;
    pointer-events: none;
    opacity: 0;
    padding: 0;
  }

  textarea::-webkit-search-decoration,
  textarea::-webkit-search-cancel-button,
  textarea::-webkit-search-results-button,
  textarea::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  /*
   * Resize types
   */

  :host([resize='none']) textarea {
    resize: none;
  }

  textarea,
  :host([resize='vertical']) textarea {
    resize: vertical;
  }

  :host([resize='horizontal']) textarea {
    resize: horizontal;
  }

  :host([resize='both']) textarea {
    resize: both;
  }

  :host([resize='auto']) textarea {
    height: auto;
    resize: none;
    overflow-y: hidden;
  }

  /*
   * Footer (hint + character count)
   */

  /*
   * This element carries the hint part, so the shared form control styles apply to it. Those styles set display:block
   * and hide the element when it has no hint, both of which have to be undone when a character count is present.
   */
  .footer.has-slotted,
  .footer.has-count {
    display: flex;
    align-items: baseline;
    gap: 1em;
  }

  /* Slots default to display:contents, which would leave the hint unable to shrink below its content */
  .footer.has-count .hint {
    display: block;
    flex: 1 1 auto;
    min-width: 0;
  }

  .count {
    flex: 0 0 auto;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);
    margin-inline-start: auto;
  }
`})))()}var W;function G(){return(G=e((()=>{U(),V(),A(),_(),y(),S(),w(),C(),o(),f(),i(),d(),D(),k(),N(),W=class extends b{constructor(){super(...arguments),this.assumeInteractionOn=[`blur`,`input`],this.hasSlotController=new T(this,`hint`,`label`),this.localize=new s(this),this.announcedCountText=``,this.title=``,this.name=null,this._value=null,this.defaultValue=this.getAttribute(`value`)??``,this.size=`m`,this.appearance=`outlined`,this.label=``,this.hint=``,this.placeholder=``,this.rows=4,this.resize=`vertical`,this.disabled=!1,this.readonly=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1,this.withCount=!1,this.lastObservedWidth=0}static get validators(){return[...super.validators,v()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}handleSizeChange(){ee(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{if(this.setTextareaDimensions(),this.updateResizeObserver(),this.didSSR&&this.input&&this.value!==this.input.value){let e=this.input.value;this.value=e}})}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.countAnnounceTimeout),this.resizeObserver?.disconnect(),this.resizeObserver=void 0}updateFormValue(e){e==null?this.setValue(``,null):super.updateFormValue(e)}updateResizeObserver(){let e=this.resize!==`none`;this.resizeObserver&&=(this.resizeObserver.disconnect(),void 0),e&&this.input&&(this.resize===`auto`?(this.resizeObserver=new ResizeObserver(e=>{let t=e[0]?.contentRect.width??0;t!==this.lastObservedWidth&&(this.lastObservedWidth=t,requestAnimationFrame(()=>this.setTextareaDimensions()))}),this.resizeObserver.observe(this)):(this.resizeObserver=new ResizeObserver(()=>this.setTextareaDimensions()),this.resizeObserver.observe(this.input)))}handleBlur(){this.checkValidity()}handleChange(e){this.valueHasChanged=!0,this.value=this.input.value,this.setTextareaDimensions(),this.checkValidity(),this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleInput(e){this.valueHasChanged=!0,this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0}),this.scheduleCountAnnouncement()}scheduleCountAnnouncement(){clearTimeout(this.countAnnounceTimeout),this.countAnnounceTimeout=setTimeout(()=>{let e=(this.value??``).length;this.announcedCountText=this.maxlength==null?this.localize.term(`numCharacters`,e):this.localize.term(`numCharactersRemaining`,this.maxlength-e)},1e3)}setTextareaDimensions(){if(this.resize===`none`)this.wrapper.style.width=``,this.wrapper.style.height=``;else if(this.resize===`auto`){this.sizeAdjuster.style.height=`${this.input.clientHeight}px`,this.input.style.height=`auto`;let e=this.input.scrollHeight;this.input.style.height=`${e}px`,this.sizeAdjuster.style.height=`${e}px`,this.wrapper.style.width=``,this.wrapper.style.height=``}else{if(this.input.style.width){let e=Number(this.input.style.width.split(/px/)[0])+2;this.wrapper.style.width=`${e}px`}if(this.input.style.height){let e=Number(this.input.style.height.split(/px/)[0])+2;this.wrapper.style.height=`${e}px`}}}handleRowsChange(){this.setTextareaDimensions()}async handleValueChange(){await this.updateComplete,this.checkValidity(),this.setTextareaDimensions()}updated(e){e.has(`resize`)&&(this.setTextareaDimensions(),this.updateResizeObserver()),super.updated(e),e.has(`value`)&&this.customStates.set(`blank`,!this.value)}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(e){if(e)typeof e.top==`number`&&(this.input.scrollTop=e.top),typeof e.left==`number`&&(this.input.scrollLeft=e.left);else return{top:this.input.scrollTop,left:this.input.scrollLeft}}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value,this.setTextareaDimensions())}formResetCallback(){this._value=null,this.input&&(this.input.value=this.value||``),super.formResetCallback()}render(){let e=this.hasSlotController.test(`label`,`withLabel`),n=this.hasSlotController.test(`hint`,`withHint`),r=this.label?!0:!!e,i=this.hint?!0:!!n,a=(this.value??``).length,o=this.maxlength==null?this.localize.term(`numCharacters`,a):this.localize.term(`numCharactersRemaining`,this.maxlength-a);return t`
      <label
        part="form-control-label label"
        class=${E({label:!0,"has-label":r})}
        for="input"
        aria-hidden=${r?`false`:`true`}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div part="base textarea-wrapper" class="textarea">
        <textarea
          part="textarea"
          id="input"
          class="control"
          title=${this.title}
          name=${O(this.name)}
          .value=${M(this.value)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${O(this.placeholder)}
          rows=${O(this.rows)}
          minlength=${O(this.minlength)}
          maxlength=${O(this.maxlength)}
          autocapitalize=${O(this.autocapitalize)}
          autocorrect=${O(this.autocorrect)}
          autocomplete=${O(this.autocomplete)}
          ?autofocus=${this.autofocus}
          spellcheck=${O(this.spellcheck)}
          enterkeyhint=${O(this.enterkeyhint)}
          inputmode=${O(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @blur=${this.handleBlur}
        ></textarea>

        <!-- This "adjuster" exists to prevent layout shifting. https://github.com/shoelace-style/shoelace/issues/2180 -->
        <div part="textarea-adjuster" class="size-adjuster" ?hidden=${this.resize!==`auto`}></div>
      </div>

      <div
        part="hint"
        class=${E({footer:!0,"has-count":this.withCount,"has-slotted":i})}
      >
        <slot id="hint" name="hint" class="hint" aria-hidden=${i?`false`:`true`}>${this.hint}</slot>

        ${this.withCount?t`
              <div part="count" class="count" aria-hidden="true">${o}</div>
              <div class="wa-visually-hidden-force" aria-live="polite">${this.announcedCountText}</div>
            `:``}
      </div>
    `}},W.css=[H,j,x,B],p([l()],W.prototype,`announcedCountText`,2),p([c(`.control`)],W.prototype,`input`,2),p([c(`[part~="textarea-wrapper"]`)],W.prototype,`wrapper`,2),p([c(`[part~="textarea-wrapper"]`)],W.prototype,`base`,2),p([c(`.size-adjuster`)],W.prototype,`sizeAdjuster`,2),p([h()],W.prototype,`title`,2),p([h({reflect:!0})],W.prototype,`name`,2),p([l()],W.prototype,`value`,1),p([h({attribute:`value`,reflect:!0})],W.prototype,`defaultValue`,2),p([h({reflect:!0})],W.prototype,`size`,2),p([g(`size`)],W.prototype,`handleSizeChange`,1),p([h({reflect:!0})],W.prototype,`appearance`,2),p([h()],W.prototype,`label`,2),p([h({attribute:`hint`})],W.prototype,`hint`,2),p([h()],W.prototype,`placeholder`,2),p([h({type:Number})],W.prototype,`rows`,2),p([h({reflect:!0})],W.prototype,`resize`,2),p([h({type:Boolean})],W.prototype,`disabled`,2),p([h({type:Boolean,reflect:!0})],W.prototype,`readonly`,2),p([h({type:Boolean,reflect:!0})],W.prototype,`required`,2),p([h({type:Number})],W.prototype,`minlength`,2),p([h({type:Number})],W.prototype,`maxlength`,2),p([h()],W.prototype,`autocapitalize`,2),p([h({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`off`),toAttribute:e=>e?`on`:`off`}})],W.prototype,`autocorrect`,2),p([h()],W.prototype,`autocomplete`,2),p([h({type:Boolean})],W.prototype,`autofocus`,2),p([h()],W.prototype,`enterkeyhint`,2),p([h({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],W.prototype,`spellcheck`,2),p([h()],W.prototype,`inputmode`,2),p([h({attribute:`with-label`,type:Boolean})],W.prototype,`withLabel`,2),p([h({attribute:`with-hint`,type:Boolean})],W.prototype,`withHint`,2),p([h({attribute:`with-count`,type:Boolean,reflect:!0})],W.prototype,`withCount`,2),p([g(`rows`,{waitUntilFirstUpdate:!0})],W.prototype,`handleRowsChange`,1),p([g(`value`,{waitUntilFirstUpdate:!0})],W.prototype,`handleValueChange`,1),W=p([u(`wa-textarea`)],W),W.disableWarning?.(`change-in-update`)})))()}function K(){return(K=e((()=>{G(),U(),V(),A(),y(),C(),o(),a(),m()})))()}var q,J;function Y(){return(Y=e((()=>{K(),i(),I(),P(),q=R(W),J=class extends q{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},placeholder:{reflect:!0},rows:{type:Number,reflect:!0},resize:{reflect:!0},minlength:{type:Number,reflect:!0},maxlength:{type:Number,reflect:!0},withCount:{type:Boolean,attribute:`with-count`,reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0}};static css=[W.css,F,L,n`
			textarea {
				color: var(--wa-form-control-value-color);
			}

			.count {
				font-size: var(--wa-font-size-xs);
			}
		`];constructor(){super(),this.rows=3,this.resize=`auto`,this.withoutLabel=!1,z(this)}formResetCallback(){super.formResetCallback(),this.announcedCountText=``,this.requestUpdate(`value`)}updated(e){super.updated(e);for(let e of this.shadowRoot?.querySelectorAll(`.count, .count + *`)??[])e.lang=this.localize.lang()}handleBlur(){}handleChange(e){this.relayNativeEvent(e,{bubbles:!0,composed:!0})}async handleValueChange(){await this.updateComplete,this.setTextareaDimensions()}validationTerm(e){return e.tooShort?this.localize.adsTerm(`tooShort`,this.minlength??0):e.tooLong?this.localize.adsTerm(`tooLong`,this.maxlength??0):super.validationTerm(e)}},customElements.define(`ads-textarea`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{i(),Y(),X={title:`Composants/ads-textarea`,component:`ads-textarea`,args:{label:`Votre demande`,hint:`Lieu, dates et nombre de personnes`,error:``,name:`demande`,value:``,required:!1,disabled:!1,readonly:!1,size:`medium`,placeholder:``,rows:3,resize:`auto`,minlength:void 0,maxlength:200,withCount:!0,withoutLabel:!1,lang:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`select`,options:[`small`,`medium`,`large`]},placeholder:{control:`text`},rows:{control:`number`},resize:{control:`select`,options:[`auto`,`vertical`,`none`]},minlength:{control:`number`},maxlength:{control:`number`},withCount:{control:`boolean`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>t`<ads-textarea
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??r}
			value=${e.value??r}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			placeholder=${e.placeholder}
			rows=${e.rows}
			resize=${e.resize}
			minlength=${e.minlength??r}
			maxlength=${e.maxlength??r}
			?with-count=${e.withCount}
			?without-label=${e.withoutLabel}
			lang=${e.lang}
		></ads-textarea>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};