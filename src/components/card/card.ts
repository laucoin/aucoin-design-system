import "@awesome.me/webawesome/dist/components/card/card.js";
import type WaCard from "@awesome.me/webawesome/dist/components/card/card.js";
import { css, html, LitElement, type TemplateResult } from "lit";

import { followText, hasContent } from "../../slots.js";

/** Apparence : cadre, fond doux ou aucun des deux. */
export type AdsCardAppearance = "outlined" | "soft" | "text";

/** Place de l'image : au-dessus du contenu ou à côté. */
export type AdsCardOrientation = "vertical" | "horizontal";

const webAwesomeAppearances: Record<string, WaCard["appearance"]> = { soft: "filled", text: "plain" };

/**
 * Bloc de contenu distinct du reste de la page. Seuls les blocs remplis prennent de la place.
 *
 * Le titre est un titre HTML (`h2`, `h3`…), au niveau qui convient à la page. La carte ne se clique pas : ses actions sont
 * des boutons ou des liens.
 *
 * @element ads-card
 *
 * @slot - Contenu.
 * @slot media - Image ou vidéo, jusqu'aux bords. Son texte de remplacement est donné par l'application.
 * @slot header - Titre.
 * @slot header-actions - Actions à côté du titre.
 * @slot footer - Pied.
 * @slot footer-actions - Actions au bout du pied.
 */
export class AdsCard extends LitElement {
	static override properties = {
		appearance: { reflect: true },
		orientation: { reflect: true },
	};

	static override styles = css`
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
	`;

	/** Apparence : cadre (`outlined`), fond doux (`soft`) ou ni cadre ni fond (`text`). */
	declare appearance: AdsCardAppearance;

	/** Image au-dessus du contenu (`vertical`) ou à côté (`horizontal`). */
	declare orientation: AdsCardOrientation;

	constructor() {
		super();
		this.appearance = "outlined";
		this.orientation = "vertical";
		followText(this);
	}

	// Les blocs restent dans le corps de wa-card : à l'horizontale, il n'affiche ni son en-tête ni son pied
	override render() {
		const hasMedia = hasContent(this, "media");
		const hasBody = ["", "header", "header-actions", "footer", "footer-actions"].some((name) => hasContent(this, name));
		return html`<wa-card
			class=${hasBody ? "" : "media-only"}
			appearance=${webAwesomeAppearances[this.appearance] ?? "outlined"}
			orientation=${this.orientation === "horizontal" ? "horizontal" : "vertical"}
			@slotchange=${this.handleSlotChange}
		>
			<slot name="media" slot=${hasMedia ? "media" : "none"}></slot>
			${this.renderBar("header")}
			<div class="content" ?hidden=${!hasContent(this, "")}><slot></slot></div>
			${this.renderBar("footer")}
		</wa-card>`;
	}

	private renderBar(name: "header" | "footer"): TemplateResult {
		const actions = `${name}-actions`;
		const hasText = hasContent(this, name);
		const hasActions = hasContent(this, actions);
		return html`<div class="bar" ?hidden=${!hasText && !hasActions}>
			<div class="text" ?hidden=${!hasText}><slot name=${name}></slot></div>
			<div class="actions" ?hidden=${!hasActions}><slot name=${actions}></slot></div>
		</div>`;
	}

	private readonly handleSlotChange = (): void => {
		this.requestUpdate();
	};
}

customElements.define("ads-card", AdsCard);

declare global {
	interface HTMLElementTagNameMap {
		"ads-card": AdsCard;
	}
}
