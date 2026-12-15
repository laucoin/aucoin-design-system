import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,n,r}from"./iframe-BseaNE45.js";import{c as i,h as a,i as o,n as s,t as c}from"./lit-C-yi4tJF.js";import{c as l,o as u}from"./chunk.NX2QTWKA-DRtbrk-V.js";import{i as d}from"./chunk.GLCHG5AS-CsbZkvoO.js";import{t as f}from"./icon-Bd0sqVCi.js";import{n as p,t as m}from"./class-map-BKyJsXrQ.js";import{n as h,t as g}from"./chunk.F5GCMWEA-dhbWXwyi.js";var _,v;function y(){return(y=e((()=>{_=2e3,v=class{host;message=``;pendingMessages=[];clearTimer;constructor(e){this.host=e}announce(e){this.pendingMessages.push(e),this.pendingMessages.length>1||(this.show(``),setTimeout(()=>{this.show(this.pendingMessages.join(`. `)),this.pendingMessages=[],this.clearTimer=setTimeout(()=>{this.show(``)},_)}))}show(e){clearTimeout(this.clearTimer),this.message=e,this.host.requestUpdate()}}})))()}function b(){return(b=e((()=>{g(),h(),u(),l(),d()})))()}var x;function S(){return(S=e((()=>{c(),x=a`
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
`})))()}function C(e){e.stopPropagation()}var w;function T(){return(T=e((()=>{f(),b(),c(),m(),n(),S(),w=class extends s{static properties={name:{reflect:!0},completed:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},variant:{reflect:!0},hidden:{type:Boolean,reflect:!0}};static shadowRootOptions={...s.shadowRootOptions,delegatesFocus:!0};static styles=x;place;constructor(){super(),this.name=``,this.completed=!1,this.loading=!1,this.disabled=!1,this.variant=`brand`,this.hidden=!1}get isFailed(){return this.variant===`danger`}get status(){if(!this.place)return``;let{localize:e,isActive:t}=this.place,n=[this.progressTerm,this.accessTerm].filter(e=>e!==void 0);return n.length===0&&!t?e.adsTerm(`stepUpcoming`):n.map(t=>e.adsTerm(t)).join(`, `)}get progressTerm(){return this.loading?`stepLoading`:this.isFailed?`stepFailed`:this.completed?`stepDone`:void 0}get accessTerm(){return this.disabled?`stepDisabled`:this.place?.isLocked?`stepLocked`:void 0}connectedCallback(){super.connectedCallback(),this.role=`listitem`,this.shadowRoot?.addEventListener(`wa-load`,C),this.shadowRoot?.addEventListener(`wa-error`,C)}updated(e){super.updated(e);let t=e.get(`completed`)!==void 0||e.get(`loading`)!==void 0||e.get(`variant`)!==void 0,n=this.closest(`ads-stepper`);e.size>0&&n?.matches(`:defined`)&&n.updateStep(this,t)}setPlace(e){let{place:t}=this,n=Object.keys(e);t&&n.every(n=>t[n]===e[n])||(this.place=e,this.ariaCurrent=e.isActive&&!e.isClickable?`step`:null,this.requestUpdate())}render(){let{place:e}=this;if(!e)return i`<slot></slot>`;let t=p({step:!0,active:e.isActive,completed:this.completed,failed:this.isFailed,locked:e.isLocked,disabled:this.disabled,vertical:e.isVertical,last:e.position===e.count});return e.isClickable?i`<button
			class=${t}
			type="button"
			aria-current=${e.isActive?`step`:o}
			aria-disabled=${e.isLocked||this.disabled?`true`:o}
			@click=${this.handleClick}
		>
			${this.renderContent(e)}
		</button>`:i`<div class=${t}>${this.renderContent(e)}</div>`}renderContent({position:e,count:t,isActive:n,localize:r,lang:a}){let o=n?r.adsTerm(`stepCurrent`):``,s=[r.term(`stepXOfY`,e,t),o,this.status].filter(Boolean);return i`<span class="marker" aria-hidden="true">${this.renderMarker(r.number(e))}</span>
			<span class="line"></span>
			<span class="content">
				<span class="label"><slot></slot></span>
				<span class="status" lang=${a}>, ${s.join(`, `)}</span>
				<span class="description"><slot name="description"></slot></span>
			</span>`}renderMarker(e){return this.loading?i`<wa-spinner></wa-spinner><wa-icon class="still" name="hourglass-half"></wa-icon>`:this.isFailed?i`<wa-icon name="exclamation"></wa-icon>`:this.completed?i`<wa-icon library="system" name="check"></wa-icon>`:this.disabled?i`<wa-icon name="ban"></wa-icon>`:this.place?.isLocked?i`<wa-icon name="lock"></wa-icon>`:i`<slot name="icon">${e}</slot>`}handleClick=()=>{!this.disabled&&!this.place?.isLocked&&this.closest(`ads-stepper`)?.requestStep(this)}},customElements.define(`ads-step`,w)})))()}function E(e){return Array.from(e.childNodes).filter(e=>e instanceof Element?!e.slot:e instanceof Text).map(e=>e.textContent).join(``).trim()}var D,O;function k(){return(k=e((()=>{c(),y(),t(),T(),D=8,O=class extends s{static properties={active:{reflect:!0},orientation:{reflect:!0},linear:{type:Boolean,reflect:!0},clickable:{type:Boolean,reflect:!0},label:{reflect:!0},lang:{reflect:!0}};static styles=a`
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
	`;localize=new r(this);announcer=new v(this);isStacked=!1;activeStep;sizeObserver=new ResizeObserver(()=>{requestAnimationFrame(()=>{this.updateStacking()})});constructor(){super(),this.active=``,this.orientation=`horizontal`,this.linear=!1,this.clickable=!1,this.label=``}get steps(){return Array.from(this.children).filter(e=>e instanceof w).filter(e=>!e.hidden)}get isVertical(){return this.orientation===`vertical`||this.isStacked}connectedCallback(){super.connectedCallback(),this.sizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.sizeObserver.disconnect()}updated(e){super.updated(e),this.placeSteps();let t=this.steps.length===0||this.active===``||this.activeStep?.name===this.active;e.has(`active`)&&!t&&console.warn(`ads-stepper : aucune étape ne s'appelle « ${this.active} ».`,this)}placeSteps(){this.updateActiveStep();let{steps:e,activeStep:t,isVertical:n,localize:r}=this,i=e.findIndex(e=>!e.completed);for(let[a,o]of e.entries())o.setPlace({localize:r,lang:r.lang(),position:a+1,count:e.length,isActive:o===t,isLocked:this.linear&&i!==-1&&a>i,isClickable:this.clickable,isVertical:n})}updateActiveStep(){let{steps:e,activeStep:t}=this,n=t&&e.includes(t)?t:e[0];if(this.activeStep=e.find(e=>e.name===this.active)??n,!t||!this.activeStep||this.activeStep===t)return;let r=e.indexOf(this.activeStep)+1,i=E(this.activeStep);this.announcer.announce(this.localize.adsTerm(`stepReached`,r,e.length,i))}updateStacking(){let e=D*Number.parseFloat(getComputedStyle(this).fontSize),t=this.offsetWidth<e*this.steps.length;t!==this.isStacked&&(this.isStacked=t,this.requestUpdate())}updateStep(e,t){this.placeSteps(),t&&e.status&&this.announcer.announce(`${E(e)}, ${e.status}`)}requestStep(e){if(e===this.activeStep)return;let t=new CustomEvent(`ads-step-change`,{detail:{name:e.name},cancelable:!0});this.dispatchEvent(t)&&(this.active=e.name)}render(){let e=this.label||this.localize.term(`steps`),t=this.localize.langOf(this.label),n=i`<div class="steps ${this.isVertical?`vertical`:``}" role="list">
			<slot @slotchange=${this.handleStepsChange}></slot>
		</div>`;return i`${this.clickable?i`<nav aria-label=${e} lang=${t}>${n}</nav>`:i`<div role="group" aria-label=${e} lang=${t}>${n}</div>`}
			<div class="announcement" role="status" lang=${this.localize.lang()}>${this.announcer.message}</div>`}handleStepsChange=()=>{this.updateStacking(),this.requestUpdate()}},customElements.define(`ads-stepper`,O)})))()}export{k as t};