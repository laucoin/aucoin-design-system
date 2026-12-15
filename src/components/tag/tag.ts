import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/tag/tag.js";
import type WaTag from "@awesome.me/webawesome/dist/components/tag/tag.js";
import { css, html, LitElement, nothing } from "lit";

import { AdsLocalizeController } from "../../i18n.js";

/** Sens de l'étiquette. */
export type AdsTagVariant = "neutral" | "brand" | "success" | "warning" | "danger";

/** Apparence : fond plein, fond doux ou contour. */
export type AdsTagAppearance = "solid" | "soft" | "outlined";

/** Taille de l'étiquette. */
export type AdsTagSize = "small" | "medium" | "large";

const webAwesomeAppearances: Record<string, WaTag["appearance"]> = { solid: "accent", outlined: "outlined" };
const webAwesomeSizes: Record<string, WaTag["size"]> = { small: "s", large: "l" };

function stopEvent(event: Event): void {
	event.stopPropagation();
}

/**
 * Étiquette qui range un élément dans une catégorie ou rappelle un choix. Avec `removable`, sa croix demande à
 * l'application de la retirer : l'étiquette ne disparaît jamais seule, et l'application choisit où va alors le focus. Pour un état ou un nombre, prenez `ads-badge`.
 *
 * @element ads-tag
 *
 * @slot - Texte de l'étiquette.
 *
 * @fires {undefined} ads-remove - L'utilisateur demande à retirer l'étiquette.
 */
export class AdsTag extends LitElement {
	static override properties = {
		variant: { reflect: true },
		appearance: { reflect: true },
		size: { reflect: true },
		removable: { type: Boolean, reflect: true },
		removeLabel: { attribute: "remove-label", reflect: true },
		lang: { reflect: true },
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

		/* Un texte long passe à la ligne au lieu de déborder (WCAG 1.4.10) */
		wa-tag {
			min-width: 0;
			height: auto;
			min-height: calc(var(--wa-form-control-height) * 0.8);
			border-radius: var(--wa-border-radius-s);
			line-height: var(--wa-line-height-condensed);
			white-space: normal;
			overflow-wrap: anywhere;
		}

		/* Web Awesome descend sous la plus petite taille de la charte */
		wa-tag::part(content) {
			padding-block: var(--wa-space-2xs);
			font-size: max(var(--wa-font-size-xs), var(--wa-font-size-smaller));
		}

		wa-button {
			flex: none;
		}

		wa-button::part(button) {
			width: var(--wa-space-l);
			height: var(--wa-space-l);
			padding: 0;
			background-color: transparent;
			color: currentColor;
		}

		@media (hover: hover) {
			wa-button:hover::part(button) {
				color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
			}
		}

		wa-button:active::part(button) {
			color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
		}

		/* L'anneau du thème se confond avec un fond plein (WCAG 1.4.11) */
		wa-tag[appearance="accent"] wa-button::part(button) {
			outline-color: currentColor;
		}
	`;

	/** Sens de l'étiquette. */
	declare variant: AdsTagVariant;

	/** Apparence : fond plein (`solid`), fond doux (`soft`) ou contour (`outlined`). */
	declare appearance: AdsTagAppearance;

	/** Taille de l'étiquette. */
	declare size: AdsTagSize;

	/** Ajoute une croix qui demande à retirer l'étiquette. */
	declare removable: boolean;

	/** Nom de la croix. Par défaut, « Retirer » suivi du texte de l'étiquette. */
	declare removeLabel: string | undefined;

	/** Langue du nom de la croix. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	// Le nom de la croix reprend le texte, que l'application peut changer sans prévenir
	private readonly textObserver = new MutationObserver(() => {
		this.requestUpdate();
	});

	constructor() {
		super();
		this.variant = "neutral";
		this.appearance = "soft";
		this.size = "medium";
		this.removable = false;
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.textObserver.observe(this, { characterData: true, childList: true, subtree: true });
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.textObserver.disconnect();
	}

	override render() {
		return html`<wa-tag
			variant=${this.variant}
			appearance=${webAwesomeAppearances[this.appearance] ?? "filled-outlined"}
			size=${webAwesomeSizes[this.size] ?? "m"}
			><slot></slot>${this.removable ? this.renderCross() : nothing}</wa-tag
		>`;
	}

	private renderCross() {
		const ownLabel = this.removeLabel ?? "";
		const label = ownLabel || `${this.localize.term("remove")} ${this.textContent.trim()}`;
		// Un nom donné par l'application est dans la langue de la page, même non traduite
		const pageLanguage = this.lang || document.documentElement.lang;
		const lang = (ownLabel && pageLanguage) || this.localize.lang();
		return html`<wa-button appearance="plain" lang=${lang} @click=${this.emitRemove}
			><wa-icon library="system" name="xmark" label=${label} @wa-load=${stopEvent} @wa-error=${stopEvent}></wa-icon
		></wa-button>`;
	}

	// La croix n'active pas ce qui contient l'étiquette, une ligne cliquable par exemple
	private readonly emitRemove = (event: Event): void => {
		event.stopPropagation();
		this.dispatchEvent(new CustomEvent("ads-remove"));
	};
}

customElements.define("ads-tag", AdsTag);

declare global {
	interface HTMLElementTagNameMap {
		"ads-tag": AdsTag;
	}
}
