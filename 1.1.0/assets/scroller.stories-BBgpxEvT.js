import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,o as r,s as i,u as a}from"./iframe-BXRoXdAc.js";import{c as o,h as s,i as c,t as l}from"./lit-C-yi4tJF.js";import{f as u,g as d,h as f,i as p,m,r as h,s as g,t as _,u as v}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{n as y}from"./event-options-D0Ng_XU4.js";import{n as b}from"./default-options-CATmW9KE.js";import{r as x,t as S}from"./style-map-XFYZL9IW.js";var C;function w(){return(w=e((()=>{l(),C=s`
  :host {
    --shadow-color: var(--wa-color-surface-default);
    --shadow-size: 2rem;

    /* private (defined dynamically) */
    --start-shadow-opacity: 0;
    --end-shadow-opacity: 0;

    display: block;
    position: relative;
    max-width: 100%;
    overflow: hidden;
    isolation: isolate;
  }

  /* The host clips its content, so the focus ring is drawn on the host */
  :host(:state(focus-visible)) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  :host([orientation='vertical']) {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  #content {
    z-index: 1; /* below shadows */
    border-radius: inherit;
    scroll-behavior: smooth;
    scrollbar-width: thin;

    /* Prevent text in mobile Safari from being larger when the container width larger than the viewport */
    -webkit-text-size-adjust: 100%;

    &:focus {
      outline: none;
    }
  }

  :host([without-scrollbar]) #content {
    scrollbar-width: none;
  }

  :host([orientation='horizontal']) #content {
    overflow-x: auto;
    overflow-y: hidden;
  }

  :host([orientation='vertical']) #content {
    flex: 1 1 auto;
    min-height: 0; /* This is crucial for flex children to respect overflow */
    overflow-x: hidden;
    overflow-y: auto;
  }

  #start-shadow,
  #end-shadow {
    z-index: 2;
  }

  #start-shadow {
    opacity: var(--start-shadow-opacity);
  }

  #end-shadow {
    opacity: var(--end-shadow-opacity);
  }

  /* Horizontal shadows */
  :host([orientation='horizontal']) {
    #start-shadow,
    #end-shadow {
      position: absolute;
      top: 0;
      bottom: 0;
      width: var(--shadow-size);
      pointer-events: none;
    }

    #start-shadow {
      &:dir(ltr) {
        left: 0;
        background: linear-gradient(to right, var(--shadow-color), transparent 100%);
      }

      &:dir(rtl) {
        right: 0;
        background: linear-gradient(to left, var(--shadow-color), transparent 100%);
      }
    }

    #end-shadow {
      &:dir(ltr) {
        right: 0;
        background: linear-gradient(to left, var(--shadow-color), transparent 100%);
      }

      &:dir(rtl) {
        left: 0;
        background: linear-gradient(to right, var(--shadow-color), transparent 100%);
      }
    }
  }

  /* Vertical shadows */
  :host([orientation='vertical']) {
    #start-shadow,
    #end-shadow {
      position: absolute;
      right: 0;
      left: 0;
      height: var(--shadow-size);
      pointer-events: none;
    }

    #start-shadow {
      top: 0;
      background: linear-gradient(to bottom, var(--shadow-color), transparent 100%);
    }

    #end-shadow {
      bottom: 0;
      background: linear-gradient(to top, var(--shadow-color), transparent 100%);
    }
  }
`})))()}var T;function E(){return(E=e((()=>{w(),n(),h(),d(),l(),p(),T=class extends _{constructor(){super(...arguments),this.localize=new t(this),this.resizeObserver=null,this.canScroll=!1,this.orientation=`horizontal`,this.withoutScrollbar=!1,this.withoutShadow=!1}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.updateScroll()),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),this.customStates.set(`focus-visible`,!1)}handleFocusChange(){this.customStates.set(`focus-visible`,this.content.matches(`:focus-visible`))}handleKeyDown(e){e.target===this.content&&(this.handleFocusChange(),e.key===`Home`&&(e.preventDefault(),this.content.scrollTo({left:this.orientation===`horizontal`?0:void 0,top:this.orientation===`vertical`?0:void 0})),e.key===`End`&&(e.preventDefault(),this.content.scrollTo({left:this.orientation===`horizontal`?this.content.scrollWidth:void 0,top:this.orientation===`vertical`?this.content.scrollHeight:void 0})))}handleSlotChange(){this.updateScroll()}updateScroll(){if(this.orientation===`horizontal`){let e=Math.ceil(this.content.clientWidth),t=Math.abs(Math.ceil(this.content.scrollLeft)),n=Math.ceil(this.content.scrollWidth)-e;this.canScroll=n>0;let r=Math.min(1,t/(n*.05)),i=Math.min(1,(n-t)/(n*.05));this.style.setProperty(`--start-shadow-opacity`,String(r||0)),this.style.setProperty(`--end-shadow-opacity`,String(i||0))}else{let e=Math.ceil(this.content.clientHeight),t=Math.abs(Math.ceil(this.content.scrollTop)),n=Math.ceil(this.content.scrollHeight)-e;this.canScroll=n>0;let r=Math.min(1,t/(n*.05)),i=Math.min(1,(n-t)/(n*.05));this.style.setProperty(`--start-shadow-opacity`,String(r||0)),this.style.setProperty(`--end-shadow-opacity`,String(i||0))}}render(){return o`
      ${this.withoutShadow?``:o`
            <div id="start-shadow" part="start-shadow" aria-hidden="true"></div>
            <div id="end-shadow" part="end-shadow" aria-hidden="true"></div>
          `}

      <div
        id="content"
        part="content"
        role="region"
        aria-label=${this.localize.term(`scrollableRegion`)}
        tabindex=${this.canScroll?`0`:`-1`}
        @focus=${this.handleFocusChange}
        @blur=${this.handleFocusChange}
        @keydown=${this.handleKeyDown}
        @scroll=${this.updateScroll}
      >
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}},T.css=[C],f([g(`#content`)],T.prototype,`content`,2),f([v()],T.prototype,`canScroll`,2),f([u({reflect:!0})],T.prototype,`orientation`,2),f([u({attribute:`without-scrollbar`,type:Boolean,reflect:!0})],T.prototype,`withoutScrollbar`,2),f([u({attribute:`without-shadow`,type:Boolean,reflect:!0})],T.prototype,`withoutShadow`,2),f([y({passive:!0})],T.prototype,`updateScroll`,1),T=f([m(`wa-scroller`)],T)})))()}function D(){return(D=e((()=>{E(),w(),n(),a(),h()})))()}var O,k;function A(){return(A=e((()=>{D(),l(),i(),O=T,k=class extends O{static properties={label:{reflect:!0},orientation:{reflect:!0},withoutScrollbar:{type:Boolean,attribute:`without-scrollbar`,reflect:!0},withoutShadow:{type:Boolean,attribute:`without-shadow`,reflect:!0},lang:{reflect:!0}};static css=[T.css,s`
			:host {
				--shadow-size: var(--wa-space-xl);
				--ring: calc(var(--wa-focus-ring-width) + var(--wa-focus-ring-offset));
			}

			:host([hidden]) {
				display: none;
			}

			/* Laisse voir en entier l'anneau de focus d'un élément placé au bord, et le sort de sous l'ombre au défilement */
			#content {
				padding: var(--ring);
				scroll-padding: var(--shadow-size);
			}

			#start-shadow,
			#end-shadow {
				box-sizing: border-box;
			}

			:host([orientation="horizontal"]) #start-shadow {
				border-inline-start: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
			}

			:host([orientation="horizontal"]) #end-shadow {
				border-inline-end: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
			}

			:host([orientation="vertical"]) #start-shadow {
				border-block-start: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
			}

			:host([orientation="vertical"]) #end-shadow {
				border-block-end: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
			}

			@media (prefers-reduced-motion: reduce) {
				#content {
					scroll-behavior: auto;
				}
			}
		`];contentSizes;contentChanges;constructor(){super(),this.localize=new r(this),this.label=``,this.addEventListener(`load`,this.handleContentScroll,{capture:!0}),b(this)}connectedCallback(){super.connectedCallback(),this.contentSizes=new ResizeObserver(()=>{this.updateScroll()}),this.contentChanges=new MutationObserver(e=>{e.some(({target:e,type:t})=>e!==this||t===`childList`)&&this.updateScroll()}),this.contentChanges.observe(this,{childList:!0,characterData:!0,attributes:!0,subtree:!0}),this.observeSizes()}disconnectedCallback(){super.disconnectedCallback(),this.contentSizes?.disconnect(),this.contentChanges?.disconnect()}updated(e){super.updated(e),e.has(`orientation`)&&this.updateScroll()}observeSizes(){this.contentSizes?.disconnect();for(let e of this.children)this.contentSizes?.observe(e)}render(){return o`
			${this.withoutShadow?c:o`<div id="start-shadow" aria-hidden="true"></div>
							<div id="end-shadow" aria-hidden="true"></div>`}
			<div
				id="content"
				role=${this.canScroll?`region`:c}
				aria-label=${this.canScroll?this.label||this.localize.term(`scrollableRegion`):c}
				tabindex=${this.canScroll?`0`:c}
				lang=${this.localize.langOf(this.label)}
				@focus=${this.handleFocusMove}
				@blur=${this.handleFocusMove}
				@keydown=${this.handleContentKeyDown}
				@scroll=${this.handleContentScroll}
			>
				<slot @slotchange=${this.handleContentChange}></slot>
			</div>
		`}handleFocusMove=()=>{this.handleFocusChange()};handleContentKeyDown=e=>{let t=e.currentTarget,n=this.orientation===`horizontal`&&this.localize.dir()===`rtl`;e.key===`End`&&e.target===t&&n?(e.preventDefault(),t.scrollTo({left:-t.scrollWidth})):this.handleKeyDown(e)};handleContentScroll=()=>{this.updateScroll()};handleContentChange=()=>{this.observeSizes(),this.updateScroll()}},customElements.define(`ads-scroller`,k)})))()}var j,M,N,P;function F(){return(F=e((()=>{l(),S(),A(),j=[`Janvier`,`Février`,`Mars`,`Avril`,`Mai`,`Juin`,`Juillet`,`Août`,`Septembre`,`Octobre`],M={title:`Composants/ads-scroller`,component:`ads-scroller`,args:{label:`Dépenses par mois`,orientation:`horizontal`,withoutScrollbar:!1,withoutShadow:!1,lang:``},argTypes:{label:{control:`text`},orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},withoutScrollbar:{control:`boolean`},withoutShadow:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>{let t=e.orientation===`vertical`;return o`<ads-scroller
			style=${x(t?{blockSize:`8rem`}:{maxInlineSize:`24rem`})}
			label=${e.label}
			orientation=${e.orientation}
			?without-scrollbar=${e.withoutScrollbar}
			?without-shadow=${e.withoutShadow}
			lang=${e.lang}
		>
			<div style=${x({display:`flex`,flexDirection:t?`column`:`row`,gap:`1rem`})}>
				${j.map(e=>o`<span>${e}</span>`)}
			</div>
		</ads-scroller>`}},N={},P=[`Playground`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}}})))()}F();export{N as Playground,P as __namedExportsOrder,M as default};