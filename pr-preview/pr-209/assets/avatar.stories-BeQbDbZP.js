import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{f as a,g as o,h as s,i as c,m as l,r as u,t as d,u as f}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{i as p,n as m,r as h,t as g}from"./chunk.GLCHG5AS-DA9MdEYH.js";import{n as _}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{t as v}from"./icon-NM2qycEB.js";import{n as y}from"./default-options-CATmW9KE.js";var b;function x(){return(x=e((()=>{i(),b=n`
  :host {
    --size: 3rem;

    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: var(--size);
    height: var(--size);
    color: var(--wa-color-neutral-on-normal);
    font: inherit;
    font-size: calc(var(--size) * 0.4);
    vertical-align: middle;
    background-color: var(--wa-color-neutral-fill-normal);
    border-radius: var(--wa-border-radius-circle);
    user-select: none;
    -webkit-user-select: none;
  }

  :host([shape='square']) {
    border-radius: 0;
  }

  :host([shape='rounded']) {
    border-radius: var(--wa-border-radius-m);
  }

  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  .initials {
    line-height: 1;
    text-transform: uppercase;
  }

  .image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    overflow: hidden;
    border-radius: inherit;
  }
`})))()}var S;function C(){return(C=e((()=>{x(),h(),u(),o(),i(),c(),S=class extends d{constructor(){super(...arguments),this.hasError=!1,this.image=``,this.label=``,this.initials=``,this.loading=`eager`,this.shape=`circle`}handleImageChange(){this.hasError=!1}handleImageLoadError(){this.hasError=!0,this.dispatchEvent(new m)}connectedCallback(){if(super.connectedCallback(),this.didSSR){let e=this.shadowRoot?.querySelector?.(`img`);e&&e.complete&&e.naturalWidth<=0&&this.updateComplete.then(()=>{this.handleImageLoadError()})}}render(){let e=t`
      <img
        part="image"
        class="image"
        src="${this.image}"
        loading="${this.loading}"
        role="img"
        aria-label=${this.label}
        @error="${this.handleImageLoadError}"
      />
    `,n=t``;return n=this.initials?t`<div part="initials" class="initials" role="img" aria-label=${this.label}>
        ${this.initials}
      </div>`:t`
        <slot name="icon" part="icon" class="icon" role="img" aria-label=${this.label}>
          <wa-icon name="user" library="system" variant="solid"></wa-icon>
        </slot>
      `,t` ${this.image&&!this.hasError?e:n} `}},S.css=b,s([f()],S.prototype,`hasError`,2),s([a()],S.prototype,`image`,2),s([a()],S.prototype,`label`,2),s([a()],S.prototype,`initials`,2),s([a()],S.prototype,`loading`,2),s([a({reflect:!0})],S.prototype,`shape`,2),s([_(`image`)],S.prototype,`handleImageChange`,1),S=s([l(`wa-avatar`)],S)})))()}function w(){return(w=e((()=>{C(),x(),g(),p(),u()})))()}var T,E;function D(){return(D=e((()=>{w(),i(),v(),T=S,E=class extends T{static properties={image:{reflect:!0},initials:{reflect:!0},label:{reflect:!0},shape:{reflect:!0},size:{reflect:!0},loading:{reflect:!0},imageState:{state:!0}};static css=[S.css,n`
			:host {
				--size: var(--ads-avatar-size-medium);

				flex: none;
				background: var(--wa-color-brand-fill-quiet);
				color: var(--wa-color-brand-on-quiet);
				font-size: var(--wa-font-size-xs);
				font-weight: var(--wa-font-weight-bold);
			}

			:host([size="small"]) {
				--size: var(--ads-avatar-size-small);
			}

			:host([size="large"]) {
				--size: var(--ads-avatar-size-large);

				font-size: var(--wa-font-size-xl);
			}

			:host([size="large"]) ads-icon,
			:host([size="large"]) ::slotted([slot="icon"]) {
				font-size: var(--ads-avatar-icon-size-large);
			}

			.avatar {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 100%;
				height: 100%;
				border-radius: inherit;
				overflow: hidden;
			}

			/* Sans fond en contraste forcé, une bordure garde la forme visible */
			@media (forced-colors: active) {
				:host {
					border: var(--wa-border-width-s) solid CanvasText;
				}
			}
		`];constructor(){super(),this.size=`medium`,this.imageState=`loading`,y(this)}willUpdate(e){super.willUpdate(e),e.has(`image`)&&(this.imageState=`loading`)}render(){let e=this.label.trim();return t`<div
			class="avatar"
			role=${e?`img`:r}
			aria-label=${e||r}
			aria-hidden=${e?r:`true`}
		>
			${this.image&&this.imageState===`loaded`?r:this.renderFallback()}
			${this.image&&this.imageState!==`failed`?t`<img
							class="image"
							alt=""
							loading=${this.loading===`lazy`?`lazy`:`eager`}
							src=${this.image}
							@load=${this.handleLoad}
							@error=${this.handleFailure}
						/>`:r}
		</div>`}renderFallback(){return this.initials?t`<span class="initials">${this.initials}</span>`:t`<slot name="icon"><ads-icon name="user"></ads-icon></slot>`}handleLoad=()=>{this.imageState=`loaded`};handleFailure=()=>{this.imageState=`failed`,this.dispatchEvent(new CustomEvent(`ads-error`))}},customElements.define(`ads-avatar`,E)})))()}var O,k,A;function j(){return(j=e((()=>{i(),v(),D(),O={title:`Composants/ads-avatar`,component:`ads-avatar`,args:{icon:``,image:``,initials:`CM`,label:`Camille Martin`,shape:`circle`,size:`medium`,loading:`eager`},argTypes:{image:{control:`text`},initials:{control:`text`},label:{control:`text`},shape:{control:`inline-radio`,options:[`circle`,`rounded`]},size:{control:`inline-radio`,options:[`small`,`medium`,`large`]},loading:{control:`inline-radio`,options:[`eager`,`lazy`]},icon:{control:`text`,description:"Slot `icon` : nom d'une icône",table:{category:`slots`}}},render:e=>t`<ads-avatar
			image=${e.image}
			initials=${e.initials}
			label=${e.label}
			shape=${e.shape}
			size=${e.size}
			loading=${e.loading}
			>${e.icon?t`<ads-icon slot="icon" name=${e.icon}></ads-icon>`:``}</ads-avatar
		>`},k={},A=[`Playground`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source}}}})))()}j();export{k as Playground,A as __namedExportsOrder,O as default};