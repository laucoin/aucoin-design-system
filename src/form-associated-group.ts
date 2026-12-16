import type { LitElement, PropertyValues } from "lit";

/** Ce que le groupe lit de l'élément Web Awesome, privé dans ses types. */
interface WebAwesomeGroup extends LitElement {
	readonly internals: ElementInternals;
	readonly customStates: { set(state: string, isActive: boolean): void };
}

/** Ce qu'un groupe ajoute à l'association : ses valeurs, et ce qui leur manque. */
export interface FormAssociatedGroup extends WebAwesomeGroup {
	disabled: boolean;
	hasInteracted: boolean;
	readonly form: HTMLFormElement | null;
	groupFormValue(): FormData;
	groupState(): FormData;
	groupValidity(): ValidityStateFlags;
	setValidity(flags: ValidityStateFlags, message?: string): void;
}

const missingMessage = "invalid";

/**
 * Associe à son formulaire un groupe que Web Awesome laisse en dehors, avec les membres de ses autres champs.
 *
 * @param WebAwesomeBase - Classe du groupe Web Awesome.
 */
export function associateWithForm(WebAwesomeBase: unknown): new () => FormAssociatedGroup {
	return class extends (WebAwesomeBase as new () => WebAwesomeGroup) {
		static readonly formAssociated = true;

		declare disabled: boolean;
		hasInteracted = false;
		private customError = "";

		constructor() {
			super();
			this.disabled = false;
		}

		get form(): HTMLFormElement | null {
			return this.internals.form;
		}

		get willValidate(): boolean {
			return this.internals.willValidate;
		}

		get validity(): ValidityState {
			return this.internals.validity;
		}

		get validationMessage(): string {
			return this.internals.validationMessage;
		}

		/** @internal */
		groupFormValue(): FormData {
			return new FormData();
		}

		/**
		 * Ce que le bouton Précédent du navigateur rendra.
		 *
		 * @internal
		 */
		groupState(): FormData {
			return this.groupFormValue();
		}

		/** @internal */
		groupValidity(): ValidityStateFlags {
			return {};
		}

		protected override willUpdate(changedProperties: PropertyValues<this>): void {
			super.willUpdate(changedProperties);
			this.internals.setFormValue(this.groupFormValue(), this.groupState());
			this.updateValidity();
		}

		checkValidity(): boolean {
			this.updateValidity();
			return this.internals.checkValidity();
		}

		reportValidity(): boolean {
			this.updateValidity();
			return this.internals.reportValidity();
		}

		setCustomValidity(message: string): void {
			this.customError = message;
			this.requestUpdate();
			this.updateValidity();
		}

		/** @internal */
		updateValidity(): void {
			if (!this.willValidate) this.setValidity({});
			else if (this.customError) this.setValidity({ customError: true }, this.customError);
			else this.setValidity(this.groupValidity());
			this.setCustomStates();
		}

		/** @internal */
		setValidity(flags: ValidityStateFlags, message = missingMessage): void {
			this.internals.setValidity(flags, message);
		}

		/** @internal */
		setCustomStates(): void {
			this.customStates.set("user-invalid", this.hasInteracted && !this.validity.valid);
		}

		/** @internal */
		formResetCallback(): void {
			this.hasInteracted = false;
			this.customError = "";
			this.requestUpdate();
		}

		/** @internal */
		formDisabledCallback(isDisabled: boolean): void {
			this.disabled = isDisabled;
		}
	};
}
