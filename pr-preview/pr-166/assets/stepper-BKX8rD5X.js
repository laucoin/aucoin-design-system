import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,n as i,t as a}from"./lit-C-yi4tJF.js";import{n as o,t as s}from"./i18n-D78WQ9jO.js";import{t as c}from"./icons-DAjjwery.js";import{t as l}from"./icon-BthwBydh.js";import{n as u,t as d}from"./class-map-BAdROByN.js";import{t as f}from"./spinner-1lEbPmyR.js";var p,m;function h(){return(h=e((()=>{p=2e3,m=class{host;message=``;pendingMessages=[];clearTimer;constructor(e){this.host=e}announce(e){this.pendingMessages.push(e),this.pendingMessages.length>1||(this.show(``),setTimeout(()=>{this.show(this.pendingMessages.join(`. `)),this.pendingMessages=[],this.clearTimer=setTimeout(()=>{this.show(``)},p)}))}show(e){clearTimeout(this.clearTimer),this.message=e,this.host.requestUpdate()}}})))()}var g;function _(){return(_=e((()=>{a(),g=n`
	:host {
		display: flex;
		flex: 1 1 0;
		min-inline-size: 0;
		color: var(--wa-color-text-normal);
		font-family: var(--wa-font-family-body);
		font-size: var(--wa-font-size-m);
		line-height: var(--wa-line-height-normal);
	}

	:host([hidden]) {
		display: none;
	}

	.step {
		display: grid;
		flex: 1 1 auto;
		grid-template: auto 1fr / auto 1fr;
		gap: var(--wa-space-xs);
		min-inline-size: 0;
		margin: 0;
		padding: 0;
		border: none;
		background: none;
		color: inherit;
		font: inherit;
		text-align: start;
	}

	.content {
		grid-column: 1 / -1;
		min-inline-size: 0;
		padding-inline-end: var(--wa-space-xs);
		overflow-wrap: anywhere;
	}

	.line {
		align-self: center;
		margin-inline-end: var(--wa-space-xs);
		border-block-start: var(--wa-border-width-m) solid var(--wa-form-control-border-color);
	}

	.completed .line {
		border-color: var(--wa-color-brand-fill-loud);
	}

	.last .line {
		visibility: hidden;
	}

	.vertical {
		padding-block-end: var(--wa-space-xs);
	}

	.vertical .content {
		grid-area: 1 / 2 / -1 / auto;
		padding-block: var(--wa-space-2xs) var(--wa-space-m);
	}

	.vertical .line {
		grid-area: 2 / 1;
		place-self: stretch center;
		margin: 0;
		border-block: none;
		border-inline-start: var(--wa-border-width-m) solid var(--wa-form-control-border-color);
	}

	.vertical.completed .line {
		border-color: var(--wa-color-brand-fill-loud);
	}

	.marker {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		inline-size: var(--wa-space-xl);
		block-size: var(--wa-space-xl);
		border: var(--wa-border-width-m) solid var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-circle);
		background-color: var(--wa-color-surface-default);
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
		font-weight: var(--wa-font-weight-bold);
		line-height: 1;
	}

	.label {
		color: var(--wa-color-text-quiet);
	}

	.description {
		display: block;
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-s);
	}

	.locked .marker {
		border-style: dashed;
	}

	.completed .marker {
		border-color: var(--wa-color-brand-fill-loud);
		background-color: var(--wa-color-brand-fill-quiet);
		color: var(--wa-color-brand-on-quiet);
	}

	.active .marker {
		border-color: var(--wa-color-brand-fill-loud);
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}

	.failed .marker {
		border-color: var(--wa-color-danger-fill-loud);
		background-color: var(--wa-color-danger-fill-quiet);
		color: var(--wa-color-danger-on-quiet);
	}

	.failed.active .marker {
		background-color: var(--wa-color-danger-fill-loud);
		color: var(--wa-color-danger-on-loud);
	}

	.active .label {
		color: var(--wa-color-text-normal);
		font-weight: var(--wa-font-weight-bold);
	}

	.completed .label {
		color: var(--wa-color-text-normal);
	}

	.disabled .marker {
		border-color: var(--ads-disabled-border);
		background-color: var(--ads-disabled-fill);
		color: var(--ads-disabled-content);
	}

	button {
		cursor: pointer;
	}

	button[aria-disabled="true"] {
		cursor: not-allowed;
	}

	@media (hover: hover) {
		button:not([aria-disabled="true"]):hover .label {
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-s);
			text-underline-offset: var(--wa-space-2xs);
		}
	}

	button:not([aria-disabled="true"]):active .label {
		text-decoration-line: underline;
		text-decoration-thickness: var(--wa-border-width-m);
		text-underline-offset: var(--wa-space-2xs);
	}

	button:focus-visible {
		outline: none;
	}

	button:focus-visible .marker {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	wa-spinner {
		--indicator-color: currentColor;
		--track-color: transparent;
	}

	.still {
		display: none;
	}

	@media (prefers-reduced-motion: reduce) {
		wa-spinner {
			display: none;
		}

		.still {
			display: inline-flex;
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

	/* Couleurs forcées : le fond de l'étape en cours disparaîtrait */
	@media (forced-colors: active) {
		.active .marker {
			border-color: Highlight;
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}

		.disabled .marker {
			border-color: GrayText;
			color: GrayText;
		}
	}
`})))()}function v(e){e.stopPropagation()}var y;function b(){return(b=e((()=>{l(),f(),a(),d(),c(),_(),y=class extends i{static properties={name:{reflect:!0},completed:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},variant:{reflect:!0},hidden:{type:Boolean,reflect:!0}};static shadowRootOptions={...i.shadowRootOptions,delegatesFocus:!0};static styles=g;place;constructor(){super(),this.name=``,this.completed=!1,this.loading=!1,this.disabled=!1,this.variant=`brand`,this.hidden=!1}get isFailed(){return this.variant===`danger`}get status(){if(!this.place)return``;let{localize:e,isActive:t}=this.place,n=[this.progressTerm,this.accessTerm].filter(e=>e!==void 0);return n.length===0&&!t?e.adsTerm(`stepUpcoming`):n.map(t=>e.adsTerm(t)).join(`, `)}get progressTerm(){return this.loading?`stepLoading`:this.isFailed?`stepFailed`:this.completed?`stepDone`:void 0}get accessTerm(){return this.disabled?`stepDisabled`:this.place?.isLocked?`stepLocked`:void 0}connectedCallback(){super.connectedCallback(),this.role=`listitem`,this.shadowRoot?.addEventListener(`wa-load`,v),this.shadowRoot?.addEventListener(`wa-error`,v)}updated(e){super.updated(e);let t=e.get(`completed`)!==void 0||e.get(`loading`)!==void 0||e.get(`variant`)!==void 0,n=this.closest(`ads-stepper`);e.size>0&&n?.matches(`:defined`)&&n.updateStep(this,t)}setPlace(e){let{place:t}=this,n=Object.keys(e);t&&n.every(n=>t[n]===e[n])||(this.place=e,this.ariaCurrent=e.isActive&&!e.isClickable?`step`:null,this.requestUpdate())}render(){let{place:e}=this;if(!e)return t`<slot></slot>`;let n=u({step:!0,active:e.isActive,completed:this.completed,failed:this.isFailed,locked:e.isLocked,disabled:this.disabled,vertical:e.isVertical,last:e.position===e.count});return e.isClickable?t`<button
			class=${n}
			type="button"
			aria-current=${e.isActive?`step`:r}
			aria-disabled=${e.isLocked||this.disabled?`true`:r}
			@click=${this.handleClick}
		>
			${this.renderContent(e)}
		</button>`:t`<div class=${n}>${this.renderContent(e)}</div>`}renderContent({position:e,count:n,isActive:r,localize:i,lang:a}){let o=r?i.adsTerm(`stepCurrent`):``,s=[i.term(`stepXOfY`,e,n),o,this.status].filter(Boolean);return t`<span class="marker" aria-hidden="true">${this.renderMarker(i.number(e))}</span>
			<span class="line"></span>
			<span class="content">
				<span class="label"><slot></slot></span>
				<span class="status" lang=${a}>, ${s.join(`, `)}</span>
				<span class="description"><slot name="description"></slot></span>
			</span>`}renderMarker(e){return this.loading?t`<wa-spinner></wa-spinner><wa-icon class="still" name="hourglass-half"></wa-icon>`:this.isFailed?t`<wa-icon name="exclamation"></wa-icon>`:this.completed?t`<wa-icon library="system" name="check"></wa-icon>`:this.disabled?t`<wa-icon name="ban"></wa-icon>`:this.place?.isLocked?t`<wa-icon name="lock"></wa-icon>`:t`<slot name="icon">${e}</slot>`}handleClick=()=>{!this.disabled&&!this.place?.isLocked&&this.closest(`ads-stepper`)?.requestStep(this)}},customElements.define(`ads-step`,y)})))()}function x(e){return Array.from(e.childNodes).filter(e=>e instanceof Element?!e.slot:e instanceof Text).map(e=>e.textContent).join(``).trim()}var S,C;function w(){return(w=e((()=>{a(),h(),o(),b(),S=8,C=class extends i{static properties={active:{reflect:!0},orientation:{reflect:!0},linear:{type:Boolean,reflect:!0},clickable:{type:Boolean,reflect:!0},label:{reflect:!0},lang:{reflect:!0}};static styles=n`
		:host {
			display: block;
			font-size: var(--wa-font-size-m);
		}

		:host([hidden]) {
			display: none;
		}

		.steps {
			display: flex;
		}

		.steps.vertical {
			flex-direction: column;
		}

		.vertical ::slotted(ads-step) {
			flex: none;
		}

		.announcement {
			position: absolute;
			inline-size: 1px;
			block-size: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	`;localize=new s(this);announcer=new m(this);isStacked=!1;activeStep;sizeObserver=new ResizeObserver(()=>{requestAnimationFrame(()=>{this.updateStacking()})});constructor(){super(),this.active=``,this.orientation=`horizontal`,this.linear=!1,this.clickable=!1,this.label=``}get steps(){return Array.from(this.children).filter(e=>e instanceof y).filter(e=>!e.hidden)}get isVertical(){return this.orientation===`vertical`||this.isStacked}connectedCallback(){super.connectedCallback(),this.sizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.sizeObserver.disconnect()}updated(e){super.updated(e),this.placeSteps();let t=this.steps.length===0||this.active===``||this.activeStep?.name===this.active;e.has(`active`)&&!t&&console.warn(`ads-stepper : aucune étape ne s'appelle « ${this.active} ».`,this)}placeSteps(){this.updateActiveStep();let{steps:e,activeStep:t,isVertical:n,localize:r}=this,i=e.findIndex(e=>!e.completed);for(let[a,o]of e.entries())o.setPlace({localize:r,lang:r.lang(),position:a+1,count:e.length,isActive:o===t,isLocked:this.linear&&i!==-1&&a>i,isClickable:this.clickable,isVertical:n})}updateActiveStep(){let{steps:e,activeStep:t}=this,n=t&&e.includes(t)?t:e[0];if(this.activeStep=e.find(e=>e.name===this.active)??n,!t||!this.activeStep||this.activeStep===t)return;let r=e.indexOf(this.activeStep)+1,i=x(this.activeStep);this.announcer.announce(this.localize.adsTerm(`stepReached`,r,e.length,i))}updateStacking(){let e=S*Number.parseFloat(getComputedStyle(this).fontSize),t=this.offsetWidth<e*this.steps.length;t!==this.isStacked&&(this.isStacked=t,this.requestUpdate())}updateStep(e,t){this.placeSteps(),t&&e.status&&this.announcer.announce(`${x(e)}, ${e.status}`)}requestStep(e){if(e===this.activeStep)return;let t=new CustomEvent(`ads-step-change`,{detail:{name:e.name},cancelable:!0});this.dispatchEvent(t)&&(this.active=e.name)}render(){let e=this.label||this.localize.term(`steps`),n=this.localize.langOf(this.label),r=t`<div class="steps ${this.isVertical?`vertical`:``}" role="list">
			<slot @slotchange=${this.handleStepsChange}></slot>
		</div>`;return t`${this.clickable?t`<nav aria-label=${e} lang=${n}>${r}</nav>`:t`<div role="group" aria-label=${e} lang=${n}>${r}</div>`}
			<div class="announcement" role="status" lang=${this.localize.lang()}>${this.announcer.message}</div>`}handleStepsChange=()=>{this.updateStacking(),this.requestUpdate()}},customElements.define(`ads-stepper`,C)})))()}export{w as t};