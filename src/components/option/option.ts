import WaOption from "@awesome.me/webawesome/dist/components/option/option.js";
import { css, type LitElement, type PropertyValues } from "lit";
import { rememberDefaults } from "../../default-options.js";

/** Ce que la liste utilise de `wa-option`, en partie privé dans ses types. */
interface OptionBehaviour extends LitElement {
	readonly defaultLabel: string;
	label: string;
	current: boolean;
}

const OptionBase = WaOption as unknown as new () => OptionBehaviour;

/**
 * Option d'un `ads-select`. Elle ne s'utilise pas hors d'une liste.
 *
 * @element ads-option
 *
 * @slot - Texte de l'option : c'est lui qui s'affiche dans le champ une fois l'option choisie.
 * @slot start - Icône ou texte court avant le texte.
 * @slot end - Icône ou texte court après le texte.
 */
export class AdsOption extends OptionBase {
	static properties = {
		value: { reflect: true },
		disabled: { type: Boolean, reflect: true },
	};

	/** @internal */
	static css = [
		WaOption.css,
		css`
			:host {
				box-sizing: border-box;
				min-block-size: var(--wa-form-control-height);
				border-radius: var(--ads-border-radius-option);
			}

			:host([hidden]) {
				display: none;
			}

			.label {
				min-inline-size: 0;
				overflow-wrap: anywhere;
			}

			:host(:state(disabled)) {
				color: var(--ads-disabled-content);
				opacity: 1;
			}

			:host(:state(disabled):state(current)) {
				background-color: var(--wa-color-neutral-fill-normal);
				color: var(--wa-color-neutral-on-normal);
			}

			/* Couleurs forcées : le fond de l'option active disparaîtrait */
			@media (forced-colors: active) {
				:host(:state(current)) {
					forced-color-adjust: none;
					background-color: Highlight;
					color: HighlightText;
				}

				:host(:state(disabled):not(:state(current))) {
					color: GrayText;
				}
			}
		`,
	];

	/** Valeur de la liste quand l'option est choisie. */
	declare value: string;

	/** Option désactivée : visible et lue, mais pas disponible. */
	declare disabled: boolean;

	/**
	 * Option choisie. L'attribut la choisit au départ ; ensuite, passer par `value` de la liste.
	 *
	 * @attr
	 */
	declare selected: boolean;

	constructor() {
		super();
		rememberDefaults(this);
	}

	// Une option désactivée n'est plus un choix possible : la liste revoit le sien
	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		const list = this.closest("ads-select");
		if (changedProperties.get("disabled") !== undefined && list?.matches(":defined")) list.handleDefaultSlotChange();
	}

	/**
	 * Web Awesome y compterait aussi les slots `start` et `end`.
	 *
	 * @internal
	 */
	override get defaultLabel(): string {
		return Array.from(this.childNodes)
			.filter((node) => (node instanceof Element ? !node.slot : node instanceof Text))
			.map((node) => node.textContent)
			.join("")
			.replace(/\s+/g, " ")
			.trim();
	}

	/**
	 * Web Awesome ne cherche sa liste que parmi les siennes.
	 *
	 * @internal
	 */
	override closest<Tag extends keyof HTMLElementTagNameMap>(selector: Tag): HTMLElementTagNameMap[Tag] | null;
	override closest(selectors: string): Element | null;
	override closest(selectors: string): Element | null {
		return super.closest(selectors.replace("wa-select", "ads-select"));
	}
}

customElements.define("ads-option", AdsOption);

declare global {
	interface HTMLElementTagNameMap {
		"ads-option": AdsOption;
	}
}
