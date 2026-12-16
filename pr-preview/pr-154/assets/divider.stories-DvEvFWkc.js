import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,i as r,t as i}from"./lit-C-yi4tJF.js";import{f as a,i as o,m as s,p as c,r as l,t as u,u as d}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as f}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as p}from"./default-options-C6gECsDl.js";import{n as m,t as h}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{t as g}from"./slots-Clsc1GTl.js";var _;function v(){return(v=e((()=>{i(),_=n`
  :host {
    --color: var(--wa-color-surface-border);
    --width: var(--wa-border-width-s);
    --spacing: var(--wa-space-m);
    --label-spacing: var(--wa-space-s);
    --label-offset: 0;
  }

  :host(:not([orientation='vertical'])) {
    display: block;
    border-top: solid var(--width) var(--color);
    margin: var(--spacing) 0;
  }

  :host([orientation='vertical']) {
    display: inline-block;
    height: 100%;
    border-inline-start: solid var(--width) var(--color);
    margin: 0 var(--spacing);
    min-block-size: 1lh;
  }

  /* With a label, the host's border gives way to two lines that flank the label */
  :host([with-label]) {
    align-items: center;
    gap: var(--label-spacing);
    border: none;
  }

  :host([with-label]:not([orientation='vertical'])) {
    display: flex;
  }

  :host([with-label][orientation='vertical']) {
    display: inline-flex;
    flex-direction: column;
  }

  :host([with-label])::before,
  :host([with-label])::after {
    content: '';
    flex: 1 1 0;
  }

  :host([with-label]:not([orientation='vertical']))::before,
  :host([with-label]:not([orientation='vertical']))::after {
    min-inline-size: 1em;
    border-top: solid var(--width) var(--color);
  }

  :host([with-label][orientation='vertical'])::before,
  :host([with-label][orientation='vertical'])::after {
    min-block-size: 1lh;
    border-inline-start: solid var(--width) var(--color);
  }

  :host([with-label][label-placement='start'])::before,
  :host([with-label][label-placement='end'])::after {
    flex: 0 0 var(--label-offset);
    min-inline-size: 0;
    min-block-size: 0;
  }

  :host(:not([with-label])) .label {
    display: none;
  }

  :host([with-label]) .label {
    display: inline-flex;
    align-items: center;
    gap: var(--wa-space-2xs);
    flex: 0 1 auto;
    color: var(--wa-color-text-quiet);
    font-size: var(--wa-font-size-s);
    line-height: var(--wa-line-height-condensed);
    text-align: center;
  }
`})))()}var y;function b(){return(b=e((()=>{v(),m(),l(),s(),i(),o(),y=class extends u{constructor(){super(...arguments),this.hasSlotController=new h(this,`[default]`),this.orientation=`horizontal`,this.withLabel=!1,this.labelPlacement=`center`}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`separator`)}willUpdate(e){this.withLabel=this.hasSlotController.test(`[default]`,`withLabel`),super.willUpdate(e)}handleVerticalChange(){this.setAttribute(`aria-orientation`,this.orientation)}handleSlotChange(){this.internals&&(this.internals.ariaLabel=this.textContent?.trim()||null)}render(){return t`
      <div part="label" class="label">
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}},y.css=_,c([d({reflect:!0})],y.prototype,`orientation`,2),c([d({attribute:`with-label`,type:Boolean,reflect:!0})],y.prototype,`withLabel`,2),c([d({attribute:`label-placement`,reflect:!0})],y.prototype,`labelPlacement`,2),c([f(`orientation`)],y.prototype,`handleVerticalChange`,1),y=c([a(`wa-divider`)],y)})))()}function x(){return(x=e((()=>{b(),v(),l()})))()}var S,C;function w(){return(w=e((()=>{x(),i(),S=y,C=class extends S{static properties={orientation:{reflect:!0}};static css=[y.css,n`
			:host([orientation="vertical"]) {
				align-self: stretch;
				height: auto;
			}

			@media (forced-colors: active) {
				:host {
					--color: CanvasText;
				}
			}

			:host([with-label]) .label {
				min-width: 0;
				overflow-wrap: anywhere;
			}
		`];constructor(){super(),g(this),p(this)}updated(e){super.updated(e),this.internals.ariaLabel=this.textContent.trim()||null}},customElements.define(`ads-divider`,C)})))()}var T,E,D;function O(){return(O=e((()=>{i(),w(),T={title:`Composants/ads-divider`,component:`ads-divider`,args:{orientation:`horizontal`,text:``},argTypes:{orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},text:{control:`text`,name:`Texte`,table:{category:`slots`}}},render:({orientation:e,text:n})=>t`<div style=${e===`vertical`?`display: flex`:r}>
			<p>Devis en cours</p>
			<ads-divider orientation=${e}>${n||r}</ads-divider>
			<p>Devis signés</p>
		</div>`},E={},D=[`Playground`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}}})))()}O();export{E as Playground,D as __namedExportsOrder,T as default};