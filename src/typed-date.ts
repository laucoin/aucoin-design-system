import { type Day, isDay } from "./day.js";

type DatePart = "day" | "month" | "year";

const digitCounts: Record<DatePart, number> = { day: 2, month: 2, year: 4 };
const joinedPattern = /^\d{8}$/;
const separators = /[\s./-]+/;
const trailingSeparators = /[\s./-]+$/;
/** Date des exemples : son jour ne peut pas être un mois. */
export const exampleDay: Day = "2026-10-31";

/** Jour, mois, année et séparateurs d'une date, dans l'ordre d'une langue. */
function datePieces(day: Day, language: string): Intl.DateTimeFormatPart[] {
	const format = new Intl.DateTimeFormat(language, {
		calendar: "gregory",
		numberingSystem: "latn",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC",
	});
	return format.formatToParts(new Date(`${day}T00:00Z`));
}

function isDatePart(type: string): type is DatePart {
	return type in digitCounts;
}

function partsOrder(language: string): DatePart[] {
	return datePieces(exampleDay, language)
		.map(({ type }) => type)
		.filter(isDatePart);
}

/** Une date tapée d'un trait, sans séparateur, est complète à son dernier chiffre. */
export function isJoinedDate(text: string): boolean {
	return joinedPattern.test(text);
}

/**
 * Lit une date tapée dans l'ordre de la langue : `31/10/2026`, `1-2-2026` ou `31102026` en français. L'année s'écrit
 * sur quatre chiffres : sur deux, le siècle serait deviné. Une date collée en `AAAA-MM-JJ` est lue dans toutes les
 * langues.
 */
export function readTypedDate(text: string, language: string): Day | undefined {
	// Certaines langues finissent une date par un point
	const trimmed = text.trim().replace(trailingSeparators, "");
	if (isDay(trimmed)) return trimmed;
	const order = partsOrder(language);
	const pieces = isJoinedDate(trimmed) ? splitJoinedDate(trimmed, order) : trimmed.split(separators);
	if (pieces.length !== order.length || pieces.some((piece) => !/^\d+$/.test(piece))) return undefined;
	const piece = (part: DatePart) => pieces[order.indexOf(part)] ?? "";
	if (piece("year").length !== digitCounts.year) return undefined;
	const day = `${piece("year")}-${piece("month").padStart(2, "0")}-${piece("day").padStart(2, "0")}`;
	return isDay(day) ? day : undefined;
}

function splitJoinedDate(digits: string, order: DatePart[]): string[] {
	let start = 0;
	return order.map((part) => digits.slice(start, (start += digitCounts[part])));
}

/** Écrit une date comme elle se tape : `31/10/2026` en français, `10/31/2026` en anglais américain. */
export function writeTypedDate(day: Day, language: string): string {
	return datePieces(day, language)
		.map(({ type, value }) => (isDatePart(type) ? value.padStart(digitCounts[type], "0") : value))
		.join("");
}

/** Modèle de la saisie, `jj/mm/aaaa` en français. */
export function datePattern(language: string, letters: Record<DatePart, string>): string {
	return datePieces(exampleDay, language)
		.map(({ type, value }) => (isDatePart(type) ? letters[type] : value))
		.join("");
}
