import { formField, type FormFieldElement } from "./form-field.js";

/** Ce qu'une case et un interrupteur ont en commun. */
export interface ToggleFieldElement extends FormFieldElement {
	checked: boolean;
	value: string;
	readonly internals: ElementInternals;
	setValue(): void;
	formStateRestoreCallback(state: string): void;
}

const checkedState = "checked";
const uncheckedState = "unchecked";

/**
 * Champ coché ou non, libellé par son contenu.
 *
 * @param WebAwesomeBase - Classe du champ Web Awesome.
 */
export function toggleField(WebAwesomeBase: unknown): new () => ToggleFieldElement {
	return class extends (formField(WebAwesomeBase) as new () => ToggleFieldElement) {
		/** @internal */
		override get hasLabel(): boolean {
			return this.hasSlotController.test("[default]");
		}

		/**
		 * Web Awesome ne garde pas l'état coché : le bouton Précédent du navigateur le perdrait.
		 *
		 * @internal
		 */
		override setValue(): void {
			const state = this.checked ? checkedState : uncheckedState;
			this.internals.setFormValue(this.checked ? this.value : null, state);
		}

		/** @internal */
		override formStateRestoreCallback(state: string): void {
			this.checked = state === checkedState;
		}
	};
}
