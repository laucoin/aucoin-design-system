import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,g as n,k as r,y as i}from"./chunk.NX2QTWKA-C_jTHK8c.js";import{a,b as o,d as s,i as c,n as l,p as u,y as d}from"./chunk.GLCHG5AS-DUxyHOYA.js";import{t as f}from"./icon-Bc-SAHtM.js";import{t as p}from"./nav-item-ChbPW49O.js";import{n as m,t as h}from"./chunk.XNTP7DEQ-DAdsZpCz.js";var g;function _(){return(_=e((()=>{n(),g=r`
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
`})))()}var v;function y(){return(y=e((()=>{_(),h(),c(),o(),n(),a(),v=class extends l{constructor(){super(...arguments),this.variant=`brand`,this.appearance=`accent`,this.pill=!1,this.attention=`none`}render(){return t`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}},v.css=[m,g],d([s({reflect:!0})],v.prototype,`variant`,2),d([s({reflect:!0})],v.prototype,`appearance`,2),d([s({type:Boolean,reflect:!0})],v.prototype,`pill`,2),d([s({reflect:!0})],v.prototype,`attention`,2),v=d([u(`wa-badge`)],v)})))()}function b(){return(b=e((()=>{y(),_(),h(),c()})))()}var x,S,C;function w(){return(w=e((()=>{n(),b(),f(),p(),x={title:`Composants/ads-nav-item`,component:`ads-nav-item`,args:{content:`Devis`,href:`#devis`,target:null,rel:null,current:!1,disabled:!1,collapsed:!1,icon:`file-invoice`,badge:`3`},argTypes:{content:{control:`text`,description:`Slot par défaut : nom`,table:{category:`slots`}},href:{control:`text`},target:{control:`select`,options:[null,`_blank`]},rel:{control:`text`},current:{control:`boolean`},disabled:{control:`boolean`},collapsed:{control:`boolean`},icon:{control:`select`,options:[``,`file-invoice`,`house`,`users`],description:`Slot icon`,table:{category:`slots`}},badge:{control:`text`,description:`Slot badge`,table:{category:`slots`}}},render:e=>t`<ads-nav-item
			href=${e.href??i}
			target=${e.target??i}
			rel=${e.rel??i}
			?current=${e.current}
			?disabled=${e.disabled}
			?collapsed=${e.collapsed}
			>${e.icon?t`<wa-icon slot="icon" name=${e.icon}></wa-icon>`:i}${e.content}${e.badge?t`<wa-badge slot="badge">${e.badge}</wa-badge>`:i}</ads-nav-item
		>`},S={},C=[`Playground`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Playground,C as __namedExportsOrder,x as default};