/** Heure `HH:mm`, sur 24 heures (ADR-011). Deux heures se comparent comme deux textes. */
export type Time = string;

const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;
// 9, 9h, 9h30, 9:30, 9.30, 930, 0930, puis am ou pm
const typedPattern = /^(\d{1,2})(?:\s*[:h.]\s*(\d{1,2})?|(\d{2}))?\s*(?:([ap])\.?\s*m\.?)?$/i;
const hoursInHalfDay = 12;
const minutesInHour = 60;
const minutesInDay = 24 * minutesInHour;

const twoDigits = (count: number) => String(count).padStart(2, "0");

export function isTime(text: string): boolean {
	return timePattern.test(text);
}

/** Lit une heure comme on l'écrit : `9h30`, `09:30`, `930`, `9:30 pm`. */
export function readTime(text: string): Time | undefined {
	const match = typedPattern.exec(text.trim());
	if (!match) return undefined;
	const [, typedHour, typedMinutes, joinedMinutes, half] = match;
	const hour = half ? hourOfHalfDay(Number(typedHour), half.toLowerCase() === "p") : Number(typedHour);
	const time = `${twoDigits(hour)}:${twoDigits(Number(typedMinutes ?? joinedMinutes ?? 0))}`;
	return isTime(time) ? time : undefined;
}

/** Midi est 12 pm, minuit 12 am. Au-delà de 12, l'heure n'existe pas. */
function hourOfHalfDay(hour: number, isAfternoon: boolean): number {
	if (hour < 1 || hour > hoursInHalfDay) return Number.NaN;
	return (hour % hoursInHalfDay) + (isAfternoon ? hoursInHalfDay : 0);
}

/** Écrit une heure dans une langue : `14:30` en français, `2:30 PM` en anglais américain. */
export function writeTime(time: Time, language: string): string {
	const format = new Intl.DateTimeFormat(language, { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
	if (!format.resolvedOptions().hour12) return time;
	// L'espace fine insécable de certains navigateurs ne se tape pas
	return format.format(new Date(`2026-01-01T${time}Z`)).replace(/\s/g, " ");
}

interface TimeLimits {
	min: Time | undefined;
	max: Time | undefined;
}

/** Heures d'une journée, toutes les `step` minutes, entre deux bornes incluses. */
export function timeSlots(step: number, { min, max }: TimeLimits): Time[] {
	return Array.from({ length: Math.ceil(minutesInDay / step) }, (_slot, index) => {
		const minutes = index * step;
		return `${twoDigits(Math.floor(minutes / minutesInHour))}:${twoDigits(minutes % minutesInHour)}`;
	}).filter((slot) => (!min || slot >= min) && (!max || slot <= max));
}
