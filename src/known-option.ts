/** Valeur d'une option si elle est connue. Une option retirée ou mal écrite vaut celle par défaut. */
export function knownOption<Option extends string, Fallback>(
	given: string | null | undefined,
	options: readonly Option[],
	fallback: Fallback,
): Option | Fallback {
	return options.find((option) => option === given) ?? fallback;
}
