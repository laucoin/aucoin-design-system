import { css, html, LitElement } from "lit";

/** Côté où s'aligne le contenu, dans le sens de lecture. */
export type AdsTableCellAlign = "start" | "center" | "end";

/**
 * Cellule d'une `ads-table-row`. Un en-tête a toujours un texte, même celui du coin du tableau : un lecteur d'écran le lit
 * avec chaque cellule de sa ligne ou de sa colonne.
 *
 * @element ads-table-cell
 *
 * @slot - Contenu : un texte, un lien, un bouton…
 */
export class AdsTableCell extends LitElement {
	static override properties = {
		header: { type: Boolean, reflect: true },
		rowHeader: { type: Boolean, attribute: "row-header", reflect: true },
		align: { reflect: true },
	};

	static override styles = css`
		:host {
			display: table-cell;
			padding: var(--wa-space-s) var(--wa-space-m);
			border-block-end: var(--wa-border-width-s) solid var(--wa-color-surface-border);
			text-align: start;
			vertical-align: middle;
		}

		:host([hidden]) {
			display: none;
		}

		:host([align="center"]) {
			text-align: center;
		}

		/* Des chiffres de même largeur : les unités tombent sous les unités */
		:host([align="end"]) {
			font-variant-numeric: tabular-nums;
			/* Sous Linux, Chromium arrondit au pixel la largeur de chaque chiffre : un 1 et un 0 n'auraient plus la même */
			text-rendering: geometricPrecision;
			text-align: end;
		}

		:host([row-header]),
		:host([header]) {
			font-weight: var(--wa-font-weight-bold);
		}

		/* Un lien ou un contour de focus prend la couleur du texte : les leurs se perdraient sur le fond plein */
		:host([header]) {
			--wa-color-text-link: var(--ads-table-header-text);
			--wa-focus-ring: var(--wa-focus-ring-style) var(--wa-focus-ring-width) var(--ads-table-header-text);

			border-block-end-width: var(--wa-border-width-m);
			background: var(--ads-table-header-fill);
			color: var(--ads-table-header-text);
			white-space: nowrap;
		}
	`;

	/** En-tête de colonne. */
	declare header: boolean;

	/** En-tête de ligne. */
	declare rowHeader: boolean;

	/** Alignement : début (`start`), milieu (`center`) ou fin de ligne (`end`), pour des nombres. */
	declare align: AdsTableCellAlign;

	constructor() {
		super();
		this.header = false;
		this.rowHeader = false;
		this.align = "start";
	}

	protected override willUpdate(): void {
		if (this.header) this.role = "columnheader";
		else this.role = this.rowHeader ? "rowheader" : "cell";
	}

	override render() {
		return html`<slot></slot>`;
	}
}

customElements.define("ads-table-cell", AdsTableCell);

declare global {
	interface HTMLElementTagNameMap {
		"ads-table-cell": AdsTableCell;
	}
}
