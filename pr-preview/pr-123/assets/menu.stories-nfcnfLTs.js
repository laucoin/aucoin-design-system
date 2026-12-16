import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{f as i,i as a,m as o,p as s,r as c,t as l,u}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{a as d}from"./chunk.GLCHG5AS-CU69YtWW.js";import{n as f,t as p}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{t as m}from"./button-DtLbFLp-.js";import{t as h}from"./menu-BIMWyAXl.js";var g;function _(){return(_=e((()=>{r(),g=n`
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
`})))()}var v;function y(){return(y=e((()=>{_(),f(),c(),o(),r(),a(),v=class extends l{constructor(){super(...arguments),this.hasSlotController=new p(this,`[default]`),this.orientation=`horizontal`,this.withLabel=!1,this.labelPlacement=`center`}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`separator`)}willUpdate(e){this.withLabel=this.hasSlotController.test(`[default]`,`withLabel`),super.willUpdate(e)}handleVerticalChange(){this.setAttribute(`aria-orientation`,this.orientation)}handleSlotChange(){this.internals&&(this.internals.ariaLabel=this.textContent?.trim()||null)}render(){return t`
      <div part="label" class="label">
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}},v.css=g,s([u({reflect:!0})],v.prototype,`orientation`,2),s([u({attribute:`with-label`,type:Boolean,reflect:!0})],v.prototype,`withLabel`,2),s([u({attribute:`label-placement`,reflect:!0})],v.prototype,`labelPlacement`,2),s([d(`orientation`)],v.prototype,`handleVerticalChange`,1),v=s([i(`wa-divider`)],v)})))()}function b(){return(b=e((()=>{y(),_(),c()})))()}var x,S,C;function w(){return(w=e((()=>{m(),b(),r(),h(),x={title:`Composants/ads-menu`,component:`ads-menu`,parameters:{docs:{story:{height:`320px`}}},args:{trigger:`Actions du devis`,content:`Dupliquer`,open:!1,placement:`bottom-start`,size:`medium`},argTypes:{trigger:{control:`text`,description:`Slot trigger : le bouton`,table:{category:`slots`}},content:{control:`text`,description:`Slot par défaut : texte de la première action`,table:{category:`slots`}},open:{control:`boolean`},placement:{control:`select`,options:[`bottom-start`,`bottom`,`bottom-end`,`top-start`,`top`,`top-end`,`right-start`,`right`,`right-end`,`left-start`,`left`,`left-end`]},size:{control:`select`,options:[`small`,`medium`,`large`]}},render:e=>t`<ads-menu ?open=${e.open} placement=${e.placement} size=${e.size}>
			<wa-button slot="trigger">${e.trigger}</wa-button>
			<ads-menu-item value="duplicate">${e.content}</ads-menu-item>
			<ads-menu-item value="pdf" href="#devis" target="_blank">Ouvrir le PDF</ads-menu-item>
			<ads-menu-item value="archive" disabled>Archiver</ads-menu-item>
			<ads-menu-item value="follow" type="checkbox" checked>Suivre</ads-menu-item>
			<ads-menu-item
				>Envoyer
				<ads-menu-item slot="submenu" value="client">Au client</ads-menu-item>
				<ads-menu-item slot="submenu" value="accountant">Au comptable</ads-menu-item>
			</ads-menu-item>
			<wa-divider></wa-divider>
			<ads-menu-item value="delete" variant="danger">Supprimer le devis</ads-menu-item>
		</ads-menu>`},S={},C=[`Playground`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Playground,C as __namedExportsOrder,x as default};