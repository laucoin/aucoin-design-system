import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,c as n,h as r,l as i,o as a,p as o,u as s,v as c}from"./chunk.NX2QTWKA-nlOx-bTw.js";import{a as l,i as u,o as d,s as f}from"./class-map-Cc-y_0Zs.js";var p;function m(){return(m=e((()=>{s(),p=t`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`})))()}function h(e,t){t in g&&!_.has(`${e}:${t}`)&&(_.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${g[t]}" instead. The long-form value will be removed in the next major version.`))}var g,_;function v(){return(v=e((()=>{g={small:`s`,medium:`m`,large:`l`},_=new Set})))()}var y;function b(){return(b=e((()=>{y=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`wa-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&`addEventListener`in e&&e.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&`removeEventListener`in e&&e.removeEventListener(`slotchange`,this.handleSlotChange)}}})))()}var x;function S(){return(S=e((()=>{s(),x=t`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`})))()}var C;function w(){return(w=e((()=>{c(),C=e=>e??o})))()}function T(){return(T=e((()=>{w()})))()}var E;function D(){return(D=e((()=>{c(),d(),a(),E=u(class extends l{constructor(e){if(super(e),e.type!==f.PROPERTY&&e.type!==f.ATTRIBUTE&&e.type!==f.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!i(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===r||t===o)return t;let i=e.element,a=e.name;if(e.type===f.PROPERTY){if(t===i[a])return r}else if(e.type===f.BOOLEAN_ATTRIBUTE){if(!!t===i.hasAttribute(a))return r}else if(e.type===f.ATTRIBUTE&&i.getAttribute(a)===t+``)return r;return n(e),t}})})))()}function O(){return(O=e((()=>{D()})))()}export{w as a,x as c,v as d,h as f,T as i,y as l,m,D as n,C as o,p,E as r,S as s,O as t,b as u};