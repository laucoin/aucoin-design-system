import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { css, html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { hasContent } from "../../slots.js";

const highestLevel = 1;
const lowestLevel = 6;

/**
 * Titre d'une page : où est l'utilisateur, et ce qu'il peut y faire.
 *
 * Le retour est laissé à l'application : à `ads-back`, elle va à la page précédente, puis place le focus sur le contenu de
 * cette page.
 *
 * ```html
 * <ads-page-title title="Rue des Lilas" eyebrow="Chantier" with-back>
 * 	<ads-button slot="actions">Modifier</ads-button>
 * </ads-page-title>
 * ```
 *
 * @element ads-page-title
 *
 * @slot title - Titre mis en forme, à la place de l'attribut `title`.
 * @slot actions - Boutons de la page, après le titre.
 *
 * @fires ads-back - L'utilisateur active « Retour ».
 */
export class AdsPageTitle extends LitElement {
	static override properties = {
		title: { reflect: true },
		level: { type: Number, reflect: true },
		eyebrow: { reflect: true },
		lede: { reflect: true },
		withBack: { type: Boolean, attribute: "with-back", reflect: true },
		backLabel: { attribute: "back-label", reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static override styles = css`
		:host {
			display: block;
			color: var(--wa-color-text-normal);
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-m);
			line-height: var(--wa-line-height-normal);
		}

		:host([hidden]),
		[hidden] {
			display: none !important;
		}

		.page-title {
			display: flex;
			flex-wrap: wrap;
			align-items: end;
			justify-content: space-between;
			gap: var(--wa-space-m);
		}

		.texts {
			display: grid;
			flex: 1 1 0;
			justify-items: start;
			gap: var(--wa-space-xs);
			min-inline-size: min(calc(var(--wa-space-3xl) * 4), 100%);
			overflow-wrap: anywhere;
		}

		p {
			margin: 0;
			color: var(--wa-color-text-quiet);
		}

		.eyebrow {
			font-size: var(--wa-font-size-s);
		}

		.heading {
			font-family: var(--wa-font-family-heading);
			font-size: var(--wa-font-size-2xl);
			font-weight: var(--wa-font-weight-heading);
			line-height: var(--wa-line-height-condensed);
		}

		.actions {
			display: flex;
			flex-wrap: wrap;
			gap: var(--wa-space-xs);
		}

		wa-button {
			max-inline-size: 100%;
		}

		wa-button::part(base) {
			block-size: auto;
			min-block-size: var(--wa-form-control-height);
			white-space: normal;
		}

		wa-icon:dir(rtl) {
			scale: -1 1;
		}
	`;

	/** Titre de la page. */
	declare title: string;

	/** Niveau du titre, de 1 à 6. Il ne change pas son apparence. */
	declare level: number;

	/** Surtitre, au-dessus du titre : la famille ou la référence de ce qui est affiché. */
	declare eyebrow: string;

	/** Chapeau, sous le titre : une phrase qui explique la page. */
	declare lede: string;

	/** Montre le bouton « Retour ». */
	declare withBack: boolean;

	/** Texte du bouton de retour. Par défaut, « Retour ». */
	declare backLabel: string;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.title = "";
		this.level = highestLevel;
		this.eyebrow = "";
		this.lede = "";
		this.withBack = false;
		this.backLabel = "";
	}

	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		super.firstUpdated(changedProperties);
		if (!this.title && !hasContent(this, "title")) console.warn("ads-page-title : le titre est absent.", this);
	}

	override render() {
		const level = Math.min(Math.max(Math.trunc(this.level) || highestLevel, highestLevel), lowestLevel);
		const hasTitleSlot = hasContent(this, "title");
		// title="" sur le composant : sans lui, le navigateur montrerait le titre en infobulle au survol
		return html`<div class="page-title" title="">
			<div class="texts">
				${this.withBack ? this.renderBack() : nothing}
				${this.eyebrow ? html`<p class="eyebrow">${this.eyebrow}</p>` : nothing}
				<div class="heading" role="heading" aria-level=${level} ?hidden=${!this.title && !hasTitleSlot}>
					${hasTitleSlot ? nothing : this.title}<slot name="title" @slotchange=${this.handleSlotChange}></slot>
				</div>
				${this.lede ? html`<p class="lede">${this.lede}</p>` : nothing}
			</div>
			<div class="actions" ?hidden=${!hasContent(this, "actions")}>
				<slot name="actions" @slotchange=${this.handleSlotChange}></slot>
			</div>
		</div>`;
	}

	private renderBack(): TemplateResult {
		return html`<wa-button
			appearance="plain"
			variant="brand"
			lang=${this.localize.langOf(this.backLabel)}
			@click=${this.handleBack}
		>
			<wa-icon
				slot="start"
				library="system"
				name="chevron-left"
				@wa-load=${stopOwnEvent}
				@wa-error=${stopOwnEvent}
			></wa-icon>
			${this.backLabel || this.localize.adsTerm("back")}
		</wa-button>`;
	}

	private readonly handleSlotChange = (): void => {
		this.requestUpdate();
	};

	private readonly handleBack = (): void => {
		this.dispatchEvent(new CustomEvent("ads-back", { bubbles: true }));
	};
}

// Les boutons de l'application, dans les actions, émettent les mêmes événements : ceux-là lui restent
function stopOwnEvent(event: Event): void {
	if (event.target === event.currentTarget) event.stopPropagation();
}

customElements.define("ads-page-title", AdsPageTitle);

declare global {
	interface HTMLElementTagNameMap {
		"ads-page-title": AdsPageTitle;
	}
}
