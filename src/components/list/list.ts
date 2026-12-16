import { css, html, LitElement, nothing } from "lit";

import "../list-item/list-item.js";

/** Apparence : cadre, fond doux ou aucun des deux. */
export type AdsListAppearance = "outlined" | "soft" | "text";

/**
 * Liste d'éléments semblables, à parcourir : des chantiers, des devis. Elle reste lisible sur un téléphone, là où un
 * `ads-table` défile.
 *
 * Vide, en chargement ou en échec, l'application affiche autre chose à sa place :
 *
 * ```html
 * <!-- Vide -->
 * <p>Aucun chantier pour l'instant.</p>
 *
 * <!-- En chargement -->
 * <p role="status">Chargement des chantiers…</p>
 * <div aria-busy="true">
 * 	<ads-skeleton></ads-skeleton>
 * 	<ads-skeleton></ads-skeleton>
 * </div>
 *
 * <!-- En échec -->
 * <ads-callout variant="danger">
 * 	Les chantiers ne se chargent pas. <ads-button>Réessayer</ads-button>
 * </ads-callout>
 * ```
 *
 * @element ads-list
 *
 * @slot - Éléments, en `ads-list-item`.
 */
export class AdsList extends LitElement {
	static override properties = {
		label: { reflect: true },
		appearance: { reflect: true },
	};

	static override styles = css`
		:host {
			display: block;
			min-inline-size: 0;
		}

		:host([hidden]) {
			display: none;
		}

		.list {
			overflow: clip;
			border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
			border-radius: var(--wa-panel-border-radius);
			background: var(--wa-color-surface-default);
		}

		:host([appearance="soft"]) .list {
			border-color: transparent;
			background: var(--wa-color-neutral-fill-quiet);
		}

		:host([appearance="text"]) .list {
			border: none;
			border-radius: 0;
			background: none;
		}
	`;

	/** Nom de la liste, lu par un lecteur d'écran. Un titre visible au-dessus ne le remplace pas. */
	declare label: string;

	/** Apparence : cadre (`outlined`), fond doux (`soft`) ou ni cadre ni fond (`text`). */
	declare appearance: AdsListAppearance;

	constructor() {
		super();
		this.label = "";
		this.appearance = "outlined";
	}

	override render() {
		return html`<div class="list" role="list" aria-label=${this.label || nothing}><slot></slot></div>`;
	}
}

customElements.define("ads-list", AdsList);

declare global {
	interface HTMLElementTagNameMap {
		"ads-list": AdsList;
	}
}
