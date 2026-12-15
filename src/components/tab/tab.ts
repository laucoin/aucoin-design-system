import { css, html, LitElement, type PropertyValues } from "lit";

/**
 * Onglet d'un `ads-tab-group` : il montre le panneau du même nom. Il ne s'utilise pas hors d'un groupe.
 *
 * Une icône se place dans son contenu, avant le texte. Pour aller vers une autre page, utiliser `ads-navbar`.
 *
 * @element ads-tab
 *
 * @slot - Nom de l'onglet.
 */
export class AdsTab extends LitElement {
	static override properties = {
		panel: { reflect: true },
		disabled: { type: Boolean, reflect: true },
		hidden: { type: Boolean, reflect: true },
	};

	/** @internal */
	static override styles = css`
		:host {
			display: inline-flex;
			flex: none;
			align-items: center;
			gap: var(--wa-space-2xs);
			box-sizing: border-box;
			max-inline-size: 100%;
			min-block-size: var(--wa-form-control-height);
			padding: var(--wa-space-xs) var(--wa-space-m);
			border: 0 solid var(--wa-color-surface-border);
			color: var(--wa-color-text-normal);
			cursor: pointer;
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-m);
			font-weight: var(--wa-font-weight-bold);
			line-height: var(--wa-line-height-normal);
			overflow-wrap: anywhere;
			user-select: none;
			-webkit-user-select: none;
		}

		:host([hidden]) {
			display: none;
		}

		@media (hover: hover) {
			:host(:hover) {
				background-color: var(--wa-color-neutral-fill-quiet);
			}
		}

		:host(:active) {
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-m);
			text-underline-offset: var(--wa-space-2xs);
		}

		:host([aria-selected="true"]) {
			border-color: var(--wa-color-brand-fill-loud);
			color: var(--wa-color-brand-on-quiet);
		}

		:host([disabled]) {
			background-color: transparent;
			text-decoration-line: none;
			color: var(--ads-disabled-content);
			cursor: not-allowed;
		}

		/* À l'intérieur : la barre qui défile couperait un contour extérieur */
		:host(:focus-visible) {
			border-radius: var(--wa-border-radius-s);
			outline: var(--wa-focus-ring);
			outline-offset: calc(-1 * var(--wa-focus-ring-width));
		}

		/* Couleurs forcées : seul l'onglet actif garde son trait */
		@media (forced-colors: active) {
			:host {
				border-color: Canvas;
			}

			:host([aria-selected="true"]) {
				border-color: Highlight;
			}

			:host([disabled]) {
				color: GrayText;
			}
		}
	`;

	/** Nom du panneau montré, celui de son attribut `name`. */
	declare panel: string;

	/** Onglet désactivé : visible, mais pas disponible. */
	declare disabled: boolean;

	/** Onglet masqué, comme s'il n'était pas dans la page. */
	declare hidden: boolean;

	constructor() {
		super();
		this.hidden = false;
		this.panel = "";
		this.disabled = false;
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.role = "tab";
		this.slot ||= "nav";
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		this.ariaDisabled = this.disabled ? "true" : null;
		const group = this.closest("ads-tab-group");
		if (group?.matches(":defined")) group.requestUpdate();
	}

	override render() {
		return html`<slot></slot>`;
	}
}

customElements.define("ads-tab", AdsTab);

declare global {
	interface HTMLElementTagNameMap {
		"ads-tab": AdsTab;
	}
}
