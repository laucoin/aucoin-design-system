import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{f as i,g as a,h as o,i as s,m as c,r as l,t as u}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{n as d}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{n as f,t as p}from"./chunk.XNTP7DEQ-BCRay3uh.js";import{i as m,n as h,r as g,t as _}from"./chunk.G5ZZIGWB-SuxiQtXt.js";var v;function y(){return(y=e((()=>{r(),v=n`
  :host {
    display: flex;
    position: relative;
    align-items: stretch;
    border-radius: var(--wa-panel-border-radius);
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
    border-style: var(--wa-panel-border-style);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
    padding: 1em;
  }

  /* Appearance modifiers */
  :host([appearance~='plain']) {
    background-color: transparent;
    border-color: transparent;
  }

  :host([appearance~='outlined']) {
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance~='filled']) {
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: transparent;
  }

  :host([appearance~='filled-outlined']) {
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
  }

  :host([appearance~='accent']) {
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;

    [part~='icon'] {
      color: currentColor;
    }
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-on-quiet);
    font-size: 1.25em;
  }

  ::slotted([slot='icon']) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  [part~='message'] {
    flex: 1 1 auto;
    display: block;
    overflow: hidden;
  }
`})))()}var b;function x(){return(x=e((()=>{y(),g(),_(),p(),l(),a(),r(),s(),b=class extends u{constructor(){super(...arguments),this.variant=`brand`,this.size=`m`}handleSizeChange(){m(this.localName,this.size)}render(){return t`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}},b.css=[v,f,h],o([i({reflect:!0})],b.prototype,`variant`,2),o([i({reflect:!0})],b.prototype,`appearance`,2),o([i({reflect:!0})],b.prototype,`size`,2),o([d(`size`)],b.prototype,`handleSizeChange`,1),b=o([c(`wa-callout`)],b)})))()}function S(){return(S=e((()=>{x(),y(),_(),p(),l()})))()}export{S as t};