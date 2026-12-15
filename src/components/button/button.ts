import { html, type TemplateResult } from "lit";

import { AdsButtonElement } from "./button-element.js";

/**
 * Bouton qui déclenche une action, envoie ou remet à zéro un formulaire, ou ouvre un lien avec `href`. En chargement ou
 * désactivé, il n'émet aucun `click`.
 *
 * Limite des navigateurs : dans un formulaire de plusieurs champs natifs, la touche Entrée n'envoie rien sans un
 * `<button type="submit">` natif.
 *
 * @element ads-button
 *
 * @slot - Libellé du bouton.
 * @slot start - Icône avant le libellé.
 * @slot end - Icône après le libellé.
 *
 * @csspart button - Le bouton ou le lien natif.
 */
export class AdsButton extends AdsButtonElement {
	protected override renderContent(): TemplateResult {
		return html`<slot name="start" slot="start"></slot><slot></slot><slot name="end" slot="end"></slot>`;
	}
}

customElements.define("ads-button", AdsButton);

declare global {
	interface HTMLElementTagNameMap {
		"ads-button": AdsButton;
	}
}
