import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,u as r}from"./iframe-DKqsr4c5.js";import{c as i,h as a,i as o,t as s}from"./lit-C-yi4tJF.js";import{a as c,c as l,f as u,i as d,m as f,p,r as ee,u as m}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as te}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as h,t as g}from"./chunk.QZIJJDLY-DPqT2etc.js";import{i as _,n as v,r as y,t as b}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as x,t as ne}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as S,t as re}from"./class-map-BAdROByN.js";import{n as C,t as w}from"./chunk.JPBXG7RE-mBEHgmBk.js";import{a as ie,i as T,n as E,t as D}from"./form-field-CGcXhIAN.js";import{n as ae}from"./default-options-CATmW9KE.js";import{n as oe,t as O}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as se,r as ce}from"./chunk.YCAMRFQL-BwuwTOwM.js";import{l as le,n as ue}from"./chunk.VPYLFBIX-CyWN6vFS.js";import{n as k}from"./number-or-DFSp2e02.js";import{r as A,t as j}from"./chunk.MHRYUHI3-tFwGKIoh.js";import{t as M}from"./chunk.4LIBWWJL-CIuBEftr.js";import{r as N,t as P}from"./style-map-XFYZL9IW.js";var F;function I(){return(I=e((()=>{s(),F=a`
  :host {
    --track-size: 0.5em;
    --thumb-width: 1.4em;
    --thumb-height: 1.4em;
    --marker-width: 0.1875em;
    --marker-height: 0.1875em;
  }

  :host([orientation='vertical']) {
    width: auto;
  }

  #label:has(~ .vertical) {
    display: block;
    order: 2;
    max-width: none;
    text-align: center;
  }

  #description:has(~ .vertical) {
    order: 3;
    text-align: center;
  }

  /* Add extra space between slider and label, when present */
  #label.has-label ~ #slider {
    &.horizontal {
      margin-block-start: 0.5em;
    }
    &.vertical {
      margin-block-end: 0.5em;
    }
  }

  #slider {
    touch-action: none;

    &:focus {
      outline: none;
    }

    &:focus-visible:not(.disabled) #thumb,
    &:focus-visible:not(.disabled) #thumb-min,
    &:focus-visible:not(.disabled) #thumb-max {
      outline: var(--wa-focus-ring);
      /* intentionally no offset due to border */
    }
  }

  #track {
    position: relative;
    border-radius: 9999px;
    background: var(--wa-color-neutral-fill-normal);
    isolation: isolate;
  }

  /* Orientation */
  .horizontal #track {
    height: var(--track-size);
  }

  .vertical #track {
    order: 1;
    width: var(--track-size);
    height: 200px;
  }

  /* Disabled */
  .disabled #track {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* Indicator */
  #indicator {
    position: absolute;
    border-radius: inherit;
    background-color: var(--wa-form-control-activated-color);

    &:dir(ltr) {
      right: calc(100% - max(var(--start), var(--end)));
      left: min(var(--start), var(--end));
    }

    &:dir(rtl) {
      right: min(var(--start), var(--end));
      left: calc(100% - max(var(--start), var(--end)));
    }
  }

  .horizontal #indicator {
    top: 0;
    height: 100%;
  }

  .vertical #indicator {
    top: calc(100% - var(--end));
    bottom: var(--start);
    left: 0;
    width: 100%;
  }

  /* Thumbs */
  #thumb,
  #thumb-min,
  #thumb-max {
    z-index: 3;
    position: absolute;
    width: var(--thumb-width);
    height: var(--thumb-height);
    border: solid 0.125em var(--wa-color-surface-default);
    border-radius: 50%;
    background-color: var(--wa-form-control-activated-color);
    cursor: pointer;
  }

  .disabled #thumb,
  .disabled #thumb-min,
  .disabled #thumb-max {
    cursor: inherit;
  }

  .horizontal #thumb,
  .horizontal #thumb-min,
  .horizontal #thumb-max {
    top: calc(50% - var(--thumb-height) / 2);

    &:dir(ltr) {
      right: auto;
      left: calc(var(--position) - var(--thumb-width) / 2);
    }

    &:dir(rtl) {
      right: calc(var(--position) - var(--thumb-width) / 2);
      left: auto;
    }
  }

  .vertical #thumb,
  .vertical #thumb-min,
  .vertical #thumb-max {
    bottom: calc(var(--position) - var(--thumb-height) / 2);
    left: calc(50% - var(--thumb-width) / 2);
  }

  /* Range-specific thumb styles */
  :host([range]) {
    #thumb-min:focus-visible,
    #thumb-max:focus-visible {
      z-index: 4; /* Ensure focused thumb appears on top */
      outline: var(--wa-focus-ring);
      /* intentionally no offset due to border */
    }
  }

  /* Markers */
  #markers {
    pointer-events: none;
  }

  .marker {
    z-index: 2;
    position: absolute;
    width: var(--marker-width);
    height: var(--marker-height);
    border-radius: 50%;
    background-color: var(--wa-color-surface-default);
  }

  .marker:first-of-type,
  .marker:last-of-type {
    display: none;
  }

  .horizontal .marker {
    top: calc(50% - var(--marker-height) / 2);
    left: calc(var(--position) - var(--marker-width) / 2);
  }

  .vertical .marker {
    top: calc(var(--position) - var(--marker-height) / 2);
    left: calc(50% - var(--marker-width) / 2);
  }

  /* Marker labels */
  #references {
    position: relative;

    slot {
      display: flex;
      justify-content: space-between;
      height: 100%;
    }

    ::slotted(*) {
      color: var(--wa-color-text-quiet);
      font-size: 0.875em;
      line-height: 1;
    }
  }

  .horizontal {
    #references {
      margin-block-start: 0.5em;
    }
  }

  .vertical {
    display: flex;
    margin-inline: auto;

    #track {
      order: 1;
    }

    #references {
      order: 2;
      width: min-content;
      margin-inline-start: 0.75em;

      slot {
        flex-direction: column;
      }
    }
  }

  .vertical #references slot {
    flex-direction: column;
  }
`})))()}function L(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var R,z;function B(){return(B=e((()=>{R=typeof window<`u`&&`ontouchstart`in window,z=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=e=>{let t=`touches`in e?e.touches[0].clientX:e.clientX,n=`touches`in e?e.touches[0].clientY:e.clientY;this.isDragging||!R&&e.buttons>1||(this.isDragging=!0,e instanceof PointerEvent&&L(this.element,e),document.addEventListener(`pointerup`,this.handleDragStop),document.addEventListener(`pointermove`,this.handleDragMove),document.addEventListener(`pointercancel`,this.handleDragStop),document.addEventListener(`touchend`,this.handleDragStop),document.addEventListener(`touchmove`,this.handleDragMove),document.addEventListener(`touchcancel`,this.handleDragStop),this.options.start(t,n))},this.handleDragStop=e=>{let t=`changedTouches`in e?e.changedTouches[0].clientX:e.clientX,n=`changedTouches`in e?e.changedTouches[0].clientY:e.clientY;this.isDragging=!1,document.removeEventListener(`pointerup`,this.handleDragStop),document.removeEventListener(`pointermove`,this.handleDragMove),document.removeEventListener(`pointercancel`,this.handleDragStop),document.removeEventListener(`touchend`,this.handleDragStop),document.removeEventListener(`touchmove`,this.handleDragMove),document.removeEventListener(`touchcancel`,this.handleDragStop),this.options.stop(t,n)},this.handleDragMove=e=>{let t=`touches`in e?e.touches[0].clientX:e.clientX,n=`touches`in e?e.touches[0].clientY:e.clientY;window.getSelection()?.removeAllRanges(),this.options.move(t,n)},this.element=e,this.options={start:()=>void 0,stop:()=>void 0,move:()=>void 0,...t},this.start()}start(){this.isActive||=(this.element.addEventListener(`pointerdown`,this.handleDragStart),R&&this.element.addEventListener(`touchstart`,this.handleDragStart),!0)}stop(){document.removeEventListener(`pointerup`,this.handleDragStop),document.removeEventListener(`pointermove`,this.handleDragMove),document.removeEventListener(`pointercancel`,this.handleDragStop),document.removeEventListener(`touchend`,this.handleDragStop),document.removeEventListener(`touchmove`,this.handleDragMove),document.removeEventListener(`touchcancel`,this.handleDragStop),this.element.removeEventListener(`pointerdown`,this.handleDragStart),R&&this.element.removeEventListener(`touchstart`,this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e===void 0?!this.isActive:e)?this.start():this.stop()}}})))()}function V(e,t,n){let r=(e-t)/n;return Math.abs(r-Math.round(r))>1e-9}var H,U;function W(){return(W=e((()=>{I(),j(),B(),oe(),C(),h(),y(),x(),b(),n(),f(),s(),d(),re(),P(),H=()=>({observedAttributes:[`min`,`max`,`step`],checkValidity(e){let t={message:``,isValid:!0,invalidKeys:[]},n=(e,t,n,r)=>{if(typeof document>`u`)return``;let i=document.createElement(`input`);return i.type=`range`,i.min=String(t),i.max=String(n),i.step=String(r),i.value=String(e),i.checkValidity(),i.validationMessage};if(e.isRange){let r=e.minValue,i=e.maxValue;if(r<e.min)return t.isValid=!1,t.invalidKeys.push(`rangeUnderflow`),t.message=n(r,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(i>e.max)return t.isValid=!1,t.invalidKeys.push(`rangeOverflow`),t.message=n(i,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let a=V(r,e.min,e.step),o=V(i,e.min,e.step);if(a||o)return t.isValid=!1,t.invalidKeys.push(`stepMismatch`),t.message=n(a?r:i,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}else{let r=e.value;if(r<e.min)return t.isValid=!1,t.invalidKeys.push(`rangeUnderflow`),t.message=n(r,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push(`rangeOverflow`),t.message=n(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&V(r,e.min,e.step))return t.isValid=!1,t.invalidKeys.push(`stepMismatch`),t.message=n(r,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),U=class extends g{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new ne(this,`hint`,`label`),this.localize=new t(this),this.activeThumb=null,this.lastTrackPosition=null,this.label=``,this.hint=``,this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute(`value`)==null?this.minValue:Number(this.getAttribute(`value`)),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation=`horizontal`,this.size=`m`,this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement=`top`,this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,H()]}get focusableAnchor(){return this.isRange&&this.thumbMin||this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let e=this._value??this.minValue??0;return O(e,this.min,this.maxOnStep)}let e=this._value??this.defaultValue;return O(e,this.min,this.maxOnStep)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){_(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new z(this.thumbMin,{start:()=>{this.activeThumb=`min`,this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set(`dragging`,!0),this.showRangeTooltips()},move:(e,t)=>{this.setThumbValueFromCoordinates(e,t,`min`)},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set(`dragging`,!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new z(this.thumbMax,{start:()=>{this.activeThumb=`max`,this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set(`dragging`,!0),this.showRangeTooltips()},move:(e,t)=>{this.setThumbValueFromCoordinates(e,t,`max`)},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set(`dragging`,!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new z(this.track,{start:(e,t)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb===`min`?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(e,t),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i){if(n>this.maxValue)this.activeThumb=`max`;else if(n<this.minValue)this.activeThumb=`min`;else{let n=this.localize.dir()===`rtl`,r=this.orientation===`vertical`,i=r?t:e,a=this.lastTrackPosition||i;this.lastTrackPosition=i;let o=i>a!==n&&!r||i<a&&r;this.activeThumb=o?`max`:`min`}}else this.activeThumb=r<=i?`min`:`max`;this.valueWhenDraggingStarted=this.activeThumb===`min`?this.minValue:this.maxValue}this.customStates.set(`dragging`,!0),this.setThumbValueFromCoordinates(e,t,this.activeThumb),this.showRangeTooltips()},move:(e,t)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,t,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb===`min`?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set(`dragging`,!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new z(this.slider,{start:(e,t)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set(`dragging`,!0),this.setValueFromCoordinates(e,t),this.showTooltip()},move:(e,t)=>{this.setValueFromCoordinates(e,t)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set(`dragging`,!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){if(this.isRange){if(e.has(`minValue`)||e.has(`maxValue`)||e.has(`min`)||e.has(`max`)||e.has(`step`)){let e=this.maxOnStep;this.minValue=O(this.minValue,this.min,Math.min(this.maxValue,e)),this.maxValue=O(this.maxValue,this.minValue,e)}}else(e.has(`min`)||e.has(`max`)||e.has(`step`)||e.has(`valueHasChanged`))&&this.updateFormValue(this.value);super.willUpdate(e)}updated(e){if(this.isRange&&(e.has(`minValue`)||e.has(`maxValue`))&&this.updateFormValue(),e.has(`disabled`)||e.has(`readonly`)){let e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute(`min-value`)??String(this.min)),this.maxValue=parseFloat(this.getAttribute(`max-value`)??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute(`value`)??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),n=Number(this.min);return e=Math.round((e-n)/t)*t+n,this.roundToStepPrecision(O(e,n,this.maxOnStep))}roundToStepPrecision(e){let t=e=>(String(e).split(`.`)[1]||``).replace(/0+$/g,``).length;return parseFloat(e.toFixed(Math.max(t(Number(this.step)),t(Number(this.min)))))}get maxOnStep(){let e=Number(this.step),t=Number(this.min),n=Number(this.max);if(!(e>0)||!(n>t))return n;let r=Math.floor((n-t)/e+1e-9);return Math.min(n,this.roundToStepPrecision(t+r*e))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let n=this.localize.dir()===`rtl`,r=this.orientation===`vertical`,{top:i,right:a,bottom:o,left:s,height:c,width:l}=this.trackBoundingClientRect,u=r?t:e,d=r?{start:i,end:o,size:c}:{start:s,end:a,size:l},f=(r||n?d.end-u:u-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*f)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e!==this.thumbMin&&e!==this.thumbMax&&this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set(`focused`,!1),this.dispatchEvent(new FocusEvent(`blur`,{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb=`min`:t===this.thumbMax&&(this.activeThumb=`max`),this.showRangeTooltips()):this.showTooltip(),this.customStates.set(`focused`,!0),this.dispatchEvent(new FocusEvent(`focus`,{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()===`rtl`,n=e.target;if(this.disabled||this.readonly||this.isRange&&(n===this.thumbMin?this.activeThumb=`min`:n===this.thumbMax&&(this.activeThumb=`max`),!this.activeThumb))return;let r=this.isRange?this.activeThumb===`min`?this.minValue:this.maxValue:this.value,i=r;switch(e.key){case`ArrowUp`:case t?`ArrowLeft`:`ArrowRight`:e.preventDefault(),i=this.clampAndRoundToStep(r+this.step);break;case`ArrowDown`:case t?`ArrowRight`:`ArrowLeft`:e.preventDefault(),i=this.clampAndRoundToStep(r-this.step);break;case`Home`:e.preventDefault(),i=this.isRange&&this.activeThumb===`min`?this.min:this.isRange?this.minValue:this.min;break;case`End`:e.preventDefault(),i=this.isRange&&this.activeThumb===`min`?this.maxValue:this.maxOnStep;break;case`PageUp`:e.preventDefault();let n=Math.max(r+(this.max-this.min)/10,r+this.step);i=this.clampAndRoundToStep(n);break;case`PageDown`:e.preventDefault();let a=Math.min(r-(this.max-this.min)/10,r-this.step);i=this.clampAndRoundToStep(a);break;case`Enter`:A(e,this);return}i!==r&&(this.isRange?(this.activeThumb===`min`?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),this.updateFormValue()):this.value=O(i,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let n=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,n){let r=this.getValueFromCoordinates(e,t),i=n===`min`?this.minValue:this.maxValue;n===`min`?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),i!==(n===`min`?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById(`tooltip-thumb-min`),t=this.shadowRoot?.getElementById(`tooltip-thumb-max`);this.activeThumb===`min`?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb===`max`&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById(`tooltip-thumb-min`),t=this.shadowRoot?.getElementById(`tooltip-thumb-max`);e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let e=new FormData;e.append(this.name||``,String(this.minValue)),e.append(this.name||``,String(this.maxValue)),this.setValue(e,e)}else super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of M())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=O(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=O(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test(`label`,`withLabel`),t=this.hasSlotController.test(`hint`,`withHint`),n=this.label?!0:!!e,r=this.hint?!0:!!t,a=this.hasSlotController.test(`reference`),o=S({xs:this.size===`xs`,s:this.size===`s`||this.size===`small`,m:this.size===`m`||this.size===`medium`,l:this.size===`l`||this.size===`large`,xl:this.size===`xl`,small:this.size===`small`||this.size===`s`,medium:this.size===`medium`||this.size===`m`,large:this.size===`large`||this.size===`l`,horizontal:this.orientation===`horizontal`,vertical:this.orientation===`vertical`,disabled:this.disabled}),s=[];if(this.withMarkers)for(let e=this.min;e<=this.max;e+=this.step)s.push(this.getPercentageFromValue(e));let c=i`
      <label
        id="label"
        part="label"
        for=${this.isRange?`thumb-min`:`text-box`}
        class=${S({vh:!n,"has-label":n})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=i`
      <div
        id="hint"
        part="hint"
        class=${S({"has-slotted":r})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,u=this.withMarkers?i`
          <div id="markers" part="markers">
            ${s.map(e=>i`<span part="marker" class="marker" style=${N({"--position":`${e}%`})}></span>`)}
          </div>
        `:``,d=a?i`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:``,f=(e,t)=>this.withTooltip?i`
            <wa-tooltip
              id=${`tooltip${e===`thumb`?``:`-`+e}`}
              part="tooltip"
              exportparts="
                base:tooltip__base,
                tooltip:tooltip__tooltip,
                body:tooltip__body,
                tooltip__arrow:tooltip__arrow
              "
              trigger="manual"
              distance=${this.tooltipDistance}
              placement=${this.tooltipPlacement}
              for=${e}
              activation="manual"
              dir=${this.localize.dir()}
            >
              <span aria-hidden="true">
                ${typeof this.valueFormatter==`function`?this.valueFormatter(t):this.localize.number(t)}
              </span>
            </wa-tooltip>
          `:``;if(this.isRange){let e=O(this.getPercentageFromValue(this.minValue),0,100),t=O(this.getPercentageFromValue(this.maxValue),0,100);return i`
        ${c}

        <div id="slider" part="slider" class=${o}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${N({"--start":`${Math.min(e,t)}%`,"--end":`${Math.max(e,t)}%`})}
            ></div>

            ${u}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${N({"--position":`${e}%`})}
              role="slider"
              aria-valuemin=${this.min}
              aria-valuenow=${this.minValue}
              aria-valuetext=${typeof this.valueFormatter==`function`?this.valueFormatter(this.minValue):this.localize.number(this.minValue)}
              aria-valuemax=${this.max}
              aria-label="${this.label?`${this.label} (minimum value)`:`Minimum value`}"
              aria-orientation=${this.orientation}
              aria-disabled=${this.disabled?`true`:`false`}
              aria-readonly=${this.readonly?`true`:`false`}
              tabindex=${this.disabled?-1:0}
              @blur=${this.handleBlur}
              @focus=${this.handleFocus}
              @keydown=${this.handleKeyDown}
            ></span>

            <span
              id="thumb-max"
              part="thumb thumb-max"
              style=${N({"--position":`${t}%`})}
              role="slider"
              aria-valuemin=${this.min}
              aria-valuenow=${this.maxValue}
              aria-valuetext=${typeof this.valueFormatter==`function`?this.valueFormatter(this.maxValue):this.localize.number(this.maxValue)}
              aria-valuemax=${this.max}
              aria-label="${this.label?`${this.label} (maximum value)`:`Maximum value`}"
              aria-orientation=${this.orientation}
              aria-disabled=${this.disabled?`true`:`false`}
              aria-readonly=${this.readonly?`true`:`false`}
              tabindex=${this.disabled?-1:0}
              @blur=${this.handleBlur}
              @focus=${this.handleFocus}
              @keydown=${this.handleKeyDown}
            ></span>
          </div>

          ${d} ${l}
        </div>

        ${f(`thumb-min`,this.minValue)} ${f(`thumb-max`,this.maxValue)}
      `}{let e=O(this.getPercentageFromValue(this.value),0,100),t=O(this.getPercentageFromValue(typeof this.indicatorOffset==`number`?this.indicatorOffset:this.min),0,100);return i`
        ${c}

        <div
          id="slider"
          part="slider"
          class=${o}
          role="slider"
          aria-disabled=${this.disabled?`true`:`false`}
          aria-readonly=${this.disabled?`true`:`false`}
          aria-orientation=${this.orientation}
          aria-valuemin=${this.min}
          aria-valuenow=${this.value}
          aria-valuetext=${typeof this.valueFormatter==`function`?this.valueFormatter(this.value):this.localize.number(this.value)}
          aria-valuemax=${this.max}
          aria-labelledby="label"
          aria-describedby="hint"
          tabindex=${this.disabled?-1:0}
          @blur=${this.handleBlur}
          @focus=${this.handleFocus}
          @keydown=${this.handleKeyDown}
        >
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${N({"--start":`${t}%`,"--end":`${e}%`})}
            ></div>

            ${u}
            <span id="thumb" part="thumb" style=${N({"--position":`${e}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${f(`thumb`,this.value)}
      `}}},U.formAssociated=!0,U.observeSlots=!0,U.css=[v,w,F],p([c(`#slider`)],U.prototype,`slider`,2),p([c(`#thumb`)],U.prototype,`thumb`,2),p([c(`#thumb-min`)],U.prototype,`thumbMin`,2),p([c(`#thumb-max`)],U.prototype,`thumbMax`,2),p([c(`#track`)],U.prototype,`track`,2),p([c(`#tooltip`)],U.prototype,`tooltip`,2),p([m()],U.prototype,`label`,2),p([m({attribute:`hint`})],U.prototype,`hint`,2),p([m({reflect:!0})],U.prototype,`name`,2),p([m({type:Number,attribute:`min-value`})],U.prototype,`minValue`,2),p([m({type:Number,attribute:`max-value`})],U.prototype,`maxValue`,2),p([m({attribute:`value`,reflect:!0,type:Number})],U.prototype,`defaultValue`,2),p([l()],U.prototype,`value`,1),p([m({type:Boolean,reflect:!0})],U.prototype,`range`,2),p([m({type:Boolean})],U.prototype,`disabled`,2),p([m({type:Boolean,reflect:!0})],U.prototype,`readonly`,2),p([m({reflect:!0})],U.prototype,`orientation`,2),p([m({reflect:!0})],U.prototype,`size`,2),p([te(`size`)],U.prototype,`handleSizeChange`,1),p([m({attribute:`indicator-offset`,type:Number})],U.prototype,`indicatorOffset`,2),p([m({type:Number})],U.prototype,`min`,2),p([m({type:Number})],U.prototype,`max`,2),p([m({type:Number})],U.prototype,`step`,2),p([m({type:Boolean})],U.prototype,`autofocus`,2),p([m({attribute:`tooltip-distance`,type:Number})],U.prototype,`tooltipDistance`,2),p([m({attribute:`tooltip-placement`,reflect:!0})],U.prototype,`tooltipPlacement`,2),p([m({attribute:`with-markers`,type:Boolean})],U.prototype,`withMarkers`,2),p([m({attribute:`with-tooltip`,type:Boolean})],U.prototype,`withTooltip`,2),p([m({attribute:`with-label`,type:Boolean})],U.prototype,`withLabel`,2),p([m({attribute:`with-hint`,type:Boolean})],U.prototype,`withHint`,2),p([m({attribute:!1})],U.prototype,`valueFormatter`,2),U=p([u(`wa-slider`)],U)})))()}function G(){return(G=e((()=>{W(),I(),se(),ce(),ue(),le(),B(),C(),h(),b(),n(),r(),ee()})))()}function de(e){e.stopPropagation()}function fe(e){e.isTrusted||e.stopImmediatePropagation()}var K,q,J;function Y(){return(Y=e((()=>{G(),s(),E(),ie(),K=D(U),q=[`wa-show`,`wa-after-show`,`wa-hide`,`wa-after-hide`,`wa-reposition`],J=class extends K{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},readonly:{type:Boolean,reflect:!0},size:{reflect:!0},lang:{reflect:!0},min:{type:Number,reflect:!0},max:{type:Number,reflect:!0},step:{type:Number,reflect:!0},range:{type:Boolean,reflect:!0},minValue:{type:Number,attribute:`min-value`},maxValue:{type:Number,attribute:`max-value`},minLabel:{attribute:`min-label`,reflect:!0},maxLabel:{attribute:`max-label`,reflect:!0},withMarkers:{type:Boolean,attribute:`with-markers`,reflect:!0},withTooltip:{type:Boolean,attribute:`with-tooltip`,reflect:!0},valueFormatter:{attribute:!1}};static css=[U.css,T,a`
			/* Cible d'au moins 24 pixels, même pour un petit curseur (WCAG 2.5.8) */
			:host {
				--thumb-width: max(var(--wa-space-l), 1.4em);
				--thumb-height: max(var(--wa-space-l), 1.4em);
			}

			.has-label {
				display: block;
				overflow-wrap: anywhere;
			}

			#track {
				background: var(--wa-form-control-border-color);
			}

			:host([readonly]) {
				--wa-form-control-activated-color: var(--wa-color-text-quiet);
			}

			:host([readonly]) :is(#thumb, #thumb-min, #thumb-max) {
				cursor: default;
			}

			:host(:is(:state(user-invalid), [error]:not([error=""]))) {
				--wa-form-control-activated-color: var(--wa-color-danger-fill-loud);
			}

			:host(:disabled) {
				--wa-form-control-activated-color: var(--ads-disabled-border);
				--wa-form-control-border-color: var(--ads-disabled-fill);
			}

			.disabled #track {
				opacity: 1;
			}

			@media (forced-colors: active) {
				#track {
					border: var(--wa-border-width-s) solid CanvasText;
				}

				#indicator,
				#thumb,
				#thumb-min,
				#thumb-max {
					background-color: Highlight;
					forced-color-adjust: none;
				}

				.disabled :is(#indicator, #thumb, #thumb-min, #thumb-max) {
					background-color: GrayText;
				}
			}
		`];static get validators(){return super.validators.filter(({observedAttributes:e})=>!e?.includes(`step`))}constructor(){super(),Object.assign(this,{minValue:void 0,maxValue:void 0}),this.minLabel=``,this.maxLabel=``;for(let e of[`focus`,`blur`])this.addEventListener(e,fe);ae(this)}connectedCallback(){super.connectedCallback();for(let e of q)this.shadowRoot?.addEventListener(e,de);for(let e of[`pointerdown`,`touchstart`])this.shadowRoot?.addEventListener(e,this.keepValueOnHint,{capture:!0})}willUpdate(e){this.normalizeScale(),super.willUpdate(e)}normalizeScale(){this.min=k(this.min,0),this.max=k(this.max,100);let e=k(this.step,1);this.step=e>0?e:1,this.minValue=k(this.minValue,this.min),this.maxValue=k(this.maxValue,this.max),Number.isNaN(this._value)&&(this._value=null)}updated(e){e.get(`range`)!==void 0&&(super.firstUpdated(e),this.updateFormValue(this.value),e.set(`readonly`,!this.readonly)),super.updated(e),this.describeThumbs(),this.nameThumbs()}get thumbs(){return Array.from(this.shadowRoot?.querySelectorAll(`[role="slider"]`)??[])}get describedControl(){return this.thumbs[0]??null}describeThumbs(){let e=this.describedControl?.getAttribute(`aria-invalid`)??null;for(let t of this.thumbs)t.lang=this.localize.lang(),t.setAttribute(`aria-readonly`,String(this.readonly)),t.setAttribute(`aria-describedby`,`hint error`),e?t.setAttribute(`aria-invalid`,e):t.removeAttribute(`aria-invalid`)}async nameThumbs(){if(!this.range)return;let e=this.label||(this.querySelector(`[slot="label"]`)?.textContent.trim()??``),t=[this.minLabel||this.localize.adsTerm(`minimum`),this.maxLabel||this.localize.adsTerm(`maximum`)],{thumbs:n}=this;for(let[r,i]of n.entries())i.ariaLabel=[e,t[r]].filter(Boolean).join(`, `);await Promise.all(Array.from(this.shadowRoot?.querySelectorAll(`wa-tooltip`)??[],e=>e.updateComplete));for(let e of n)e.removeAttribute(`aria-labelledby`)}updateFormValue(e){this.range&&!this.name?this.setValue(null,null):super.updateFormValue(e)}formStateRestoreCallback(e){if(!(e instanceof FormData)){super.formStateRestoreCallback(e);return}let[t,n]=[...e.values()];this.minValue=k(t,this.min),this.maxValue=k(n,this.max)}keepValueOnHint=e=>{let t=this.shadowRoot?.querySelector(`#hint`);t&&e.composedPath().includes(t)&&e.stopPropagation()}},customElements.define(`ads-slider`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{s(),Y(),X={title:`Composants/ads-slider`,component:`ads-slider`,args:{label:`Distance maximale`,hint:`Autour du chantier`,error:``,name:`distance`,value:20,required:!1,disabled:!1,readonly:!1,size:`medium`,min:0,max:100,step:10,range:!1,minValue:20,maxValue:60,minLabel:``,maxLabel:``,withMarkers:!0,withTooltip:!0,lang:``,unit:`km`,labelSlot:``,hintSlot:``,reference:`0 km, 50 km, 100 km`},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},value:{control:`number`},required:{control:`boolean`},disabled:{control:`boolean`},readonly:{control:`boolean`},size:{control:`select`,options:[`small`,`medium`,`large`]},min:{control:`number`},max:{control:`number`},step:{control:`number`},range:{control:`boolean`},minValue:{control:`number`},maxValue:{control:`number`},minLabel:{control:`text`},maxLabel:{control:`text`},withMarkers:{control:`boolean`},withTooltip:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]},valueFormatter:{control:!1},unit:{control:`text`,description:"Unité ajoutée ici par `valueFormatter`"},labelSlot:{control:`text`,description:`Slot label`,table:{category:`slots`}},hintSlot:{control:`text`,description:`Slot hint`,table:{category:`slots`}},reference:{control:`text`,description:`Slot reference : repères séparés par une virgule`,table:{category:`slots`}}},render:e=>i`<ads-slider
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??o}
			value=${e.value}
			?required=${e.required}
			?disabled=${e.disabled}
			?readonly=${e.readonly}
			size=${e.size}
			min=${e.min}
			max=${e.max}
			step=${e.step}
			?range=${e.range}
			min-value=${e.minValue}
			max-value=${e.maxValue}
			min-label=${e.minLabel}
			max-label=${e.maxLabel}
			?with-markers=${e.withMarkers}
			?with-tooltip=${e.withTooltip}
			lang=${e.lang}
			.valueFormatter=${e.unit?t=>`${t.toLocaleString(`fr`)} ${e.unit}`:void 0}
			>${e.labelSlot?i`<span slot="label">${e.labelSlot}</span>`:o}${e.hintSlot?i`<span slot="hint">${e.hintSlot}</span>`:o}${e.reference.split(`,`).filter(Boolean).map(e=>i`<span slot="reference">${e.trim()}</span>`)}</ads-slider
		>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};