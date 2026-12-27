import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{f as i,g as a,h as o,i as s,m as c,r as l,s as u,t as d,u as f}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{n as p}from"./chunk.PZAN6FPN-BPGj-PkX.js";var m;function h(){return(h=e((()=>{r(),m=n`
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
`})))()}function g(e){let t=`wa-button, wa-radio-button`;return e.closest(t)??e.querySelector(t)}var _;function v(){return(v=e((()=>{h(),l(),a(),r(),s(),_=class extends d{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label=``,this.orientation=`horizontal`}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?`presentation`:`group`,this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){g(e.target)?.classList.add(`button-focus`)}handleBlur(e){g(e.target)?.classList.remove(`button-focus`)}handleMouseOver(e){g(e.target)?.classList.add(`button-hover`)}handleMouseOut(e){g(e.target)?.classList.remove(`button-hover`)}render(){return t`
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
    `}},_.css=[m],o([u(`slot`)],_.prototype,`defaultSlot`,2),o([f()],_.prototype,`disableRole`,2),o([f()],_.prototype,`hasOutlined`,2),o([i()],_.prototype,`label`,2),o([i({reflect:!0})],_.prototype,`orientation`,2),o([p([`label`,`disableRole`])],_.prototype,`handleLabelChange`,1),_=o([c(`wa-button-group`)],_)})))()}export{h as n,v as t};