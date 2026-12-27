import WaSwitch from "@awesome.me/webawesome/dist/components/switch/switch.js";
import { css } from "lit";

import type { AdsFieldSize } from "../../form-field.js";
import { fieldBoxStyles, formFieldStyles } from "../../form-field-styles.js";
import { toggleField } from "../../toggle-field.js";
import { toggleFieldStyles } from "../../toggle-field-styles.js";
import { rememberDefaults } from "../../default-options.js";

const SwitchBase = toggleField(WaSwitch);

/**
 * Interrupteur avec son libellé : un réglage qui prend effet aussitôt. Il s'envoie, se vérifie et se remet à zéro avec son
 * formulaire, comme un `<input type="checkbox">` : voir `ads-input` pour les erreurs.
 *
 * Un choix validé avec le formulaire se présente avec `ads-checkbox`. Le libellé nomme le réglage, sans changer avec son
 * état. Si l'enregistrement échoue, remettre `checked` à son ancienne valeur et l'expliquer avec `error`.
 *
 * @element ads-switch
 *
 * @slot - Libellé.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - Le réglage est activé ou coupé.
 * @fires change - Le réglage est activé ou coupé.
 * @fires focus - L'interrupteur prend le focus.
 * @fires blur - L'interrupteur perd le focus.
 * @fires invalid - La vérification de l'interrupteur a échoué.
 */
export class AdsSwitch extends SwitchBase {
	static properties = {
		name: { reflect: true },
		required: { type: Boolean, reflect: true },
		disabled: { type: Boolean },
		hint: { reflect: true },
		error: { reflect: true },
		size: { reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static css = [
		WaSwitch.css,
		formFieldStyles,
		fieldBoxStyles,
		toggleFieldStyles,
		css`
			:host {
				--wa-form-control-toggle-size: var(--ads-switch-height);
				--width: var(--ads-switch-width);
				--thumb-size: var(--ads-switch-thumb-size);
			}

			.label {
				line-height: inherit;
			}

			.switch {
				background-color: var(--ads-switch-off-color);
			}

			.switch .thumb,
			.checked .switch .thumb {
				background-color: var(--ads-switch-thumb-color);
			}

			/* Un contour rouge ne ressort pas sur le rail gris (WCAG 1.4.11) : en erreur, tout le rail est rouge */
			:host(:is(:state(user-invalid), [error]:not([error=""]))) [part~="base"] {
				--ads-switch-off-color: var(--wa-color-danger-fill-loud);
			}

			/* Désactivé et coupé, le rail se vide : il ne se confond pas avec un réglage activé puis désactivé */
			:disabled:not(:checked) + .switch {
				background-color: var(--wa-form-control-background-color);
			}

			:disabled:not(:checked) + .switch .thumb {
				background-color: var(--wa-form-control-border-color);
			}

			/* Couleurs forcées : les fonds disparaîtraient, et avec eux le rond et l'état */
			@media (forced-colors: active) {
				.switch .thumb {
					background-color: ButtonText;
				}

				.checked .switch {
					border-color: Highlight;
					background-color: Highlight;
				}

				.checked .switch .thumb,
				:checked:enabled + .switch:hover .thumb {
					background-color: HighlightText;
				}

				:disabled + .switch {
					border-color: GrayText;
				}

				.checked :disabled + .switch {
					background-color: GrayText;
				}

				:disabled:not(:checked) + .switch .thumb {
					background-color: GrayText;
				}
			}
		`,
	];

	/**
	 * Réglage activé. L'attribut donne l'état de départ, repris à la remise à zéro.
	 *
	 * @attr
	 */
	declare checked: boolean;

	/** Nom de la valeur dans le formulaire envoyé. */
	declare name: string | null;

	/**
	 * Valeur envoyée quand le réglage est activé.
	 *
	 * @attr
	 */
	declare value: string;

	/** Réglage à activer obligatoirement pour envoyer le formulaire. */
	declare required: boolean;

	/** Interrupteur désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Aide sous l'interrupteur : ce que le réglage change. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Taille du libellé. L'interrupteur garde la sienne. */
	declare size: AdsFieldSize;

	/** Langue des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	constructor() {
		super();
		rememberDefaults(this);
	}

	/** @internal */
	override validationTerm(flags: ValidityStateFlags): string | undefined {
		return flags.valueMissing ? this.localize.adsTerm("switchRequired") : super.validationTerm(flags);
	}
}

customElements.define("ads-switch", AdsSwitch);

declare global {
	interface HTMLElementTagNameMap {
		"ads-switch": AdsSwitch;
	}
}
