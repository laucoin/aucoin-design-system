import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,_ as n,d as r,u as i}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{a,b as o,d as s,i as c,n as l,p as u,y as d}from"./chunk.GLCHG5AS-QzmsImAS.js";import{t as f}from"./icon-D7v4iX5E.js";import{n as p,t as m}from"./chunk.XNTP7DEQ-DbWEkLfE.js";var h;function g(){return(g=e((()=>{i(),h=t`
  :host {
    --pulse-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));

    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.375em 0.625em;
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    font-size: max(var(--wa-font-size-3xs), 0.75em);
    font-weight: var(--wa-font-weight-semibold);
    line-height: 1;
    vertical-align: middle;
    white-space: nowrap;
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;
    border-radius: var(--wa-border-radius-s);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    user-select: none;
    -webkit-user-select: none;
    cursor: inherit;

    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) {
    --pulse-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));

    color: var(--wa-color-on-quiet, var(--wa-color-brand-on-quiet));
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance='filled']) {
    --pulse-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));

    color: var(--wa-color-on-normal, var(--wa-color-brand-on-normal));
    background-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) {
    --pulse-color: var(--wa-color-border-normal, var(--wa-color-brand-border-normal));

    color: var(--wa-color-on-normal, var(--wa-color-brand-on-normal));
    background-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));
    border-color: var(--wa-color-border-normal, var(--wa-color-brand-border-normal));
  }

  :host([appearance='accent']) {
    --pulse-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));

    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;
  }

  /* Pill modifier */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }

  /* Pulse attention */
  :host([attention='pulse']) {
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--pulse-color);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  /* Bounce attention */
  :host([attention='bounce']) {
    animation: bounce 1s cubic-bezier(0.28, 0.84, 0.42, 1) infinite;
  }

  @keyframes bounce {
    0%,
    20%,
    50%,
    80%,
    100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-5px);
    }
    60% {
      transform: translateY(-2px);
    }
  }

  /* Prevents vertical space when icons with vertical-align are slotted in - https://github.com/shoelace-style/webawesome/issues/2280 */
  [part='start'],
  [part='end'] {
    line-height: 0;
  }

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.375em;
  }

  slot[name='end']::slotted(*) {
    margin-inline-start: 0.375em;
  }
`})))()}var _;function v(){return(v=e((()=>{g(),m(),c(),o(),i(),a(),_=class extends l{constructor(){super(...arguments),this.variant=`brand`,this.appearance=`accent`,this.pill=!1,this.attention=`none`}render(){return n`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}},_.css=[p,h],d([s({reflect:!0})],_.prototype,`variant`,2),d([s({reflect:!0})],_.prototype,`appearance`,2),d([s({type:Boolean,reflect:!0})],_.prototype,`pill`,2),d([s({reflect:!0})],_.prototype,`attention`,2),_=d([u(`wa-badge`)],_)})))()}function y(){return(y=e((()=>{v(),g(),m(),c()})))()}var b,x;function S(){return(S=e((()=>{y(),i(),b={solid:`accent`,outlined:`outlined`},x=class extends r{static properties={variant:{reflect:!0},appearance:{reflect:!0}};static styles=t`
		:host {
			display: inline-flex;
			max-width: 100%;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		/* Un texte long passe à la ligne au lieu de déborder (WCAG 1.4.10) */
		wa-badge {
			min-width: 0;
			line-height: var(--wa-line-height-condensed);
			white-space: normal;
			overflow-wrap: anywhere;
		}

		/* Les marges de Web Awesome n'atteignent pas un slot transmis */
		::slotted([slot="start"]) {
			margin-inline-end: var(--wa-space-2xs);
		}

		::slotted([slot="end"]) {
			margin-inline-start: var(--wa-space-2xs);
		}
	`;constructor(){super(),this.variant=`neutral`,this.appearance=`soft`}updated(){this.silence()}async silence(){let e=this.shadowRoot?.querySelector(`wa-badge`);await e?.updateComplete,e?.shadowRoot?.querySelector(`[role="status"]`)?.removeAttribute(`role`)}render(){return n`<wa-badge
			variant=${this.variant}
			appearance=${b[this.appearance]??`filled-outlined`}
			><slot name="start" slot="start"></slot><slot></slot><slot name="end" slot="end"></slot
		></wa-badge>`}},customElements.define(`ads-badge`,x)})))()}var C,w,T;function E(){return(E=e((()=>{f(),i(),S(),C={title:`Composants/ads-badge`,component:`ads-badge`,args:{text:`En retard`,startIcon:``,endIcon:``,variant:`danger`,appearance:`soft`},argTypes:{text:{control:`text`,description:`Slot par défaut : texte court`,table:{category:`slots`}},startIcon:{control:`text`,description:"Slot `start` : nom d'une icône",table:{category:`slots`}},endIcon:{control:`text`,description:"Slot `end` : nom d'une icône",table:{category:`slots`}},variant:{control:`select`,options:[`neutral`,`brand`,`success`,`warning`,`danger`]},appearance:{control:`inline-radio`,options:[`solid`,`soft`,`outlined`]}},render:e=>n`<ads-badge variant=${e.variant} appearance=${e.appearance}
			>${e.startIcon?n`<wa-icon slot="start" name=${e.startIcon}></wa-icon>`:``}${e.text}${e.endIcon?n`<wa-icon slot="end" name=${e.endIcon}></wa-icon>`:``}</ads-badge
		>`},w={},T=[`Playground`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}}})))()}E();export{w as Playground,T as __namedExportsOrder,C as default};