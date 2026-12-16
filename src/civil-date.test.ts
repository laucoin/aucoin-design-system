import { describe, expect, it } from "vitest";

import { parseCivilDate, parseInstant } from "./civil-date.js";

describe("parseCivilDate", () => {
	it.each([
		{ text: "2026-10-31", moment: "2026-10-31T00:00:00.000Z", hasTime: false },
		{ text: "2026-10-31T14:30", moment: "2026-10-31T14:30:00.000Z", hasTime: true },
		{ text: "2026-10-31T00:00", moment: "2026-10-31T00:00:00.000Z", hasTime: true },
		{ text: "2028-02-29", moment: "2028-02-29T00:00:00.000Z", hasTime: false },
	])("lit $text", ({ text, moment, hasTime }) => {
		expect(parseCivilDate(text)).toEqual({ moment: new Date(moment), hasTime });
	});

	it.each([
		"",
		"demain",
		"31/10/2026",
		"2026-02-29",
		"2026-02-31",
		"2026-13-01",
		"2026-10-31T24:00",
		"2026-10-31T14:60",
		"2026-10-31T14:30Z",
	])("refuse « %s »", (text) => {
		expect(parseCivilDate(text)).toBeUndefined();
	});
});

describe("parseInstant", () => {
	it.each(["2026-10-31T13:30:00Z", "2026-10-31T13:30Z", "2026-10-31T13:30:00.000Z", "2026-10-31T14:30:00+01:00"])(
		"lit %s",
		(text) => {
			expect(parseInstant(text)).toEqual(new Date(Date.UTC(2026, 9, 31, 13, 30)));
		},
	);

	it.each(["", "2026-10-31", "2026-10-31T13:30", "2026-02-31T13:30Z", "2026-10-31T13:30:00+99:00"])(
		"refuse « %s »",
		(text) => {
			expect(parseInstant(text)).toBeUndefined();
		},
	);
});
