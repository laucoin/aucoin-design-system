import { describe, expect, it } from "vitest";

import { datePattern, readTypedDate, writeTypedDate } from "./typed-date.js";

describe("dates tapées", () => {
	it.each([
		{ text: "31/10/2026", language: "fr", expected: "2026-10-31" },
		{ text: "31102026", language: "fr", expected: "2026-10-31" },
		{ text: " 1-2-2026 ", language: "fr", expected: "2026-02-01" },
		{ text: "31.10.2026", language: "fr", expected: "2026-10-31" },
		{ text: "31 10 2026", language: "fr", expected: "2026-10-31" },
		{ text: "2026-10-31", language: "fr", expected: "2026-10-31" },
		{ text: "10312026", language: "en-US", expected: "2026-10-31" },
		{ text: "10/31/2026", language: "en", expected: "2026-10-31" },
		{ text: "31/10/2026", language: "en-GB", expected: "2026-10-31" },
		{ text: "29/02/2028", language: "fr", expected: "2028-02-29" },
	])("lit « $text » en $language : $expected", ({ text, language, expected }) => {
		expect(readTypedDate(text, language)).toBe(expected);
	});

	it.each([
		"",
		"31/02/2026",
		"29/02/2026",
		"31/10/26",
		"31/10",
		"10/31/2026",
		"31/10/2026/1",
		"demain",
		"31//10",
		"3110202",
	])("ne lit pas « %s » en français", (text) => {
		expect(readTypedDate(text, "fr")).toBeUndefined();
	});

	it.each([
		{ language: "fr", expected: "01/02/2026" },
		{ language: "en", expected: "02/01/2026" },
		{ language: "en-GB", expected: "01/02/2026" },
		{ language: "hu", expected: "2026. 02. 01." },
	])("s'écrit $expected en $language, et se relit", ({ language, expected }) => {
		expect(writeTypedDate("2026-02-01", language)).toBe(expected);
		expect(readTypedDate(expected, language)).toBe("2026-02-01");
	});

	it("garde quatre chiffres à une année ancienne", () => {
		expect(writeTypedDate("0987-02-01", "fr")).toBe("01/02/0987");
	});

	it("montre le modèle de la saisie", () => {
		expect(datePattern("fr", { day: "jj", month: "mm", year: "aaaa" })).toBe("jj/mm/aaaa");
		expect(datePattern("en", { day: "dd", month: "mm", year: "yyyy" })).toBe("mm/dd/yyyy");
	});
});
