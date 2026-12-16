import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{t as a}from"./icon-BCOF0tO-.js";import{n as o,t as s}from"./class-map-BKyJsXrQ.js";import{t as c}from"./button-DSAy9p_c.js";import{n as l}from"./default-options-CATmW9KE.js";import{n as u}from"./number-or-DFSp2e02.js";import{n as d,r as f,t as p}from"./own-field-DTnGdAdL.js";function m(e){let t=e.split(`,`).map(e=>e.trim().toLowerCase()).filter(Boolean);return t.some(e=>y.includes(e))?[]:t}function h(e){return Array.from(e).filter(e=>e.kind===`file`&&!e.webkitGetAsEntry()?.isDirectory).map(e=>e.getAsFile()).filter(e=>e!==null)}function g(e,t){let n=e.name.toLowerCase(),r=e.type.toLowerCase();return t.some(e=>e.startsWith(`.`)?n.endsWith(e):e.endsWith(`/*`)?r.startsWith(e.slice(0,-1)):r===e)}function _(e,t){return e.name===t.name&&e.size===t.size&&e.lastModified===t.lastModified}function v(e,t){let n=m(t.accept),r=[],i=[],a=e=>n.length>0&&!g(e,n)?`type`:t.maxSize>0&&e.size>t.maxSize?`size`:[...t.chosen,...r].some(t=>_(e,t))?`duplicate`:r.length>=t.remaining?`count`:void 0;for(let t of e){let e=a(t);e?i.push({file:t,reason:e}):r.push(t)}return{accepted:r,rejected:i}}var y;function b(){return(b=e((()=>{y=[`*`,`*/*`]})))()}function x(e,t){let n=Math.floor(Math.log(Math.max(t,1))/Math.log(E)),r=Math.min(n,T.length-1);return e.number(t/E**r,{style:`unit`,unit:T[r]??`byte`,unitDisplay:`short`,maximumFractionDigits:+(r>0)})}function S(e){return e.replace(O,``)}function C(e,t){let n={"image/*":e.adsTerm(`imageFiles`),"video/*":e.adsTerm(`videoFiles`),"audio/*":e.adsTerm(`audioFiles`)};return m(t).map(e=>n[e]??D[e]??e).join(`, `)}function w(e,{file:t,reason:n},r){let i=S(t.name);switch(n){case`type`:return e.adsTerm(`fileTypeRejected`,i,C(e,r.accept));case`size`:return e.adsTerm(`fileTooLarge`,i,x(e,r.maxSize));case`count`:return e.adsTerm(`tooManyFiles`,i,r.maxFiles);case`duplicate`:return e.term(`tagAlreadyAdded`,i)}}var T,E,D,O;function k(){return(k=e((()=>{b(),T=[`byte`,`kilobyte`,`megabyte`,`gigabyte`],E=1024,D={"application/msword":`.doc`,"application/pdf":`.pdf`,"application/vnd.ms-excel":`.xls`,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":`.xlsx`,"application/vnd.openxmlformats-officedocument.wordprocessingml.document":`.docx`,"application/zip":`.zip`,"image/jpeg":`.jpg`,"image/png":`.png`,"text/csv":`.csv`,"text/plain":`.txt`},O=/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g})))()}var A;function j(){return(j=e((()=>{i(),A=n`
	.zone {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--wa-space-2xs) var(--wa-space-xs);
		box-sizing: border-box;
		inline-size: 100%;
		padding: var(--wa-space-m);
		border: var(--wa-border-width-s) dashed var(--wa-form-control-border-color);
		border-radius: var(--wa-border-radius-s);
		background-color: var(--wa-form-control-background-color);
		color: var(--wa-form-control-value-color);
		cursor: pointer;
	}

	@media (hover: hover) {
		.zone:hover {
			border-color: var(--wa-color-text-normal);
		}
	}

	.zone:has(:focus-visible) {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	/* Le contour de sélection, plein et épais, ne dépend pas de la couleur */
	.zone.is-dragging {
		outline: var(--wa-border-width-m) solid var(--wa-color-brand-border-loud);
		background-color: var(--wa-color-brand-fill-quiet);
	}

	:host(:is(:state(user-invalid), [error]:not([error=""]))) .zone {
		border-color: var(--wa-color-danger-fill-loud);
		border-width: var(--wa-border-width-m);
	}

	:host(:disabled) .zone {
		border-color: var(--ads-disabled-border);
		background-color: var(--ads-disabled-fill);
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	.prompt {
		font-weight: var(--wa-font-weight-semibold);
		text-decoration: underline;
	}

	.hidden {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		margin: 0;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.files {
		display: grid;
		gap: var(--wa-space-2xs);
		box-sizing: border-box;
		inline-size: 100%;
		margin: var(--wa-space-xs) 0 0;
		padding: 0;
		list-style: none;
	}

	.file {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 0 var(--wa-space-xs);
		padding: var(--wa-space-2xs) var(--wa-space-xs);
		border: var(--wa-border-width-s) solid var(--wa-color-surface-border);
		border-radius: var(--wa-border-radius-s);
	}

	.name {
		overflow-wrap: anywhere;
	}

	.size {
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-xs);
		white-space: nowrap;
	}

	.file wa-button::part(button) {
		inline-size: var(--wa-space-l);
		block-size: var(--wa-space-l);
		padding: 0;
	}

	#rejections div + div {
		margin-block-start: var(--wa-space-2xs);
	}

	@media (forced-colors: active) {
		:host(:disabled) .zone {
			border-color: GrayText;
			color: GrayText;
		}

		.zone.is-dragging {
			outline-color: Highlight;
		}
	}
`})))()}function M(e){e.stopPropagation()}var N;function P(){return(P=e((()=>{c(),a(),i(),s(),d(),b(),k(),j(),N=class extends p{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},multiple:{type:Boolean,reflect:!0},accept:{reflect:!0},maxSize:{type:Number,attribute:`max-size`,reflect:!0},maxFiles:{type:Number,attribute:`max-files`,reflect:!0},lang:{reflect:!0},files:{attribute:!1},rejections:{state:!0},announcement:{state:!0},isDragging:{state:!0}};static styles=[f,A];focusedRow=-1;constructor(){super(),this.label=``,this.hint=``,this.name=null,this.required=!1,this.multiple=!1,this.accept=``,this.maxSize=0,this.maxFiles=0,this.files=[],this.rejections=[],this.announcement=``,this.isDragging=!1,l(this)}get nativeInput(){return this.shadowRoot?.querySelector(`input`)??null}focus(e){this.nativeInput?.focus(e)}willUpdate(e){this.maxSize=u(this.maxSize,0),this.maxFiles=u(this.maxFiles,0),typeof this.accept!=`string`&&(this.accept=``),Array.isArray(this.files)||(this.files=[]),this.focusedRow=this.rows.findIndex(e=>e.matches(`:focus-within`)),super.willUpdate(e)}updated(e){super.updated(e),this.focusedRow>=0&&!this.shadowRoot?.activeElement&&this.focusRow(this.focusedRow)}get rows(){return Array.from(this.shadowRoot?.querySelectorAll(`.file`)??[])}focusRow(e){(this.rows[Math.min(e,this.rows.length-1)]?.querySelector(`wa-button`)??this).focus()}render(){return t`<span id="label"><slot name="label">${this.label}</slot></span>
			${this.renderZone()}
			<ads-field-error id="rejections" lang=${this.localize.lang()}>${this.renderRejections()}</ads-field-error>
			${this.files.length>0?this.renderFiles():``}
			<div class="hidden" role="status" lang=${this.localize.lang()}>${this.announcement}</div>
			<div id="hint" ?hidden=${!this.hint&&!this.hasSlotController.test(`hint`)}>
				<slot name="hint">${this.hint}</slot>
			</div>
			${super.render()}`}renderZone(){let{localize:e}=this;return t`<label
			class=${o({zone:!0,"is-dragging":this.isDragging})}
			lang=${e.lang()}
			@dragover=${this.handleDragOver}
			@dragleave=${this.handleDragLeave}
			@drop=${this.handleDrop}
		>
			<input
				type="file"
				class="hidden"
				aria-labelledby="label prompt"
				accept=${this.accept}
				?multiple=${this.multiple}
				?disabled=${this.disabled}
				?required=${this.required&&this.files.length===0}
				@input=${M}
				@change=${this.handleChoice}
			/>
			<wa-icon library="system" name="upload" variant="solid"></wa-icon>
			<span id="prompt" class="prompt">${e.adsTerm(this.multiple?`chooseFiles`:`chooseFile`)}</span>
			<span>${e.adsTerm(`dropFiles`)}</span>
		</label>`}renderRejections(){let e={accept:this.accept,maxSize:this.maxSize,maxFiles:this.fileLimit};return this.rejections.map(n=>t`<div>${w(this.localize,n,e)}</div>`)}renderFiles(){return t`<ul
			class="files"
			role="list"
			lang=${this.localize.lang()}
			aria-label=${this.localize.adsTerm(`chosenFiles`)}
		>
			${this.files.map(e=>this.renderFile(e))}
		</ul>`}renderFile(e){return t`<li class="file">
			<wa-icon library="system" name="file" variant="solid"></wa-icon>
			<span
				><span class="name">${S(e.name)}</span>
				<span class="size">${x(this.localize,e.size)}</span></span
			>
			<wa-button
				appearance="plain"
				?disabled=${this.disabled}
				@click=${()=>{this.removeFile(e)}}
				><wa-icon
					library="system"
					name="xmark"
					variant="solid"
					label=${this.localize.adsTerm(`removeOption`,S(e.name))}
				></wa-icon
			></wa-button>
		</li>`}get describedControl(){return this.nativeInput}get fileLimit(){return this.multiple?this.maxFiles>0?this.maxFiles:1/0:1}async addFiles(e){if(this.disabled||e.length===0)return;let t=this.multiple?this.files:[],{accepted:n,rejected:r}=v(e,{accept:this.accept,maxSize:this.maxSize,remaining:this.fileLimit-t.length,chosen:t});if(this.rejections=r,n.length>0){let e=n.map(({name:e})=>S(e)).join(`, `);await this.changeFiles([...t,...n],this.localize.term(`tagAdded`,e))}r.length>0&&this.dispatchEvent(new CustomEvent(`ads-reject`,{detail:{files:r},bubbles:!0}))}async removeFile(e){this.rejections=[],await this.changeFiles(this.files.filter(t=>t!==e),this.localize.term(`tagRemoved`,S(e.name)))}async changeFiles(e,t){this.files=e,this.announcement=t,await this.updateComplete;for(let e of[`input`,`change`])this.dispatchEvent(new Event(e,{bubbles:!0,composed:!0}))}handleChoice=e=>{e.stopPropagation();let t=e.target,n=Array.from(t.files??[]);t.value=``,this.addFiles(n)};handleDragOver=e=>{e.dataTransfer?.types.includes(`Files`)&&(e.preventDefault(),e.dataTransfer.dropEffect=this.disabled?`none`:`copy`,this.isDragging=!this.disabled)};handleDragLeave=e=>{let t=e.currentTarget;e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||(this.isDragging=!1)};handleDrop=e=>{e.preventDefault(),this.isDragging=!1,this.addFiles(h(e.dataTransfer?.items??[]))};groupFormValue(){let e=new FormData;for(let t of this.name?this.files:[])e.append(this.name??``,t);return e}groupState(){let e=new FormData;for(let t of this.files)e.append(`files`,t);return e}formStateRestoreCallback(e){this.files=e.getAll(`files`).filter(e=>e instanceof File)}groupValidity(){return this.required&&this.files.length===0?{valueMissing:!0}:{}}formResetCallback(){this.files=[],this.rejections=[],this.announcement=``,super.formResetCallback()}},customElements.define(`ads-file-upload`,N)})))()}var F,I,L;function R(){return(R=e((()=>{i(),P(),F={title:`Composants/ads-file-upload`,component:`ads-file-upload`,args:{label:`Plans du chantier`,hint:`PDF ou images, 5 Mo au plus par fichier`,error:``,name:`plans`,required:!1,disabled:!1,multiple:!0,accept:`.pdf, image/*`,maxSize:5242880,maxFiles:3,lang:``,files:[new File([`Plan`],`plan-masse.pdf`,{type:`application/pdf`})],labelSlot:``,hintSlot:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},multiple:{control:`boolean`},accept:{control:`text`},maxSize:{control:`number`},maxFiles:{control:`number`},lang:{control:`select`,options:[``,`fr`,`en`]},files:{control:!1},labelSlot:{control:`text`,description:`Slot label`,table:{category:`slots`}},hintSlot:{control:`text`,description:`Slot hint`,table:{category:`slots`}}},render:e=>t`<ads-file-upload
			label=${e.label}
			hint=${e.hint}
			error=${e.error}
			name=${e.name??r}
			?required=${e.required}
			?disabled=${e.disabled}
			?multiple=${e.multiple}
			accept=${e.accept}
			max-size=${e.maxSize}
			max-files=${e.maxFiles}
			lang=${e.lang}
			.files=${e.files}
			>${e.labelSlot?t`<span slot="label">${e.labelSlot}</span>`:r}${e.hintSlot?t`<span slot="hint">${e.hintSlot}</span>`:r}</ads-file-upload
		>`},I={},L=[`Playground`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{}`,...I.parameters?.docs?.source}}}})))()}R();export{I as Playground,L as __namedExportsOrder,F as default};