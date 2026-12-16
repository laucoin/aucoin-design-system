import { addMonths, parseCivilDate } from "./civil-date.js";

/** Jour `AAAA-MM-JJ` (ADR-011). Deux jours se comparent comme deux textes. */
export type Day = string;

/** Mois `AAAA-MM`. */
export type Month = string;

const dayLength = "AAAA-MM-JJ".length;
const monthLength = "AAAA-MM".length;
export const daysInWeek = 7;
export const monthsInYear = 12;
/** Six semaines tiennent tous les mois : la hauteur du calendrier ne change pas d'un mois à l'autre. */
const shownWeeks = 6;
const dayDuration = 86_400_000;

const toMoment = (day: Day) => new Date(`${day}T00:00Z`);

/** Premier et dernier jours qui s'écrivent `AAAA-MM-JJ`. */
export const firstDay: Day = "0001-01-01";
export const lastDay: Day = "9999-12-31";

/** Au-delà des bornes du calendrier, la borne. */
function toDay(moment: Date): Day {
	if (moment < toMoment(firstDay)) return firstDay;
	return moment > toMoment(lastDay) ? lastDay : moment.toISOString().slice(0, dayLength);
}

export function isDay(text: string): boolean {
	return parseCivilDate(text)?.hasTime === false && text >= firstDay;
}

export function isMonth(text: string): boolean {
	return isDay(`${text}-01`);
}

/** Jour courant de l'appareil. */
export function today(): Day {
	const now = new Date();
	return toDay(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
}

export function monthOf(day: Day): Month {
	return day.slice(0, monthLength);
}

export function addDays(day: Day, count: number): Day {
	const moment = toMoment(day);
	moment.setUTCDate(moment.getUTCDate() + count);
	return toDay(moment);
}

export function moveMonths(day: Day, count: number): Day {
	return toDay(addMonths(toMoment(day), count));
}

/** Même jour dans un autre mois, ou son dernier jour. */
export function sameDayIn(month: Month, day: Day): Day {
	const first = toMoment(`${month}-01`);
	const from = toMoment(day);
	const monthsBetween =
		(first.getUTCFullYear() - from.getUTCFullYear()) * monthsInYear + first.getUTCMonth() - from.getUTCMonth();
	return moveMonths(day, monthsBetween);
}

/** Premier jour de la semaine d'un jour. `firstDayOfWeek` : 0 pour dimanche, 1 pour lundi. */
export function startOfWeek(day: Day, firstDayOfWeek: number): Day {
	return addDays(day, -daysSinceWeekStart(day, firstDayOfWeek));
}

function daysSinceWeekStart(day: Day, firstDayOfWeek: number): number {
	return (toMoment(day).getUTCDay() - firstDayOfWeek + daysInWeek) % daysInWeek;
}

/**
 * Semaines affichées pour un mois, complétées par les jours des mois voisins ; rien à la place d'un jour hors
 * calendrier.
 */
export function weeksOf(month: Month, firstDayOfWeek: number): (Day | undefined)[][] {
	const start = toMoment(`${month}-01`);
	start.setUTCDate(1 - daysSinceWeekStart(`${month}-01`, firstDayOfWeek));
	const dayAt = (count: number) => {
		const moment = new Date(start.getTime() + count * dayDuration);
		const day = toDay(moment);
		return toMoment(day).getTime() === moment.getTime() ? day : undefined;
	};
	return Array.from({ length: shownWeeks }, (_week, week) =>
		Array.from({ length: daysInWeek }, (_day, position) => dayAt(week * daysInWeek + position)),
	);
}

/** Écrit un jour dans une langue. */
export function writeDay(day: Day, language: string, options: Intl.DateTimeFormatOptions): string {
	return new Intl.DateTimeFormat(language, { ...options, calendar: "gregory", timeZone: "UTC" }).format(toMoment(day));
}

/** Option `first-day-of-week` d'un composant : un attribut vide est absent, pas un dimanche. */
export const firstDayOfWeekProperty = {
	attribute: "first-day-of-week",
	reflect: true,
	converter: (text: string | null): number | undefined => (text ? Number(text) : undefined),
};

const regionsFromSunday = ["US", "CA", "MX", "BR", "JP", "IN", "IL"];

/** Premier jour de la semaine d'une langue : 1, lundi, en français ; 0, dimanche, en anglais américain. */
export function firstDayOfWeekIn(language: string): number {
	const locale = new Intl.Locale(language).maximize() as Intl.Locale & { getWeekInfo?: () => { firstDay: number } };
	// Tous les navigateurs ne donnent pas la semaine d'une langue
	const firstDay = locale.getWeekInfo?.().firstDay ?? (regionsFromSunday.includes(locale.region ?? "") ? 0 : 1);
	return firstDay % daysInWeek;
}
