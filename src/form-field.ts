import { html, type LitElement, nothing, type PropertyDeclaration, type PropertyValues } from "lit";

import "./components/field-error/field-error.js";
import { AdsLocalizeController } from "./i18n.js";

/** Taille d'un champ. */
export type AdsFieldSize = "small" | "medium" | "large";

/** Ce que les champs de Web Awesome ont en commun, en partie privé dans leurs types. */
export interface WebAwesomeField extends LitElement {
	label: string;
	size: string;
	form: HTMLFormElement | null;
	input: HTMLElement | null;
	localize: AdsLocalizeController;
	hasInteracted: boolean;
	assumeInteractionOn: string[];
	hasSlotController: { test(name: string): boolean };
	customStates: { set(state: string, isActive: boolean): void };
	disabled: boolean;
	readonly willValidate: boolean;
	readonly validity: ValidityState;
	readonly validationMessage: string;
	checkValidity(): boolean;
	reportValidity(): boolean;
	setCustomValidity(message: string): void;
	setValidity(flags: ValidityStateFlags, message?: string, anchor?: HTMLElement): void;
	setCustomStates(): void;
	updateValidity(): void;
	resetValidity(): void;
	customError: string | null;
	handleSizeChange(): void;
	formResetCallback(): void;
	formDisabledCallback(isDisabled: boolean): void;
}

/** Ce qu'un champ `ads-*` reçoit du contrat commun (ADR-008). */
export interface FormFieldElement extends WebAwesomeField {
	error: string;
	readonly hasLabel: boolean;
	parentGroup(): { disabled: boolean } | null;
	refreshDisabled(): void;
	readonly describedControl: HTMLElement | null;
	validationTerm(flags: ValidityStateFlags): string | undefined;
}

const limits = ["min", "max", "minlength", "maxlength", "pattern"];

/**
 * Contrat commun des champs (ADR-008) : le message d'erreur sous le champ, celui de l'application avant celui de la
 * validation, montré seulement après une interaction, dans la langue du champ.
 *
 * @param WebAwesomeBase - Classe du champ Web Awesome.
 */
