import WaOtpInput from "@awesome.me/webawesome/dist/components/otp-input/otp-input.js";
import { css, type PropertyValues } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { fieldBoxStyles, formFieldStyles } from "../../form-field-styles.js";
import { numberOr } from "../../number-or.js";
import type { FieldValidator } from "../../required-choice.js";

/** Caractères d'un code : des chiffres, ou des chiffres et des lettres. */
export type AdsOtpInputType = "numeric" | "alphanumeric";

/** Ce que le composant utilise de `wa-otp-input`, en partie privé dans ses types. */
interface OtpInputBehaviour extends FormFieldElement {
	readonly value: string;
	_value: string;
	readonly hasSelection: boolean;
	filterAndTransform(text: string): string;
	handleKeyDown(event: KeyboardEvent): void;
	handlePaste(event: ClipboardEvent): void;
	setCaretIndex(index: number): void;
	spliceValue(start: number): void;
	readonly _selectionAnchor: number;
	_activeIndex: number;
}

const defaultLength = 6;

const OtpInputBase = formField(WaOtpInput) as unknown as (new () => OtpInputBehaviour) & {
	validators: FieldValidator[];
};

/** Un code commencé doit être complet, même dans un champ facultatif. */
const completeCodeValidator: FieldValidator = {
	checkValidity(field) {
		const { value, length } = field as unknown as AdsOtpInput;
		const isValid = value === "" || value.length >= length;
		return { isValid, message: isValid ? "" : "incomplete", invalidKeys: isValid ? [] : ["tooShort"] };
	},
};

/**
 * Champ pour un code reçu par message, une case par caractère. La saisie avance seule, un code collé ou proposé par le
 * téléphone remplit toutes les cases. Un lecteur d'écran y trouve un seul champ, pas une suite de cases.
 *
 * Il s'envoie, se vérifie et se remet à zéro avec son formulaire : voir `ads-input` pour les erreurs. Un code refusé par le
 * serveur s'explique avec `error` : le code reste, et se corrige.
 *
 * `hint` dit où le code a été envoyé. Avec `autosubmit`, y annoncer aussi l'envoi automatique : le formulaire part sans
 * autre action.
 *
 * @element ads-otp-input
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - Le code change, à chaque frappe.
 * @fires change - Le code a changé, une fois le champ quitté.
 * @fires invalid - La vérification du champ a échoué.
 * @fires {{ value: string }} ads-complete - Le dernier caractère vient d'être saisi. Annulable : `autosubmit` n'envoie alors
 * pas le formulaire.
 */
