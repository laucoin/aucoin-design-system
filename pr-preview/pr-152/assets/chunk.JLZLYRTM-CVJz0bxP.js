import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{n as i,t as a}from"./chunk.I44XFDAB-55LtOtLy.js";import{f as o,i as s,m as c,p as l,r as u,t as d,u as f}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{n as p}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as m,t as h}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{i as g,n as _,r as v,t as y}from"./chunk.G5ZZIGWB-SuxiQtXt.js";var b;function x(){return(x=e((()=>{b=class extends Event{constructor(){super(`wa-remove`,{bubbles:!0,cancelable:!1,composed:!0})}}})))()}var S;function C(){return(C=e((()=>{r(),S=n`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(button) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(button) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(button) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`})))()}var w;function T(){return(T=e((()=>{x(),C(),v(),y(),h(),i(),u(),c(),r(),s(),w=class extends d{constructor(){super(...arguments),this.localize=new a(this),this.variant=`neutral`,this.appearance=`filled-outlined`,this.size=`m`,this.pill=!1,this.withRemove=!1}handleSizeChange(){g(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new b)}render(){return t`
      <slot part="content" class="content"></slot>

      ${this.withRemove?t`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base, button:remove-button__button"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term(`remove`)}></wa-icon>
            </wa-button>
          `:``}
    `}},w.css=[S,m,_],l([f({reflect:!0})],w.prototype,`variant`,2),l([f({reflect:!0})],w.prototype,`appearance`,2),l([f({reflect:!0})],w.prototype,`size`,2),l([p(`size`)],w.prototype,`handleSizeChange`,1),l([f({type:Boolean,reflect:!0})],w.prototype,`pill`,2),l([f({attribute:`with-remove`,type:Boolean})],w.prototype,`withRemove`,2),w=l([o(`wa-tag`)],w)})))()}export{C as n,T as t};