import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-h11FPDdL.js";import{c as n,h as r,i,t as a}from"./lit-C-yi4tJF.js";import{t as o}from"./icon-CRsSx60M.js";import{n as s,t as c}from"./class-map-BAdROByN.js";import{r as l,t as u}from"./live-Ba2dK3Qp.js";import{t as d}from"./popup-aWMPvlEd.js";import{n as f}from"./number-or-DFSp2e02.js";var p;function m(){return(m=e((()=>{p=class{writing;value=``;typed;typedLanguage=``;constructor(e){this.writing=e}type(e,t){this.typed=e,this.typedLanguage=t,this.value=this.writing.read(e,t)??``}translate(e){this.typed!==void 0&&e!==this.typedLanguage&&(this.value?this.typed=void 0:this.type(this.typed,e))}settle(){this.isUnreadable||(this.typed=void 0)}set(e){this.typed=void 0,this.value=this.writing.isValue(e)?e:``}shown(e){return this.typed??(this.value&&this.writing.write(this.value,e))}get isEmpty(){return!this.value&&!this.typed}get isUnreadable(){return!this.value&&!!this.typed?.trim()}}})))()}function h(e){return b.test(e)}function g(e){let t=x.exec(e.trim());if(!t)return;let[,n,r,i,a]=t,o=a?_(Number(n),a.toLowerCase()===`p`):Number(n),s=`${T(o)}:${T(Number(r??i??0))}`;return h(s)?s:void 0}function _(e,t){return e<1||e>S?NaN:e%S+(t?S:0)}function v(e,t){let n=new Intl.DateTimeFormat(t,{hour:`numeric`,minute:`2-digit`,timeZone:`UTC`});return n.resolvedOptions().hour12?n.format(new Date(`2026-01-01T${e}Z`)).replace(/\s/g,` `):e}function y(e,{min:t,max:n}){return Array.from({length:Math.ceil(w/e)},(t,n)=>{let r=n*e;return`${T(Math.floor(r/C))}:${T(r%C)}`}).filter(e=>(!t||e>=t)&&(!n||e<=n))}var b,x,S,C,w,T;function E(){return(E=e((()=>{b=/^([01]\d|2[0-3]):[0-5]\d$/,x=/^(\d{1,2})(?:\s*[:h.]\s*(\d{1,2})?|(\d{2}))?\s*(?:([ap])\.?\s*m\.?)?$/i,S=12,C=60,w=1440,T=e=>String(e).padStart(2,`0`)})))()}function D(e){return e&&h(e)?e:void 0}function O(e){e.preventDefault()}var k,A,j;function M(){return(M=e((()=>{o(),d(),a(),c(),u(),t(),E(),m(),k=5,A=class{host;id;options;listener;text=new p({read:g,write:v,isValue:h});isOpen=!1;activeSlot=``;constructor(e,t,n,r){this.host=e,this.id=t,this.options=n,this.listener=r,e.addController(this)}hostDisconnected(){this.close()}hostUpdate(){this.isOpen&&!this.canChange&&this.close()}hostUpdated(){this.isOpen&&this.showActiveSlot()}handleReposition=e=>{e.stopPropagation(),this.showActiveSlot()};showActiveSlot=()=>{this.host.shadowRoot?.getElementById(this.slotId(this.activeSlot))?.scrollIntoView({block:`nearest`})};render(e,t){let{localize:r}=this.host,{required:a,disabled:o,readonly:s}=this.options();return n`<div id="${this.id}-box" class="box" part="base">
				<input
					id=${this.id}
					type="text"
					role="combobox"
					autocomplete="off"
					aria-labelledby=${e??i}
					aria-describedby="hint error"
					aria-haspopup="listbox"
					aria-expanded=${this.isOpen?`true`:`false`}
					aria-controls=${this.isOpen?`${this.id}-list`:i}
					aria-activedescendant=${this.isOpen?this.slotId(this.activeSlot):i}
					placeholder=${r.adsTerm(`timePlaceholder`)}
					.value=${l(this.text.shown(r.lang()))}
					?required=${a}
					?disabled=${o}
					?readonly=${s}
					@input=${this.handleInput}
					@keydown=${this.handleKeydown}
					@blur=${this.close}
				/>
				${t}
				<button
					type="button"
					tabindex="-1"
					id="${this.id}-button"
					aria-label=${r.term(`chooseTime`)}
					aria-labelledby="${this.id}-button ${e??`label`}"
					aria-expanded=${this.isOpen?`true`:`false`}
					aria-controls=${this.isOpen?`${this.id}-list`:i}
					?disabled=${!this.canChange}
					@mousedown=${O}
					@click=${this.handleToggle}
				>
					<wa-icon library="system" name="clock" variant="regular"></wa-icon>
				</button>
			</div>
			${this.isOpen?this.renderList(e??`label`):i}`}renderList(e){let{localize:t}=this.host;return n`<wa-popup
			class="popup"
			active
			anchor="${this.id}-box"
			placement="bottom-start"
			flip
			shift
			sync="width"
			auto-size="vertical"
			@wa-reposition=${this.handleReposition}
		>
			<ul
				id="${this.id}-list"
				class="slots"
				role="listbox"
				tabindex="-1"
				lang=${t.lang()}
				aria-labelledby=${e}
				@mousedown=${O}
			>
				${this.slots.map(e=>this.renderSlot(e))}
			</ul>
		</wa-popup>`}renderSlot(e){return n`<li
			id=${this.slotId(e)}
			class=${s({active:e===this.activeSlot})}
			role="option"
			aria-selected=${e===this.text.value?`true`:`false`}
			@click=${()=>{this.choose(e)}}
		>
			<wa-icon library="system" name="check" variant="solid"></wa-icon>${v(e,this.host.localize.lang())}
		</li>`}findProblem(){let{localize:e}=this.host,t=t=>v(t,e.lang()),n=(e,t)=>({flags:e,message:t,inputIds:[this.id]}),{value:r}=this.text,{min:i,max:a}=this.limits;if(this.text.isUnreadable)return n({badInput:!0},e.adsTerm(`invalidTime`,t(`14:30`)));if(r&&i&&r<i)return n({rangeUnderflow:!0},e.adsTerm(`timeTooEarly`,t(i)));if(r&&a&&r>a)return n({rangeOverflow:!0},e.adsTerm(`timeTooLate`,t(a)))}slotId(e){return`${this.id}-${e.replace(`:`,``)}`}get canChange(){let{disabled:e,readonly:t}=this.options();return!e&&!t}get limits(){let{min:e,max:t}=this.options();return{min:D(e),max:D(t)}}get slots(){let e=Math.round(f(this.options().step,30));return y(Math.max(k,e),this.limits)}open(){let{slots:e}=this;this.canChange&&e.length!==0&&(this.activeSlot=e.find(e=>e>=this.text.value)??e.at(-1)??``,this.isOpen=!0,document.addEventListener(`pointerdown`,this.closeFromOutside),this.host.requestUpdate())}close=()=>{this.isOpen=!1,document.removeEventListener(`pointerdown`,this.closeFromOutside),this.host.requestUpdate()};choose(e){this.close(),this.text.set(e),this.listener.onChoice()}move(e){if(!this.isOpen){this.open();return}let{slots:t}=this,n=t.indexOf(this.activeSlot)+e;this.activeSlot=t[Math.min(Math.max(n,0),t.length-1)]??``,this.host.requestUpdate()}handleInput=e=>{this.text.type(e.target.value,this.host.localize.lang()),this.close(),this.listener.onTyping()};handleKeydown=e=>{e.isComposing||(e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),this.move(e.key===`ArrowDown`?1:-1)):e.key===`Enter`?(e.preventDefault(),this.isOpen?this.choose(this.activeSlot):this.listener.onEnter()):e.key===`Escape`&&this.isOpen&&(e.preventDefault(),e.stopPropagation(),this.close()))};handleToggle=e=>{this.isOpen?this.close():this.open(),e.pointerType!==`touch`&&this.host.shadowRoot?.getElementById(this.id)?.focus()};closeFromOutside=e=>{let t=[`${this.id}-box`,`${this.id}-list`].map(e=>this.host.shadowRoot?.getElementById(e));e.composedPath().some(e=>t.includes(e))||this.close()}},j=r`
	.slots {
		box-sizing: border-box;
		max-block-size: min(calc(6 * var(--wa-form-control-height)), var(--auto-size-available-height, 100vh));
		margin: 0;
		padding: var(--wa-space-2xs);
		overflow: auto;
		list-style: none;
	}

	.slots li {
		display: flex;
		align-items: center;
		gap: var(--wa-space-xs);
		box-sizing: border-box;
		min-block-size: var(--wa-form-control-height);
		padding: var(--wa-space-2xs) var(--wa-space-xs);
		border-radius: var(--ads-border-radius-option);
		cursor: pointer;
	}

	.slots li wa-icon {
		visibility: hidden;
	}

	.slots li[aria-selected="true"] {
		font-weight: var(--wa-font-weight-bold);
	}

	.slots li[aria-selected="true"] wa-icon {
		visibility: visible;
	}

	.slots li.active {
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}

	@media (hover: hover) {
		.slots li:not(.active):hover {
			background-color: var(--wa-color-neutral-fill-quiet);
		}
	}

	@media (forced-colors: active) {
		.slots li.active {
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}
	}
`})))()}export{h as a,E as i,M as n,p as o,j as r,m as s,A as t};