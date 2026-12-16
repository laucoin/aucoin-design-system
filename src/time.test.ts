import { describe, expect, it } from "vitest";

import { isTime, readTime, timeSlots, writeTime } from "./time.js";

describe("heures", () => {
	it.each([
		{ text: "9h30", expected: "09:30" },
		{ text: "09:30", expected: "09:30" },
		{ text: " 9 h 30 ", expected: "09:30" },
		{ text: "9.30", expected: "09:30" },
		{ text: "930", expected: "09:30" },
		{ text: "0930", expected: "09:30" },
		{ text: "9", expected: "09:00" },
		{ text: "9H", expected: "09:00" },
		{ text: "23:59", expected: "23:59" },
		{ text: "0:00", expected: "00:00" },
		{ text: "2:30 PM", expected: "14:30" },
		{ text: "2pm", expected: "14:00" },
		{ text: "12 a.m.", expected: "00:00" },
		{ text: "12:15 pm", expected: "12:15" },
	])("lit « $text » : $expected", ({ text, expected }) => {
		expect(readTime(text)).toBe(expected);
	});

	it.each(["", "25:00", "24:00", "9:60", "13 pm", "0 am", "midi", "9h30m", "12345"])("ne lit pas « %s »", (text) => {
		expect(readTime(text)).toBeUndefined();
	});

	it.each([
		{ text: "09:30", expected: true },
		{ text: "9:30", expected: false },
		{ text: "24:00", expected: false },
		{ text: "", expected: false },
	])("« $text » est une valeur : $expected", ({ text, expected }) => {
		expect(isTime(text)).toBe(expected);
	});

	it.each([
		{ language: "fr", expected: "14:30" },
		{ language: "en-gb", expected: "14:30" },
		{ language: "en", expected: "2:30 PM" },
	])("s'écrit $expected en $language, et se relit", ({ language, expected }) => {
		expect(writeTime("14:30", language)).toBe(expected);
		expect(readTime(expected)).toBe("14:30");
	});

	it("propose des créneaux entre deux bornes incluses", () => {
		expect(timeSlots(30, { min: "08:00", max: "09:30" })).toEqual(["08:00", "08:30", "09:00", "09:30"]);
		expect(timeSlots(30, { min: undefined, max: undefined })).toHaveLength(48);
		expect(timeSlots(45, { min: "23:00", max: undefined })).toEqual(["23:15"]);
		expect(timeSlots(30, { min: "10:00", max: "09:00" })).toEqual([]);
	});
});
