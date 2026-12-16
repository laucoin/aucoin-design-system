import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { html, type PropertyValues, type ReactiveControllerHost, type TemplateResult } from "lit";

import type { AdsLocalizeController } from "./i18n.js";
import "./icons.js";
import type { AdsFieldSize, FormFieldElement } from "./form-field.js";
import { OwnField } from "./own-field.js";
import type { TypedText } from "./typed-text.js";

const ValueFieldBase: new () => FormFieldElement = OwnField;

/** Erreur de saisie, et les `id` des saisies à corriger. */
export interface FieldProblem {
	flags: ValidityStateFlags;
	message: string;
	inputIds: string[];
}

/** Ce qu'une saisie demande au champ qui la contient. */
export interface EntryListener {
	onTyping: () => void;
	onChoice: () => void;
	onEnter: () => void;
}

/** Champ qui contient une saisie. */
export type EntryHost = ReactiveControllerHost & HTMLElement & { localize: AdsLocalizeController };

/**
 * Champ dont la valeur est un texte normalisé, différent de ce que l'utilisateur tape : heure, date, période ou durée.
 */
export abstract class ValueField extends ValueFieldBase {
	static properties = {
		label: { reflect: true },
		hint: { reflect: true },
		error: { reflect: true },
		name: { reflect: true },
		defaultValue: { attribute: "value", reflect: true },
		required: { type: Boolean, reflect: true },
		disabled: { type: Boolean },
		readonly: { type: Boolean, reflect: true },
		size: { reflect: true },
		lang: { reflect: true },
		withClear: { type: Boolean, attribute: "with-clear", reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
	};

	/** @internal */
	static shadowRootOptions: ShadowRootInit = { mode: "open", delegatesFocus: true };

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ : ce qui est attendu. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom de la valeur dans le formulaire envoyé. */
	declare name: string | null;

	/** @internal */
	declare defaultValue: string | null;

	/** Valeur obligatoire. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Valeur non modifiable, mais envoyée. */
	declare readonly: boolean;

	/** Taille du champ. */
	declare size: AdsFieldSize;

	/** Langue de la saisie, des libellés internes et des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Affiche un bouton pour effacer la saisie. */
	declare withClear: boolean;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	/** @internal */
	protected readonly entryListener: EntryListener = {
		onTyping: () => {
			this.handleTyping();
		},
		onChoice: () => {
			this.handleChoice();
		},
		onEnter: () => void this.submitForm(),
	};

	private isValueChanged = false;
	private isJustCommitted = false;
	private isBeingEdited = false;

	/** Dernière valeur annoncée par `change`, ou donnée par l'application. */
	private committedValue = "";

	constructor() {
		super();
		this.label = "";
		this.hint = "";
		this.name = null;
		this.defaultValue = null;
		this.required = false;
		this.readonly = false;
		this.withClear = false;
		this.withoutLabel = false;
		this.addEventListener("focusout", this.handleFocusOut);
	}

	/**
	 * Valeur en cours, vide tant que la saisie est absente ou illisible. L'attribut donne la valeur de départ, reprise
	 * à la remise à zéro.
	 *
	 * @attr
	 */
	get value(): string {
		return this.readValue();
	}

	set value(value: string | null | undefined) {
		this.isValueChanged = true;
		// Une application réécrit souvent la valeur reçue à chaque frappe : le texte en cours serait perdu
		if ((this.matches(":focus-within") || this.isJustCommitted) && (value ?? "") === this.value) return;
		this.give(value ?? "");
	}

	/** Valeur de la saisie en cours. */
	protected abstract readValue(): string;

	/** Remplace la saisie par une valeur ; illisible, par rien. */
	protected abstract showValue(value: string): void;

	/** Textes tapés par l'utilisateur, remis en forme quand il quitte le champ. */
	protected abstract get texts(): TypedText[];

	protected override willUpdate(changedProperties: PropertyValues): void {
		const language = this.localize.lang();
		for (const text of this.texts) text.translate(language);
		super.willUpdate(changedProperties);
	}

	/** L'application a changé une option qui change la valeur : ce n'est pas un choix de l'utilisateur. */
	protected acceptValue(): void {
		if (!this.isBeingEdited) this.committedValue = this.value;
	}

	private give(value: string): void {
		this.isBeingEdited = false;
		this.showValue(value);
		this.committedValue = this.readValue();
		if (value && !this.committedValue) {
			console.warn(`${this.localName} : la valeur « ${value} » est illisible.`, this);
		}
		this.requestUpdate();
	}

	// Le focus déjà sur un bouton du champ y resterait, même quand ce bouton disparaît
	override focus(options?: FocusOptions): void {
		this.inputToFix?.focus(options);
	}

	/** @internal */
	override attributeChangedCallback(name: string, oldText: string | null, text: string | null): void {
		super.attributeChangedCallback(name, oldText, text);
		if (name === "value" && !this.isValueChanged) this.give(text ?? "");
	}

	/** Avertit d'une borne illisible, qui est ignorée. */
	protected warnUnreadableLimits(changedProperties: PropertyValues, isLimit: (text: string) => boolean): void {
		for (const name of ["min", "max"] as const) {
			const limit: unknown = Reflect.get(this, name);
			if (changedProperties.has(name) && typeof limit === "string" && limit && !isLimit(limit)) {
				console.warn(`${this.localName} : ${name} « ${limit} » est illisible.`, this);
			}
		}
	}

	/**
	 * Place le libellé et l'aide autour du contrôle.
	 *
	 * @param firstInputId - Saisie qui reçoit le focus au clic sur le libellé.
	 */
	protected renderField(control: TemplateResult, firstInputId = "input"): TemplateResult {
		return html`<label id="label" part="form-control-label" class="has-label" for=${firstInputId}
				><slot name="label">${this.label}</slot></label
			>
			${control}
			<div id="hint" ?hidden=${!this.hint && !this.hasSlotController.test("hint")}>
				<slot name="hint">${this.hint}</slot>
			</div>
			${super.render()}`;
	}

	/** Bouton « Effacer », quand il y a quelque chose à effacer. */
	protected renderClear(hasEntry: boolean): TemplateResult | undefined {
		if (!this.withClear || !hasEntry || this.disabled || this.readonly) return undefined;
		return html`<button type="button" aria-label=${this.localize.term("clearEntry")} @click=${this.handleClear}>
			<wa-icon library="system" name="circle-xmark" variant="regular"></wa-icon>
		</button>`;
	}

	private readonly handleClear = (): void => {
		this.showValue("");
		this.handleChoice();
		this.inputs[0]?.focus();
	};

	/** L'utilisateur vient de changer la saisie. */
	protected handleTyping(): void {
		this.isValueChanged = true;
		this.isBeingEdited = true;
		this.requestUpdate();
	}

	/** L'utilisateur vient de choisir une valeur sans la taper, ou de l'effacer. */
	protected handleChoice(): void {
		this.handleTyping();
		this.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
		this.commit();
	}

	/** L'utilisateur a fini de saisir : `change` n'est émis que si la valeur est nouvelle. */
	protected commit(): void {
		this.isBeingEdited = false;
		for (const text of this.texts) text.settle();
		this.requestUpdate();
		if (this.value === this.committedValue) return;
		this.committedValue = this.value;
		this.isJustCommitted = true;
		this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
		// Un framework réécrit la valeur après l'événement, dans la même tâche
		setTimeout(() => {
			this.isJustCommitted = false;
		});
	}

	/** Comme dans un champ natif, Entrée envoie le formulaire par son bouton d'envoi. */
	protected async submitForm(): Promise<void> {
		this.commit();
		await this.updateComplete;
		const submitter = Array.from(this.form?.elements ?? []).find(
			(element) => "type" in element && element.type === "submit",
		);
		if (submitter instanceof HTMLElement) submitter.click();
	}

	private readonly handleFocusOut = (event: FocusEvent): void => {
		const isInside = event.relatedTarget instanceof Node && this.contains(event.relatedTarget);
		if (!isInside) this.commit();
	};

	/** Ce qui empêche d'envoyer la saisie en cours. */
	protected abstract findProblem(): FieldProblem | undefined;

	private get problem(): FieldProblem | undefined {
		// L'utilisateur ne pourrait rien y changer
		return this.readonly ? undefined : this.findProblem();
	}

	/** @internal */
	groupValidity(): ValidityStateFlags {
		return this.problem?.flags ?? {};
	}

	/** @internal */
	override validationTerm(): string | undefined {
		return this.problem?.message;
	}

	/**
	 * Le groupe des saisies, sinon la saisie à corriger ou la première.
	 *
	 * @internal
	 */
	override get describedControl(): HTMLElement | null {
		return this.shadowRoot?.querySelector<HTMLElement>('[role="group"]') ?? this.inputToFix;
	}

	private get inputToFix(): HTMLElement | null {
		return this.shadowRoot?.getElementById(this.problem?.inputIds[0] ?? "") ?? this.inputs[0] ?? null;
	}

	private get inputs(): HTMLInputElement[] {
		return Array.from(this.shadowRoot?.querySelectorAll("input") ?? []);
	}

	protected override updated(changedProperties: PropertyValues): void {
		super.updated(changedProperties);
		this.markInvalidInputs();
	}

	/** Une erreur de l'application porte sur toute la valeur ; une erreur de saisie, sur les saisies à corriger. */
	private markInvalidInputs(): void {
		const isErrorShown = Boolean(this.shadowRoot?.getElementById("error")?.textContent.trim());
		const idsToFix = this.error ? undefined : this.problem?.inputIds;
		for (const input of this.inputs) {
			const isInvalid = isErrorShown && (idsToFix?.includes(input.id) ?? true);
			if (isInvalid) input.setAttribute("aria-invalid", "true");
			else input.removeAttribute("aria-invalid");
			// Firefox ne recalcule pas un `:has()` placé après `:host` quand le contenu change : une classe le remplace
			input.closest(".box")?.classList.toggle("is-invalid", isInvalid);
		}
	}

	/** @internal */
	groupFormValue(): FormData {
		const formData = new FormData();
		if (this.name) formData.set(this.name, this.value);
		return formData;
	}

	/** @internal */
	groupState(): FormData {
		const state = new FormData();
		state.set("value", this.value);
		return state;
	}

	/** @internal */
	formStateRestoreCallback(state: FormData): void {
		const value = state.get("value");
		if (typeof value === "string") this.value = value;
	}

	/** @internal */
	override formResetCallback(): void {
		this.isValueChanged = false;
		this.give(this.defaultValue ?? "");
		super.formResetCallback();
	}
}
