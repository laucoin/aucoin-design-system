/** Jour du calendrier, avec ou sans heure, sans fuseau horaire (ADR-011). */
export interface CivilDate {
	/** Le jour et l'heure, lus et calculés en UTC : un changement d'heure n'y change rien. */
	moment: Date;
	hasTime: boolean;
}

const civilPattern = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/;
const instantPattern = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;
const minutesLength = "AAAA-MM-JJTHH:mm".length;

/** Lit `AAAA-MM-JJ` ou `AAAA-MM-JJTHH:mm`. Une date ou une heure qui n'existe pas n'est pas lue. */
export function parseCivilDate(text: string): CivilDate | undefined {
	if (!civilPattern.test(text)) return undefined;
	const hasTime = text.length === minutesLength;
	const moment = new Date(hasTime ? `${text}Z` : text);
	// Le 31 février deviendrait le 3 mars
	const isReal = !Number.isNaN(moment.getTime()) && moment.toISOString().startsWith(text);
	return isReal ? { moment, hasTime } : undefined;
}

/** Lit un instant ISO 8601, avec son fuseau : `2026-10-31T13:30:00Z`. */
export function parseInstant(text: string): Date | undefined {
	const civilPart = instantPattern.exec(text)?.[1];
	if (civilPart === undefined || !parseCivilDate(civilPart)) return undefined;
	const instant = new Date(text);
	return Number.isNaN(instant.getTime()) ? undefined : instant;
}

/** Ajoute des mois. Un mois après le 31 janvier : le dernier jour de février. */
export function addMonths(moment: Date, count: number): Date {
	const moved = new Date(moment);
	moved.setUTCMonth(moved.getUTCMonth() + count);
	if (moved.getUTCDate() !== moment.getUTCDate()) moved.setUTCDate(0);
	return moved;
}
