import { describe, expect, it } from "vitest";

import { containsText } from "./search-text.js";

describe("containsText", () => {
	it.each([
		{ text: "Électricité", query: "elec", expected: true },
		{ text: "Electricite", query: "ÉLEC", expected: true },
		{ text: "Chauffage et plomberie", query: "plom", expected: true },
		{ text: "Maçonnerie", query: "macon", expected: true },
		{ text: "Toiture", query: "plom", expected: false },
	])("« $query » dans « $text » : $expected", ({ text, query, expected }) => {
		// when
		const isFound = containsText(text, query);
		// then
		expect(isFound).toBe(expected);
	});
});
