/**
 * Les deux bornes sont dans l'ordre. Un même jour l'est toujours quand l'une n'a pas d'heure : elle n'est pas minuit
 * (ADR-011).
 */
export function isInOrder(start: string, end: string): boolean {
	const commonLength = Math.min(start.length, end.length);
	return start.slice(0, commonLength) <= end.slice(0, commonLength);
}
