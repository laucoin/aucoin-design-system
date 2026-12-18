import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{f as i,g as a,h as o,i as s,m as c,r as l,t as u}from"./chunk.AOKMSJXD-CKyaX6sb.js";var d;function f(){return(f=e((()=>{r(),d=n`
  :host {
    --color: var(--wa-color-neutral-fill-normal);
    --sheen-color: color-mix(in oklab, var(--color), var(--wa-color-surface-raised));

    display: flex;
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 1rem;
  }

  .indicator {
    flex: 1 1 auto;
    background: var(--color);
    border-radius: var(--wa-border-radius-pill);
  }

  :host([effect='sheen']) .indicator {
    background: linear-gradient(270deg, var(--sheen-color), var(--color), var(--color), var(--sheen-color));
    background-size: 400% 100%;
    animation: sheen 8s ease-in-out infinite;
  }

  :host([effect='pulse']) .indicator {
    animation: pulse 2s ease-in-out 0.5s infinite;
  }

  /* Forced colors mode */
  @media (forced-colors: active) {
    :host {
      --color: GrayText;
    }
  }

  @keyframes sheen {
    0% {
      background-position: 200% 0;
    }
    to {
      background-position: -200% 0;
    }
  }

  @keyframes pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
    100% {
      opacity: 1;
    }
  }
`})))()}var p;function m(){return(m=e((()=>{f(),l(),a(),r(),s(),p=class extends u{constructor(){super(...arguments),this.effect=`none`}render(){return t` <div part="indicator" class="indicator"></div> `}},p.css=d,o([i({reflect:!0})],p.prototype,`effect`,2),p=o([c(`wa-skeleton`)],p)})))()}function h(){return(h=e((()=>{m(),f(),l()})))()}export{h as t};