export function formField(WebAwesomeBase: unknown): new () => FormFieldElement {
	return class extends (WebAwesomeBase as new () => WebAwesomeField) {
		declare error: string;

		private isModified = false;
		private isErrorRevealed = false;
		private isSilentCheck = false;
		private isOwnDisabled = false;
		private isDisabledInherited = false;

		constructor() {
			super();
			this.size = "medium";
			this.error = "";
			this.localize = new AdsLocalizeController(this);
			// Web Awesome compterait aussi une sortie du champ avant toute saisie : l'erreur suivrait la première lettre
			this.assumeInteractionOn = [];
			this.addEventListener("input", this.handleModification);
			this.addEventListener("focusout", this.handleLeave);
			this.addEventListener("invalid", this.handleInvalid);
			this.addEventListener("wa-invalid", this.stopOwnEvent);
			this.addEventListener("wa-clear", this.stopOwnEvent);
		}

		private get errorMessage(): string {
			return this.error || (this.isErrorRevealed && !this.validity.valid ? this.validationMessage : "");
		}

		/** @internal */
		get hasLabel(): boolean {
			return Boolean(this.label) || this.hasSlotController.test("label");
		}

		protected override firstUpdated(changedProperties: PropertyValues<this>): void {
			super.firstUpdated(changedProperties);
			if (!this.hasLabel) {
				console.warn(`${this.localName} : sans « label », le champ n'a pas de nom pour un lecteur d'écran.`, this);
			}
		}

		protected override willUpdate(changedProperties: PropertyValues<this>): void {
			if (changedProperties.has("disabled")) this.combineDisabled();
			this.keepRemovedLimits();
			super.willUpdate(changedProperties);
		}

		// Un attribut retiré vaut null, et une limite absente undefined
		private keepRemovedLimits(): void {
			const field = this as unknown as Record<string, unknown>;
			for (const limit of limits) {
				field[limit] ??= undefined;
			}
		}

		/**
		 * Web Awesome confond le champ désactivé par l'application et par son `fieldset` : le premier est noté ici, même
		 * quand sa valeur ne change rien.
		 *
		 * @internal
		 */
		override requestUpdate(name?: PropertyKey, oldValue?: unknown, options?: PropertyDeclaration): void {
			if (name === "disabled" && !this.isDisabledInherited) this.isOwnDisabled = this.disabled;
			super.requestUpdate(name, oldValue, options);
		}

		/**
		 * Groupe qui contient le champ, et le désactive avec lui.
		 *
		 * @internal
		 */
		parentGroup(): { disabled: boolean } | null {
			return null;
		}

		/** @internal */
		refreshDisabled(): void {
			this.inheritDisabled(() => {
				this.requestUpdate("disabled");
			});
		}

		// Un changement peut en entraîner un autre : seul le premier rend la main à l'application
		private inheritDisabled(change: () => void): void {
			const wasInherited = this.isDisabledInherited;
			this.isDisabledInherited = true;
			change();
			this.isDisabledInherited = wasInherited;
		}

		private combineDisabled(): void {
			this.inheritDisabled(() => {
				this.toggleAttribute("disabled", this.isOwnDisabled || this.parentGroup()?.disabled === true);
				this.disabled = this.matches(":disabled");
			});
		}

		protected override updated(changedProperties: PropertyValues<this>): void {
			super.updated(changedProperties);
			// Web Awesome vérifie le champ natif avant de lui donner ses nouveaux attributs
			const isOnlyValidity = changedProperties.size === 1 && changedProperties.has("validity");
			if (!isOnlyValidity) this.updateValidity();
			// Une fois corrigé, le champ attend de nouveau sa sortie pour montrer une erreur
			if (this.validity.valid) this.isErrorRevealed = false;
			this.describe();
			for (const button of this.shadowRoot?.querySelectorAll("button") ?? []) button.lang = this.localize.lang();
		}

		/** @internal */
		get describedControl(): HTMLElement | null {
			return this.input;
		}

		private describe(): void {
			const { describedControl } = this;
			// L'aria n'accepte ni « obligatoire » ni « invalide » sur un groupe
			const isGroup = describedControl?.role === "group";
			describedControl?.setAttribute("aria-describedby", isGroup ? "required hint error" : "hint error");
			if (this.errorMessage && !isGroup) describedControl?.setAttribute("aria-invalid", "true");
			else describedControl?.removeAttribute("aria-invalid");
		}

		override render() {
			const isOwnMessage = !this.error && !this.validity.customError;
			return html`${super.render()}<ads-field-error id="error" lang=${isOwnMessage ? this.localize.lang() : nothing}
					>${this.errorMessage}</ads-field-error
				>`;
		}

		/**
		 * Vérifie le champ sans montrer d'erreur ni déplacer le focus.
		 *
		 * @internal
		 */
		override checkValidity(): boolean {
			const hadInteracted = this.hasInteracted;
			this.isSilentCheck = true;
			const isValid = super.checkValidity();
			this.isSilentCheck = false;
			this.hasInteracted = hadInteracted;
			return isValid;
		}

		/**
		 * Vérifie le champ, montre son erreur et y place le focus.
		 *
		 * @internal
		 */
		override reportValidity(): boolean {
			const isValid = super.reportValidity();
			if (!isValid) this.focus();
			return isValid;
		}

		/** @internal */
		override formResetCallback(): void {
			this.isModified = false;
			this.isErrorRevealed = false;
			this.customError = null;
			super.formResetCallback();
		}

		/**
		 * Web Awesome effacerait l'erreur posée par `setCustomValidity()` dès que le champ est désactivé ou en lecture seule.
		 *
		 * @internal
		 */
		override resetValidity(): void {
			this.setValidity({});
		}

		private revealError(): void {
			this.isErrorRevealed = true;
			this.setCustomStates();
			this.requestUpdate();
		}

		/**
		 * Web Awesome montrerait l'erreur dès le premier clic, avant la sortie du champ.
		 *
		 * @internal
		 */
		override setCustomStates(): void {
			super.setCustomStates();
			this.customStates.set("user-invalid", this.isErrorRevealed && !this.validity.valid);
		}

		/** @internal */
		override formDisabledCallback(isDisabled: boolean): void {
			this.inheritDisabled(() => {
				super.formDisabledCallback(isDisabled);
			});
		}

		/**
		 * Remplace le message du navigateur, écrit dans sa langue et non dans celle de la page.
		 *
		 * @internal
		 */
		override setValidity(flags: ValidityStateFlags, message?: string, anchor?: HTMLElement): void {
			super.setValidity(flags, flags.customError ? message : (this.validationTerm(flags) ?? message), anchor);
		}

		/**
		 * Message d'une erreur de validation, dans la langue du champ.
		 *
		 * @internal
		 */
		validationTerm(flags: ValidityStateFlags): string | undefined {
			return flags.valueMissing ? this.localize.adsTerm("valueMissing") : undefined;
		}

		/**
		 * Web Awesome y déconseille les noms longs des tailles, qu'il accepte.
		 *
		 * @internal
		 */
		override handleSizeChange(): void {
			return undefined;
		}

		override connectedCallback(): void {
			super.connectedCallback();
			this.refreshDisabled();
			this.shadowRoot?.addEventListener("wa-load", this.stopInnerEvent);
			this.shadowRoot?.addEventListener("wa-error", this.stopInnerEvent);
		}

		private readonly stopInnerEvent = (event: Event): void => {
			event.stopPropagation();
		};

		private readonly stopOwnEvent = (event: Event): void => {
			if (event.target === this) event.stopImmediatePropagation();
		};

		private readonly handleModification = (): void => {
			this.isModified = true;
		};

		private readonly handleLeave = (event: FocusEvent): void => {
			const isInside = event.relatedTarget instanceof Node && this.contains(event.relatedTarget);
			if (!this.isModified || isInside) return;
			whenPointerReleased(() => {
				// Remis à zéro entre-temps, par le bouton cliqué par exemple
				if (this.isModified && !this.validity.valid) this.revealError();
			});
		};

		// Le message est sous le champ : sans la bulle du navigateur, le focus est à placer
		private readonly handleInvalid = (event: Event): void => {
			if (event.target !== this) return;
			event.preventDefault();
			if (this.isSilentCheck) return;
			this.revealError();
			if (!isFirstInvalid(this)) return;
			this.focus();
			// Le navigateur donne ensuite le focus au premier champ natif invalide : le reprendre, sauf s'il est hors du formulaire
			setTimeout(() => {
				if (isFocusInAnotherField(this)) this.focus();
			});
		};
	};
}

// Un message affiché pendant un clic déplacerait le bouton sous le pointeur, et le clic serait perdu
function whenPointerReleased(action: () => void): void {
	if (!document.querySelector(":active")) {
		action();
		return;
	}
	const release = new AbortController();
	// Au toucher, le champ perd le focus après « pointerup » : seul « mouseup » suit encore
	for (const name of ["pointerup", "pointercancel", "mouseup"]) {
		const listener = () => {
			release.abort();
			setTimeout(action);
		};
		window.addEventListener(name, listener, { signal: release.signal, capture: true });
	}
}

function isFocusInAnotherField(field: WebAwesomeField): boolean {
	const { activeElement } = field.getRootNode() as Document | ShadowRoot;
	if (!activeElement || field.contains(activeElement)) return false;
	return Array.from(field.form?.elements ?? []).includes(activeElement);
}

function isFirstInvalid(field: WebAwesomeField): boolean {
	if (!field.form) return true;
	const controls = Array.from(field.form.elements) as (Element & Partial<WebAwesomeField>)[];
	// Un `fieldset` qui contient une erreur est `:invalid`, mais ne se vérifie pas lui-même
	return controls.find((control) => control.willValidate && !control.validity?.valid) === field;
}
