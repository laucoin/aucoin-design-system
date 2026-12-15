import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,u as n}from"./chunk.NX2QTWKA-nlOx-bTw.js";function r(e,t){t in i&&!a.has(`${e}:${t}`)&&(a.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${i[t]}" instead. The long-form value will be removed in the next major version.`))}var i,a;function o(){return(o=e((()=>{i={small:`s`,medium:`m`,large:`l`},a=new Set})))()}var s;function c(){return(c=e((()=>{n(),s=t`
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
`})))()}export{r as i,s as n,o as r,c as t};