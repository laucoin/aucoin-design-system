import { type CivilDate, parseCivilDate } from "./civil-date.js";

/**
 * Les deux bornes sont dans l'ordre. Un même jour l'est toujours quand l'une n'a pas d'heure : elle n'est pas minuit
 * (ADR-011).
 */
export function isInOrder(start: string, end: string): boolean {
	const commonLength = Math.min(start.length, end.length);
	return start.slice(0, commonLength) <= end.slice(0, commonLength);
}

/** Deux dates lisibles, dans l'ordre. */
export interface Period {
	start: CivilDate;
	end: CivilDate;
}

/** Lit une période ; rien si une date est illisible ou si la fin précède le début. */
export function readPeriod(start: string, end: string): Period | undefined {
	const first = parseCivilDate(start);
	const last = parseCivilDate(end);
	return first && last && isInOrder(start, end) ? { start: first, end: last } : undefined;
}

function formatFor({ hasTime }: CivilDate, language: string): Intl.DateTimeFormat {
	const timeStyle = hasTime ? "short" : undefined;
	return new Intl.DateTimeFormat(language, { dateStyle: "medium", timeStyle, calendar: "gregory", timeZone: "UTC" });
}

/** Écrit une date en court, avec son heure si elle en a une : « 10 oct. 2026 ». */
export function writeShortDate(date: CivilDate, language: string): string {
	return formatFor(date, language).format(date.moment);
}

/** Écrit une période en court : « 10–20 oct. 2026 ». */
export function writePeriod({ start, end }: Period, language: string): string {
	return start.hasTime === end.hasTime
		? formatFor(start, language).formatRange(start.moment, end.moment)
		: `${writeShortDate(start, language)} – ${writeShortDate(end, language)}`;
}
