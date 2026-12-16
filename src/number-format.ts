import { html, nothing, type TemplateResult } from "lit";

/** Nombre donné par l'application, en attribut ou en propriété ; `NaN` s'il est absent, vide ou illisible. */
export function readNumber(value: string | number | null | undefined): number {
	return value === undefined || value === null || String(value).trim() === "" ? Number.NaN : Number(value);
}

/** Texte mis en forme ou, quand les options sont incompatibles entre elles, rien et un avertissement. */
export function renderFormat(
	element: HTMLElement,
	lang: string,
	format: () => unknown,
): TemplateResult | typeof nothing {
	try {
		return html`<span lang=${lang}>${format()}</span>`;
	} catch (error) {
		if (!(error instanceof RangeError)) throw error;
		console.warn(`${element.localName} : ${error.message}`, element);
		return nothing;
	}
}
