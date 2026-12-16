import WaDivider from "@awesome.me/webawesome/dist/components/divider/divider.js";
import { css, type LitElement, type PropertyValues } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { followText } from "../../slots.js";

/** Sens du trait. */
export type AdsDividerOrientation = "horizontal" | "vertical";

/** Ce que le composant utilise de `wa-divider`. */
interface DividerBehaviour extends LitElement {
	internals: ElementInternals;
}

const DividerBase = WaDivider as unknown as new () => DividerBehaviour;

/**
 * Trait entre deux blocs ou, à la verticale, entre deux éléments d'une ligne. Un lecteur d'écran annonce une séparation.
 *
 * @element ads-divider
 *
 * @slot - Texte court au milieu du trait, lu avec la séparation. Sans texte, le trait est continu.
 */
export class AdsDivider extends DividerBase {
	static properties = {
		orientation: { reflect: true },
	};

	/** @internal */
	static css = [
		WaDivider.css,
		css`
			:host([orientation="vertical"]) {
				align-self: stretch;
				height: auto;
			}

			@media (forced-colors: active) {
				:host {
					--color: CanvasText;
				}
			}

			:host([with-label]) .label {
				min-width: 0;
				overflow-wrap: anywhere;
			}
		`,
	];

	/** Trait horizontal, entre deux blocs, ou vertical, dans une ligne en `display: flex`. */
	declare orientation: AdsDividerOrientation;

	constructor() {
		super();
		followText(this);
		rememberDefaults(this);
	}

	// Web Awesome ne lit le texte qu'à son arrivée, pas quand il change
	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		this.internals.ariaLabel = this.textContent.trim() || null;
	}
}

customElements.define("ads-divider", AdsDivider);

declare global {
	interface HTMLElementTagNameMap {
		"ads-divider": AdsDivider;
	}
}
