import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as n,n as r,o as i,s as a,u as o}from"./iframe-BGnKZJRb.js";import{c as s,h as c,i as l,t as u}from"./lit-C-yi4tJF.js";import{c as d,f,i as p,m,p as h,r as g,t as _,u as v}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as y,o as b,t as x}from"./chunk.GLCHG5AS-DoV22laC.js";import{n as S,t as C}from"./class-map-BKyJsXrQ.js";import{r as w,t as T}from"./if-defined-BWhk_Lh8.js";import{n as E,t as D}from"./chunk.YQNBAO2Z-Ct27RRZw.js";import{n as O,t as k}from"./chunk.KNJT7KBU-0XKjF-wE.js";import{n as A}from"./default-options-C6gECsDl.js";var j;function M(){return(M=e((()=>{j=class extends Event{constructor(e){super(`wa-page-change`,{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}}})))()}var N;function P(){return(P=e((()=>{N=class extends Event{constructor(e){super(`wa-before-page-change`,{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}}})))()}var F;function I(){return(I=e((()=>{u(),F=c`
  @layer wa-component {
    :host {
      display: contents;
    }
  }

  .container {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    /* Sizing is relative to the current font size, so we use em rather than spacing tokens */
    gap: 1em;
  }

  .summary {
    font-size: 0.875em;
    color: var(--wa-color-text-quiet);
    white-space: nowrap;
  }

  /* Compact layout */
  .label {
    display: inline-flex;
    align-items: center;
    min-height: max(2.16em, 24px);
    padding-inline: 0.75em;
    color: var(--wa-color-text-normal);
    white-space: nowrap;
  }

  .pagination {
    display: flex;
  }

  .pages {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25em;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pages li {
    display: flex;
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;

    /* Guarantee a minimum 24×24px target (WCAG 2.5.8) while still scaling with font-size. */
    min-width: max(2.16em, 24px);
    min-height: max(2.16em, 24px);
    padding-inline: 0.25em;

    font: inherit;
    font-size: inherit;
    line-height: 1;
    color: var(--wa-color-text-normal);
    text-decoration: none;

    background-color: transparent;
    /* Default (outlined) appearance */
    border: solid var(--wa-border-width-s) var(--wa-color-neutral-border-quiet);
    border-radius: var(--wa-border-radius-m);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    transition:
      background-color var(--wa-transition-fast),
      border-color var(--wa-transition-fast),
      color var(--wa-transition-fast);
  }

  /* Ellipsis */
  .button.ellipsis {
    color: var(--wa-color-text-quiet);
    position: relative;
  }

  .button.ellipsis:hover,
  .button.ellipsis:focus-visible {
    color: var(--wa-color-text-normal);
  }

  .button:hover {
    background-color: var(--wa-color-neutral-fill-quiet);
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Current page */
  .button.current {
    font-weight: var(--wa-font-weight-bold);
    color: var(--wa-color-brand-on-loud);
    background-color: var(--wa-form-control-activated-color);
    /* Read as a solid chip: drop the outlined border so it doesn't double up against the fill. */
    border-color: transparent;
  }

  .button.current:hover {
    background-color: var(--wa-form-control-activated-color);
  }

  /* Disabled (pagination buttons use aria-disabled so they stay focusable) */
  .button[aria-disabled='true'] {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .button[aria-disabled='true']:hover {
    background-color: transparent;
  }

  wa-icon {
    font-size: 0.875em;
  }

  /* Filled */
  :host([appearance='filled']) .button {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled']) .button:hover {
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host([appearance='filled']) .button.current,
  :host([appearance='filled']) .button.current:hover {
    background-color: var(--wa-form-control-activated-color);
  }

  /* Plain */
  :host([appearance='plain']) .button {
    background-color: transparent;
    border-color: transparent;
  }

  :host([appearance='plain']) .button:hover {
    background-color: transparent;
  }

  :host([appearance='plain']) .button.current {
    color: var(--wa-color-brand-on-loud);
    background-color: var(--wa-form-control-activated-color);
  }
`})))()}function*L(e=document.activeElement){e!=null&&(yield e,`shadowRoot`in e&&e.shadowRoot&&e.shadowRoot.mode!==`closed`&&(yield*L(e.shadowRoot.activeElement)))}function R(){return[...L()].pop()}function z(e,t){let n=t-e+1;return n>0?Array.from({length:n},(t,n)=>e+n):[]}function B(e){let t=Math.max(1,Math.trunc(e.totalPages)),n=Math.min(Math.max(1,Math.trunc(e.page)),t),r=Math.max(0,Math.trunc(e.siblingCount)),i=Math.max(0,Math.trunc(e.boundaryCount));if(r*2+i*2+3>=t)return z(1,t).map(e=>({type:`page`,value:e}));let a=i+1,o=t-i,s=n-r,c=n+r;s<a&&(c+=a-s,s=a),c>o&&(s-=c-o,c=o),s=Math.max(s,a),c=Math.min(c,o);let l=(s>a?0:1)+(c<o?0:1);for(;l>0;){if(c<o)c++;else if(s>a)s--;else break;l--}let u=s>a,d=c<o,f=[];return z(1,i).forEach(e=>f.push({type:`page`,value:e})),u&&f.push({type:`ellipsis`,position:`start`}),z(s,c).forEach(e=>f.push({type:`page`,value:e})),d&&f.push({type:`ellipsis`,position:`end`}),z(t-i+1,t).forEach(e=>f.push({type:`page`,value:e})),f}var V;function H(){return(H=e((()=>{M(),P(),I(),E(),O(),n(),g(),m(),u(),p(),C(),T(),V=class extends _{constructor(){super(...arguments),this.localize=new t(this),this.total=0,this.pageSize=10,this.page=1,this.siblingCount=2,this.boundaryCount=1,this.withoutNav=!1,this.withEdges=!1,this.withSummary=!1,this.format=`standard`,this.hrefTemplate=``,this.hideSinglePage=!1,this.label=``,this.appearance=`outlined`,this.disabled=!1,this.shouldRestoreFocus=!1}get totalPages(){return this.pageSize<=0?1:Math.max(1,Math.ceil(this.total/this.pageSize))}handleDisabledChange(){this.customStates.set(`disabled`,this.disabled)}handlePageBoundsChange(){let e=k(Math.trunc(this.page)||1,1,this.totalPages);e!==this.page&&(this.page=e)}getHref(e){if(this.hrefTemplate)return typeof this.hrefTemplate==`function`?this.hrefTemplate(e):this.hrefTemplate.split(`{page}`).join(String(e))}async requestPage(e,t){let n=k(e,1,this.totalPages);if(this.disabled||n===this.page)return;let r=new N({page:n,pageSize:this.pageSize});this.dispatchEvent(r),r.defaultPrevented||(this.shouldRestoreFocus=t,this.page=n,await this.updateComplete,this.dispatchEvent(new j({page:this.page,pageSize:this.pageSize})),this.announcePage())}restoreFocusToCurrentPage(){let e=this.shadowRoot?.querySelector(`[part~="page-current"]`),t=R();e&&t&&this.shadowRoot?.contains(t)&&e.focus()}announcePage(){D(this.localize.term(`pageXOfY`,this.page,this.totalPages),`polite`)}updated(){this.shouldRestoreFocus&&(this.shouldRestoreFocus=!1,this.restoreFocusToCurrentPage())}renderNavButton(e){let{part:t,targetPage:n,enabled:r,label:i,icon:a,slotName:o}=e,c=this.disabled||!r,l=this.getHref(n);return l===void 0?s`
      <li role="listitem">
        <button
          part="button ${t}"
          class="button nav-button"
          type="button"
          aria-label=${i}
          aria-disabled=${c?`true`:`false`}
          @click=${c?null:()=>this.requestPage(n,!0)}
        >
          <slot name=${o}><wa-icon library="system" name=${a}></wa-icon></slot>
        </button>
      </li>
    `:s`
        <li role="listitem">
          <a
            part="button ${t}"
            class="button nav-button"
            href=${w(c?void 0:l)}
            aria-label=${i}
            aria-disabled=${c?`true`:`false`}
          >
            <slot name=${o}><wa-icon library="system" name=${a}></wa-icon></slot>
          </a>
        </li>
      `}renderPage(e){let t=e===this.page,n=this.getHref(e),r=this.localize.number(e),i=`button page${t?` page-current`:``}`;return n===void 0?s`
      <li role="listitem">
        <button
          part=${i}
          class=${S({button:!0,page:!0,current:t})}
          type="button"
          aria-current=${w(t?`page`:void 0)}
          aria-disabled=${w(this.disabled?`true`:void 0)}
          @click=${this.disabled||t?null:()=>this.requestPage(e,!0)}
        >
          ${r}
        </button>
      </li>
    `:s`
        <li role="listitem">
          <a
            part=${i}
            class=${S({button:!0,page:!0,current:t})}
            href=${w(t||this.disabled?void 0:n)}
            aria-current=${w(t?`page`:void 0)}
            aria-disabled=${w(this.disabled?`true`:void 0)}
            >${r}</a
          >
        </li>
      `}renderEllipsis(e,t){let n=V.jumpDistance,r=e===`start`,i=k(r?this.page-n:this.page+n,1,this.totalPages),a=this.localize.term(r?`jumpBackwardX`:`jumpForwardX`,n),o=this.getHref(i),c=s`
      <wa-icon class="ellipsis-default" library="system" name="ellipsis" label=${a}></wa-icon>
    `;return o===void 0?s`
      <li role="listitem">
        <button
          part="ellipsis"
          class="button ellipsis"
          data-ellipsis=${t}
          type="button"
          aria-label=${a}
          aria-disabled=${w(this.disabled?`true`:void 0)}
          @click=${this.disabled?null:()=>this.requestPage(i,!0)}
        >
          ${c}
        </button>
      </li>
    `:s`
        <li role="listitem">
          <a
            part="ellipsis"
            class="button ellipsis"
            data-ellipsis=${t}
            href=${w(this.disabled?void 0:o)}
            aria-label=${a}
            aria-disabled=${w(this.disabled?`true`:void 0)}
          >
            ${c}
          </a>
        </li>
      `}render(){let e=this.totalPages;if(this.hideSinglePage&&e<=1)return s``;let t=this.localize.dir()===`rtl`,n=this.page<=1,r=this.page>=e;if(this.format===`compact`)return s`
        <div class="container">
          ${this.renderSummary()}
          <nav part="base pagination" class="pagination" aria-label=${this.label||this.localize.term(`pagination`)}>
            <ul part="pages" class="pages" role="list">
              ${this.renderNavButton({part:`previous-button`,targetPage:this.page-1,enabled:!n,label:this.localize.term(`previousPage`),icon:t?`chevron-right`:`chevron-left`,slotName:`previous-icon`})}
              <li role="listitem">
                <span part="label" class="label" aria-current="page">
                  ${this.localize.term(`compactPageXOfY`,this.page,e)}
                </span>
              </li>
              ${this.renderNavButton({part:`next-button`,targetPage:this.page+1,enabled:!r,label:this.localize.term(`nextPage`),icon:t?`chevron-left`:`chevron-right`,slotName:`next-icon`})}
            </ul>
          </nav>
        </div>
      `;let i=B({page:this.page,totalPages:e,siblingCount:this.siblingCount,boundaryCount:this.boundaryCount}),a=0;return s`
      <div class="container">
        ${this.renderSummary()}
        <nav part="base pagination" class="pagination" aria-label=${this.label||this.localize.term(`pagination`)}>
          <ul part="pages" class="pages" role="list">
            ${this.withEdges?this.renderNavButton({part:`first-button`,targetPage:1,enabled:!n,label:this.localize.term(`firstPage`),icon:t?`angles-right`:`angles-left`,slotName:`first-icon`}):``}
            ${this.withoutNav?``:this.renderNavButton({part:`previous-button`,targetPage:this.page-1,enabled:!n,label:this.localize.term(`previousPage`),icon:t?`chevron-right`:`chevron-left`,slotName:`previous-icon`})}
            ${i.map(e=>e.type===`ellipsis`?(a++,this.renderEllipsis(e.position,a)):this.renderPage(e.value))}
            ${this.withoutNav?``:this.renderNavButton({part:`next-button`,targetPage:this.page+1,enabled:!r,label:this.localize.term(`nextPage`),icon:t?`chevron-left`:`chevron-right`,slotName:`next-icon`})}
            ${this.withEdges?this.renderNavButton({part:`last-button`,targetPage:e,enabled:!r,label:this.localize.term(`lastPage`),icon:t?`angles-left`:`angles-right`,slotName:`last-icon`}):``}
          </ul>
        </nav>
      </div>
    `}renderSummary(){if(!this.withSummary)return``;let e=this.total===0?0:(this.page-1)*this.pageSize+1,t=Math.min(this.page*this.pageSize,this.total);return s`
      <span part="summary" class="summary"> ${this.localize.term(`showingXtoYofZ`,e,t,this.total)} </span>
    `}},V.css=F,V.jumpDistance=5,h([v({type:Number})],V.prototype,`total`,2),h([v({attribute:`page-size`,type:Number})],V.prototype,`pageSize`,2),h([v({type:Number,reflect:!0})],V.prototype,`page`,2),h([v({attribute:`sibling-count`,type:Number})],V.prototype,`siblingCount`,2),h([v({attribute:`boundary-count`,type:Number})],V.prototype,`boundaryCount`,2),h([v({attribute:`without-nav`,type:Boolean})],V.prototype,`withoutNav`,2),h([v({attribute:`with-edges`,type:Boolean})],V.prototype,`withEdges`,2),h([v({attribute:`with-summary`,type:Boolean})],V.prototype,`withSummary`,2),h([v({reflect:!0})],V.prototype,`format`,2),h([v({attribute:`href-template`})],V.prototype,`hrefTemplate`,2),h([v({attribute:`hide-single-page`,type:Boolean})],V.prototype,`hideSinglePage`,2),h([v()],V.prototype,`label`,2),h([v({reflect:!0})],V.prototype,`appearance`,2),h([v({type:Boolean,reflect:!0})],V.prototype,`disabled`,2),h([d()],V.prototype,`shouldRestoreFocus`,2),h([y(`disabled`,{waitUntilFirstUpdate:!0})],V.prototype,`handleDisabledChange`,1),h([y(`page`),y(`total`),y(`pageSize`)],V.prototype,`handlePageBoundsChange`,1),V=h([f(`wa-pagination`)],V)})))()}function U(){return(U=e((()=>{H(),I(),x(),b(),n(),o(),g()})))()}function W(e){e.stopPropagation()}var G,K;function q(){return(q=e((()=>{U(),u(),a(),r(),G=V,K=class extends G{static properties={total:{type:Number,reflect:!0},page:{type:Number,reflect:!0},pageSize:{type:Number,attribute:`page-size`,reflect:!0},siblingCount:{type:Number,attribute:`sibling-count`,reflect:!0},withEdges:{type:Boolean,attribute:`with-edges`,reflect:!0},withSummary:{type:Boolean,attribute:`with-summary`,reflect:!0},hideSinglePage:{type:Boolean,attribute:`hide-single-page`,reflect:!0},label:{reflect:!0},disabled:{type:Boolean,reflect:!0},lang:{reflect:!0}};static css=[V.css,c`
			:host {
				display: block;
				font-family: var(--wa-font-family-body);
				font-size: var(--wa-font-size-m);
			}

			:host([hidden]) {
				display: none;
			}

			.announcement {
				position: absolute;
				inline-size: 1px;
				block-size: 1px;
				overflow: hidden;
				clip-path: inset(50%);
				white-space: nowrap;
			}

			.summary {
				font-size: var(--wa-font-size-s);
				white-space: normal;
			}

			.button {
				border-color: var(--wa-form-control-border-color);
				border-radius: var(--wa-border-radius-s);
			}

			.button:active {
				box-shadow: inset 0 0 0 var(--wa-border-width-m) currentColor;
			}

			.button.current {
				border-color: var(--wa-form-control-activated-color);
			}

			@media (hover: hover) {
				.button:not(.current):hover {
					border-color: var(--wa-color-text-normal);
				}
			}

			/* Web Awesome n'a qu'une opacité, les jetons ont leurs couleurs */
			.button[aria-disabled="true"],
			.button[aria-disabled="true"]:hover {
				border-color: var(--ads-disabled-border);
				background-color: var(--ads-disabled-fill);
				box-shadow: none;
				color: var(--ads-disabled-content);
				opacity: 1;
			}

			.button.current[aria-disabled="true"],
			.button.current[aria-disabled="true"]:hover {
				border-color: var(--ads-disabled-content);
				background-color: var(--ads-disabled-content);
				color: var(--wa-color-surface-default);
			}

			/* Couleurs forcées : le fond de la page courante disparaîtrait */
			@media (forced-colors: active) {
				.button.current {
					border-color: Highlight;
					background-color: Highlight;
					color: HighlightText;
					forced-color-adjust: none;
				}

				.button.current:focus-visible {
					outline-color: Highlight;
				}

				.button[aria-disabled="true"],
				.button[aria-disabled="true"]:hover {
					border-color: GrayText;
					color: GrayText;
				}

				.button.current[aria-disabled="true"],
				.button.current[aria-disabled="true"]:hover {
					border-color: GrayText;
					background-color: GrayText;
					color: Canvas;
				}
			}
		`];announcement=``;constructor(){super(),this.localize=new i(this),this.addEventListener(`wa-before-page-change`,this.announceChange),this.addEventListener(`wa-page-change`,this.announceChange),A(this)}connectedCallback(){super.connectedCallback(),this.shadowRoot?.addEventListener(`wa-load`,W),this.shadowRoot?.addEventListener(`wa-error`,W)}handlePageBoundsChange(){this.total>0&&super.handlePageBoundsChange()}restoreFocusToCurrentPage(){this.shadowRoot?.activeElement?.matches(`.nav-button`)||super.restoreFocusToCurrentPage()}announcePage(){this.announcement=this.localize.term(`pageXOfY`,this.page,this.totalPages),this.requestUpdate()}renderPage(e){let t=e===this.page;return s`<li role="listitem">
			<button
				class="button page ${t?`current`:``}"
				part=${t?`page-current`:l}
				type="button"
				aria-label=${this.localize.adsTerm(`pageNumber`,this.localize.number(e))}
				aria-current=${t?`page`:l}
				aria-disabled=${this.disabled?`true`:l}
				@click=${()=>this.requestPage(e,!0)}
			>
				${this.localize.number(e)}
			</button>
		</li>`}renderSummary(){if(!this.withSummary)return``;let e=this.localize.number((this.page-1)*this.pageSize+1),t=this.localize.number(Math.min(this.page*this.pageSize,this.total)),n=this.localize.number(this.total);return s`<span class="summary">${this.localize.adsTerm(`resultsSummary`,e,t,n)}</span>`}render(){return this.total>0?s`<div lang=${this.localize.lang()}>
			${super.render()}
			<div class="announcement" role="status">${this.announcement}</div>
		</div>`:l}announceChange=e=>{if(e.target!==this)return;e.stopImmediatePropagation();let{page:t}=e.detail,n=new CustomEvent(e.type.replace(`wa-`,`ads-`),{detail:{page:t},cancelable:e.cancelable});this.dispatchEvent(n)||e.preventDefault()}},customElements.define(`ads-pagination`,K)})))()}var J,Y,X;function Z(){return(Z=e((()=>{u(),q(),J={title:`Composants/ads-pagination`,component:`ads-pagination`,args:{total:95,page:1,pageSize:10,siblingCount:2,withEdges:!1,withSummary:!1,hideSinglePage:!1,label:``,disabled:!1,lang:``},argTypes:{total:{control:{type:`number`,min:0}},page:{control:{type:`number`,min:1}},pageSize:{control:{type:`number`,min:1}},siblingCount:{control:{type:`number`,min:0}},withEdges:{control:`boolean`},withSummary:{control:`boolean`},hideSinglePage:{control:`boolean`},label:{control:`text`},disabled:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]}},render:e=>s`<ads-pagination
			total=${e.total}
			page=${e.page}
			page-size=${e.pageSize}
			sibling-count=${e.siblingCount}
			?with-edges=${e.withEdges}
			?with-summary=${e.withSummary}
			?hide-single-page=${e.hideSinglePage}
			label=${e.label}
			?disabled=${e.disabled}
			lang=${e.lang}
		></ads-pagination>`},Y={},X=[`Playground`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{}`,...Y.parameters?.docs?.source}}}})))()}Z();export{Y as Playground,X as __namedExportsOrder,J as default};