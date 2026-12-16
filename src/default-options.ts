import type { LitElement } from "lit";

/**
 * Fait retrouver sa valeur par défaut à une option retirée. Web Awesome lui remet la valeur notée au premier attribut
 * changé, donc souvent celle que l'application vient de retirer : cet appel fait noter les valeurs par défaut. À placer à
 * la fin du constructeur, une fois toutes les options posées.
 */
export function rememberDefaults(
	element: Pick<LitElement, "attributeChangedCallback"> & { initialReflectedProperties?: Map<PropertyKey, unknown> },
): void {
	element.attributeChangedCallback("", null, null);
	// Déjà lue dans l'attribut : la valeur de départ d'un champ n'est pas une valeur par défaut
	element.initialReflectedProperties?.delete("defaultValue");
}
