import "@awesome.me/webawesome/dist/components/spinner/spinner.js";
import { css, html, LitElement } from "lit";

import { AdsLocalizeController } from "../../i18n.js";

/**
 * Indicateur d'attente, quand la durée n'est pas connue. Il prend la couleur et la taille du texte qui l'entoure, et
 * reste immobile quand l'utilisateur a demandé de réduire les animations.
 *
 * @element ads-spinner
 */
export class AdsSpinner extends LitElement {
	static override properties = {
		label: { reflect: true },
		lang: { reflect: true },
	};

	static override styles = css`
		:host {
			display: inline-flex;
			vertical-align: -0.125em;
		}

		:host([hidden]) {
			display: none;
		}

		[role="progressbar"] {
			display: inline-flex;
		}

		wa-spinner {
			--indicator-color: currentColor;
			--track-color: color-mix(in oklab, currentColor, transparent 80%);
			--track-width: var(--wa-border-width-m);
		}

		/* L'arc de Web Awesome s'anime même sans rotation : seul l'anneau, plein et immobile, reste dessiné */
		@media (prefers-reduced-motion: reduce) {
			wa-spinner {
				--speed: 0s;
				--indicator-color: transparent;
				--track-color: currentColor;
			}
		}
	`;

	/** Texte lu par un lecteur d'écran. Vide : « Chargement », ou « Loading » en anglais. */
	declare label: string;

	/** Langue du libellé. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.label = "";
	}

	override render() {
		return html`<span
			role="progressbar"
			aria-label=${this.label || this.localize.term("loading")}
			lang=${this.localize.lang()}
			><wa-spinner aria-hidden="true"></wa-spinner
		></span>`;
	}
}

customElements.define("ads-spinner", AdsSpinner);

declare global {
	interface HTMLElementTagNameMap {
		"ads-spinner": AdsSpinner;
	}
}
