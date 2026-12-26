import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{t as a}from"./icon-DMMblCfK.js";import{n as o}from"./default-options-CATmW9KE.js";import{n as ee,t as s}from"./class-map-BAdROByN.js";import{t as c}from"./button-CMSg0aLL.js";import{n as l}from"./number-or-DFSp2e02.js";import{n as te,r as u,t as d}from"./own-field-DtGc599g.js";import{t as f}from"./progress-bar-B82UonLb.js";function p(e){return e instanceof File?`pending`:e.status??`uploaded`}function m(e){return e instanceof File?e:e.file??void 0}function h(e){return p(e)===`pending`?m(e):void 0}function g(e){if(e instanceof File||!e.href||!URL.canParse(e.href,document.baseURI))return;let t=new URL(e.href,document.baseURI);return x.includes(t.protocol)?t.href:void 0}function _(e){return e.map(({name:t},n)=>{let r=e.slice(0,n).filter(e=>e.name===t).length;return`${String(r)} ${t}`})}function v(e){let t=_(e);return new Map(e.map((e,n)=>[t[n]??``,{name:e.name,status:p(e)}]))}function y(e,t){let n=_(e);return e.filter((e,r)=>{let i=p(e),a=t.get(n[r]??``);return a&&a.status!==i&&(i===`uploaded`||i===`failed`)})}function b(e,t){let n=_(e);return[...t].filter(([e])=>!n.includes(e)).map(([,{name:e}])=>e)}var x;function S(){return(S=e((()=>{x=[`http:`,`https:`,`blob:`]})))()}function C(e){let t=e.split(`,`).map(e=>e.trim().toLowerCase()).filter(Boolean);return t.some(e=>O.includes(e))?[]:t}function w(e){return Array.from(e).filter(e=>e.kind===`file`&&!e.webkitGetAsEntry()?.isDirectory).map(e=>e.getAsFile()).filter(e=>e!==null)}function T(e,t){let n=e.name.toLowerCase(),r=e.type.toLowerCase();return t.some(e=>e.startsWith(`.`)?n.endsWith(e):e.endsWith(`/*`)?r.startsWith(e.slice(0,-1)):r===e)}function E(e,t){return e.name===t.name&&e.size===t.size&&e.lastModified===t.lastModified}function D(e,t){let n=C(t.accept),r=[],i=[],a=e=>n.length>0&&!T(e,n)?`type`:t.maxSize>0&&e.size>t.maxSize?`size`:[...t.chosen,...r].some(t=>E(e,t))?`duplicate`:r.length>=t.remaining?`count`:void 0;for(let t of e){let e=a(t);e?i.push({file:t,reason:e}):r.push(t)}return{accepted:r,rejected:i}}var O;function k(){return(k=e((()=>{O=[`*`,`*/*`]})))()}function A(e,t){let n=Math.floor(Math.log(Math.max(t,1))/Math.log(P)),r=Math.min(n,N.length-1);return e.number(t/P**r,{style:`unit`,unit:N[r]??`byte`,unitDisplay:`short`,maximumFractionDigits:+(r>0)})}function j(e){return e.replace(I,``)}function ne(e,t){let n={"image/*":e.adsTerm(`imageFiles`),"video/*":e.adsTerm(`videoFiles`),"audio/*":e.adsTerm(`audioFiles`)};return C(t).map(e=>n[e]??F[e]??e).join(`, `)}function M(e,{file:t,reason:n},r){let i=j(t.name);switch(n){case`type`:return e.adsTerm(`fileTypeRejected`,i,ne(e,r.accept));case`size`:return e.adsTerm(`fileTooLarge`,i,A(e,r.maxSize));case`count`:return e.adsTerm(`tooManyFiles`,i,r.maxFiles);case`duplicate`:return e.term(`tagAlreadyAdded`,i)}}var N,P,F,I;function L(){return(L=e((()=>{k(),N=[`byte`,`kilobyte`,`megabyte`,`gigabyte`],P=1024,F={"application/msword":`.doc`,"application/pdf":`.pdf`,"application/vnd.ms-excel":`.xls`,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":`.xlsx`,"application/vnd.openxmlformats-officedocument.wordprocessingml.document":`.docx`,"application/zip":`.zip`,"image/jpeg":`.jpg`,"image/png":`.png`,"text/csv":`.csv`,"text/plain":`.txt`},I=/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g})))()}var R;function z(){return(z=e((()=>{i(),R=n`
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
		font-weight: var(--wa-font-weight-bold);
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

	a.name {
		color: var(--wa-color-text-link);
	}

	a.name:focus-visible,
	.retry:focus-visible {
		outline: var(--wa-focus-ring);
		outline-offset: var(--wa-focus-ring-offset);
	}

	.description {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0 var(--wa-space-xs);
		min-inline-size: 0;
	}

	.description ads-progress-bar {
		flex-basis: 100%;
		margin-block: var(--wa-space-2xs);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: flex-end;
		gap: var(--wa-space-2xs);
	}

	.retry {
		min-block-size: var(--wa-space-l);
		padding: 0 var(--wa-space-2xs);
		border: none;
		border-radius: var(--ads-border-radius-inner);
		background: none;
		color: var(--wa-color-text-link);
		font: inherit;
		font-size: var(--wa-font-size-xs);
		text-decoration: underline;
		cursor: pointer;
	}

	.retry:disabled {
		color: var(--ads-disabled-content);
		cursor: not-allowed;
	}

	.status {
		color: var(--wa-color-text-quiet);
		font-size: var(--wa-font-size-xs);
		overflow-wrap: anywhere;
	}

	.uploaded {
		color: var(--wa-color-success-on-quiet);
	}

	.failed {
		color: var(--wa-color-danger-on-quiet);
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
		border-radius: var(--ads-border-radius-inner);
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
`})))()}function B(e,t){let n=p(t);if(n===`failed`&&`error`in t&&t.error)return t.error;switch(n){case`pending`:return e.adsTerm(`filePending`);case`uploading`:return e.adsTerm(`fileUploading`);case`uploaded`:return e.adsTerm(`fileUploaded`);case`failed`:return e.adsTerm(`fileFailed`)}}function V(e,n){let{localize:i}=n,a=p(e);return t`<li class="file">
		<wa-icon library="system" name="file" variant="solid"></wa-icon>
		<div class="description">
			${H(e,i)}
			${typeof e.size==`number`?t`<span class="size">${A(i,e.size)}</span>`:r}
			<span class="status ${a}">${B(i,e)}</span>
			${a===`uploading`?U(e,i):r}
		</div>
		<div class="actions">
			${a===`failed`?W(e,n):r}${G(e,n)}
		</div>
	</li>`}function H(e,n){let r=g(e);return r?t`<a
		class="name"
		href=${r}
		download=${j(e.name)}
		rel="noopener noreferrer"
		aria-label=${n.adsTerm(`downloadFile`,j(e.name))}
		>${j(e.name)}</a
	>`:t`<span class="name">${j(e.name)}</span>`}function U(e,n){let r=`progress`in e?e.progress??void 0:void 0;return t`<ads-progress-bar
		lang=${n.lang()}
		label=${j(e.name)}
		.value=${r??0}
		?indeterminate=${r===void 0}
	></ads-progress-bar>`}function W(e,{localize:n,isDisabled:r,retry:i}){return t`<button
		type="button"
		class="retry"
		?disabled=${r}
		aria-label="${n.adsTerm(`retry`)} ${j(e.name)}"
		@click=${()=>{i(e)}}
	>
		${n.adsTerm(`retry`)}
	</button>`}function G(e,{localize:n,isDisabled:r,remove:i}){return t`<wa-button
		appearance="plain"
		?disabled=${r}
		@click=${()=>{i(e)}}
		><wa-icon
			library="system"
			name="xmark"
			variant="solid"
			label=${n.adsTerm(`removeOption`,j(e.name))}
		></wa-icon
	></wa-button>`}function K(){return(K=e((()=>{i(),S(),L()})))()}function q(e){e.stopPropagation()}var J;function Y(){return(Y=e((()=>{c(),a(),i(),s(),f(),te(),S(),k(),L(),z(),K(),J=class extends d{static properties={label:{reflect:!0},hint:{reflect:!0},error:{reflect:!0},name:{reflect:!0},required:{type:Boolean,reflect:!0},disabled:{type:Boolean},multiple:{type:Boolean,reflect:!0},accept:{reflect:!0},maxSize:{type:Number,attribute:`max-size`,reflect:!0},maxFiles:{type:Number,attribute:`max-files`,reflect:!0},lang:{reflect:!0},withoutLabel:{type:Boolean,attribute:`without-label`,reflect:!0},files:{attribute:!1},rejections:{state:!0},announcement:{state:!0},isDragging:{state:!0}};static styles=[u,R];focusedRow=-1;knownFiles=new Map;constructor(){super(),this.label=``,this.hint=``,this.name=null,this.required=!1,this.multiple=!1,this.accept=``,this.maxSize=0,this.maxFiles=0,this.files=[],this.rejections=[],this.announcement=``,this.isDragging=!1,this.withoutLabel=!1,o(this)}get nativeInput(){return this.shadowRoot?.querySelector(`input`)??null}focus(e){this.nativeInput?.focus(e)}willUpdate(e){this.maxSize=l(this.maxSize,0),this.maxFiles=l(this.maxFiles,0),typeof this.accept!=`string`&&(this.accept=``),Array.isArray(this.files)||(this.files=[]),e.has(`files`)&&this.announceChanges(),this.focusedRow=this.rows.findIndex(e=>e.matches(`:focus-within`)),super.willUpdate(e)}updated(e){super.updated(e),this.focusedRow>=0&&!this.shadowRoot?.activeElement&&this.focusRow(this.focusedRow)}announceChanges(){let{files:e,knownFiles:t,localize:n}=this,r=b(e,t).map(e=>n.term(`tagRemoved`,j(e))),i=y(e,t).map(e=>`${j(e.name)}, ${B(n,e)}`);r.length+i.length>0&&(this.announcement=[...r,...i].join(`. `)),this.knownFiles=v(e)}get rows(){return Array.from(this.shadowRoot?.querySelectorAll(`.file`)??[])}focusRow(e){(this.rows[Math.min(e,this.rows.length-1)]?.querySelector(`wa-button`)??this).focus()}render(){return t`<span id="label"><slot name="label">${this.label}</slot></span>
			${this.renderZone()}
			<ads-field-error id="rejections" lang=${this.localize.lang()}>${this.renderRejections()}</ads-field-error>
			${this.files.length>0?this.renderFiles():``}
			<div class="hidden" role="status" lang=${this.localize.lang()}>${this.announcement}</div>
			<div id="hint" ?hidden=${!this.hint&&!this.hasSlotController.test(`hint`)}>
				<slot name="hint">${this.hint}</slot>
			</div>
			${super.render()}`}renderZone(){let{localize:e}=this;return t`<label
			class=${ee({zone:!0,"is-dragging":this.isDragging})}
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
				?required=${this.required&&!this.hasFile}
				@input=${q}
				@change=${this.handleChoice}
			/>
			<wa-icon library="system" name="upload" variant="solid"></wa-icon>
			<span id="prompt" class="prompt">${e.adsTerm(this.multiple?`chooseFiles`:`chooseFile`)}</span>
			<span>${e.adsTerm(`dropFiles`)}</span>
		</label>`}renderRejections(){let e={accept:this.accept,maxSize:this.maxSize,maxFiles:this.fileLimit};return this.rejections.map(n=>t`<div>${M(this.localize,n,e)}</div>`)}renderFiles(){let e={localize:this.localize,isDisabled:this.disabled,remove:e=>void this.removeFile(e),retry:e=>{this.dispatchEvent(new CustomEvent(`ads-retry`,{detail:{file:e},bubbles:!0}))}};return t`<ul
			class="files"
			role="list"
			lang=${this.localize.lang()}
			aria-label=${this.localize.adsTerm(`chosenFiles`)}
		>
			${this.files.map(t=>V(t,e))}
		</ul>`}get describedControl(){return this.nativeInput}get fileLimit(){return this.multiple?this.maxFiles>0?this.maxFiles:1/0:1}async addFiles(e){if(this.disabled||e.length===0)return;let t=this.multiple?this.files:[],{accepted:n,rejected:r}=D(e,{accept:this.accept,maxSize:this.maxSize,remaining:this.fileLimit-t.length,chosen:t.map(m).filter(e=>e!==void 0)});this.rejections=r;let i=!this.multiple&&n.length>0;if(n.length>0&&(!i||this.files.every(e=>this.isRemovalAllowed(e)))){let e=n.map(({name:e})=>j(e)).join(`, `);await this.changeFiles([...t,...n],this.localize.term(`tagAdded`,e))}r.length>0&&this.dispatchEvent(new CustomEvent(`ads-reject`,{detail:{files:r},bubbles:!0}))}isRemovalAllowed(e){let t=new CustomEvent(`ads-remove`,{detail:{file:e},bubbles:!0,cancelable:!0});return this.dispatchEvent(t)}async removeFile(e){this.isRemovalAllowed(e)&&(this.rejections=[],await this.changeFiles(this.files.filter(t=>t!==e),this.localize.term(`tagRemoved`,j(e.name))))}async changeFiles(e,t){this.files=e,this.knownFiles=v(e),this.announcement=t,await this.updateComplete;for(let e of[`input`,`change`])this.dispatchEvent(new Event(e,{bubbles:!0,composed:!0}))}handleChoice=e=>{e.stopPropagation();let t=e.target,n=Array.from(t.files??[]);t.value=``,this.addFiles(n)};handleDragOver=e=>{e.dataTransfer?.types.includes(`Files`)&&(e.preventDefault(),e.dataTransfer.dropEffect=this.disabled?`none`:`copy`,this.isDragging=!this.disabled)};handleDragLeave=e=>{let t=e.currentTarget;e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||(this.isDragging=!1)};handleDrop=e=>{e.preventDefault(),this.isDragging=!1,this.addFiles(w(e.dataTransfer?.items??[]))};get filesToSend(){return this.files.map(h).filter(e=>e!==void 0)}get trackedFiles(){return this.files.filter(e=>!h(e))}groupFormValue(){let e=new FormData;for(let t of this.name?this.filesToSend:[])e.append(this.name??``,t);return e}groupState(){let e=new FormData;for(let t of this.filesToSend)e.append(`files`,t);return e}formStateRestoreCallback(e){let t=e.getAll(`files`).filter(e=>e instanceof File);this.files=[...this.trackedFiles,...t]}get hasFile(){return this.files.some(e=>p(e)!==`failed`)}groupValidity(){return this.required&&!this.hasFile?{valueMissing:!0}:{}}formResetCallback(){this.files=this.trackedFiles,this.knownFiles=v(this.files),this.rejections=[],this.announcement=``,super.formResetCallback()}},customElements.define(`ads-file-upload`,J)})))()}var X,Z,Q;function $(){return($=e((()=>{i(),Y(),X={title:`Composants/ads-file-upload`,component:`ads-file-upload`,args:{label:`Plans du chantier`,hint:`PDF ou images, 5 Mo au plus par fichier`,error:``,name:`plans`,required:!1,disabled:!1,multiple:!0,accept:`.pdf, image/*`,maxSize:5242880,maxFiles:5,withoutLabel:!1,lang:``,files:[new File([`Plan`],`plan-masse.pdf`,{type:`application/pdf`}),{name:`facade.jpg`,size:24e5,status:`uploading`,progress:40},{name:`devis.pdf`,size:18e4,href:`./devis.pdf`},{name:`coupe.pdf`,size:9e5,status:`failed`,error:`Connexion perdue pendant l'envoi`}],labelSlot:``,hintSlot:``},argTypes:{label:{control:`text`},hint:{control:`text`},error:{control:`text`},name:{control:`text`},required:{control:`boolean`},disabled:{control:`boolean`},multiple:{control:`boolean`},accept:{control:`text`},maxSize:{control:`number`},maxFiles:{control:`number`},withoutLabel:{control:`boolean`},lang:{control:`select`,options:[``,`fr`,`en`]},files:{control:`object`},labelSlot:{control:`text`,description:`Slot label`,table:{category:`slots`}},hintSlot:{control:`text`,description:`Slot hint`,table:{category:`slots`}}},render:e=>t`<ads-file-upload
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
			?without-label=${e.withoutLabel}
			lang=${e.lang}
			.files=${e.files}
			>${e.labelSlot?t`<span slot="label">${e.labelSlot}</span>`:r}${e.hintSlot?t`<span slot="hint">${e.hintSlot}</span>`:r}</ads-file-upload
		>`},Z={},Q=[`Playground`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Playground,Q as __namedExportsOrder,X as default};