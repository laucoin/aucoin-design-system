import { css, html, LitElement, nothing } from "lit";

import "../table-cell/table-cell.js";
import "../table-row/table-row.js";

/** Apparence : cadre, fond doux ou aucun des deux. */
export type AdsTableAppearance = "outlined" | "soft" | "text";

/**
 * Tableau de données comparées ligne à ligne et colonne à colonne. Trop large pour l'écran, il défile dans son cadre, à la
 * souris, au doigt ou aux flèches du clavier.
 *
 * Pour parcourir des éléments, surtout sur téléphone, prendre `ads-list`. Vide, en chargement ou en échec, l'application
 * affiche autre chose à sa place.
 *
 * @element ads-table
 *
 * @slot - Lignes, en `ads-table-row`.
 */
export class AdsTable extends LitElement {
	static override properties = {
		label: { reflect: true },
		appearance: { reflect: true },
		/** @internal */
		overflows: { state: true },
	};

	// Les cellules d'en-tête lisent les --ads-table-header-* : elles sont internes à ces trois composants
	static override styles = css`
		:host {
			display: block;
			min-width: 0;
			max-width: 100%;
		}

		:host([hidden]) {
			display: none;
		}

		.frame {
			--ads-table-header-fill: var(--wa-color-brand-fill-loud);
			--ads-table-header-text: var(--wa-color-brand-on-loud);

			/* Un texte caché dans une cellule reste dans le cadre, au lieu d'élargir la page */
			position: relative;
			overflow-x: auto;
			border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
			border-radius: var(--wa-panel-border-radius);
			background: var(--wa-color-surface-default);
			color: var(--wa-color-text-normal);
			font-size: var(--wa-font-size-s);
		}

		:host([appearance="soft"]) .frame {
			border-color: transparent;
			background: var(--wa-color-neutral-fill-quiet);
		}

		:host([appearance="text"]) .frame {
			--ads-table-header-fill: transparent;
			--ads-table-header-text: var(--wa-color-brand-on-quiet);

			border: none;
			border-radius: 0;
			background: none;
		}

		.frame:focus-visible {
			outline: var(--wa-focus-ring);
			outline-offset: var(--wa-focus-ring-offset);
		}

		.grid {
			display: table;
			width: 100%;
			border-collapse: collapse;
		}
	`;

	/** Nom du tableau, lu par un lecteur d'écran. */
	declare label: string;

	/** Apparence : cadre (`outlined`), fond doux (`soft`) ou ni cadre ni fond (`text`). */
	declare appearance: AdsTableAppearance;

	/** @internal */
	declare overflows: boolean;

	private readonly resizeObserver = new ResizeObserver(() => {
		this.measure();
	});

	constructor() {
		super();
		this.label = "";
		this.appearance = "outlined";
		this.overflows = false;
	}

	override connectedCallback(): void {
		super.connectedCallback();
		if (this.hasUpdated) this.observeSizes();
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.resizeObserver.disconnect();
	}

	protected override firstUpdated(): void {
		if (!this.label) console.warn("ads-table : le nom du tableau, label, est absent.", this);
		this.observeSizes();
	}

	override render() {
		return html`<div
			class="frame"
			role="table"
			aria-label=${this.label || nothing}
			tabindex=${this.overflows ? "0" : nothing}
		>
			<div class="grid"><slot></slot></div>
		</div>`;
	}

	/** Le cadre change avec la page, la grille avec le contenu des cellules. */
	private observeSizes(): void {
		for (const box of this.renderRoot.querySelectorAll(".frame, .grid")) this.resizeObserver.observe(box);
	}

	/** Le cadre ne prend le focus que s'il défile (WCAG 2.1.1). */
	private measure(): void {
		const frame = this.renderRoot.querySelector(".frame");
		if (frame) this.overflows = frame.scrollWidth > frame.clientWidth;
	}
}

customElements.define("ads-table", AdsTable);

declare global {
	interface HTMLElementTagNameMap {
		"ads-table": AdsTable;
	}
}
