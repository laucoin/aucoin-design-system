import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{f as a,g as o,h as s,i as c,m as l,r as u,s as d,t as f,u as p}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{n as m}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{t as h}from"./button-Bio-WbbE.js";var g;function _(){return(_=e((()=>{i(),g=n`
  :host {
    display: inline-flex;
  }

  .button-group {
    display: flex;
    position: relative;
    isolation: isolate;
    flex-wrap: wrap;

    @media (hover: hover) {
      & ::slotted(:hover) {
        z-index: 1;
      }
    }

    /* Focus and checked are always on top */
    & ::slotted(:focus),
    & ::slotted([aria-checked='true']),
    & ::slotted([checked]) {
      z-index: 2 !important;
    }

    :host([orientation='horizontal']) & {
      flex-direction: row;
    }

    :host([orientation='vertical']) & {
      flex-direction: column;
    }
  }

  /* Set custom properties to be inherited by slotted buttons */
  :host([orientation='horizontal']) {
    --_button-horizontal-indent: var(--wa-form-control-border-width);
    --_button-horizontal-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-horizontal-indent: 0;
      --_button-horizontal-indent-outlined: 0;
    }
  }

  :host([orientation='vertical']) {
    --_button-vertical-indent: var(--wa-form-control-border-width);
    --_button-vertical-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-vertical-indent: 0;
      --_button-vertical-indent-outlined: 0;
    }
  }

  /* All buttons that are not in front or at the end get their border radius removed */
  ::slotted(:not(:first-child):not(:last-child)) {
    --_button-start-start-radius: 0;
    --_button-start-end-radius: 0;
    --_button-end-start-radius: 0;
    --_button-end-end-radius: 0;
  }

  /* Remove leading and trailing buttons border radius individually */
  :host([orientation='horizontal']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-start-end-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-end-start-radius: 0;
    }
  }

  :host([orientation='vertical']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-end-start-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-start-end-radius: 0;
    }
  }
`})))()}function v(e){let t=`wa-button, wa-radio-button`;return e.closest(t)??e.querySelector(t)}var y;function b(){return(b=e((()=>{_(),u(),o(),i(),c(),y=class extends f{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label=``,this.orientation=`horizontal`}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?`presentation`:`group`,this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){v(e.target)?.classList.add(`button-focus`)}handleBlur(e){v(e.target)?.classList.remove(`button-focus`)}handleMouseOver(e){v(e.target)?.classList.add(`button-hover`)}handleMouseOut(e){v(e.target)?.classList.remove(`button-hover`)}render(){return t`
      <div
        part="base button-group"
        class="button-group"
        @focusout=${this.handleBlur}
        @focusin=${this.handleFocus}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      >
        <slot></slot>
      </div>
    `}},y.css=[g],s([d(`slot`)],y.prototype,`defaultSlot`,2),s([p()],y.prototype,`disableRole`,2),s([p()],y.prototype,`hasOutlined`,2),s([a()],y.prototype,`label`,2),s([a({reflect:!0})],y.prototype,`orientation`,2),s([m([`label`,`disableRole`])],y.prototype,`handleLabelChange`,1),y=s([l(`wa-button-group`)],y)})))()}function x(){return(x=e((()=>{b(),_(),u()})))()}var S;function C(){return(C=e((()=>{x(),i(),S=class extends r{static properties={label:{reflect:!0},orientation:{reflect:!0}};static styles=n`
		:host {
			display: inline-flex;
			max-width: 100%;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		wa-button-group {
			min-width: 0;
		}

		/* Sur plusieurs lignes, les coins arrondis ne seraient plus ceux du bord du groupe */
		wa-button-group::part(button-group) {
			flex-wrap: nowrap;
		}
	`;constructor(){super(),this.label=``,this.orientation=`horizontal`}render(){return t`<wa-button-group
			label=${this.label}
			orientation=${this.orientation===`vertical`?`vertical`:`horizontal`}
			><slot></slot
		></wa-button-group>`}},customElements.define(`ads-button-group`,S)})))()}var w,T,E;function D(){return(D=e((()=>{i(),h(),C(),w={title:`Composants/ads-button-group`,component:`ads-button-group`,args:{label:`Mise en forme`,orientation:`horizontal`},argTypes:{label:{control:`text`},orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]}},render:e=>t`<ads-button-group label=${e.label} orientation=${e.orientation}>
			<ads-button appearance="outlined">Gras</ads-button>
			<ads-button appearance="outlined">Italique</ads-button>
			<ads-button appearance="outlined">Barré</ads-button>
		</ads-button-group>`},T={},E=[`Playground`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}}})))()}D();export{T as Playground,E as __namedExportsOrder,w as default};