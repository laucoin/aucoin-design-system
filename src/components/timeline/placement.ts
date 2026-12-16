import type { CivilDate } from "../../civil-date.js";
import type { Period } from "../../period.js";

/** Bords d'une période sur la frise, en pourcentage de sa largeur. */
export interface Place {
	from: number;
	to: number;
}

const minuteLength = 60_000;
const dayLength = 24 * 60 * minuteLength;

/** Part de la frise sous laquelle une période ne se verrait plus. */
const smallestLength = 2;

/** Place une période sur la frise, coupée au cadre ; rien si elle est en dehors. */
export function placeOn(frame: Period, period: Period): Place | undefined {
	const [frameStart, frameEnd] = edgesOf(frame);
	const [start, end] = edgesOf(period);
	if (end <= frameStart || start >= frameEnd) return undefined;
	const shareOf = (moment: number) =>
		(100 * (Math.min(Math.max(moment, frameStart), frameEnd) - frameStart)) / (frameEnd - frameStart);
	return widen({ from: shareOf(start), to: shareOf(end) });
}

/** Une période d'un instant dure une minute, pour avoir une place. */
function edgesOf({ start, end }: Period): [start: number, end: number] {
	const from = start.moment.getTime();
	return [from, Math.max(endOf(end), from + minuteLength)];
}

/** Un jour sans heure est inclus en entier. */
function endOf({ moment, hasTime }: CivilDate): number {
	return moment.getTime() + (hasTime ? 0 : dayLength);
}

function widen({ from, to }: Place): Place {
	if (to - from >= smallestLength) return { from, to };
	const start = Math.min(from, 100 - smallestLength);
	return { from: start, to: start + smallestLength };
}

/** Répartit des périodes sur des rangées, sans que deux se recouvrent. Chacune va sur la première où elle tient. */
export function toRows<Placed extends { place: Place }>(periods: readonly Placed[]): Placed[][] {
	const rows: Placed[][] = [];
	for (const period of [...periods].sort((first, second) => first.place.from - second.place.from)) {
		const freeRow = rows.find((row) => (row.at(-1)?.place.to ?? 0) <= period.place.from);
		if (freeRow) freeRow.push(period);
		else rows.push([period]);
	}
	return rows;
}
