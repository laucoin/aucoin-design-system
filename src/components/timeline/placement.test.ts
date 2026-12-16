import { describe, expect, it } from "vitest";

import { type Period, readPeriod } from "../../period.js";
import { placeOn, toRows } from "./placement.js";

function period(start: string, end: string): Period {
	const read = readPeriod(start, end);
	if (!read) throw new Error(`Période de ${start} à ${end} illisible`);
	return read;
}

const october = period("2026-10-01", "2026-10-31");
const dayShare = 100 / 31;

describe("placeOn", () => {
	it.each([
		{ name: "du 10 au 20, jours inclus", start: "2026-10-10", end: "2026-10-20", from: 9, to: 20 },
		{ name: "coupée au début", start: "2026-09-25", end: "2026-10-05", from: 0, to: 5 },
		{ name: "coupée à la fin", start: "2026-10-30", end: "2026-11-05", from: 29, to: 31 },
		{ name: "plus longue que le cadre", start: "2026-09-01", end: "2026-11-30", from: 0, to: 31 },
		{ name: "à l'heure près", start: "2026-10-01T12:00", end: "2026-10-03T12:00", from: 0.5, to: 2.5 },
	])("place une période $name", ({ start, end, from, to }) => {
		// when
		const place = placeOn(october, period(start, end));
		// then
		expect(place?.from).toBeCloseTo(from * dayShare);
		expect(place?.to).toBeCloseTo(to * dayShare);
	});

	it.each([
		{ start: "2026-09-01", end: "2026-09-30" },
		{ start: "2026-11-01", end: "2026-11-05" },
	])("ne place pas une période du $start au $end, qui touche le cadre", ({ start, end }) => {
		expect(placeOn(october, period(start, end))).toBeUndefined();
	});

	it("garde visible une période très courte, sans sortir du cadre", () => {
		// when
		const place = placeOn(october, period("2026-10-31T23:59", "2026-10-31T23:59"));
		// then
		expect(place).toEqual({ from: 98, to: 100 });
	});
});

describe("toRows", () => {
	const rowsOf = (...periods: [start: string, end: string][]) =>
		toRows(
			periods.flatMap(([start, end]) => {
				const place = placeOn(october, period(start, end));
				return place ? [{ start, place }] : [];
			}),
		).map((row) => row.map(({ start }) => start));

	it("sépare deux périodes qui se croisent", () => {
		expect(rowsOf(["2026-10-05", "2026-10-15"], ["2026-10-15", "2026-10-20"])).toEqual([
			["2026-10-05"],
			["2026-10-15"],
		]);
	});

	it("laisse sur une rangée deux périodes qui se suivent", () => {
		expect(rowsOf(["2026-10-15", "2026-10-20"], ["2026-10-05", "2026-10-14"])).toEqual([["2026-10-05", "2026-10-15"]]);
	});

	it("sépare deux périodes trop courtes pour se suivre", () => {
		expect(rowsOf(["2026-10-05T08:00", "2026-10-05T09:00"], ["2026-10-05T09:00", "2026-10-05T10:00"])).toHaveLength(2);
	});
});
