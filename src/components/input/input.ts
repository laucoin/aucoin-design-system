import WaInput from "@awesome.me/webawesome/dist/components/input/input.js";
import type { PropertyValues } from "lit";

import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { fieldBoxStyles, formFieldStyles } from "../../form-field-styles.js";
import { applyMask, completeMask, maskedCaret, maskExample, maskPattern } from "../../input-mask.js";
import { rememberDefaults } from "../../default-options.js";

/** Genre de la valeur : clavier d'un téléphone, remplissage automatique et validation du navigateur. */
export type AdsInputType = "text" | "email" | "password" | "search" | "tel" | "url";

/** Ce que le composant utilise de `wa-input`, en partie privé dans ses types. */
interface InputBehaviour extends FormFieldElement {
	input: HTMLInputElement | null;
	value: string | null;
	defaultValue: string | null;
	valueHasChanged: boolean;
	passwordVisible: boolean;
	handleInput(event: InputEvent): void;
	setValue(value: string | null, state: string | null): void;
}

const InputBase = formField(WaInput) as unknown as new () => InputBehaviour;

/**
 * Champ pour une valeur courte, avec son libellé, son aide et son erreur. Il s'envoie, se vérifie et se remet à zéro avec
 * son formulaire, comme un `<input>`.
 *
 * Une valeur invalide s'explique sous le champ une fois qu'il a été modifié puis quitté, ou quand le formulaire est
 * envoyé. `error` affiche l'erreur de l'application, refus du serveur par exemple : elle passe avant, n'empêche pas
 * l'envoi, et reste jusqu'à ce que l'application la retire.
 *
 * Entrée envoie le formulaire par son bouton d'envoi : il en faut un.
 *
 * Un format demandé, par `mask` ou `pattern`, se décrit dans `hint` : l'utilisateur le lit avant de se tromper. Expliquer
 * l'astérisque des champs obligatoires une fois par formulaire.
 *
 * `checkValidity()`, `reportValidity()` et `setCustomValidity()` s'utilisent comme sur un `<input>`. Seul le petit champ
 * fait zoomer la page sur iPhone à la prise de focus : son texte est sous 16 pixels.
 *
 * @element ads-input
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 * @slot start - Icône ou texte court au début du champ.
 * @slot end - Icône ou texte court à la fin du champ, une unité par exemple.
 *
 * @fires input - La valeur change, à chaque frappe.
 * @fires change - La valeur a changé, une fois le champ quitté.
 * @fires focus - Le champ prend le focus.
 * @fires blur - Le champ perd le focus.
 * @fires invalid - La vérification du champ a échoué.
 *
 * @csspart input - Le champ natif.
 */
export class AdsInput extends InputBase {
	static properties = {
		label: { reflect: true },
		hint: { reflect: true },
		error: { reflect: true },
		name: { reflect: true },
		required: { type: Boolean, reflect: true },
		disabled: { type: Boolean },
		readonly: { type: Boolean, reflect: true },
		size: { reflect: true },
		lang: { reflect: true },
		type: { reflect: true },
		placeholder: { reflect: true },
		withClear: { type: Boolean, attribute: "with-clear", reflect: true },
		passwordToggle: { type: Boolean, attribute: "password-toggle", reflect: true },
		mask: { reflect: true },
		minlength: { type: Number, reflect: true },
		maxlength: { type: Number, reflect: true },
		pattern: { reflect: true },
		autocomplete: { reflect: true },
		inputmode: { reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
	};

	/** @internal */
	static css = [WaInput.css, formFieldStyles, fieldBoxStyles];

	/**
	 * Valeur en cours. L'attribut donne la valeur de départ, reprise à la remise à zéro.
	 *
	 * @attr
	 */
	declare value: string | null;

	/**
	 * Le champ prend le focus à l'affichage de la page.
	 *
	 * @attr
	 */
	declare autofocus: boolean;

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ : ce qui est attendu, dans quel format. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom de la valeur dans le formulaire envoyé. */
	declare name: string | null;

	/** Valeur obligatoire. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Valeur non modifiable, mais copiable et envoyée. */
	declare readonly: boolean;

	/** Taille du champ. */
	declare size: AdsFieldSize;

	/** Langue des libellés internes et des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Genre de la valeur. */
	declare type: AdsInputType;

	/** Exemple affiché dans le champ vide. Il ne remplace ni le libellé ni l'aide. */
	declare placeholder: string;

	/** Affiche un bouton pour effacer la valeur. */
	declare withClear: boolean;

	/** Affiche un bouton pour lire le mot de passe, avec `type="password"`. */
	declare passwordToggle: boolean;

	/**
	 * Met la saisie en forme : `9` un chiffre, `a` une lettre, `*` une lettre ou un chiffre ; tout autre caractère est un
	 * séparateur, ajouté seul et envoyé avec la valeur, et ne peut pas être `9`, `a` ou `*`. Un préfixe se tape en entier
	 * ou pas du tout. Une valeur incomplète est invalide. Exemple : `99 99 99 99 99`.
	 */
	declare mask: string;

	/** Nombre minimal de caractères. */
	declare minlength: number | undefined;

	/** Nombre maximal de caractères : la saisie s'y arrête. */
	declare maxlength: number | undefined;

	/** Expression régulière que toute la valeur doit respecter. */
	declare pattern: string | undefined;

	/** Donnée attendue, pour le remplissage automatique : `email`, `given-name`… */
	declare autocomplete: string | undefined;

	/** Clavier à l'écran d'un téléphone : `numeric`, `decimal`… Par défaut, celui de `type`. */
	declare inputmode: string | undefined;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	private isComposing = false;

	/** Dernière valeur saisie : déjà en forme, parfois sans le séparateur final que l'utilisateur vient d'effacer. */
	private typedValue: string | undefined;

	constructor() {
		super();
		this.mask = "";
		this.withoutLabel = false;
		this.addEventListener("compositionend", this.handleCompositionEnd);
		rememberDefaults(this);
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		if (this.mask && !this.isComposing) this.formatValue();
		this.updateNativePattern();
		super.willUpdate(changedProperties);
		// Sans son bouton, un mot de passe affiché ne pourrait plus être masqué
		if (!this.passwordToggle || this.disabled) this.passwordVisible = false;
	}

	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		this.updateNativePattern();
		super.firstUpdated(changedProperties);
	}

