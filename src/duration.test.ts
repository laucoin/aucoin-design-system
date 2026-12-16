import { afterEach, describe, expect, it } from "vitest";

import { durationBetween, formatDuration, parseDuration } from "./duration.js";
import { emulateTimeZone } from "./testing/time-zone.js";

describe("parseDuration", () => {
	it.each([
		{ text: "P2DT3H30M", duration: { day: 2, hour: 3, minute: 30 } },
		{ text: "P1M", duration: { month: 1 } },
		{ text: "PT1M", duration: { minute: 1 } },
		{ text: "PT90M", duration: { minute: 90 } },
		{ text: "PT0M", duration: { minute: 0 } },
		{ text: "P2W", duration: { day: 14 } },
		{ text: "P1W2D", duration: { day: 9 } },
		{ text: "P1Y2M3DT4H5M6S", duration: { year: 1, month: 2, day: 3, hour: 4, minute: 5, second: 6 } },
	])("lit $text", ({ text, duration }) => {
		expect(parseDuration(text)).toEqual(duration);
	});

	it.each([
		"",
		"P",
		"PT",
		"P1DT",
		"2 heures",
		"PT-1H",
		"-PT1H",
		"PT1.5H",
		"P1234567890D",
		"P999999999W",
		"PT1H30",
		"P1H",
	])("refuse « %s »", (text) => {
		expect(parseDuration(text)).toBeUndefined();
	});
});

describe("formatDuration", () => {
	it.each(["P2DT3H30M", "PT90M", "PT0M", "P1M", "P1Y2M3DT4H5M6S"])("réécrit %s à l'identique", (text) => {
		expect(formatDuration(parseDuration(text) ?? {})).toBe(text);
	});

	it("n'écrit rien sans unité", () => {
		expect(formatDuration({})).toBe("");
	});
});

describe("durationBetween", () => {
	afterEach(async () => {
		await emulateTimeZone("");
	});

	it.each([
		{ start: "2026-10-12", end: "2026-10-12", expected: "P1D" },
		{ start: "2026-10-12", end: "2026-10-15", expected: "P4D" },
		{ start: "2026-10-20", end: "2026-11-05", expected: "P17D" },
		{ start: "2026-01-01", end: "2026-01-31", expected: "P1M0D" },
		{ start: "2026-01-31", end: "2026-03-01", expected: "P1M2D" },
		{ start: "2025-10-12", end: "2026-10-11", expected: "P1Y0D" },
		{ start: "2026-10-12T09:00", end: "2026-10-12T17:30", expected: "P0DT8H30M" },
		{ start: "2026-10-12T09:00", end: "2026-10-12T09:00", expected: "P0DT0H0M" },
		{ start: "2026-10-12T18:00", end: "2026-10-12", expected: "P1D" },
		{ start: "2026-10-12", end: "2026-10-12T09:00", expected: "P1D" },
		{ start: "2026-10-12T18:00", end: "2026-10-13", expected: "P2D" },
		{ start: "2026-10-24T12:00", end: "2026-10-26T12:00", expected: "P2DT0H0M" },
	])("du $start au $end : $expected, malgré le changement d'heure", async ({ start, end, expected }) => {
		await emulateTimeZone("Europe/Paris");
		expect(formatDuration(durationBetween(start, end) ?? {})).toBe(expected);
	});

	it.each([
		{ start: "2026-10-15", end: "2026-10-14" },
		{ start: "2026-10-12T09:00", end: "2026-10-12T08:59" },
		{ start: "2026-10-12", end: "" },
		{ start: "2026-02-31", end: "2026-03-12" },
	])("refuse la période du $start au « $end »", ({ start, end }) => {
		expect(durationBetween(start, end)).toBeUndefined();
	});
});
