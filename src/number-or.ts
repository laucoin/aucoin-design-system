/** Nombre donné par l'application, en texte ou non ; `fallback` quand ce n'en est pas un. */
export function numberOr(value: unknown, fallback: number): number {
	const isMissing = value === null || value === undefined || value === "";
	const number = isMissing ? NaN : Number(value);
	return Number.isFinite(number) ? number : fallback;
}
