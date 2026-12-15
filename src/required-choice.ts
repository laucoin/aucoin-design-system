import type { WebAwesomeField } from "./form-field.js";

/** Vérification d'un champ, appelée par Web Awesome. */
export interface FieldValidator {
	observedAttributes?: string[];
	checkValidity(field: WebAwesomeField): {
		message: string;
		isValid: boolean;
		invalidKeys: (keyof ValidityStateFlags)[];
	};
}

interface ChoiceField {
	required: boolean;
	readonly readonly: boolean;
	/** Un choix est fait, et peut être envoyé. */
	readonly hasChoice: boolean;
}

/**
 * Vérification « obligatoire » d'un champ à options, à la place de celle de Web Awesome, qui ne regarde pas si le choix
 * existe encore. Un champ en lecture seule ne se vérifie pas : l'utilisateur ne pourrait rien y changer.
 */
const requiredChoice: FieldValidator = {
	observedAttributes: ["required"],
	checkValidity(field) {
		const { required, readonly, hasChoice } = field as unknown as ChoiceField;
		const isMissing = required && !readonly && !hasChoice;
		return { message: "", isValid: !isMissing, invalidKeys: isMissing ? ["valueMissing"] : [] };
	},
};

/** Remplace la vérification « obligatoire » parmi celles d'un champ Web Awesome. */
export function withRequiredChoice(validators: FieldValidator[]): FieldValidator[] {
	return [...validators.filter(({ observedAttributes }) => !observedAttributes?.includes("required")), requiredChoice];
}
