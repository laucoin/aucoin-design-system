import { addMonths, parseCivilDate } from "./civil-date.js";

/** Unités d'une durée, de la plus grande à la plus petite. */
export const durationUnits = ["year", "month", "day", "hour", "minute", "second"] as const;

export type DurationUnit = (typeof durationUnits)[number];

/** Nombre de chaque unité. Une unité absente n'a pas été donnée ; à zéro, elle l'a été. */
export type Duration = Partial<Record<DurationUnit, number>>;

export const daysInWeek = 7;
const monthsInYear = 12;
const minuteLength = 60_000;
const hourLength = 60 * minuteLength;
const dayLength = 24 * hourLength;

const highestAmount = 999_999_999;

const durationPattern =
	/^P(?=.)(?:(?<year>\d{1,9})Y)?(?:(?<month>\d{1,9})M)?(?:(?<week>\d{1,9})W)?(?:(?<day>\d{1,9})D)?(?:T(?=.)(?:(?<hour>\d{1,9})H)?(?:(?<minute>\d{1,9})M)?(?:(?<second>\d{1,9})S)?)?$/;

/** Lit une durée ISO 8601, `P2DT3H30M`, sans convertir une unité dans une autre. Les semaines deviennent des jours. */
export function parseDuration(text: string): Duration | undefined {
	const amounts = durationPattern.exec(text)?.groups;
	if (!amounts) return undefined;
	const duration: Duration = {};
	for (const unit of durationUnits) {
		if (amounts[unit] !== undefined) duration[unit] = Number(amounts[unit]);
	}
	if (amounts.week !== undefined) duration.day = (duration.day ?? 0) + Number(amounts.week) * daysInWeek;
	// Des semaines en jours peuvent dépasser ce qui se relit
	return (duration.day ?? 0) <= highestAmount ? duration : undefined;
}

/** Écrit une durée en ISO 8601, avec chaque unité donnée. Sans aucune, rien. */
export function formatDuration(duration: Duration): string {
	const write = (units: readonly DurationUnit[]) =>
		units
			.filter((unit) => duration[unit] !== undefined)
			.map((unit) => `${String(duration[unit])}${unit.charAt(0).toUpperCase()}`)
			.join("");
	const date = write(["year", "month", "day"]);
	const time = write(["hour", "minute", "second"]);
	return date || time ? `P${date}${time && `T${time}`}` : "";
}

/**
 * Durée entre deux dates `AAAA-MM-JJ` ou `AAAA-MM-JJTHH:mm`, en années, mois et jours du calendrier, puis en heures et
 * minutes si les deux ont une heure. Sinon, elle se compte en jours entiers, le dernier inclus (ADR-011). Rien si une
 * date est illisible ou si la fin précède le début.
 */
export function durationBetween(start: string, end: string): Duration | undefined {
	const from = parseCivilDate(start);
	const to = parseCivilDate(end);
	if (!from || !to) return undefined;
	return from.hasTime && to.hasTime
		? exactDuration(from.moment, to.moment)
		: wholeDays(startOfDay(from.moment), startOfDay(to.moment));
}

function exactDuration(start: Date, end: Date): Duration | undefined {
	if (end < start) return undefined;
	const { duration, rest } = splitCalendar(start, end);
	return {
		...duration,
		hour: Math.floor(rest / hourLength),
		minute: Math.floor((rest % hourLength) / minuteLength),
	};
}

function wholeDays(firstDay: Date, lastDay: Date): Duration | undefined {
	if (lastDay < firstDay) return undefined;
	return splitCalendar(firstDay, new Date(lastDay.getTime() + dayLength)).duration;
}

function startOfDay(moment: Date): Date {
	return new Date(Date.UTC(moment.getUTCFullYear(), moment.getUTCMonth(), moment.getUTCDate()));
}

/** Années et mois entiers, seulement s'il y en a, puis jours ; `rest` est ce qui reste après eux. */
function splitCalendar(start: Date, end: Date): { duration: Duration; rest: number } {
	const months = wholeMonthsBetween(start, end);
	const days = end.getTime() - addMonths(start, months).getTime();
	const duration: Duration = { day: Math.floor(days / dayLength) };
	if (months >= monthsInYear) duration.year = Math.floor(months / monthsInYear);
	if (months % monthsInYear > 0) duration.month = months % monthsInYear;
	return { duration, rest: days % dayLength };
}

function wholeMonthsBetween(start: Date, end: Date): number {
	const months =
		(end.getUTCFullYear() - start.getUTCFullYear()) * monthsInYear + end.getUTCMonth() - start.getUTCMonth();
	return addMonths(start, months) > end ? months - 1 : months;
}
