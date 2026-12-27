import WaCheckbox from "@awesome.me/webawesome/dist/components/checkbox/checkbox.js";
import { css } from "lit";

import type { AdsFieldSize } from "../../form-field.js";
import { fieldBoxStyles, formFieldStyles } from "../../form-field-styles.js";
import { toggleField } from "../../toggle-field.js";
import { toggleFieldStyles } from "../../toggle-field-styles.js";
import { rememberDefaults } from "../../default-options.js";

const CheckboxBase = toggleField(WaCheckbox);

/**
 * Case à cocher avec son libellé : accepter une condition, retenir une option. Elle s'envoie, se vérifie et se remet à
 * zéro avec son formulaire, comme un `<input type="checkbox">` : voir `ads-input` pour les erreurs.
 *
 * Un réglage qui prend effet aussitôt se présente avec `ads-switch` ; plusieurs cases liées, avec `ads-checkbox-group`.
 * Écrire le libellé à l'affirmative : « Recevoir la lettre », pas « Ne pas recevoir ».
 *
 * @element ads-checkbox
 *
 * @slot - Libellé. Un lien y reste utilisable : le suivre ne coche pas la case.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - La case est cochée ou décochée.
 * @fires change - La case est cochée ou décochée.
 * @fires focus - La case prend le focus.
 * @fires blur - La case perd le focus.
 * @fires invalid - La vérification de la case a échoué.
 */
export class AdsCheckbox extends CheckboxBase {
	static properties = {
		indeterminate: { type: Boolean, reflect: true },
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
		WaCheckbox.css,
		formFieldStyles,
		fieldBoxStyles,
		toggleFieldStyles,
		css`
			[part~="control"] {
				border-radius: var(--ads-border-radius-checkbox);
			}
		`,
	];

	/**
	 * Case cochée. L'attribut donne l'état de départ, repris à la remise à zéro.
	 *
	 * @attr
	 */
	declare checked: boolean;

	/** État mixte, ni coché ni décoché : une partie seulement de ce que la case représente. Un clic y met fin. */
	declare indeterminate: boolean;

	/** Nom de la valeur dans le formulaire envoyé. */
	declare name: string | null;

	/**
	 * Valeur envoyée quand la case est cochée.
	 *
	 * @attr
	 */
	declare value: string;

	/** Case à cocher obligatoirement pour envoyer le formulaire. */
	declare required: boolean;

	/** Case désactivée : ni modifiable, ni envoyée. */
	declare disabled: boolean;

	/** Aide sous la case. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Taille du libellé. La case garde la sienne. */
	declare size: AdsFieldSize;

	/** Langue des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	constructor() {
		super();
		rememberDefaults(this);
	}

	/** @internal */
	override parentGroup(): { disabled: boolean } | null {
		return this.closest("ads-checkbox-group");
	}

	/** @internal */
	override validationTerm(flags: ValidityStateFlags): string | undefined {
		return flags.valueMissing ? this.localize.adsTerm("checkboxRequired") : super.validationTerm(flags);
	}
}

customElements.define("ads-checkbox", AdsCheckbox);

declare global {
	interface HTMLElementTagNameMap {
		"ads-checkbox": AdsCheckbox;
	}
}
