import WaRadio from "@awesome.me/webawesome/dist/components/radio/radio.js";
import { css, type LitElement, type PropertyValues } from "lit";
import { rememberDefaults } from "../../default-options.js";

/** Présentation d'une option : un bouton radio, ou un bouton accolé aux autres. */
export type AdsRadioAppearance = "default" | "button";

/** Ce que le composant et son groupe utilisent de `wa-radio`, en partie privé dans ses types. */
interface RadioBehaviour extends LitElement {
	checked: boolean;
	handleSizeChange(): void;
}

const RadioBase = WaRadio as unknown as new () => RadioBehaviour;

/**
 * Option d'un `ads-radio-group`, qui en retient une seule. Elle ne s'utilise pas hors d'un groupe.
 *
 * @element ads-radio
 *
 * @slot - Libellé de l'option.
 */
export class AdsRadio extends RadioBase {
	static properties = {
		value: { reflect: true },
		disabled: { type: Boolean },
		appearance: { reflect: true },
	};

	/** @internal */
	static css = [
		WaRadio.css,
		css`
			:host {
				--wa-form-control-toggle-size: var(--ads-radio-size);

				min-inline-size: 0;
				font-family: var(--wa-font-family-body);
				line-height: var(--wa-line-height-normal);
			}

			/* Avec son libellé, la cible atteint la hauteur d'un contrôle ; le libellé reste aligné sur sa première ligne */
			:host(:not([appearance="button"])) {
				margin-block: 0;
				padding-block: calc((var(--wa-form-control-height) - 1lh) / 2);
			}

			:host([hidden]) {
				display: none;
			}

			/* Le rond se centre sur la première ligne d'un libellé qui en a plusieurs */
			.control {
				margin-block-start: calc((1lh - var(--wa-form-control-toggle-size)) / 2);
			}

			.label {
				min-inline-size: 0;
				overflow-wrap: anywhere;
			}

			:host([appearance="button"]) {
				background-color: var(--wa-form-control-background-color);
				border-radius: var(--wa-border-radius-s);
			}

			:host([appearance="button"]:state(checked)) {
				background-color: var(--wa-form-control-activated-color);
				color: var(--wa-color-brand-on-loud);
			}

			@media (hover: hover) {
				:host(:hover:not(:state(disabled))) {
					--wa-form-control-border-color: var(--wa-color-text-normal);
				}
			}

			:host(:state(disabled)) {
				--wa-form-control-activated-color: var(--ads-disabled-content);
				--wa-form-control-background-color: var(--ads-disabled-fill);
				--wa-form-control-border-color: var(--ads-disabled-content);

				opacity: 1;
			}

			:host([appearance="button"]:state(disabled):not(:state(checked))) {
				background-color: var(--ads-disabled-fill);
				color: var(--ads-disabled-content);
			}

			:host([appearance="button"]:state(disabled):state(checked)) {
				color: var(--wa-color-surface-default);
			}

			/* Couleurs forcées : le fond d'un bouton choisi disparaîtrait */
			@media (forced-colors: active) {
				:host([appearance="button"]:state(checked)) {
					forced-color-adjust: none;
					border-color: Highlight;
					background-color: Highlight;
					color: HighlightText;
				}

				:host(:state(disabled)),
				:host([appearance="button"]:state(disabled):not(:state(checked))),
				:host([appearance="button"]:state(disabled):state(checked)) {
					--wa-form-control-activated-color: GrayText;
					--wa-form-control-border-color: GrayText;

					border-color: GrayText;
					background-color: Canvas;
					color: GrayText;
				}

				:host([appearance="button"]:state(disabled):state(checked)) {
					background-color: GrayText;
					color: Canvas;
				}
			}
		`,
	];

	/** Valeur du groupe quand l'option est choisie. */
	declare value: string;

	/** Option désactivée : visible, mais pas disponible. Dire pourquoi dans l'aide du groupe. */
	declare disabled: boolean;

	/** Présentation : `button` pour quelques options courtes, la même pour toutes celles du groupe. */
	declare appearance: AdsRadioAppearance;

	constructor() {
		super();
		rememberDefaults(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.updateGroup();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		if (changedProperties.has("disabled") || changedProperties.has("value")) this.updateGroup();
	}

	// L'option atteinte avec Tab, la valeur envoyée et la validation dépendent de toutes les options. Un groupe écrit dans
	// la page n'est pas encore défini quand ses options le sont : il les lira lui-même.
	private updateGroup(): void {
		const group = this.closest("ads-radio-group");
		if (group?.matches(":defined")) void group.syncRadioElements();
	}

	/**
	 * Le groupe désactive déjà ses options avec lui : Web Awesome effacerait ce que l'application a désactivé.
	 *
	 * @internal
	 */
	formDisabledCallback(): void {
		return undefined;
	}

	/**
	 * Web Awesome y déconseille les noms longs des tailles, qu'il accepte.
	 *
	 * @internal
	 */
	override handleSizeChange(): void {
		return undefined;
	}
}

customElements.define("ads-radio", AdsRadio);

declare global {
	interface HTMLElementTagNameMap {
		"ads-radio": AdsRadio;
	}
}
