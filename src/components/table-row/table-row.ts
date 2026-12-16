import { css, html, LitElement } from "lit";

/**
 * Ligne d'un `ads-table`. La première porte les en-têtes de colonne.
 *
 * @element ads-table-row
 *
 * @slot - Cellules, en `ads-table-cell`.
 */
export class AdsTableRow extends LitElement {
	static override styles = css`
		:host {
			display: table-row;
		}

		:host([hidden]) {
			display: none;
		}

		/* Le cadre du tableau ferme la dernière ligne */
		:host(:last-child) ::slotted(*) {
			border-block-end: none;
		}
	`;

	override connectedCallback(): void {
		super.connectedCallback();
		this.role = "row";
	}

	override render() {
		return html`<slot></slot>`;
	}
}

customElements.define("ads-table-row", AdsTableRow);

declare global {
	interface HTMLElementTagNameMap {
		"ads-table-row": AdsTableRow;
	}
}
