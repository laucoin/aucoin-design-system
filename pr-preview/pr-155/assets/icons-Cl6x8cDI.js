import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,t as r}from"./lit-C-yi4tJF.js";import{o as i,s as a}from"./blocks-DJkELLAH.js";import{i as o,n as s,t as c}from"./chunk.I44XFDAB-55LtOtLy.js";import{a as l,c as u,f as d,i as f,m as p,p as m,r as h,t as g,u as _}from"./chunk.AOKMSJXD-eeYQWnWh.js";import{i as v,r as y}from"./react-8OPoRgPO.js";import{s as b}from"./chunk-242VQQM5-DW0Ul9wx.js";import{i as x,t as S}from"./chunk.GLCHG5AS-admwikUh.js";import{n as C}from"./chunk.PZAN6FPN-BPGj-PkX.js";import{t as w}from"./icon-DFfTLSi3.js";import{n as T,t as E}from"./chunk.QZIJJDLY-DPqT2etc.js";import{n as D,t as O}from"./class-map-BAdROByN.js";import{n as k}from"./chunk.F25QOBDY-Bvk7PCEz.js";import{i as A,t as j}from"./chunk.JATN5J6W-CVtbcoWb.js";import{a as M,c as N,i as P,n as F,o as I,r as L,s as R,t as z}from"./chunk.PX3HMKF7-PeiLKTj8.js";var B;function V(){return(V=e((()=>{r(),B=n`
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
`})))()}var H;function U(){return(U=e((()=>{V(),N(),I(),P(),F(),T(),s(),h(),p(),r(),f(),O(),H=class extends g{constructor(){super(...arguments),this.localize=new c(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance=`outlined`,this.iconPlacement=`end`}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?`auto`:`0`,this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let t of e)t.type===`attributes`&&t.attributeName===`open`&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has(`isAnimating`)&&this.customStates.set(`animating`,this.isAnimating)}handleSummaryClick(e){e.composedPath().some(e=>{if(!(e instanceof HTMLElement))return!1;let t=e.tagName?.toLowerCase();return[`a`,`button`,`input`,`textarea`,`select`].includes(t)?!0:e instanceof E?!(`disabled`in e)||!e.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key===`ArrowUp`||e.key===`ArrowLeft`)&&(e.preventDefault(),this.hide()),(e.key===`ArrowDown`||e.key===`ArrowRight`)&&(e.preventDefault(),this.show())}closeOthersWithSameName(){this.name&&this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(e=>{e!==this&&e.open&&(e.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new R;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let n=A(getComputedStyle(this.body).getPropertyValue(`--show-duration`)),r=getComputedStyle(this.body).getPropertyValue(`--wa-transition-easing`)||`ease`;if(await j(this.body,[{height:`0`,opacity:`0`},{height:`${this.body.scrollHeight}px`,opacity:`1`}],{duration:n,easing:r}),this.animationGeneration!==e)return;this.body.style.height=`auto`,this.isAnimating=!1,this.dispatchEvent(new z)}else{let t=new M;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let n=A(getComputedStyle(this.body).getPropertyValue(`--hide-duration`)),r=getComputedStyle(this.body).getPropertyValue(`--wa-transition-easing`)||`ease`;if(await j(this.body,[{height:`${this.body.scrollHeight}px`,opacity:`1`},{height:`0`,opacity:`0`}],{duration:n,easing:r}),this.animationGeneration!==e)return;this.body.style.height=`0`,this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new L)}}async show(){if(!(this.open||this.disabled))return this.open=!0,k(this,`wa-after-show`)}async hide(){if(this.open&&!this.disabled)return this.open=!1,k(this,`wa-after-hide`)}render(){let e=this.hasUpdated?this.localize.dir()===`rtl`:this.dir===`rtl`;return t`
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
          class=${D({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}},H.css=B,m([l(`details`)],H.prototype,`details`,2),m([l(`summary`)],H.prototype,`header`,2),m([l(`.body`)],H.prototype,`body`,2),m([l(`.expand-icon-slot`)],H.prototype,`expandIconSlot`,2),m([u()],H.prototype,`isAnimating`,2),m([_({type:Boolean,reflect:!0})],H.prototype,`open`,2),m([_()],H.prototype,`summary`,2),m([_({reflect:!0})],H.prototype,`name`,2),m([_({type:Boolean,reflect:!0})],H.prototype,`disabled`,2),m([_({reflect:!0})],H.prototype,`appearance`,2),m([_({attribute:`icon-placement`,reflect:!0})],H.prototype,`iconPlacement`,2),m([C(`open`,{waitUntilFirstUpdate:!0})],H.prototype,`handleOpenChange`,1),H=m([d(`wa-details`)],H)})))()}function W(){return(W=e((()=>{U(),V(),T(),S(),x(),s(),o(),h()})))()}function G(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...v(),...e.components};return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(i,{title:`Documentation/Icônes`}),`
`,(0,q.jsx)(t.h1,{id:`icônes`,children:`Icônes`}),`
`,(0,q.jsxs)(t.p,{children:[`Les icônes sont les SVG de `,(0,q.jsx)(t.a,{href:`https://fontawesome.com`,rel:`nofollow`,children:`Font Awesome Free`}),`, styles `,(0,q.jsx)(t.code,{children:`solid`}),` et `,(0,q.jsx)(t.code,{children:`regular`}),`. L'application les
sert elle-même : aucune icône ne vient d'un CDN, les composants marchent hors ligne et aucune requête ne part vers un
tiers. Le jeu `,(0,q.jsx)(t.code,{children:`brands`}),`, les logos de marques, n'est pas livré.`]}),`
`,(0,q.jsx)(t.h2,{id:`servir-les-icônes`,children:`Servir les icônes`}),`
`,(0,q.jsxs)(t.ol,{children:[`
`,(0,q.jsxs)(t.li,{children:[`Copier les dossiers `,(0,q.jsx)(t.code,{children:`solid/`}),` et `,(0,q.jsx)(t.code,{children:`regular/`}),` de `,(0,q.jsx)(t.code,{children:`node_modules/@fortawesome/fontawesome-free/svgs/`}),` dans les fichiers
statiques de l'application, par exemple sous `,(0,q.jsx)(t.code,{children:`public/icons/`}),`. Pas le dossier `,(0,q.jsx)(t.code,{children:`brands/`}),`.`]}),`
`,(0,q.jsxs)(t.li,{children:[`Si ce dossier n'est pas servi à l'adresse `,(0,q.jsx)(t.code,{children:`/icons`}),`, le dire avant d'afficher la première icône (l'import depuis le
package arrive avec son point d'entrée, #16) :`]}),`
`]}),`
`,(0,q.jsx)(t.pre,{children:(0,q.jsx)(t.code,{className:`language-js`,children:`import { setIconBasePath } from "@laucoin/aucoin-design-system";

setIconBasePath("/assets/icons");
`})}),`
`,(0,q.jsxs)(t.p,{children:[`Une icône est alors lue à l'adresse `,(0,q.jsx)(t.code,{children:`<chemin>/<style>/<nom>.svg`}),`, par exemple `,(0,q.jsx)(t.code,{children:`/assets/icons/solid/house.svg`}),`.`]}),`
`,(0,q.jsxs)(t.p,{children:[(0,q.jsx)(t.strong,{children:`Aucune icône ne s'affiche ?`}),` Le chemin est mal réglé : ouvrir l'adresse ci-dessus dans le navigateur doit afficher le
SVG.`]}),`
`,(0,q.jsx)(t.h2,{id:`choisir-une-icône`,children:`Choisir une icône`}),`
`,(0,q.jsxs)(t.p,{children:[`Le nom vient de la `,(0,q.jsx)(t.a,{href:`https://fontawesome.com/search?ic=free`,rel:`nofollow`,children:`recherche Font Awesome, filtrée sur les icônes gratuites`}),`.
Le style `,(0,q.jsx)(t.code,{children:`solid`}),` est celui par défaut ; `,(0,q.jsx)(t.code,{children:`variant="regular"`}),` prend le style au trait, quand l'icône l'a en version
gratuite.`]}),`
`,(0,q.jsx)(t.pre,{children:(0,q.jsx)(t.code,{className:`language-html`,children:`<ads-icon name="star" variant="regular" label="Favori"></ads-icon>
`})}),`
`,(0,q.jsxs)(t.p,{children:[`Sans `,(0,q.jsx)(t.code,{children:`label`}),`, l'icône est décorative et un lecteur d'écran l'ignore. Avec `,(0,q.jsx)(t.code,{children:`label`}),`, il l'annonce comme une image.`]}),`
`,(0,q.jsxs)(t.p,{children:[(0,q.jsx)(t.strong,{children:`Rien ne s'affiche à la place de l'icône ?`}),` Le nom n'existe pas, ou pas dans ce style en version gratuite : vérifier
le nom sur la recherche. L'élément émet alors l'événement `,(0,q.jsx)(t.code,{children:`ads-error`}),`, sans bloquer la page.`]}),`
`,(0,q.jsxs)(`div`,{className:`sb-unstyled docs-example`,children:[(0,q.jsx)(`ads-icon`,{name:`house`,label:`Maison`}),(0,q.jsx)(`ads-icon`,{name:`star`,variant:`regular`,label:`Favori`}),(0,q.jsx)(`ads-icon`,{name:`bell`,label:`Notifications`})]}),`
`,(0,q.jsx)(t.h2,{id:`icônes-des-éléments`,children:`Icônes des éléments`}),`
`,(0,q.jsxs)(t.p,{children:[`La plupart des icônes internes des éléments de Web Awesome (fermer, chevron, coche) sont des SVG intégrés à leur code :
aucune requête ne part pour elles. Quelques éléments lisent pourtant les leurs dans le dossier des icônes, comme le zoom
de `,(0,q.jsx)(t.code,{children:`wa-zoomable-frame`}),` : ce dossier reste donc à servir.`]}),`
`,(0,q.jsx)(`div`,{className:`sb-unstyled docs-example`,children:(0,q.jsx)(`wa-details`,{summary:`Un élément avec un chevron interne`,children:`Son chevron ne demande aucun fichier.`})}),`
`,(0,q.jsx)(t.h2,{id:`couleur`,children:`Couleur`}),`
`,(0,q.jsxs)(t.p,{children:[`Une icône prend la couleur du texte qui l'entoure (`,(0,q.jsx)(t.code,{children:`currentColor`}),`) : elle suit le mode clair ou sombre sans réglage. Sa
taille suit celle du texte.`]})]})}function K(e={}){let{wrapper:t}={...v(),...e.components};return t?(0,q.jsx)(t,{...e,children:(0,q.jsx)(G,{...e})}):G(e)}var q;function J(){return(J=e((()=>{q=b(),y(),a(),W(),w()})))()}J();export{K as default};