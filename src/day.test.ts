import { describe, expect, it } from "vitest";

import {
	addDays,
	firstDayOfWeekIn,
	isDay,
	isMonth,
	moveMonths,
	sameDayIn,
	startOfWeek,
	weeksOf,
	writeDay,
} from "./day.js";

describe("jours du calendrier", () => {
	it.each([
		{ text: "2026-10-31", expected: true },
		{ text: "2026-02-29", expected: false },
		{ text: "2026-10-31T14:30", expected: false },
		{ text: "", expected: false },
	])("« $text » est un jour : $expected", ({ text, expected }) => {
		expect(isDay(text)).toBe(expected);
	});

	it.each([
		{ text: "2026-10", expected: true },
		{ text: "2026-13", expected: false },
		{ text: "2026-10-31", expected: false },
		{ text: "", expected: false },
	])("« $text » est un mois : $expected", ({ text, expected }) => {
		expect(isMonth(text)).toBe(expected);
	});

	it.each([
		{ day: "2026-10-31", count: 1, expected: "2026-11-01" },
		{ day: "2026-10-25", count: 1, expected: "2026-10-26" },
		{ day: "2026-01-01", count: -1, expected: "2025-12-31" },
		{ day: "2028-02-28", count: 1, expected: "2028-02-29" },
	])("$day, $count jour plus loin : $expected", ({ day, count, expected }) => {
		expect(addDays(day, count)).toBe(expected);
	});

	it.each([
		{ day: "2026-10-31", count: 1, expected: "2026-11-30" },
		{ day: "2026-03-31", count: -1, expected: "2026-02-28" },
		{ day: "2028-02-29", count: 12, expected: "2029-02-28" },
	])("$day, $count mois plus loin : $expected", ({ day, count, expected }) => {
		expect(moveMonths(day, count)).toBe(expected);
	});

	it("garde le même jour dans un autre mois, ou prend le dernier", () => {
		expect(sameDayIn("2027-02", "2026-10-14")).toBe("2027-02-14");
		expect(sameDayIn("2025-02", "2026-10-31")).toBe("2025-02-28");
	});

	it.each([
		{ day: "2026-10-14", firstDayOfWeek: 1, expected: "2026-10-12" },
		{ day: "2026-10-14", firstDayOfWeek: 0, expected: "2026-10-11" },
		{ day: "2026-10-18", firstDayOfWeek: 1, expected: "2026-10-12" },
	])("la semaine du $day commence le $expected", ({ day, firstDayOfWeek, expected }) => {
		expect(startOfWeek(day, firstDayOfWeek)).toBe(expected);
	});

	it("affiche six semaines entières, même pour un mois de quatre", () => {
		// when
		const weeks = weeksOf("2027-02", 1);
		// then
		expect(weeks.map((week) => week.length)).toEqual([7, 7, 7, 7, 7, 7]);
		expect(weeks[0]?.[0]).toBe("2027-02-01");
		expect(weeks[5]?.[6]).toBe("2027-03-14");
		expect(weeks.flat().filter((day) => day?.startsWith("2027-02"))).toHaveLength(28);
	});

	it("laisse vides les jours hors du calendrier", () => {
		expect(weeksOf("9999-12", 1).flat().filter(Boolean).at(-1)).toBe("9999-12-31");
		expect(weeksOf("9999-12", 1).flat()).toHaveLength(42);
		expect(weeksOf("0001-01", 0).flat()[0]).toBeUndefined();
		expect(addDays("9999-12-31", 1)).toBe("9999-12-31");
		expect(moveMonths("0001-01-15", -1)).toBe("0001-01-01");
		expect(isDay("0000-12-31")).toBe(false);
	});

	it("écrit un jour dans sa langue", () => {
		expect(writeDay("2026-10-14", "fr", { dateStyle: "full" })).toBe("mercredi 14 octobre 2026");
	});

	it.each([
		{ language: "fr", expected: 1 },
		{ language: "en-gb", expected: 1 },
		{ language: "en", expected: 0 },
		{ language: "en-us", expected: 0 },
	])("la semaine commence le jour $expected en $language", ({ language, expected }) => {
		expect(firstDayOfWeekIn(language)).toBe(expected);
	});
});
