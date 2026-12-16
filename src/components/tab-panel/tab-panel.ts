import { css, html, LitElement, type PropertyValues } from "lit";

/**
 * Contenu montré par l'`ads-tab` du même nom. Il ne s'utilise pas hors d'un `ads-tab-group`.
 *
 * @element ads-tab-panel
 *
 * @slot - Contenu du panneau.
 */
export class AdsTabPanel extends LitElement {
	static override properties = {
		name: { reflect: true },
	};

	/** @internal */
	static override styles = css`
		:host {
			display: block;
			min-inline-size: 0;
			padding: var(--wa-space-m) 0;
		}

		:host([hidden]) {
			display: none;
		}

		:host(:focus-visible) {
			border-radius: var(--wa-border-radius-s);
			outline: var(--wa-focus-ring);
			outline-offset: var(--wa-focus-ring-offset);
		}
	`;

	/** Nom du panneau, repris par l'attribut `panel` de son onglet. */
	declare name: string;

	constructor() {
		super();
		this.name = "";
	}

	// Atteint avec Tab même sans lien ni champ : le contenu se lit et défile au clavier
	override connectedCallback(): void {
		super.connectedCallback();
		this.role = "tabpanel";
		this.tabIndex = 0;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		const group = this.closest("ads-tab-group");
		if (group?.matches(":defined")) group.requestUpdate();
	}

	override render() {
		return html`<slot></slot>`;
	}
}

customElements.define("ads-tab-panel", AdsTabPanel);

declare global {
	interface HTMLElementTagNameMap {
		"ads-tab-panel": AdsTabPanel;
	}
}
