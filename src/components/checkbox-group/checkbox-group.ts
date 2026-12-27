import WaCheckboxGroup from "@awesome.me/webawesome/dist/components/checkbox-group/checkbox-group.js";
import { css, html, type PropertyValues, type ReactiveController } from "lit";

import { associateWithForm, type FormAssociatedGroup } from "../../form-associated-group.js";
import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { formFieldStyles } from "../../form-field-styles.js";
import { AdsCheckbox } from "../checkbox/checkbox.js";
import { rememberDefaults } from "../../default-options.js";

const checkedValues = "checked";

/** Sens dans lequel les cases se suivent. */
export type AdsCheckboxGroupOrientation = "vertical" | "horizontal";

/** Ce que le composant utilise de `wa-checkbox-group`, en partie privé dans ses types. */
type CheckboxGroupBehaviour = FormFieldElement & FormAssociatedGroup & { getAllCheckboxes(): AdsCheckbox[] };

const CheckboxGroupBase = formField(associateWithForm(WaCheckboxGroup)) as unknown as new () => CheckboxGroupBehaviour;

/**
 * Question à plusieurs réponses : des `ads-checkbox` sous un même libellé. Le groupe s'envoie, se vérifie et se remet à
 * zéro avec son formulaire ; il porte l'erreur, une seule fois : voir `ads-input`.
 *
 * Chaque case donne sa valeur avec `value`, sans `name` : les valeurs cochées partent sous le nom du groupe. `disabled` et
 * `size` s'appliquent à toutes les cases. Placer les cases directement dans le groupe, sans élément autour.
 *
 * @element ads-checkbox-group
 *
 * @slot - Cases du groupe : des `ads-checkbox`.
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - Une case est cochée ou décochée ; `value` est à jour.
 * @fires change - Une case est cochée ou décochée ; `value` est à jour.
 * @fires invalid - La vérification du groupe a échoué.
 */
export class AdsCheckboxGroup extends CheckboxGroupBase {
	static properties = {
		label: { reflect: true },
		hint: { reflect: true },
		error: { reflect: true },
		name: { reflect: true },
		required: { type: Boolean, reflect: true },
		min: { type: Number, reflect: true },
		max: { type: Number, reflect: true },
		disabled: { type: Boolean },
		orientation: { reflect: true },
		size: { reflect: true },
		lang: { reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
	};

	/** @internal */
	static css = [
		WaCheckboxGroup.css,
		formFieldStyles,
		css`
			.form-control {
				min-inline-size: 0;
			}

			/* Chaque case porte déjà sa marge verticale */
			[part~="form-control-input"] {
				row-gap: 0;
			}
		`,
	];

	/** Libellé du groupe : la question. */
	declare label: string;

	/** Aide sous les cases. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom des valeurs dans le formulaire envoyé. */
	declare name: string | null;

	/** Au moins une case est à cocher. */
	declare required: boolean;

	/** Nombre minimal de cases à cocher. */
	declare min: number | undefined;

	/** Nombre maximal de cases à cocher. */
	declare max: number | undefined;

	/** Groupe désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Sens dans lequel les cases se suivent. `horizontal` passe à la ligne sur un petit écran. */
	declare orientation: AdsCheckboxGroupOrientation;

	/** Taille du libellé des cases. Les cases gardent la leur. */
	declare size: AdsFieldSize;

	/** Langue des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	private requestedValue: string[] | undefined;
	private readonly knownCheckboxes = new WeakSet<AdsCheckbox>();

	// Une case cochée par l'application ou par la remise à zéro n'émet aucun événement
	private readonly checkboxController: ReactiveController = {
		hostUpdated: () => {
			this.requestUpdate();
		},
	};

	constructor() {
		super();
		this.name = null;
		this.required = false;
		this.addEventListener("input", this.relayEvent);
		this.addEventListener("change", this.relayEvent);
		this.withoutLabel = false;
		rememberDefaults(this);
	}

	/** Valeurs des cases cochées, dans l'ordre des cases. Affectée avant que les cases existent, elle s'applique à leur arrivée. */
	get value(): string[] {
		return this.getAllCheckboxes()
			.filter((checkbox) => checkbox.checked)
			.map((checkbox) => checkbox.value);
	}

	set value(value: string[]) {
		this.requestedValue = value;
		for (const checkbox of this.getAllCheckboxes()) checkbox.checked = value.includes(checkbox.value);
	}

	/** @internal */
	override getAllCheckboxes(): AdsCheckbox[] {
		return Array.from(this.querySelectorAll("ads-checkbox"));
	}

	/** Place le focus sur la première case. */
	override focus(options?: FocusOptions): void {
		this.getAllCheckboxes()
			.find((checkbox) => !checkbox.disabled)
			?.focus(options);
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		if (!changedProperties.has("disabled")) return;
		for (const checkbox of this.getAllCheckboxes()) checkbox.refreshDisabled();
	}

	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		super.firstUpdated(changedProperties);
		this.shadowRoot?.querySelector("slot:not([name])")?.addEventListener("slotchange", this.handleCheckboxesChange);
	}

