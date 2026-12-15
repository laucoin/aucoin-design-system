import { css, html, type TemplateResult } from "lit";

import { type AdsButtonAppearance, AdsButtonElement } from "../button/button-element.js";
import "../icon/icon.js";
import type { AdsIconVariant } from "../icon/icon.js";

/**
 * Bouton réduit à une icône, pour une action compacte. `label` lui donne son nom ; `ads-tooltip` peut le montrer à
 * l'écran.
 *
 * @element ads-icon-button
 *
 * @csspart button - Le bouton ou le lien natif.
 */
export class AdsIconButton extends AdsButtonElement {
	static override properties = {
		icon: { reflect: true },
		iconVariant: { attribute: "icon-variant", reflect: true },
		label: { reflect: true },
		appearance: { reflect: true },
	};

	static override styles = [
		AdsButtonElement.styles,
		css`
			wa-button::part(button) {
				min-width: var(--wa-form-control-height);
				padding: 0;
			}

			wa-button::part(label) {
				display: flex;
			}
		`,
	];

	/** Nom de l'icône dans Font Awesome Free. */
	declare icon: string;

	/** Style de l'icône : plein (`solid`) ou au trait (`regular`). */
	declare iconVariant: AdsIconVariant;

	/** Nom du bouton, lu par un lecteur d'écran. Obligatoire : l'icône seule ne dit pas l'action. */
	declare label: string;

	/** Apparence : texte seul (`text`), contour (`outlined`) ou fond plein (`solid`). */
	declare appearance: AdsButtonAppearance;

	constructor() {
		super();
		this.icon = "";
		this.iconVariant = "solid";
		this.label = "";
		this.appearance = "text";
	}

	protected override firstUpdated(): void {
		if (!this.getAttribute("label")?.trim()) {
			console.warn("ads-icon-button : renseignez « label », sans lui le bouton n'a pas de nom.", this);
		}
	}

	protected override renderContent(): TemplateResult {
		return html`<ads-icon name=${this.icon} variant=${this.iconVariant}></ads-icon
			><span class="visually-hidden" lang=${this.lang || document.documentElement.lang}>${this.label}</span>`;
	}
}

customElements.define("ads-icon-button", AdsIconButton);

declare global {
	interface HTMLElementTagNameMap {
		"ads-icon-button": AdsIconButton;
	}
}
