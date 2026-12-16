import { expect, it } from "vitest";

import { isInOrder, readPeriod, writePeriod } from "./period.js";

it.each([
	{ start: "2026-10-12", end: "2026-10-15", expected: true },
	{ start: "2026-10-12", end: "2026-10-12", expected: true },
	{ start: "2026-10-12", end: "2026-10-11", expected: false },
	{ start: "2026-10-12T17:00", end: "2026-10-12T09:00", expected: false },
	{ start: "2026-10-12T09:00", end: "2026-10-12T09:00", expected: true },
	{ start: "2026-10-12T17:00", end: "2026-10-12", expected: true },
	{ start: "2026-10-12", end: "2026-10-12T09:00", expected: true },
	{ start: "2026-10-12T17:00", end: "2026-10-11", expected: false },
])("la période de $start à $end est dans l'ordre : $expected", ({ start, end, expected }) => {
	expect(isInOrder(start, end)).toBe(expected);
});

it.each([
	{ start: "2026-10-12", end: "2026-10-11" },
	{ start: "2026-02-31", end: "2026-03-11" },
	{ start: "2026-10-12", end: "" },
])("ne lit pas la période de « $start » à « $end »", ({ start, end }) => {
	expect(readPeriod(start, end)).toBeUndefined();
});

it.each([
	{ start: "2026-10-10", end: "2026-10-20", language: "fr", expected: "10–20 oct. 2026" },
	{ start: "2026-10-10", end: "2026-10-10", language: "fr", expected: "10 oct. 2026" },
	{ start: "2026-09-25", end: "2026-10-05", language: "en", expected: "Sep 25 – Oct 5, 2026" },
	{ start: "2026-10-10T09:00", end: "2026-10-12", language: "fr", expected: "10 oct. 2026, 09:00 – 12 oct. 2026" },
	{ start: "2026-10-10T09:00", end: "2026-10-10T18:30", language: "fr", expected: "10 oct. 2026, 09:00 – 18:30" },
])("écrit la période de $start à $end en $language", ({ start, end, language, expected }) => {
	// given
	const period = readPeriod(start, end);
	// when
	const text = period && writePeriod(period, language);
	// then
	expect(text?.replace(/\s/g, " ")).toBe(expected);
});
