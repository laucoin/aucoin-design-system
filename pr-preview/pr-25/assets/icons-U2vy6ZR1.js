import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,c as n,m as r,o as i,w as a,y as o}from"./chunk.NX2QTWKA-CFyO_JLC.js";import{M as s,b as c,j as l,o as u,s as d}from"./blocks-gYv3_Yrd.js";import{A as f,C as p,D as m,E as h,F as g,M as _,N as v,O as y,P as b,T as x,_ as S,a as C,g as w,i as T,j as E,k as D,l as O,m as k,o as A,p as j,t as M,u as N,v as P,x as F}from"./chunk.GLCHG5AS-C4xZQTzp.js";var I;function L(){return(L=e((()=>{r(),I=a`
  :host {
    --spacing: var(--wa-space-m);
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: block;
  }

  details {
    display: block;
    overflow-anchor: none;
    border: var(--wa-panel-border-width) var(--wa-color-surface-border) var(--wa-panel-border-style);
    background-color: var(--wa-color-surface-default);
    border-radius: var(--wa-panel-border-radius);
    color: var(--wa-color-text-normal);

    /* Print styles */
    @media print {
      background: none;
      border: solid var(--wa-border-width-s) var(--wa-color-surface-border);

      summary {
        list-style: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) details {
    background-color: transparent;
    border-color: transparent;
    border-radius: 0;
  }

  :host([appearance='outlined']) details {
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='filled']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-border-quiet);
  }

  :host([disabled]) details {
    opacity: 0.5;
    cursor: not-allowed;
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing);
    padding: var(--spacing); /* Add padding here */
    border-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;

    &::marker,
    &::-webkit-details-marker {
      display: none;
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: calc(var(--wa-panel-border-width) + var(--wa-focus-ring-offset));
    }
  }

  :host([open]) summary {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  /* 'Start' icon placement */
  :host([icon-placement='start']) summary {
    flex-direction: row-reverse;
    justify-content: start;
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-text-quiet);
    transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
  }

  :host([open]) [part~='icon'] {
    rotate: 90deg;
  }

  :host([open]:dir(rtl)) [part~='icon'] {
    rotate: -90deg;
  }

  :host([open]) slot[name='expand-icon'],
  :host(:not([open])) slot[name='collapse-icon'] {
    display: none;
  }

  .body.animating {
    overflow: hidden;
  }

  .content {
    display: block;
    box-sizing: border-box; /* Ensure contents don't overflow */
    padding-block-start: var(--spacing);
    padding-inline: var(--spacing); /* Add horizontal padding */
    padding-block-end: var(--spacing); /* Add bottom padding */
  }
`})))()}var R;function z(){return(z=e((()=>{R=class extends Event{constructor(){super(`wa-invalid`,{bubbles:!0,cancelable:!1,composed:!0})}}})))()}var B,V;function H(){return(H=e((()=>{z(),w(),g(),r(),S(),B=()=>({observedAttributes:[`custom-error`],checkValidity(e){let t={message:``,isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=[`customError`]),t}}),V=class extends k{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=[`input`],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new R))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},`addEventListener`in this&&this.addEventListener(`invalid`,this.emitInvalid)}static get validators(){return[B()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let n of t.observedAttributes)e.add(n);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(e.has(`customError`)&&(this.customError||=null,this.setCustomValidity(this.customError||``)),e.has(`value`)||e.has(`disabled`)||e.has(`defaultValue`)){let e=this.value;this.updateFormValue(e)}e.has(`disabled`)&&(this.customStates.set(`disabled`,this.disabled),(this.hasAttribute(`disabled`)||!this.matches(`:disabled`))&&this.toggleAttribute(`disabled`,this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let n of e)t.append(this.name,n);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute(`form`,e):this.removeAttribute(`form`)}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],n=e[1],r=e[2];r||=this.validationTarget,this.internals.setValidity(t,n,r||void 0),this.requestUpdate(`validity`),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,n=this.hasInteracted;this.customStates.set(`required`,e),this.customStates.set(`optional`,!e),this.customStates.set(`invalid`,!t),this.customStates.set(`valid`,t),this.customStates.set(`user-invalid`,!t&&n),this.customStates.set(`user-valid`,t&&n)}setCustomValidity(e){e?(this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)):(this.customError=null,this.setValidity({}))}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t===`restore`&&this.resetValidity(),this.updateValidity()}):(this.value=e,t===`restore`&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,n]=e;this.internals.setFormValue(t,n)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(``),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute(`disabled`)||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},n=this.validationTarget||this.input||void 0,r=``;for(let n of e){let{isValid:e,message:i,invalidKeys:a}=n.checkValidity(this);e||(r||=i,a?.length>=0&&a.forEach(e=>t[e]=!0))}r||=this.validationMessage,this.setValidity(t,r,n)}},V.formAssociated=!0,b([p({reflect:!0})],V.prototype,`name`,2),b([p({type:Boolean})],V.prototype,`disabled`,2),b([p({state:!0,attribute:!1})],V.prototype,`valueHasChanged`,2),b([p({state:!0,attribute:!1})],V.prototype,`hasInteracted`,2),b([p({attribute:`custom-error`,reflect:!0})],V.prototype,`customError`,2),b([p({attribute:!1,state:!0,type:Object})],V.prototype,`validity`,1)})))()}function U(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var W;function G(){return(G=e((()=>{L(),v(),E(),D(),m(),H(),i(),w(),g(),r(),S(),C(),W=class extends k{constructor(){super(...arguments),this.localize=new t(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance=`outlined`,this.iconPlacement=`end`}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?`auto`:`0`,this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let t of e)t.type===`attributes`&&t.attributeName===`open`&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has(`isAnimating`)&&this.customStates.set(`animating`,this.isAnimating)}handleSummaryClick(e){e.composedPath().some(e=>{if(!(e instanceof HTMLElement))return!1;let t=e.tagName?.toLowerCase();return[`a`,`button`,`input`,`textarea`,`select`].includes(t)?!0:e instanceof V?!(`disabled`in e)||!e.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key===`ArrowUp`||e.key===`ArrowLeft`)&&(e.preventDefault(),this.hide()),(e.key===`ArrowDown`||e.key===`ArrowRight`)&&(e.preventDefault(),this.show())}closeOthersWithSameName(){this.name&&this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(e=>{e!==this&&e.open&&(e.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new _;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let n=j(getComputedStyle(this.body).getPropertyValue(`--show-duration`)),r=getComputedStyle(this.body).getPropertyValue(`--wa-transition-easing`)||`ease`;if(await N(this.body,[{height:`0`,opacity:`0`},{height:`${this.body.scrollHeight}px`,opacity:`1`}],{duration:n,easing:r}),this.animationGeneration!==e)return;this.body.style.height=`auto`,this.isAnimating=!1,this.dispatchEvent(new h)}else{let t=new f;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let n=j(getComputedStyle(this.body).getPropertyValue(`--hide-duration`)),r=getComputedStyle(this.body).getPropertyValue(`--wa-transition-easing`)||`ease`;if(await N(this.body,[{height:`${this.body.scrollHeight}px`,opacity:`1`},{height:`0`,opacity:`0`}],{duration:n,easing:r}),this.animationGeneration!==e)return;this.body.style.height=`0`,this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new y)}}async show(){if(!(this.open||this.disabled))return this.open=!0,U(this,`wa-after-show`)}async hide(){if(this.open&&!this.disabled)return this.open=!1,U(this,`wa-after-hide`)}render(){let e=this.hasUpdated?this.localize.dir()===`rtl`:this.dir===`rtl`;return o`
      <details part="base details">
        <summary
          part="header"
          role="button"
          aria-expanded=${this.open?`true`:`false`}
          aria-controls="content"
          aria-disabled=${this.disabled?`true`:`false`}
          tabindex=${this.disabled?`-1`:`0`}
          @click=${this.handleSummaryClick}
          @keydown=${this.handleSummaryKeyDown}
        >
          <slot name="summary" part="summary">${this.summary}</slot>

          <span part="icon">
            <slot name="expand-icon">
              <wa-icon library="system" variant="solid" name=${e?`chevron-left`:`chevron-right`}></wa-icon>
            </slot>
            <slot name="collapse-icon">
              <wa-icon library="system" variant="solid" name=${e?`chevron-left`:`chevron-right`}></wa-icon>
            </slot>
          </span>
        </summary>

        <div
          class=${A({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}},W.css=I,b([P(`details`)],W.prototype,`details`,2),b([P(`summary`)],W.prototype,`header`,2),b([P(`.body`)],W.prototype,`body`,2),b([P(`.expand-icon-slot`)],W.prototype,`expandIconSlot`,2),b([F()],W.prototype,`isAnimating`,2),b([p({type:Boolean,reflect:!0})],W.prototype,`open`,2),b([p()],W.prototype,`summary`,2),b([p({reflect:!0})],W.prototype,`name`,2),b([p({type:Boolean,reflect:!0})],W.prototype,`disabled`,2),b([p({reflect:!0})],W.prototype,`appearance`,2),b([p({attribute:`icon-placement`,reflect:!0})],W.prototype,`iconPlacement`,2),b([O(`open`,{waitUntilFirstUpdate:!0})],W.prototype,`handleOpenChange`,1),W=b([x(`wa-details`)],W)})))()}function K(){return(K=e((()=>{G(),L(),H(),M(),T(),i(),n(),w()})))()}function q(){return(q=e((()=>{M(),T(),w()})))()}function J(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...s(),...e.components};return(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(u,{title:`Documentation/Icônes`}),`
`,(0,X.jsx)(t.h1,{id:`icônes`,children:`Icônes`}),`
`,(0,X.jsxs)(t.p,{children:[`Les icônes sont les SVG de `,(0,X.jsx)(t.a,{href:`https://fontawesome.com`,rel:`nofollow`,children:`Font Awesome Free`}),`, styles `,(0,X.jsx)(t.code,{children:`solid`}),` et `,(0,X.jsx)(t.code,{children:`regular`}),`. L'application les
sert elle-même : aucune icône ne vient d'un CDN, les composants marchent hors ligne et aucune requête ne part vers un
tiers. Le jeu `,(0,X.jsx)(t.code,{children:`brands`}),`, les logos de marques, n'est pas livré.`]}),`
`,(0,X.jsx)(t.h2,{id:`servir-les-icônes`,children:`Servir les icônes`}),`
`,(0,X.jsxs)(t.ol,{children:[`
`,(0,X.jsxs)(t.li,{children:[`Copier les dossiers `,(0,X.jsx)(t.code,{children:`solid/`}),` et `,(0,X.jsx)(t.code,{children:`regular/`}),` de `,(0,X.jsx)(t.code,{children:`node_modules/@fortawesome/fontawesome-free/svgs/`}),` dans les fichiers
statiques de l'application, par exemple sous `,(0,X.jsx)(t.code,{children:`public/icons/`}),`. Pas le dossier `,(0,X.jsx)(t.code,{children:`brands/`}),`.`]}),`
`,(0,X.jsxs)(t.li,{children:[`Si ce dossier n'est pas servi à l'adresse `,(0,X.jsx)(t.code,{children:`/icons`}),`, le dire avant d'afficher la première icône (l'import depuis le
package arrive avec son point d'entrée, #16) :`]}),`
`]}),`
`,(0,X.jsx)(t.pre,{children:(0,X.jsx)(t.code,{className:`language-js`,children:`import { setIconBasePath } from "@laucoin/aucoin-design-system";

setIconBasePath("/assets/icons");
`})}),`
`,(0,X.jsxs)(t.p,{children:[`Une icône est alors lue à l'adresse `,(0,X.jsx)(t.code,{children:`<chemin>/<style>/<nom>.svg`}),`, par exemple `,(0,X.jsx)(t.code,{children:`/assets/icons/solid/house.svg`}),`.`]}),`
`,(0,X.jsxs)(t.p,{children:[(0,X.jsx)(t.strong,{children:`Aucune icône ne s'affiche ?`}),` Le chemin est mal réglé : ouvrir l'adresse ci-dessus dans le navigateur doit afficher le
SVG.`]}),`
`,(0,X.jsx)(t.h2,{id:`choisir-une-icône`,children:`Choisir une icône`}),`
`,(0,X.jsxs)(t.p,{children:[`Le nom vient de la `,(0,X.jsx)(t.a,{href:`https://fontawesome.com/search?ic=free`,rel:`nofollow`,children:`recherche Font Awesome, filtrée sur les icônes gratuites`}),`.
Le style `,(0,X.jsx)(t.code,{children:`solid`}),` est celui par défaut ; `,(0,X.jsx)(t.code,{children:`variant="regular"`}),` prend le style au trait, quand l'icône l'a en version
gratuite.`]}),`
`,(0,X.jsxs)(t.p,{children:[(0,X.jsx)(t.strong,{children:`Rien ne s'affiche à la place de l'icône ?`}),` Le nom n'existe pas, ou pas dans ce style en version gratuite : vérifier
le nom sur la recherche. L'élément émet alors l'événement `,(0,X.jsx)(t.code,{children:`wa-error`}),`, sans bloquer la page.`]}),`
`,(0,X.jsxs)(`div`,{className:`docs-example`,children:[(0,X.jsx)(`wa-icon`,{name:`house`,label:`Maison`}),(0,X.jsx)(`wa-icon`,{name:`star`,variant:`regular`,label:`Favori`}),(0,X.jsx)(`wa-icon`,{name:`bell`,label:`Notifications`})]}),`
`,(0,X.jsx)(t.h2,{id:`icônes-des-éléments`,children:`Icônes des éléments`}),`
`,(0,X.jsxs)(t.p,{children:[`La plupart des icônes internes des éléments de Web Awesome (fermer, chevron, coche) sont des SVG intégrés à leur code :
aucune requête ne part pour elles. Quelques éléments lisent pourtant les leurs dans le dossier des icônes, comme le zoom
de `,(0,X.jsx)(t.code,{children:`wa-zoomable-frame`}),` : ce dossier reste donc à servir.`]}),`
`,(0,X.jsx)(`div`,{className:`docs-example`,children:(0,X.jsx)(`wa-details`,{summary:`Un élément avec un chevron interne`,children:`Son chevron ne demande aucun fichier.`})}),`
`,(0,X.jsx)(t.h2,{id:`couleur`,children:`Couleur`}),`
`,(0,X.jsxs)(t.p,{children:[`Une icône prend la couleur du texte qui l'entoure (`,(0,X.jsx)(t.code,{children:`currentColor`}),`) : elle suit le mode clair ou sombre sans réglage. Sa
taille suit celle du texte.`]})]})}function Y(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,X.jsx)(t,{...e,children:(0,X.jsx)(J,{...e})}):J(e)}var X;function Z(){return(Z=e((()=>{X=c(),l(),d(),K(),q()})))()}Z();export{Y as default};