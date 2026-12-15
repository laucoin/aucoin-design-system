import WaNumberInput from "@awesome.me/webawesome/dist/components/number-input/number-input.js";
import { css, type PropertyValues } from "lit";

import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { fieldBoxStyles, formFieldStyles } from "../../form-field-styles.js";
import { nearestSteps, withoutRoundingError } from "../../nearest-steps.js";
import { rememberDefaults } from "../../default-options.js";

/** Ce que le composant utilise de `wa-number-input`, en partie privé dans ses types. */
interface NumberInputBehaviour extends FormFieldElement {
	input: HTMLInputElement | null;
	value: string | null;
	_value: string | null;
	defaultValue: string | null;
	inputmode: string | undefined;
	handleInput(): void;
	formResetCallback(): void;
	handleStepperPointerUp(): void;
	stepUp(): void;
	stepDown(): void;
}

const NumberInputBase = formField(WaNumberInput) as unknown as new () => NumberInputBehaviour;

const maximumFractionDigits = 10;

/**
 * Champ pour une quantité, avec son libellé, son aide et son erreur : il se tape, ou s'ajuste avec les boutons et les
 * flèches haut et bas. Il s'envoie, se vérifie et se remet à zéro avec son formulaire, comme un
 * `<input type="number">` : voir `ads-input` pour les erreurs.
 *
 * Un nombre hors bornes est gardé et expliqué, jamais corrigé à la place de l'utilisateur. Un code postal, un numéro de
 * téléphone ou de carte n'est pas une quantité : préférer `ads-input` avec `inputmode="numeric"`.
 *
 * @element ads-number-input
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 * @slot start - Icône ou texte court avant le nombre.
 * @slot end - Icône ou texte court après le nombre, une unité par exemple.
 *
 * @fires input - La valeur change, à chaque frappe ou à chaque pas.
 * @fires change - La valeur a changé : un pas, ou le champ quitté après une frappe.
 * @fires focus - Le champ prend le focus.
 * @fires blur - Le champ perd le focus.
 * @fires invalid - La vérification du champ a échoué.
 *
 * @csspart input - Le champ natif.
 */
export class AdsNumberInput extends NumberInputBase {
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
		min: { type: Number, reflect: true },
		max: { type: Number, reflect: true },
		step: { reflect: true },
		placeholder: { reflect: true },
		withoutSteppers: { type: Boolean, attribute: "without-steppers", reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
	};

	/** @internal */
	static css = [
		WaNumberInput.css,
		formFieldStyles,
		fieldBoxStyles,
		css`
			input {
				color: var(--wa-form-control-value-color);
			}

			input::placeholder {
				color: var(--wa-form-control-placeholder-color);
			}
		`,
	];

	/**
	 * Valeur en cours, écrite avec un point : `1.5`. L'attribut donne la valeur de départ, reprise à la remise à zéro.
	 *
	 * @attr
	 */
	declare value: string | null;

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ : ce qui est attendu, les bornes. */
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

	/** Plus petite valeur acceptée. Négative, elle donne au téléphone un clavier avec le signe moins. */
	declare min: number | undefined;

	/** Plus grande valeur acceptée. */
	declare max: number | undefined;

	/** Écart entre deux valeurs acceptées, compté depuis `min`. `any` accepte toutes les décimales. */
	declare step: number | "any";

	/** Exemple affiché dans le champ vide. Il ne remplace ni le libellé ni l'aide. */
	declare placeholder: string;

	/** Retire les boutons « Augmenter » et « Diminuer » ; les flèches du clavier restent. */
	declare withoutSteppers: boolean;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	constructor() {
		super();
		this.withoutLabel = false;
		rememberDefaults(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.shadowRoot?.addEventListener("click", this.handleStepperClick);
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		super.willUpdate(changedProperties);
		this.inputmode = this.keyboard;
	}

	// Les claviers « numeric » et « decimal » d'un iPhone n'ont pas de signe moins
	private get keyboard(): string | undefined {
		const min = this.min ?? 0;
		if (min < 0) return undefined;
		return Number.isInteger(Number(this.step)) && Number.isInteger(min) ? "numeric" : "decimal";
	}

	/**
	 * Une saisie qui n'est pas un nombre, « - » par exemple, vaut toujours une valeur vide : elle est à revérifier.
	 *
	 * @internal
	 */
	override handleInput(): void {
		super.handleInput();
		this.requestUpdate();
	}

	/**
	 * Web Awesome n'écoute que le pointeur : un clic d'une technologie d'assistance ne ferait rien.
	 *
	 * @internal
	 */
	override handleStepperPointerUp(): void {
		return undefined;
	}

	/**
	 * Une saisie qui n'est pas un nombre resterait dans le champ natif, qui la lit déjà comme vide.
	 *
	 * @internal
	 */
	override formResetCallback(): void {
		super.formResetCallback();
		this._value = null;
		if (this.input) this.input.value = this.defaultValue ?? "";
	}

	/** Augmente la valeur d'un pas. */
	override stepUp(): void {
		if (this.step === "any") this.add(1);
		else super.stepUp();
	}

	/** Diminue la valeur d'un pas. */
	override stepDown(): void {
		if (this.step === "any") this.add(-1);
		else super.stepDown();
	}

	// Le navigateur refuse d'ajuster un champ sans pas
	private add(amount: number): void {
		const total = Number(this.value ?? 0) + amount;
		const bounded = Math.min(Math.max(total, this.min ?? -Infinity), this.max ?? Infinity);
		this.value = String(withoutRoundingError(bounded));
	}

	private readonly handleStepperClick = (event: Event): void => {
		const stepper = (event.target as Element).closest(".stepper");
		if (!stepper) return;
		const { value } = this;
		if (stepper.matches(".stepper-increment")) this.stepUp();
		else this.stepDown();
		// Au doigt, le focus ouvrirait le clavier à chaque pas
		if ((event as PointerEvent).pointerType !== "touch") this.focus();
		if (this.value === value) return;
		this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
		this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
	};

	/** @internal */
	override validationTerm(flags: ValidityStateFlags): string | undefined {
		const { localize } = this;
		if (flags.badInput) return localize.adsTerm("invalidNumber");
		if (flags.rangeUnderflow) return localize.adsTerm("numberTooLow", this.formatNumber(this.min ?? 0));
		if (flags.rangeOverflow) return localize.adsTerm("numberTooHigh", this.formatNumber(this.max ?? 0));
		if (flags.stepMismatch) return localize.adsTerm("numberStep", this.nearestValues());
		return super.validationTerm(flags);
	}

	private nearestValues(): string[] {
		const range = { min: this.min, max: this.max, step: Number(this.step) };
		return nearestSteps(Number(this.value), range).map((value) => this.formatNumber(value));
	}

	private formatNumber(value: number): string {
		return this.localize.number(value, { maximumFractionDigits });
	}
}

customElements.define("ads-number-input", AdsNumberInput);

declare global {
	interface HTMLElementTagNameMap {
		"ads-number-input": AdsNumberInput;
	}
}
