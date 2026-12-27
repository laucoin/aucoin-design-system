import WaRadioGroup from "@awesome.me/webawesome/dist/components/radio-group/radio-group.js";
import { css, type PropertyValues } from "lit";

import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { formFieldStyles } from "../../form-field-styles.js";
import { type FieldValidator, withRequiredChoice } from "../../required-choice.js";
import type { AdsRadio } from "../radio/radio.js";
import "../radio/radio.js";
import { rememberDefaults } from "../../default-options.js";

/** Sens dans lequel les options se suivent. */
export type AdsRadioGroupOrientation = "vertical" | "horizontal";

/** Ce que le composant utilise de `wa-radio-group`, en partie privé dans ses types. */
interface RadioGroupBehaviour extends FormFieldElement {
	value: string | null;
	formResetCallback(): void;
	getAllRadios(): AdsRadio[];
	syncRadioElements(): Promise<void>;
	handleKeyDown(event: KeyboardEvent): void;
	setValue(value: string | null, state: string | null): void;
	updateFormValue(value: string | null): void;
}

const RadioGroupBase = formField(WaRadioGroup) as unknown as (new () => RadioGroupBehaviour) & {
	validators: FieldValidator[];
};

/**
 * Question à une seule réponse, dont toutes les options restent visibles : des `ads-radio` sous un même libellé. Le groupe
 * s'envoie, se vérifie et se remet à zéro avec son formulaire : voir `ads-input` pour les erreurs.
 *
 * Au clavier, Tab arrive sur l'option choisie et les flèches choisissent une autre option. Au-delà de six options,
 * préférer `ads-select`. Une option choisie ne se retire pas : ajouter « Aucune » quand c'est une réponse possible.
 *
 * @element ads-radio-group
 *
 * @slot - Options du groupe : des `ads-radio`.
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - Une autre option est choisie ; `value` est à jour.
 * @fires change - Une autre option est choisie ; `value` est à jour.
 * @fires invalid - La vérification du groupe a échoué.
 */
export class AdsRadioGroup extends RadioGroupBase {
	static properties = {
		label: { reflect: true },
		hint: { reflect: true },
		error: { reflect: true },
		name: { reflect: true },
		required: { type: Boolean, reflect: true },
		disabled: { type: Boolean },
		readonly: { type: Boolean, reflect: true },
		size: { reflect: true },
		orientation: { reflect: true },
		lang: { reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
	};

	/** @internal */
	static css = [
		WaRadioGroup.css,
		formFieldStyles,
		css`
			.form-control {
				min-inline-size: 0;
			}

			:host([readonly]) ::slotted(ads-radio) {
				--wa-form-control-background-color: var(--wa-color-surface-lowered);
				--wa-form-control-border-style: dashed;
			}

			:host(:is(:state(user-invalid), [error]:not([error=""]))) ::slotted(ads-radio) {
				--wa-form-control-border-color: var(--wa-color-danger-fill-loud);
				--wa-form-control-border-width: var(--wa-border-width-m);
			}
		`,
	];

	/** @internal */
	static override get validators(): FieldValidator[] {
		return withRequiredChoice(super.validators);
	}

	/**
	 * Valeur de l'option choisie. L'attribut donne l'option de départ, reprise à la remise à zéro.
	 *
	 * @attr
	 */
	declare value: string | null;

	/** Libellé du groupe : la question. */
	declare label: string;

	/** Aide sous les options. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom de la valeur dans le formulaire envoyé. */
	declare name: string | null;

	/** Choix obligatoire. */
	declare required: boolean;

	/** Groupe désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Choix non modifiable, mais envoyé. */
	declare readonly: boolean;

	/** Taille du libellé des options. Leur rond garde la sienne. */
	declare size: AdsFieldSize;

	/** Sens dans lequel les options se suivent. `horizontal` passe à la ligne sur un petit écran. */
	declare orientation: AdsRadioGroupOrientation;

	/** Langue des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	constructor() {
		super();
		this.readonly = false;
		this.addEventListener("click", this.handleChoice);
		this.withoutLabel = false;
		rememberDefaults(this);
	}

	/** @internal */
	override getAllRadios(): AdsRadio[] {
		return Array.from(this.querySelectorAll("ads-radio"));
	}

	/**
	 * Une option désactivée ou retirée ne s'envoie pas, même choisie.
	 *
	 * @internal
	 */
	get hasChoice(): boolean {
		return this.getAllRadios().some((radio) => !radio.disabled && radio.value === this.value);
	}

	/** @internal */
	override setValue(value: string | null, state: string | null): void {
		super.setValue(this.hasChoice ? value : null, state);
	}

	/**
	 * Web Awesome laisse hors du clavier un groupe dont l'option atteinte avec Tab vient d'être désactivée.
	 *
	 * @internal
	 */
	override async syncRadioElements(): Promise<void> {
		await super.syncRadioElements();
		const radios = this.getAllRadios();
		await Promise.all(radios.map((radio) => radio.updateComplete));
		const available = this.disabled ? [] : radios.filter((radio) => !radio.disabled);
		const reachable = available.find((radio) => radio.checked) ?? available[0];
		for (const radio of radios) radio.tabIndex = radio === reachable ? 0 : -1;
		this.updateFormValue(this.value);
		this.updateValidity();
	}

	/** @internal */
	override handleKeyDown(event: KeyboardEvent): void {
		const isShortcut = event.altKey || event.ctrlKey || event.metaKey;
		if (!this.readonly && !isShortcut) super.handleKeyDown(event);
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		if (changedProperties.has("orientation")) void this.syncRadioElements();
		this.describedControl?.setAttribute("aria-required", String(this.required));
		this.describedControl?.setAttribute("aria-readonly", String(this.readonly));
		// Web Awesome y désigne un élément qui n'existe pas
		this.describedControl?.removeAttribute("aria-errormessage");
	}

	/** @internal */
	override get describedControl(): HTMLElement | null {
		return this.shadowRoot?.querySelector('[role="radiogroup"]') ?? null;
	}

	/**
	 * Web Awesome rétablit le choix à l'écran, mais enverrait encore l'ancien.
	 *
	 * @internal
	 */
	override formResetCallback(): void {
		super.formResetCallback();
		this.requestUpdate("value");
	}

	/** @internal */
	override validationTerm(flags: ValidityStateFlags): string | undefined {
		return flags.valueMissing ? this.localize.adsTerm("choiceRequired") : super.validationTerm(flags);
	}

	// Web Awesome ne cherche l'option cliquée que parmi les wa-radio
	private readonly handleChoice = (event: Event): void => {
		const radio = (event.target as Element).closest("ads-radio");
		if (!radio || radio.disabled || this.disabled || radio.value === this.value) return;
		if (this.readonly) {
			void this.syncRadioElements();
			return;
		}
		this.value = radio.value;
		void this.updateComplete.then(() => {
			this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
			this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
		});
	};
}

customElements.define("ads-radio-group", AdsRadioGroup);

declare global {
	interface HTMLElementTagNameMap {
		"ads-radio-group": AdsRadioGroup;
	}
}
