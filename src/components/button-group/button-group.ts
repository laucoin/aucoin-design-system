import "@awesome.me/webawesome/dist/components/button-group/button-group.js";
import { css, html, LitElement } from "lit";

/** Sens du groupe. */
export type AdsButtonGroupOrientation = "horizontal" | "vertical";

/**
 * Boutons liés, réunis en un seul bloc : une barre de mise en forme, une action et ses variantes. Chaque bouton garde
 * ses propres états et prend le focus à son tour.
 *
 * Le groupe horizontal reste sur une ligne : au-delà de trois boutons courts, préférez `orientation="vertical"` sur un
 * petit écran. Il ne sert pas à
 * choisir une valeur dans un formulaire, c'est le rôle d'`ads-radio-group`.
 *
 * @element ads-button-group
 *
 * @slot - Les `ads-button` et `ads-icon-button` du groupe, rien d'autre : une `ads-tooltip` se place à côté du groupe. Un
 *   bouton de trop se retire, il ne se cache pas, sinon les coins arrondis restent les siens.
 */
export class AdsButtonGroup extends LitElement {
	static override properties = {
		label: { reflect: true },
		orientation: { reflect: true },
	};

	static override styles = css`
		:host {
			display: inline-flex;
			max-width: 100%;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		wa-button-group {
			min-width: 0;
		}

		/* Sur plusieurs lignes, les coins arrondis ne seraient plus ceux du bord du groupe */
		wa-button-group::part(button-group) {
			flex-wrap: nowrap;
		}
	`;

	/** Nom du groupe, lu par un lecteur d'écran et jamais affiché. */
	declare label: string;

	/** Boutons côte à côte (`horizontal`) ou empilés, de même largeur (`vertical`). */
	declare orientation: AdsButtonGroupOrientation;

	constructor() {
		super();
		this.label = "";
		this.orientation = "horizontal";
	}

	override render() {
		return html`<wa-button-group
			label=${this.label}
			orientation=${this.orientation === "vertical" ? "vertical" : "horizontal"}
			><slot></slot
		></wa-button-group>`;
	}
}

customElements.define("ads-button-group", AdsButtonGroup);

declare global {
	interface HTMLElementTagNameMap {
		"ads-button-group": AdsButtonGroup;
	}
}
