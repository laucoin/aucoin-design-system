/** Valeurs acceptées par un champ : ses bornes, et l'écart entre deux valeurs. */
interface StepRange {
	min: number | undefined;
	max: number | undefined;
	step: number;
}

const significantDigits = 15;

/** Retire l'erreur du calcul binaire : 0,1 + 0,2 donne 0,3 et non 0,30000000000000004. */
export function withoutRoundingError(value: number): number {
	return Number(value.toPrecision(significantDigits));
}

/** Valeurs acceptées juste avant et juste après une valeur qui ne l'est pas. */
export function nearestSteps(value: number, { min = 0, max = Infinity, step }: StepRange): number[] {
	const stepCount = Math.floor((value - min) / step);
	return [stepCount, stepCount + 1]
		.map((count) => withoutRoundingError(min + count * step))
		.filter((near) => near <= max);
}
