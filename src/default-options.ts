import type { LitElement } from "lit";

/**
 * Fait retrouver sa valeur par défaut à une option retirée. Web Awesome lui remet la valeur notée au premier attribut
 * changé, donc souvent celle que l'application vient de retirer : cet appel fait noter les valeurs par défaut. À placer à
 * la fin du constructeur, une fois toutes les options posées.
 */
export function rememberDefaults(element: Pick<LitElement, "attributeChangedCallback">): void {
	element.attributeChangedCallback("", null, null);
}
