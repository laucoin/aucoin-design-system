import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,h as n,n as r,t as i}from"./lit-C-yi4tJF.js";import{f as a,g as o,h as s,i as c,m as l,r as u,t as d}from"./chunk.AOKMSJXD-CKyaX6sb.js";import{n as f,t as p}from"./slots-Clsc1GTl.js";import{n as m,t as h}from"./chunk.G5ZZIGWB-SuxiQtXt.js";import{n as g,t as _}from"./chunk.RWNXKUCF-BOVfxEyI.js";import{n as v,t as y}from"./class-map-BAdROByN.js";import{t as b}from"./button-DTnuDgDl.js";import{t as x}from"./icon-button-oYXGNHB4.js";var S;function C(){return(C=e((()=>{i(),S=n`
  :host {
    --spacing: var(--wa-space-l);

    /* Internal calculated properties */
    --inner-border-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));

    display: flex;
    flex-direction: column;
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-panel-border-radius);
    border-style: var(--wa-panel-border-style);
    box-shadow: var(--wa-shadow-s);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    background-color: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  :host([appearance='outlined']) {
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='filled']) {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='accent']) {
    color: var(--wa-color-neutral-on-loud);
    background-color: var(--wa-color-neutral-fill-loud);
    border-color: transparent;
  }

  /* Take care of top and bottom radii */
  .media,
  :host(:not([with-media])) .header,
  :host(:not([with-media], [with-header])) .body {
    border-start-start-radius: var(--inner-border-radius);
    border-start-end-radius: var(--inner-border-radius);
  }

  :host(:not([with-footer])) .body,
  .footer {
    border-end-start-radius: var(--inner-border-radius);
    border-end-end-radius: var(--inner-border-radius);
  }

  .media {
    display: flex;
    overflow: hidden;

    &::slotted(*) {
      display: block;
      width: 100%;
      border-radius: 0 !important;
    }
  }

  /* Round all corners for plain appearance */
  :host([appearance='plain']) .media {
    border-radius: var(--inner-border-radius);

    &::slotted(*) {
      border-radius: inherit !important;
    }
  }

  .header {
    display: block;
    border-block-end-style: inherit;
    border-block-end-color: var(--wa-color-surface-border);
    border-block-end-width: var(--wa-panel-border-width);
    padding: calc(var(--spacing) / 2) var(--spacing);
  }

  .body {
    display: block;
    padding: var(--spacing);
  }

  .footer {
    display: block;
    border-block-start-style: inherit;
    border-block-start-color: var(--wa-color-surface-border);
    border-block-start-width: var(--wa-panel-border-width);
    padding: var(--spacing);
  }

  /* Push slots to sides when the action slots renders */
  .has-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  :host(:not([with-header])) .header,
  :host(:not([with-footer])) .footer,
  :host(:not([with-media])) .media {
    display: none;
  }

  /* Orientation Styles */
  :host([orientation='horizontal']) {
    flex-direction: row;

    .media {
      border-start-start-radius: var(--inner-border-radius);
      border-end-start-radius: var(--inner-border-radius);
      border-start-end-radius: 0;

      &::slotted(*) {
        block-size: 100%;
        inline-size: 100%;
        object-fit: cover;
      }
    }
  }

  :host([orientation='horizontal']) .body slot::slotted(*) {
    display: block;
    height: 100%;
    margin: 0;
  }

  :host([orientation='horizontal']) slot[name='actions']::slotted(*) {
    display: flex;
    align-items: center;
    padding: var(--spacing);
  }
`})))()}var w;function T(){return(T=e((()=>{C(),g(),h(),u(),o(),i(),c(),y(),w=class extends d{constructor(){super(...arguments),this.hasSlotController=new _(this,`footer`,`header`,`media`,`header-actions`,`footer-actions`,`actions`),this.appearance=`outlined`,this.withHeader=!1,this.withMedia=!1,this.withFooter=!1,this.withHeaderActions=!1,this.withFooterActions=!1,this.orientation=`vertical`}willUpdate(e){this.withHeader=this.hasSlotController.test(`header`,`withHeader`),this.withMedia=this.hasSlotController.test(`media`,`withMedia`),this.withFooter=this.hasSlotController.test(`footer`,`withFooter`),super.willUpdate(e)}render(){if(this.orientation===`horizontal`)return t`
        <slot name="media" part="media" class="media"></slot>
        <div part="body" class="body"><slot></slot></div>
        <slot name="actions" part="actions" class="actions"></slot>
      `;let e=this.hasSlotController.test(`header-actions`,`withHeaderActions`),n=this.hasSlotController.test(`footer-actions`,`withFooterActions`);return t`
      <slot name="media" part="media" class="media"></slot>

      <div
        part="header"
        class=${v({header:!0,"has-actions":e})}
      >
        <slot name="header"></slot>
        <slot name="header-actions"></slot>
      </div>

      <div part="body" class="body"><slot></slot></div>

      <div
        part="footer"
        class=${v({footer:!0,"has-actions":n})}
      >
        <slot name="footer"></slot>
        <slot name="footer-actions"></slot>
      </div>
    `}},w.css=[m,S],s([a({reflect:!0})],w.prototype,`appearance`,2),s([a({attribute:`with-header`,type:Boolean,reflect:!0})],w.prototype,`withHeader`,2),s([a({attribute:`with-media`,type:Boolean,reflect:!0})],w.prototype,`withMedia`,2),s([a({attribute:`with-footer`,type:Boolean,reflect:!0})],w.prototype,`withFooter`,2),s([a({attribute:`with-header-actions`,type:Boolean,reflect:!0})],w.prototype,`withHeaderActions`,2),s([a({attribute:`with-footer-actions`,type:Boolean,reflect:!0})],w.prototype,`withFooterActions`,2),s([a({reflect:!0})],w.prototype,`orientation`,2),w=s([l(`wa-card`)],w),w.disableWarning?.(`change-in-update`)})))()}function E(){return(E=e((()=>{T(),C(),h(),u()})))()}var D,O;function k(){return(k=e((()=>{E(),i(),D={soft:`filled`,text:`plain`},O=class extends r{static properties={appearance:{reflect:!0},orientation:{reflect:!0}};static styles=n`
		:host {
			--ads-progress-height: var(--ads-progress-height-card);

			display: flex;
			min-width: 0;
		}

		:host([hidden]),
		[hidden] {
			display: none !important;
		}

		wa-card {
			flex: 1;
			min-width: 0;
			overflow-wrap: anywhere;
		}

		wa-card::part(media) {
			flex: none;
		}

		wa-card::part(body) {
			display: flex;
			flex: 1;
			flex-direction: column;
			gap: var(--wa-space-m);
			min-width: 0;
		}

		.media-only::part(body) {
			display: none;
		}

		/* À côté du contenu, l'image occupe un tiers de la carte, à n'importe quelle largeur */
		wa-card[orientation="horizontal"]::part(media) {
			flex-basis: calc(100% / 3);
		}

		::slotted([slot="media"]) {
			display: block;
			width: 100%;
			height: auto;
			object-fit: cover;
		}

		/* Sans cadre ni fond, aucune marge autour du contenu ; sur un fond doux, aucune ombre */
		wa-card[appearance="plain"] {
			--spacing: 0;
			gap: var(--wa-space-m);
		}

		wa-card[appearance="filled"] {
			box-shadow: none;
		}

		:host([orientation="horizontal"]) ::slotted([slot="media"]) {
			height: 100%;
		}

		.content {
			flex: 1;
		}

		.bar {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			justify-content: space-between;
			gap: var(--wa-space-xs) var(--wa-space-m);
		}

		.text {
			flex: 1 1 auto;
			min-width: 0;
			max-width: 100%;
		}

		.actions {
			display: flex;
			flex-wrap: wrap;
			gap: var(--wa-space-xs);
			margin-inline-start: auto;
		}

		::slotted([slot="header"]) {
			margin-block: 0;
		}
	`;constructor(){super(),this.appearance=`outlined`,this.orientation=`vertical`,p(this)}render(){let e=f(this,`media`),n=[``,`header`,`header-actions`,`footer`,`footer-actions`].some(e=>f(this,e));return t`<wa-card
			class=${n?``:`media-only`}
			appearance=${D[this.appearance]??`outlined`}
			orientation=${this.orientation===`horizontal`?`horizontal`:`vertical`}
			@slotchange=${this.handleSlotChange}
		>
			<slot name="media" slot=${e?`media`:`none`}></slot>
			${this.renderBar(`header`)}
			<div class="content" ?hidden=${!f(this,``)}><slot></slot></div>
			${this.renderBar(`footer`)}
		</wa-card>`}renderBar(e){let n=`${e}-actions`,r=f(this,e),i=f(this,n);return t`<div class="bar" ?hidden=${!r&&!i}>
			<div class="text" ?hidden=${!r}><slot name=${e}></slot></div>
			<div class="actions" ?hidden=${!i}><slot name=${n}></slot></div>
		</div>`}handleSlotChange=()=>{this.requestUpdate()}},customElements.define(`ads-card`,O)})))()}var A,j,M,N;function P(){return(P=e((()=>{i(),b(),x(),k(),A=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20400%22%20width%3D%22800%22%20height%3D%22400%22%3E%3Crect%20width%3D%22800%22%20height%3D%22400%22%20fill%3D%22lightblue%22%2F%3E%3Cpath%20d%3D%22M100%20400V200L400%2060l300%20140v200z%22%20fill%3D%22brown%22%2F%3E%3C%2Fsvg%3E`,j={title:`Composants/ads-card`,component:`ads-card`,args:{appearance:`outlined`,orientation:`vertical`,media:!0,header:`Chantier du port`,headerActions:!0,text:`Trois pièces à peindre, deux fenêtres à changer. Début des travaux en mars.`,footer:`Modifié hier`,footerActions:`Ouvrir le devis`},argTypes:{appearance:{control:`inline-radio`,options:[`outlined`,`soft`,`text`]},orientation:{control:`inline-radio`,options:[`vertical`,`horizontal`]},media:{control:`boolean`,description:"Slot `media` : une image",table:{category:`slots`}},header:{control:`text`,description:"Slot `header`",table:{category:`slots`}},headerActions:{control:`boolean`,description:"Slot `header-actions`",table:{category:`slots`}},text:{control:`text`,description:`Slot par défaut : contenu`,table:{category:`slots`}},footer:{control:`text`,description:"Slot `footer`",table:{category:`slots`}},footerActions:{control:`text`,description:"Slot `footer-actions`",table:{category:`slots`}}},render:e=>t`<ads-card appearance=${e.appearance} orientation=${e.orientation} style="max-width: 40rem">
			${e.media?t`<img slot="media" src=${A} alt="Maison aux murs rouges" />`:``}
			${e.header?t`<h3 slot="header">${e.header}</h3>`:``}
			${e.headerActions?t`<ads-icon-button slot="header-actions" icon="pen" label="Modifier le chantier"></ads-icon-button>`:``}
			${e.text} ${e.footer?t`<span slot="footer">${e.footer}</span>`:``}
			${e.footerActions?t`<ads-button slot="footer-actions" variant="brand">${e.footerActions}</ads-button>`:``}
		</ads-card>`},M={},N=[`Playground`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{}`,...M.parameters?.docs?.source}}}})))()}P();export{M as Playground,N as __namedExportsOrder,j as default};