import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,l as i,o as a,t as o}from"./lit-C-yi4tJF.js";import{i as s,n as c,t as ee}from"./chunk.I44XFDAB-55LtOtLy.js";import{a as l,c as u,f as d,i as f,m as te,p,r as m,t as h,u as g}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as ne,t as re}from"./i18n-tBUEhA78.js";import{t as ie}from"./icons-DAjjwery.js";import{i as ae,o as _,t as oe}from"./chunk.GLCHG5AS-CLcz8NAS.js";import{a as se,i as ce,n as v,o as le,s as ue,t as de}from"./class-map-BKyJsXrQ.js";import{n as fe,t as pe}from"./visually-hidden-CsdNQmHh.js";import{n as me,t as y}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as he}from"./chunk.F25QOBDY-Bvk7PCEz.js";import{a as b}from"./chunk.JATN5J6W-CVtbcoWb.js";import{n as x}from"./default-options-C6gECsDl.js";function ge(e){return(t,n)=>{let r=typeof t==`function`?t:t[n];Object.assign(r,e)}}var S;function C(){return(C=e((()=>{S=class extends Event{constructor(e){super(`wa-slide-change`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}var w;function T(){return(T=e((()=>{w=class{constructor(e,t){this.timerId=0,this.activeInteractions=0,this.paused=!1,this.stopped=!0,this.pause=()=>{this.activeInteractions++||(this.paused=!0,this.host.requestUpdate())},this.resume=()=>{--this.activeInteractions||(this.paused=!1,this.host.requestUpdate())},e.addController(this),this.host=e,this.tickCallback=t}hostConnected(){this.host.addEventListener(`mouseenter`,this.pause),this.host.addEventListener(`mouseleave`,this.resume),this.host.addEventListener(`focusin`,this.pause),this.host.addEventListener(`focusout`,this.resume),this.host.addEventListener(`touchstart`,this.pause,{passive:!0}),this.host.addEventListener(`touchend`,this.resume)}hostDisconnected(){this.stop(),this.host.removeEventListener(`mouseenter`,this.pause),this.host.removeEventListener(`mouseleave`,this.resume),this.host.removeEventListener(`focusin`,this.pause),this.host.removeEventListener(`focusout`,this.resume),this.host.removeEventListener(`touchstart`,this.pause),this.host.removeEventListener(`touchend`,this.resume)}start(e){this.stop(),this.stopped=!1,this.timerId=window.setInterval(()=>{this.paused||this.tickCallback()},e)}stop(){clearInterval(this.timerId),this.stopped=!0,this.host.requestUpdate()}}})))()}var E;function D(){return(D=e((()=>{o(),E=n`
  :host {
    --aspect-ratio: 16 / 9;
    --scroll-hint: 0px;
    --slide-gap: var(--wa-space-m, 1rem); /* fallback value is necessary */

    display: flex;
  }

  .carousel {
    display: grid;
    grid-template-columns: min-content 1fr min-content;
    grid-template-rows: 1fr min-content;
    grid-template-areas:
      '. slides .'
      '. pagination .';
    gap: var(--wa-space-m);
    align-items: center;
    min-height: 100%;
    min-width: 100%;
    position: relative;
  }

  .pagination {
    grid-area: pagination;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--wa-space-s);
    padding-block: var(--wa-space-3xs);
  }

  .slides {
    grid-area: slides;

    display: grid;
    height: 100%;
    width: 100%;
    align-items: center;
    justify-items: center;
    overflow: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    aspect-ratio: calc(var(--aspect-ratio) * var(--slides-per-page));
    border-radius: var(--wa-border-radius-m);

    --slide-size: calc((100% - (var(--slides-per-page) - 1) * var(--slide-gap)) / var(--slides-per-page));
  }

  /*
   * While a looping carousel that initialized inside a hidden container waits to scroll past its leading clones, hide
   * the slides and pagination to avoid flashing the wrong slide and active dot, then fade them in once the carousel has
   * positioned itself.
   */
  .slides,
  .pagination {
    transition: opacity var(--wa-transition-fast) ease;
  }

  .slides-awaiting-position,
  .pagination-awaiting-position {
    opacity: 0;
    transition: none;
  }

  @media (prefers-reduced-motion) {
    :where(.slides) {
      scroll-behavior: auto;
    }
  }

  .slides-horizontal {
    grid-auto-flow: column;
    grid-auto-columns: var(--slide-size);
    grid-auto-rows: 100%;
    column-gap: var(--slide-gap);
    scroll-snap-type: x mandatory;
    scroll-padding-inline: var(--scroll-hint);
    padding-inline: var(--scroll-hint);
    overflow-y: hidden;
  }

  .slides-vertical {
    grid-auto-flow: row;
    grid-auto-columns: 100%;
    grid-auto-rows: var(--slide-size);
    row-gap: var(--slide-gap);
    scroll-snap-type: y mandatory;
    scroll-padding-block: var(--scroll-hint);
    padding-block: var(--scroll-hint);
    overflow-x: hidden;
  }

  :host([vertical]) ::slotted(wa-carousel-item) {
    height: 100%;
  }

  .slides::-webkit-scrollbar {
    display: none;
  }

  .navigation {
    grid-area: navigation;
    display: contents;
    font-size: var(--wa-font-size-l);
  }

  .navigation-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--wa-border-radius-m);
    font-size: inherit;
    color: var(--wa-color-text-quiet);
    padding: var(--wa-space-xs);
    cursor: pointer;
    transition: var(--wa-transition-normal) color;
    appearance: none;
  }

  .navigation-button-disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .navigation-button-previous {
    grid-column: 1;
    grid-row: 1;
  }

  .navigation-button-next {
    grid-column: 3;
    grid-row: 1;
  }

  .pagination-item {
    display: block;
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: var(--wa-border-radius-circle);
    width: var(--wa-space-s);
    height: var(--wa-space-s);
    background-color: var(--wa-color-neutral-fill-normal);
    padding: 0;
    margin: 0;
    transition: transform var(--wa-transition-slow);
  }

  .pagination-item-active {
    background-color: var(--wa-form-control-activated-color);
    transform: scale(1.25);
  }

  /* Focus styles */
  .slides:focus-visible,
  .navigation-button:focus-visible,
  .pagination-item:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }
`})))()}function*_e(e,t){if(e!==void 0){let n=0;for(let r of e)yield t(r,n++)}}function*ve(e,t,n=1){let r=t===void 0?0:e;t??=e;for(let e=r;n>0?e<t:t<e;e+=n)yield e}var O,k,A;function j(){return(j=e((()=>{i(),le(),O=`important`,k=` !`+O,A=ce(class extends se{constructor(e){if(super(e),e.type!==ue.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(k);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?O:``):n[e]=r}}return a}})})))()}function M(){return(M=e((()=>{j()})))()}var N;function P(){return(P=e((()=>{C(),me(),T(),D(),c(),m(),te(),o(),f(),de(),M(),N=class extends h{constructor(){super(...arguments),this.loop=!1,this.slides=0,this.currentSlide=0,this.navigation=!1,this.pagination=!1,this.autoplay=!1,this.autoplayInterval=3e3,this.slidesPerPage=1,this.slidesPerMove=1,this.orientation=`horizontal`,this.mouseDragging=!1,this.activeSlide=0,this.scrolling=!1,this.dragging=!1,this.awaitingInitialPosition=!1,this.autoplayController=new w(this,()=>this.next()),this.dragStartPosition=[-1,-1],this.localize=new ee(this),this.pendingSlideChange=!1,this.handleMouseDrag=e=>{this.dragging||(this.scrollContainer.style.setProperty(`scroll-snap-type`,`none`),this.dragging=!0,this.dragStartPosition=[e.clientX,e.clientY]),this.scrollContainer.scrollBy({left:-e.movementX,top:-e.movementY,behavior:`instant`})},this.handleMouseDragEnd=()=>{let e=this.scrollContainer;document.removeEventListener(`pointermove`,this.handleMouseDrag,{capture:!0});let t=e.scrollLeft,n=e.scrollTop;e.style.removeProperty(`scroll-snap-type`),e.style.setProperty(`overflow`,`hidden`);let r=e.scrollLeft,i=e.scrollTop;e.style.removeProperty(`overflow`),e.style.setProperty(`scroll-snap-type`,`none`),e.scrollTo({left:t,top:n,behavior:`instant`}),requestAnimationFrame(async()=>{(t!==r||n!==i)&&(e.scrollTo({left:r,top:i,behavior:b()?`auto`:`smooth`}),await he(e,`scrollend`)),e.style.removeProperty(`scroll-snap-type`),this.dragging=!1,this.dragStartPosition=[-1,-1],this.handleScrollEnd()})},this.handleSlotChange=e=>{e.some(e=>[...e.addedNodes,...e.removedNodes].some(e=>this.isCarouselItem(e)&&!e.hasAttribute(`data-clone`)))&&this.initializeSlides(),this.requestUpdate()}}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`region`),this.setAttribute(`aria-label`,this.localize.term(`carousel`))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.resizeObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.initializeSlides(),this.mutationObserver=new MutationObserver(this.handleSlotChange),this.mutationObserver.observe(this,{childList:!0,subtree:!0}),this.loop&&!this.scrollContainer?.clientWidth&&!this.scrollContainer?.clientHeight&&(this.awaitingInitialPosition=!0),this.resizeObserver=new ResizeObserver(()=>{(this.scrollContainer?.clientWidth||this.scrollContainer?.clientHeight)&&(this.goToSlide(this.activeSlide,`auto`),this.synchronizeSlides(),this.resizeObserver?.disconnect(),this.resizeObserver=void 0,this.awaitingInitialPosition&&requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.awaitingInitialPosition=!1})}))}),this.resizeObserver.observe(this)}willUpdate(e){(e.has(`slidesPerMove`)||e.has(`slidesPerPage`))&&(this.slidesPerMove=Math.min(this.slidesPerMove,this.slidesPerPage))}getPageCount(){let e=this.getSlides().length,{slidesPerPage:t,slidesPerMove:n,loop:r}=this,i=r?e/n:(e-t)/n+1;return Math.ceil(i)}getCurrentPage(){return Math.ceil(this.activeSlide/this.slidesPerMove)}canScrollNext(){return this.loop||this.getCurrentPage()<this.getPageCount()-1}canScrollPrev(){return this.loop||this.getCurrentPage()>0}getSlides({excludeClones:e=!0}={}){return[...this.children].filter(t=>this.isCarouselItem(t)&&(!e||!t.hasAttribute(`data-clone`)))}handleClick(e){if(this.dragging&&this.dragStartPosition[0]>0&&this.dragStartPosition[1]>0){let t=Math.abs(this.dragStartPosition[0]-e.clientX),n=Math.abs(this.dragStartPosition[1]-e.clientY);Math.sqrt(t*t+n*n)>=10&&e.preventDefault()}}handleKeyDown(e){if([`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key)){let t=e.target,n=this.localize.dir()===`rtl`,r=t.closest(`[part~="pagination-item"]`)!==null,i=e.key===`ArrowDown`||!n&&e.key===`ArrowRight`||n&&e.key===`ArrowLeft`,a=e.key===`ArrowUp`||!n&&e.key===`ArrowLeft`||n&&e.key===`ArrowRight`;e.preventDefault(),a&&this.previous(),i&&this.next(),e.key===`Home`&&this.goToSlide(0),e.key===`End`&&this.goToSlide(this.getSlides().length-1),r&&this.updateComplete.then(()=>{let e=this.shadowRoot?.querySelector(`[part~="pagination-item-active"]`);e&&e.focus()})}}handleMouseDragStart(e){this.mouseDragging&&e.button===0&&(e.preventDefault(),document.addEventListener(`pointermove`,this.handleMouseDrag,{capture:!0,passive:!0}),document.addEventListener(`pointerup`,this.handleMouseDragEnd,{capture:!0,once:!0}))}handleScroll(){this.scrolling=!0,this.pendingSlideChange||this.synchronizeSlides()}synchronizeSlides(){let e=new IntersectionObserver(t=>{e.disconnect();for(let e of t){let t=e.target;t.toggleAttribute(`inert`,!e.isIntersecting),t.classList.toggle(`--in-view`,e.isIntersecting),t.setAttribute(`aria-hidden`,e.isIntersecting?`false`:`true`)}let n=t.find(e=>e.isIntersecting);if(!n)return;let r=this.getSlides({excludeClones:!1}),i=this.getSlides().length,a=r.indexOf(n.target),o=this.loop?a-this.slidesPerPage:a;if(n&&(this.activeSlide=(Math.ceil(o/this.slidesPerMove)*this.slidesPerMove+i)%i,!this.scrolling&&!this.pendingSlideChange&&this.loop&&n.target.hasAttribute(`data-clone`))){let e=Number(n.target.getAttribute(`data-clone`));this.goToSlide(e,`instant`)}},{root:this.scrollContainer,threshold:.6});this.getSlides({excludeClones:!1}).forEach(t=>{e.observe(t)})}handleScrollEnd(){this.scrolling&&!this.dragging&&(this.synchronizeSlides(),this.scrolling=!1,this.pendingSlideChange=!1,this.synchronizeSlides())}isCarouselItem(e){return e instanceof Element&&e.tagName.toLowerCase()===`wa-carousel-item`}initializeSlides(){this.getSlides({excludeClones:!1}).forEach((e,t)=>{e.classList.remove(`--in-view`),e.classList.remove(`--is-active`),e.setAttribute(`aria-label`,this.localize.term(`slideNum`,t+1)),e.hasAttribute(`data-clone`)&&e.remove()}),this.updateSlidesSnap(),this.loop&&this.createClones(),this.goToSlide(this.activeSlide,`auto`),this.synchronizeSlides()}createClones(){let e=this.getSlides(),t=this.slidesPerPage,n=e.slice(-t),r=e.slice(0,t);n.reverse().forEach((t,n)=>{let r=t.cloneNode(!0);r.setAttribute(`data-clone`,String(e.length-n-1)),this.prepend(r)}),r.forEach((e,t)=>{let n=e.cloneNode(!0);n.setAttribute(`data-clone`,String(t)),this.append(n)})}handleSlideChange(){let e=this.getSlides();e.forEach((e,t)=>{e.classList.toggle(`--is-active`,t===this.activeSlide)}),this.hasUpdated&&this.dispatchEvent(new S({index:this.activeSlide,slide:e[this.activeSlide]}))}updateSlidesSnap(){let e=this.getSlides(),t=this.slidesPerMove;e.forEach((e,n)=>{(n+t)%t===0?e.style.removeProperty(`scroll-snap-align`):e.style.setProperty(`scroll-snap-align`,`none`)})}handleAutoplayChange(){this.autoplayController.stop(),this.autoplay&&this.autoplayController.start(this.autoplayInterval)}previous(e=`smooth`){this.goToSlide(this.activeSlide-this.slidesPerMove,e)}next(e=`smooth`){this.goToSlide(this.activeSlide+this.slidesPerMove,e)}addSlide(e){if(!this.isCarouselItem(e))throw TypeError(`addSlide() expects a <wa-carousel-item>.`);if(e.hasAttribute(`data-clone`))throw TypeError(`addSlide() cannot add a cloned carousel item.`);let t=this.getSlides(),n=t[t.length-1];this.insertBefore(e,n?.nextElementSibling??null)}removeSlide(e){if(!Number.isInteger(e))return;let t=this.getSlides(),n=t[e];if(!n)return;let r=Math.max(0,t.length-2);e<this.activeSlide?this.activeSlide=Math.max(0,this.activeSlide-1):e===this.activeSlide&&(this.activeSlide=y(this.activeSlide,0,r)),n.remove()}goToSlide(e,t=`smooth`){let{slidesPerPage:n,loop:r}=this,i=this.getSlides(),a=this.getSlides({excludeClones:!1});if(!i.length)return;let o=r?(e+i.length)%i.length:y(e,0,i.length-n);this.activeSlide=o;let s=this.localize.dir()===`rtl`,c=a[y(e+(r?n:0)+(s?n-1:0),0,a.length-1)];this.scrollToSlide(c,b()?`auto`:t)}scrollToSlide(e,t=`smooth`){this.pendingSlideChange=!0,window.requestAnimationFrame(()=>{if(!this.scrollContainer)return;let n=this.scrollContainer,r=n.getBoundingClientRect(),i=e.getBoundingClientRect(),a=i.left-r.left,o=i.top-r.top;a||o?(this.pendingSlideChange=!0,n.scrollTo({left:a+n.scrollLeft,top:o+n.scrollTop,behavior:t})):this.pendingSlideChange=!1})}render(){let{slidesPerMove:e,scrolling:n}=this,r=0,i=0,a=!1,o=!1;this.hasUpdated&&(r=this.getPageCount(),i=this.getCurrentPage(),a=this.canScrollPrev(),o=this.canScrollNext());let s=this.localize.dir()===`rtl`;return t`
      <div part="base carousel" class="carousel">
        <div
          id="scroll-container"
          part="scroll-container"
          class="${v({slides:!0,"slides-horizontal":this.orientation===`horizontal`,"slides-vertical":this.orientation===`vertical`,"slides-dragging":this.dragging,"slides-awaiting-position":this.awaitingInitialPosition})}"
          style=${A({"--slides-per-page":this.slidesPerPage})}
          aria-busy="${n?`true`:`false`}"
          aria-atomic="true"
          tabindex="0"
          @keydown=${this.handleKeyDown}
          @mousedown="${this.handleMouseDragStart}"
          @scroll="${this.handleScroll}"
          @scrollend=${this.handleScrollEnd}
          @click=${this.handleClick}
        >
          <slot @slotchange=${()=>this.requestUpdate()}></slot>
        </div>

        ${this.navigation?t`
              <div part="navigation" class="navigation">
                <button
                  part="navigation-button navigation-button-previous"
                  class="${v({"navigation-button":!0,"navigation-button-previous":!0,"navigation-button-disabled":!a})}"
                  aria-label="${this.localize.term(`previousSlide`)}"
                  aria-controls="scroll-container"
                  aria-disabled="${a?`false`:`true`}"
                  @click=${a?()=>this.previous():null}
                >
                  <slot name="previous-icon">
                    <wa-icon library="system" name="${s?`chevron-right`:`chevron-left`}"></wa-icon>
                  </slot>
                </button>

                <button
                  part="navigation-button navigation-button-next"
                  class=${v({"navigation-button":!0,"navigation-button-next":!0,"navigation-button-disabled":!o})}
                  aria-label="${this.localize.term(`nextSlide`)}"
                  aria-controls="scroll-container"
                  aria-disabled="${o?`false`:`true`}"
                  @click=${o?()=>this.next():null}
                >
                  <slot name="next-icon">
                    <wa-icon library="system" name="${s?`chevron-left`:`chevron-right`}"></wa-icon>
                  </slot>
                </button>
              </div>
            `:``}
        ${this.pagination?t`
              <div
                part="pagination"
                role="tablist"
                class="${v({pagination:!0,"pagination-awaiting-position":this.awaitingInitialPosition})}"
                aria-controls="scroll-container"
              >
                ${_e(ve(r),n=>{let a=n===i;return t`
                    <button
                      part="pagination-item ${a?`pagination-item-active`:``}"
                      class="${v({"pagination-item":!0,"pagination-item-active":a})}"
                      role="tab"
                      aria-selected="${a?`true`:`false`}"
                      aria-label="${this.localize.term(`goToSlide`,n+1,r)}"
                      tabindex=${a?`0`:`-1`}
                      @click=${()=>this.goToSlide(n*e)}
                      @keydown=${this.handleKeyDown}
                    ></button>
                  `})}
              </div>
            `:t``}
      </div>
    `}},N.css=E,p([g({type:Boolean,reflect:!0})],N.prototype,`loop`,2),p([g({type:Number,reflect:!0})],N.prototype,`slides`,2),p([g({type:Number,reflect:!0})],N.prototype,`currentSlide`,2),p([g({type:Boolean,reflect:!0})],N.prototype,`navigation`,2),p([g({type:Boolean,reflect:!0})],N.prototype,`pagination`,2),p([g({type:Boolean,reflect:!0})],N.prototype,`autoplay`,2),p([g({type:Number,attribute:`autoplay-interval`})],N.prototype,`autoplayInterval`,2),p([g({type:Number,attribute:`slides-per-page`})],N.prototype,`slidesPerPage`,2),p([g({type:Number,attribute:`slides-per-move`})],N.prototype,`slidesPerMove`,2),p([g()],N.prototype,`orientation`,2),p([g({type:Boolean,reflect:!0,attribute:`mouse-dragging`})],N.prototype,`mouseDragging`,2),p([l(`.slides`)],N.prototype,`scrollContainer`,2),p([l(`.pagination`)],N.prototype,`paginationContainer`,2),p([u()],N.prototype,`activeSlide`,2),p([u()],N.prototype,`scrolling`,2),p([u()],N.prototype,`dragging`,2),p([u()],N.prototype,`awaitingInitialPosition`,2),p([ge({passive:!0})],N.prototype,`handleScroll`,1),p([_(`loop`,{waitUntilFirstUpdate:!0}),_(`slidesPerPage`,{waitUntilFirstUpdate:!0})],N.prototype,`initializeSlides`,1),p([_(`activeSlide`)],N.prototype,`handleSlideChange`,1),p([_(`slidesPerMove`)],N.prototype,`updateSlidesSnap`,1),p([_(`autoplay`)],N.prototype,`handleAutoplayChange`,1),N=p([d(`wa-carousel`)],N)})))()}function F(){return(F=e((()=>{o(),(()=>{let e=(e,t)=>{let n=0;return function(...r){window.clearTimeout(n),n=window.setTimeout(()=>{e.call(this,...r)},t)}},t=(e,t,n)=>{let r=e[t];e[t]=function(...e){r.call(this,...e),n.call(this,r,...e)}};if(!(`onscrollend`in window)){let n=new Set,r=new WeakMap;document.addEventListener(`pointerdown`,e=>{n.add(e.pointerId)}),document.addEventListener(`pointerup`,e=>{n.delete(e.pointerId)}),t(EventTarget.prototype,`addEventListener`,function(t,i){if(i!==`scroll`)return;let a=e(()=>{n.size?a():this.dispatchEvent(new Event(`scrollend`))},100);t.call(this,`scroll`,a,{passive:!0}),r.set(this,a)}),t(EventTarget.prototype,`removeEventListener`,function(e,t){if(t!==`scroll`)return;let n=r.get(this);n&&e.call(this,`scroll`,n,{passive:!0})})}})()})))()}function I(){return(I=e((()=>{P(),F(),D(),oe(),ae(),c(),s(),m()})))()}var L,R;function z(){return(z=e((()=>{L=2e3,R=class{host;message=``;pendingMessages=[];clearTimer;constructor(e){this.host=e}announce(e){this.pendingMessages.push(e),this.pendingMessages.length>1||(this.show(``),setTimeout(()=>{this.show(this.pendingMessages.join(`. `)),this.pendingMessages=[],this.clearTimer=setTimeout(()=>{this.show(``)},L)}))}show(e){clearTimeout(this.clearTimer),this.message=e,this.host.requestUpdate()}}})))()}var B;function V(){return(V=e((()=>{o(),B=n`
	:host {
		--aspect-ratio: var(--ads-carousel-aspect-ratio, 16 / 9);
		--ring: calc(var(--wa-focus-ring-width) + var(--wa-focus-ring-offset));

		display: block;
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
	}

	:host([hidden]) {
		display: none;
	}

	.carousel {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		min-block-size: 0;
	}

	/* Une marge intérieure laisse voir en entier l'anneau de focus d'un lien placé au bord d'une vue */
	.slides {
		--scroll-hint: var(--ring);

		box-sizing: border-box;
		block-size: auto;
		padding-block: var(--ring);
		aspect-ratio: auto;
		grid-auto-rows: auto;
		align-items: stretch;
	}

	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: var(--wa-space-xs);
	}

	.control,
	.dot {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: center;
		padding: 0;
		border: none;
		background: none;
		color: var(--wa-color-text-normal);
		cursor: pointer;
		font: inherit;
	}

	.control {
		inline-size: var(--wa-form-control-height);
		block-size: var(--wa-form-control-height);
		border: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-s);
		background-color: var(--wa-color-surface-default);
	}

	.control:active {
		box-shadow: inset 0 0 0 var(--wa-border-width-m) currentColor;
	}

	.control[aria-disabled="true"] {
		border-color: var(--ads-disabled-border);
		background-color: var(--ads-disabled-fill);
		box-shadow: none;
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	.dots {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
	}

	.dot {
		min-inline-size: var(--wa-space-l);
		block-size: var(--wa-space-l);
		border-radius: var(--wa-border-radius-s);
	}

	.dot::before {
		box-sizing: border-box;
		inline-size: var(--wa-space-s);
		block-size: var(--wa-space-s);
		border: var(--wa-border-width-m) solid var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-pill);
		content: "";
	}

	/* La vue affichée se reconnaît à la forme de son point, pas seulement à sa couleur */
	.dot[aria-current]::before {
		inline-size: var(--wa-space-l);
		border-color: var(--wa-color-brand-fill-loud);
		background-color: var(--wa-color-brand-fill-loud);
	}

	.dot[aria-current] {
		padding-inline: var(--wa-space-3xs);
	}

	@media (hover: hover) {
		.control:not([aria-disabled="true"]):hover,
		.dot:not([aria-current]):hover::before {
			border-color: var(--wa-color-text-normal);
		}
	}

	.control:focus-visible,
	.dot:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	@media (forced-colors: active) {
		.dot[aria-current]::before {
			border-color: Highlight;
			background-color: Highlight;
			forced-color-adjust: none;
		}

		.control[aria-disabled="true"] {
			border-color: GrayText;
			color: GrayText;
		}
	}
`})))()}var H;function U(){return(U=e((()=>{H=class{host;advance;isPaused=!1;isHovered=!1;delay;timer;constructor(e,t){this.host=e,this.advance=t,e.addController(this)}hostDisconnected(){this.isHovered=!1,this.schedule(void 0)}run(e){this.schedule(this.isPaused||this.isHovered?void 0:e)}restart(){let{delay:e}=this;this.schedule(void 0),this.schedule(e)}pause(){this.isPaused=!0,this.host.requestUpdate()}resume(){this.isPaused=!1,this.hold(!1)}hold(e){this.isHovered=e,this.host.requestUpdate()}schedule(e){e!==this.delay&&(this.delay=e,clearInterval(this.timer),e!==void 0&&(this.timer=setInterval(()=>{this.host.checkVisibility()&&this.advance()},e)))}}})))()}var W;function G(){return(G=e((()=>{o(),W=n`
  :host {
    --aspect-ratio: inherit;

    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 100%;
    max-height: 100%;
    aspect-ratio: var(--aspect-ratio);
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  ::slotted(img) {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover;
  }
`})))()}var K;function q(){return(q=e((()=>{G(),m(),te(),o(),f(),K=class extends h{connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`group`)}render(){return t` <slot></slot> `}},K.css=W,K=p([d(`wa-carousel-item`)],K)})))()}function J(){return(J=e((()=>{q(),G(),m()})))()}var Y,X;function Z(){return(Z=e((()=>{J(),o(),Y=K,X=class extends Y{constructor(){super(),x(this)}static css=[K.css,n`
			:host([hidden]) {
				display: none;
			}

			/* Les proportions ne sont qu'un minimum : un texte agrandi n'est pas coupé */
			:host {
				max-block-size: none;
				overflow-wrap: anywhere;
			}

			::slotted(img) {
				flex: 1 1 0;
				min-block-size: 0;
			}
		`]},customElements.define(`ads-carousel-item`,X)})))()}function ye(e){e.stopPropagation()}var be,xe,Q,Se,Ce;function $(){return($=e((()=>{I(),o(),M(),z(),V(),ne(),ie(),U(),pe(),Z(),be=N,xe=2**31-1,Q=5e3,Se=[`ArrowLeft`,`ArrowRight`,`Home`,`End`],Ce=class extends be{static properties={label:{reflect:!0},navigation:{type:Boolean,reflect:!0},pagination:{type:Boolean,reflect:!0},loop:{type:Boolean,reflect:!0},autoplay:{type:Boolean,reflect:!0},autoplayInterval:{type:Number,attribute:`autoplay-interval`,reflect:!0},slidesPerPage:{type:Number,attribute:`slides-per-page`,reflect:!0},lang:{reflect:!0},slides:{attribute:!1},currentSlide:{attribute:!1}};static css=[N.css,fe,B];announcer=new R(this);rotation=new H(this,()=>{this.isAutomaticChange=!0,this.canScrollNext()?this.next():this.goToSlide(0)});sizeObserver;isMisplaced=!1;isAutomaticChange=!1;constructor(){super(),this.localize=new re(this),this.label=``,this.autoplayInterval=Q,this.addEventListener(`wa-slide-change`,this.handleSlideChanged),this.addEventListener(`pointerenter`,this.handlePointerEnter),this.addEventListener(`pointerleave`,this.handlePointerLeave),x(this)}get hasSeveralPages(){return this.hasUpdated&&this.getPageCount()>1}get isOnePage(){return this.getSlides().length<=this.slidesPerPage}connectedCallback(){super.connectedCallback(),this.isMisplaced=this.hasUpdated,this.mutationObserver?.observe(this,{childList:!0,subtree:!0}),this.sizeObserver=new ResizeObserver(()=>{this.offsetWidth===0?this.isMisplaced=!0:this.isMisplaced&&(this.isMisplaced=!1,this.initializeSlides())}),this.sizeObserver.observe(this),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.sizeObserver?.disconnect()}willUpdate(e){this.slidesPerPage=Math.max(Math.floor(this.slidesPerPage)||1,1),super.willUpdate(e)}firstUpdated(e){super.firstUpdated(e),this.requestUpdate()}updated(e){super.updated(e),this.nameSlides(),this.rotation.run(this.autoplay&&this.hasSeveralPages?this.rotationDelay:void 0)}isCarouselItem(e){return e instanceof X}initializeSlides(){super.initializeSlides(),this.nameSlides()}handleAutoplayChange(){this.rotation.isPaused=matchMedia(`(prefers-reduced-motion: reduce)`).matches}getPageCount(){return this.isOnePage?1:super.getPageCount()}createClones(){this.isOnePage||super.createClones()}goToSlide(e,t){this.isOnePage?this.activeSlide=0:super.goToSlide(e,t)}synchronizeSlides(){if(!this.isOnePage)this.pendingSlideChange&&!this.scrolling?requestAnimationFrame(()=>{super.synchronizeSlides()}):super.synchronizeSlides();else for(let e of this.getSlides())e.inert=!1,e.ariaHidden=`false`,e.classList.add(`--in-view`)}get rotationDelay(){return this.autoplayInterval>0&&this.autoplayInterval<=xe?this.autoplayInterval:Q}nameSlides(){this.setAttribute(`aria-label`,this.label||this.localize.term(`carousel`)),this.setAttribute(`aria-roledescription`,this.localize.term(`carousel`).toLowerCase());let e=this.getSlides().length,t=0;for(let n of this.getSlides({excludeClones:!1})){let r=Number(n.dataset.clone??t++);n.setAttribute(`aria-label`,this.localize.term(`compactPageXOfY`,r+1,e)),n.setAttribute(`aria-roledescription`,this.localize.adsTerm(`slide`))}}render(){let e=this.label||this.localize.term(`carousel`);return t`<div class="carousel" @focusin=${this.handleFocusIn}>
			<div
				id="slides"
				class="slides slides-horizontal"
				style=${A({"--slides-per-page":this.slidesPerPage})}
				role="group"
				aria-label=${e}
				tabindex=${this.hasSeveralPages?`0`:r}
				@keydown=${this.handleSlidesKeyDown}
				@scroll=${this.handleSlidesScroll}
				@scrollend=${this.handleSlidesScrollEnd}
			>
				<slot @slotchange=${this.handleSlidesChange}></slot>
			</div>
			${this.hasSeveralPages?this.renderControls():r}
			<div class="visually-hidden" role="status" lang=${this.localize.lang()}>${this.announcer.message}</div>
		</div>`}renderControls(){if(!this.autoplay&&!this.navigation&&!this.pagination)return r;let[e,n]=this.localize.dir()===`rtl`?[`chevron-right`,`chevron-left`]:[`chevron-left`,`chevron-right`];return t`<div class="controls" lang=${this.localize.lang()}>
			${this.autoplay?this.renderControl(this.localize.term(this.rotation.isPaused?`play`:`pause`),this.rotation.isPaused?`play`:`pause`,this.toggleAutoplay):r}
			${this.navigation?this.renderControl(this.localize.term(`previousSlide`),e,this.showPrevious,!this.canScrollPrev()):r}
			${this.pagination?this.renderDots():r}
			${this.navigation?this.renderControl(this.localize.term(`nextSlide`),n,this.showNext,!this.canScrollNext()):r}
		</div>`}renderControl(e,n,i,a=!1){return t`<button
			class="control ${i===this.toggleAutoplay?`rotation`:``}"
			type="button"
			aria-label=${e}
			aria-controls="slides"
			aria-disabled=${a?`true`:r}
			@click=${a?r:i}
		>
			<wa-icon library="system" name=${n} @wa-load=${ye} @wa-error=${ye}></wa-icon>
		</button>`}renderDots(){let e=this.getPageCount();return t`<div class="dots" role="group" aria-label=${this.localize.adsTerm(`chooseSlide`)}>
			${Array.from({length:e},(n,i)=>t`<button
						class="dot"
						type="button"
						aria-label=${this.localize.term(`goToSlide`,i+1,e)}
						aria-current=${i===this.activeSlide?`true`:r}
						@click=${()=>{this.goToSlide(i)}}
					></button>`)}
		</div>`}showPrevious=()=>{this.previous()};showNext=()=>{this.next()};toggleAutoplay=()=>{this.rotation.isPaused?this.rotation.resume():this.rotation.pause()};handleSlidesChange=()=>{this.requestUpdate()};handleSlidesScroll=()=>{this.handleScroll()};handleSlidesScrollEnd=()=>{this.handleScrollEnd()};handleSlidesKeyDown=e=>{e.target===e.currentTarget&&Se.includes(e.key)&&this.handleKeyDown(e)};handlePointerEnter=({pointerType:e})=>{this.rotation.hold(e!==`touch`)};handlePointerLeave=()=>{this.rotation.hold(!1)};handleFocusIn=({target:e})=>{this.autoplay&&!e.matches(`.rotation`)&&this.rotation.pause()};handleSlideChanged=e=>{if(e.target!==this)return;e.stopImmediatePropagation();let{index:t}=e.detail;this.isAutomaticChange||(this.announcer.announce(this.localize.term(`compactPageXOfY`,t+1,this.getSlides().length)),this.rotation.restart()),this.isAutomaticChange=!1,this.dispatchEvent(new CustomEvent(`ads-slide-change`,{detail:{index:t}}))}},customElements.define(`ads-carousel`,Ce)})))()}export{A as a,j as i,Z as n,M as r,$ as t};