	// La valeur de départ reste une valeur de départ : l'application peut encore la changer par l'attribut
	private formatValue(): void {
		if (this.valueHasChanged && this.value === this.typedValue) return;
		if (this.valueHasChanged) this.value = completeMask(this.value ?? "", this.mask);
		else if (this.defaultValue) this.defaultValue = completeMask(this.defaultValue, this.mask);
	}

	private updateNativePattern(): void {
		if (this.pattern !== undefined) return;
		if (this.mask) this.input?.setAttribute("pattern", maskPattern(this.mask));
		else this.input?.removeAttribute("pattern");
	}

	/**
	 * Le navigateur garderait la valeur dans son historique, même celle d'un mot de passe.
	 *
	 * @internal
	 */
	override setValue(value: string | null, state: string | null): void {
		super.setValue(value, this.type === "password" ? null : state);
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		// Web Awesome retire « Effacer » du parcours au clavier
		this.shadowRoot?.querySelector('[part="clear-button"]')?.removeAttribute("tabindex");
	}

	/** @internal */
	override handleInput(event: InputEvent): void {
		// Un accent en cours de composition n'est pas encore un caractère
		this.isComposing = event.isComposing;
		if (!this.isComposing) this.applyMaskToInput(event.inputType);
		super.handleInput(event);
	}

	private readonly handleCompositionEnd = (): void => {
		const { value } = this;
		this.isComposing = false;
		this.applyMaskToInput("insertText");
		if (this.value !== value) this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
	};

	private applyMaskToInput(inputType: string): void {
		const { input, mask } = this;
		if (!input || !mask) return;
		const { value } = input;
		const caret = maskedCaret(value, input.selectionStart ?? value.length, mask);
		const isDeletion = inputType.startsWith("delete");
		input.value = isDeletion ? applyMask(value, mask) : completeMask(value, mask);
		// Suppr sur un séparateur ne l'efface pas : le curseur passe de l'autre côté au lieu de rester bloqué
		const isStuck = inputType === "deleteContentForward" && input.value === this.value;
		const position = isStuck ? caret + 1 : caret;
		this.value = input.value;
		this.typedValue = input.value;
		// Un champ « email » n'a pas de curseur réglable
		if (input.selectionStart !== null) input.setSelectionRange(position, position);
	}

	/** @internal */
	override validationTerm(flags: ValidityStateFlags): string | undefined {
		const { localize } = this;
		if (flags.typeMismatch) return localize.adsTerm(this.type === "url" ? "invalidUrl" : "invalidEmail");
		if (flags.patternMismatch && this.mask && !this.pattern) {
			return localize.adsTerm("incompleteMask", maskExample(this.mask));
		}
		if (flags.patternMismatch) return localize.adsTerm("patternMismatch");
		if (flags.tooShort) return localize.adsTerm("tooShort", this.minlength ?? 0);
		if (flags.tooLong) return localize.adsTerm("tooLong", this.maxlength ?? 0);
		return super.validationTerm(flags);
	}
}

customElements.define("ads-input", AdsInput);

declare global {
	interface HTMLElementTagNameMap {
		"ads-input": AdsInput;
	}
}