	// Un lecteur d'écran n'a pas d'état « obligatoire » pour un groupe : il le lit dans sa description
	override render() {
		const requiredText = this.required ? this.localize.adsTerm("required") : "";
		return html`${super.render()}<span id="required" lang=${this.localize.lang()} hidden>${requiredText}</span>`;
	}

	/** @internal */
	override get describedControl(): HTMLElement | null {
		return this.shadowRoot?.querySelector('[role="group"]') ?? null;
	}

	/** @internal */
	override groupFormValue(): FormData {
		const formData = new FormData();
		const { name } = this;
		for (const value of name ? this.availableValue : []) formData.append(name ?? "", value);
		return formData;
	}

	// Une case désactivée ne s'envoie pas, même cochée : elle ne répond pas à la question
	private get availableValue(): string[] {
		return this.getAllCheckboxes()
			.filter((checkbox) => checkbox.checked && !checkbox.disabled)
			.map((checkbox) => checkbox.value);
	}

	/** @internal */
	override formResetCallback(): void {
		this.requestedValue = undefined;
		super.formResetCallback();
	}

	/**
	 * Une case cochée puis désactivée ne s'envoie pas, mais reste cochée au retour sur la page.
	 *
	 * @internal
	 */
	override groupState(): FormData {
		const state = new FormData();
		for (const value of this.value) state.append(checkedValues, value);
		return state;
	}

	/** @internal */
	formStateRestoreCallback(state: FormData): void {
		this.value = state.getAll(checkedValues).map(String);
	}

	/** @internal */
	override groupValidity(): ValidityStateFlags {
		const { length } = this.availableValue;
		if (this.required && length === 0) return { valueMissing: true };
		if (length < (this.min ?? 0)) return { rangeUnderflow: true };
		return length > (this.max ?? Infinity) ? { rangeOverflow: true } : {};
	}

	/** @internal */
	override validationTerm(flags: ValidityStateFlags): string | undefined {
		if (flags.valueMissing) return this.localize.adsTerm("tooFewChoices", Math.max(this.min ?? 1, 1));
		if (flags.rangeUnderflow) return this.localize.adsTerm("tooFewChoices", this.min ?? 1);
		return flags.rangeOverflow ? this.localize.adsTerm("tooManyChoices", this.max ?? 0) : undefined;
	}

	private readonly handleCheckboxesChange = (): void => {
		const { requestedValue } = this;
		for (const checkbox of this.getAllCheckboxes()) {
			if (this.knownCheckboxes.has(checkbox)) continue;
			this.knownCheckboxes.add(checkbox);
			checkbox.addController(this.checkboxController);
			if (requestedValue) checkbox.checked = requestedValue.includes(checkbox.value);
		}
		this.requestUpdate();
	};

	// L'application écoute le groupe : `event.target.value` y donne toutes les valeurs, pas celle d'une case
	private readonly relayEvent = (event: Event): void => {
		if (!(event.target instanceof AdsCheckbox)) return;
		event.stopImmediatePropagation();
		this.requestedValue = undefined;
		this.dispatchEvent(new Event(event.type, { bubbles: true, composed: event.composed }));
	};
}

customElements.define("ads-checkbox-group", AdsCheckboxGroup);

declare global {
	interface HTMLElementTagNameMap {
		"ads-checkbox-group": AdsCheckboxGroup;
	}
}
