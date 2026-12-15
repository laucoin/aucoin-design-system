import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { css, html, LitElement } from "lit";

import "../../icons.js";

/** Style de l'icône : plein ou au trait. */
export type AdsIconVariant = "solid" | "regular";

function stopEvent(event: Event): void {
	event.stopPropagation();
}

/**
 * Pictogramme Font Awesome Free, servi par l'application. Il prend la couleur et la taille du texte qui l'entoure.
 *
 * @element ads-icon
 *
 * @fires {undefined} ads-error - L'icône est introuvable : rien n'est dessiné.
 */
export class AdsIcon extends LitElement {
	static override properties = {
		name: { reflect: true },
		variant: { reflect: true },
		label: { reflect: true },
	};

	// Décalage de Font Awesome, relatif au texte : il centre l'icône sur la ligne, aucun jeton ne le donne
	static override styles = css`
		:host {
			display: inline-flex;
			vertical-align: -0.125em;
		}

		:host([hidden]) {
			display: none;
		}
	`;

	/** Nom de l'icône dans Font Awesome Free. */
	declare name: string;

	/** Style : plein (`solid`) ou au trait (`regular`). Une autre valeur donne `solid`. */
	declare variant: AdsIconVariant;

	/** Texte lu par un lecteur d'écran. Vide, l'icône est décorative et ignorée. */
	declare label: string;

	constructor() {
		super();
		this.name = "";
		this.variant = "solid";
		this.label = "";
	}

	override render() {
		return html`<wa-icon
			name=${encodeURIComponent(this.name)}
			family="classic"
			variant=${this.variant === "regular" ? "regular" : "solid"}
			.label=${this.label}
			@wa-load=${stopEvent}
			@wa-error=${this.signalError}
		></wa-icon>`;
	}

	private readonly signalError = (event: Event): void => {
		event.stopPropagation();
		this.dispatchEvent(new CustomEvent("ads-error"));
	};
}

customElements.define("ads-icon", AdsIcon);

declare global {
	interface HTMLElementTagNameMap {
		"ads-icon": AdsIcon;
	}
}