export class AdsOtpInput extends OtpInputBase {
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
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
		length: { type: Number, reflect: true },
		type: { reflect: true },
		autosubmit: { type: Boolean, reflect: true },
	};

	/** @internal */
	static css = [
		WaOtpInput.css,
		formFieldStyles,
		fieldBoxStyles,
		css`
			.has-label {
				display: block;
				overflow-wrap: anywhere;
			}

			/* Les cases rétrécissent avant de défiler sur un petit écran */
			.segments {
				display: flex;
				/* La place de l'anneau de focus, à droite, élargirait la page quand les cases la remplissent */
				max-inline-size: calc(100% + var(--focus-ring-bleed));
			}

			.segment {
				flex: 0 1 var(--segment-size, var(--wa-form-control-height));
				inline-size: var(--segment-size, var(--wa-form-control-height));
				block-size: var(--segment-size, var(--wa-form-control-height));
				min-inline-size: var(--wa-space-l);
				color: var(--wa-form-control-value-color);
			}

			@media (prefers-reduced-motion: reduce) {
				.caret {
					animation: none;
				}
			}

			@media (forced-colors: active) {
				.segments:not(:focus-within) .segment,
				.segment:not(.segment--active, .segment--selected) {
					outline: none;
				}
			}
		`,
	];

	/** @internal */
	static override get validators(): FieldValidator[] {
		return [...super.validators, completeCodeValidator];
	}

	/**
	 * Code en cours, sans espace. L'attribut donne la valeur de départ, reprise à la remise à zéro.
	 *
	 * @attr
	 */
	declare value: string;

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ : où le code a été envoyé, par exemple. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom de la valeur dans le formulaire envoyé. */
	declare name: string | null;

	/** Valeur obligatoire. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Valeur non modifiable, mais envoyée. */
	declare readonly: boolean;

	/** Taille du champ. */
	declare size: AdsFieldSize;

	/** Langue des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	/** Nombre de caractères du code. */
	declare length: number;

	/** Caractères acceptés ; les autres sont ignorés. */
	declare type: AdsOtpInputType;

	/** Envoie le formulaire dès que le code est complet. */
	declare autosubmit: boolean;

	constructor() {
		super();
		this.addEventListener("wa-complete", this.relayComplete);
		this.withoutLabel = false;
		rememberDefaults(this);
	}

	// Un framework peut donner un texte : le code ne serait jamais complet
	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		this.length = Math.max(1, Math.round(numberOr(this.length, defaultLength)));
		super.willUpdate(changedProperties);
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		// Groupe du même nom que le champ : un lecteur d'écran dirait deux fois le libellé
		const segments = this.shadowRoot?.querySelector(".segments");
		segments?.removeAttribute("role");
		segments?.removeAttribute("aria-labelledby");
	}

	/**
	 * Un framework peut donner un nombre, ou rien.
	 *
	 * @internal
	 */
	override filterAndTransform(text: string | number | null | undefined): string {
		return super.filterAndTransform(String(text ?? ""));
	}

	/**
	 * Web Awesome recule d'une case de trop quand le dernier caractère s'efface : la frappe suivante en remplacerait un bon.
	 *
	 * @internal
	 */
	override handleKeyDown(event: KeyboardEvent): void {
		const last = this.value.length - 1;
		const isAtEnd = this._activeIndex >= last && !this.hasSelection;
		if (event.key !== "Backspace" || event.isComposing || this.readonly || !isAtEnd) {
			super.handleKeyDown(event);
			return;
		}
		event.preventDefault();
		if (last < 0) return;
		this.spliceValue(last);
		this.setCaretIndex(last);
	}

	/**
	 * Web Awesome ne remplacerait que la fin d'un code déjà complet : un nouveau code collé prend toute la place.
	 *
	 * @internal
	 */
	override handlePaste(event: ClipboardEvent): void {
		const pasted = this.filterAndTransform(event.clipboardData?.getData("text/plain"));
		const isWholeCode = pasted.length >= this.length;
		if (pasted && !this.readonly && (isWholeCode || this.hasSelection)) {
			const start = isWholeCode ? 0 : Math.min(this._selectionAnchor, this._activeIndex);
			this._value = this.value.slice(0, start);
			this.setCaretIndex(start);
		}
		super.handlePaste(event);
	}

	/** @internal */
	override validationTerm(flags: ValidityStateFlags): string | undefined {
		if (!flags.tooShort) return super.validationTerm(flags);
		const missing = this.length - this.value.length;
		return this.localize.adsTerm(this.type === "numeric" ? "missingDigits" : "missingCharacters", missing);
	}

	private readonly relayComplete = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		const complete = new CustomEvent("ads-complete", {
			detail: { value: this.value },
			bubbles: true,
			cancelable: true,
		});
		const isAllowed = this.dispatchEvent(complete);
		// Sans bouton d'envoi, Web Awesome n'envoie que les formulaires de ses propres champs
		if (isAllowed && this.autosubmit && !this.hasSubmitButton) void this.submitForm();
		else if (isAllowed) return;
		event.preventDefault();
	};

	private get hasSubmitButton(): boolean {
		return Array.from(this.form?.elements ?? []).some((element) => "type" in element && element.type === "submit");
	}

	private async submitForm(): Promise<void> {
		await this.updateComplete;
		this.updateValidity();
		this.form?.requestSubmit();
	}
}

customElements.define("ads-otp-input", AdsOtpInput);

declare global {
	interface HTMLElementTagNameMap {
		"ads-otp-input": AdsOtpInput;
	}
}
