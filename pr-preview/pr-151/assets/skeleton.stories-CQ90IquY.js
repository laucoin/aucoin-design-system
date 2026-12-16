import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{f as a,g as o,h as s,i as c,m as l,r as u,t as d}from"./chunk.AOKMSJXD-CKyaX6sb.js";var f;function p(){return(p=e((()=>{i(),f=n`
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
`})))()}var m;function h(){return(h=e((()=>{p(),u(),o(),i(),c(),m=class extends d{constructor(){super(...arguments),this.effect=`none`}render(){return t` <div part="indicator" class="indicator"></div> `}},m.css=f,s([a({reflect:!0})],m.prototype,`effect`,2),m=s([l(`wa-skeleton`)],m)})))()}function g(){return(g=e((()=>{h(),p(),u()})))()}var _;function v(){return(v=e((()=>{g(),i(),_=class extends r{static properties={shape:{reflect:!0}};static styles=n`
		:host {
			display: block;
			height: var(--wa-font-size-m);
		}

		:host([shape="rectangle"]) {
			height: var(--wa-space-3xl);
		}

		:host([shape="circle"]) {
			width: var(--wa-space-3xl);
			height: auto;
			aspect-ratio: 1;
		}

		:host([hidden]) {
			display: none;
		}

		wa-skeleton {
			min-height: 0;
		}

		wa-skeleton::part(indicator) {
			border-radius: var(--wa-border-radius-s);
		}

		:host([shape="rectangle"]) wa-skeleton::part(indicator) {
			border-radius: var(--wa-border-radius-m);
		}

		:host([shape="circle"]) wa-skeleton::part(indicator) {
			border-radius: var(--wa-border-radius-circle);
		}

		/* En contraste forcé, Web Awesome choisit déjà une couleur du système */
		@media (forced-colors: none) {
			wa-skeleton {
				--color: var(--wa-color-neutral-border-quiet);
			}
		}

		@media (prefers-reduced-motion: reduce) {
			wa-skeleton::part(indicator) {
				animation: none;
			}
		}
	`;constructor(){super(),this.shape=`text`}render(){return t`<wa-skeleton effect="pulse" aria-hidden="true"></wa-skeleton>`}},customElements.define(`ads-skeleton`,_)})))()}var y,b,x;function S(){return(S=e((()=>{i(),v(),y={title:`Composants/ads-skeleton`,component:`ads-skeleton`,args:{shape:`text`},argTypes:{shape:{control:`inline-radio`,options:[`text`,`rectangle`,`circle`]}},render:e=>t`<ads-skeleton shape=${e.shape}></ads-skeleton>`},b={},x=[`Playground`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}}})))()}S();export{b as Playground,x as __namedExportsOrder,y as default};