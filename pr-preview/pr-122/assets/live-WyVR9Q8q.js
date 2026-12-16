import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,H as n,W as r}from"./iframe-vWIu5ebP.js";import{h as i,i as a,l as o,o as s,t as c}from"./lit-C-yi4tJF.js";import{a as l,i as u,o as d,s as f}from"./class-map-BKyJsXrQ.js";var p;function m(){return(m=e((()=>{c(),p=i`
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
`})))()}var h;function g(){return(g=e((()=>{o(),d(),n(),h=u(class extends l{constructor(e){if(super(e),e.type!==f.PROPERTY&&e.type!==f.ATTRIBUTE&&e.type!==f.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!t(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===s||t===a)return t;let n=e.element,i=e.name;if(e.type===f.PROPERTY){if(t===n[i])return s}else if(e.type===f.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(i))return s}else if(e.type===f.ATTRIBUTE&&n.getAttribute(i)===t+``)return s;return r(e),t}})})))()}function _(){return(_=e((()=>{g()})))()}export{m as a,p as i,g as n,h as r,_ as t};