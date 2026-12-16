import { css, LitElement, type PropertyValues } from "lit";

import { associateWithForm } from "./form-associated-group.js";
import { formField } from "./form-field.js";
import { formFieldStyles } from "./form-field-styles.js";

/** Ce que le contrat des champs attend de l'élément de Web Awesome, quand il n'y en a pas. */
class FieldElement extends LitElement {
	readonly internals = this.attachInternals();

	readonly customStates = {
		set: (state: string, isActive: boolean): void => {
			if (isActive) this.internals.states.add(state);
			else this.internals.states.delete(state);
		},
	};

	readonly hasSlotController = {
		test: (name: string): boolean => this.querySelector(`:scope > [slot="${name}"]`) !== null,
	};

	// Un framework peut ajouter un slot après le premier affichage
	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		super.firstUpdated(changedProperties);
		this.shadowRoot?.addEventListener("slotchange", () => {
			this.requestUpdate();
		});
	}
}

/** Champ que Web Awesome n'offre pas, ou pas comme un champ : il rend lui-même son libellé, son aide et son contrôle. */
export const OwnField = formField(associateWithForm(FieldElement));

/** Libellé, aide et erreur d'un champ `OwnField`, comme ceux de Web Awesome. */
export const ownFieldStyles = css`
	${formFieldStyles}

	:host {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		color: var(--wa-color-text-normal);
		font-size: var(--wa-form-control-value-font-size, var(--wa-font-size-m));
	}

	:host([size="small"]) {
		font-size: var(--wa-font-size-s);
	}

	:host([size="large"]) {
		font-size: var(--wa-font-size-l);
	}

	#label {
		margin-block-end: 0.5em;
		color: var(--wa-form-control-label-color);
		font-weight: var(--wa-form-control-label-font-weight);
		line-height: var(--wa-form-control-label-line-height);
		overflow-wrap: anywhere;
	}

	:host([required]) #label::after {
		content: var(--wa-form-control-required-content);
		margin-inline-start: var(--wa-form-control-required-content-offset);
		color: var(--wa-form-control-required-content-color);
	}

	#hint {
		margin-block-start: 0.5em;
		color: var(--wa-form-control-hint-color);
		font-size: var(--wa-font-size-xs);
		font-weight: var(--wa-form-control-hint-font-weight);
		line-height: var(--wa-form-control-hint-line-height);
		overflow-wrap: anywhere;
	}

	:is(#label, #hint, ads-field-error) {
		max-inline-size: 100%;
	}
`;
