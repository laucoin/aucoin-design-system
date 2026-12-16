import { describe, expect, it } from "vitest";

import { applyMask, maskedCaret, maskExample, maskPattern } from "./input-mask.js";

const phone = "99 99 99 99 99";
const plate = "aa-999-aa";

describe("masque de saisie", () => {
	it.each([
		{ text: "0612345678", mask: phone, expected: "06 12 34 56 78" },
		{ text: "06.12.34.56.78", mask: phone, expected: "06 12 34 56 78" },
		{ text: "06 1", mask: phone, expected: "06 1" },
		{ text: "06", mask: phone, expected: "06" },
		{ text: "06 12 34 56 78 9", mask: phone, expected: "06 12 34 56 78" },
		{ text: "", mask: phone, expected: "" },
		{ text: "ab123cd", mask: plate, expected: "ab-123-cd" },
		{ text: "1é-2", mask: "a*-9", expected: "é2" },
		{ text: "6", mask: "+33 9 99", expected: "+33 6" },
		{ text: "+33 61", mask: "+33 9 99", expected: "+33 6 1" },
		{ text: "387", mask: "+33 9 99", expected: "+33 3 87" },
		{ text: "+3", mask: "+33 9 99", expected: "+3" },
		{ text: "06 ", mask: phone, expected: "06 " },
	])("met « $text » au format $mask", ({ text, mask, expected }) => {
		// when
		const formatted = applyMask(text, mask);
		// then
		expect(formatted).toBe(expected);
	});

	it.each([
		{ action: "après un séparateur ajouté", text: "061", caret: 3, expected: "06 1".length },
		{ action: "au milieu d'une insertion", text: "069 12 34", caret: 3, expected: "06 9".length },
		{ action: "avant un séparateur effacé", text: "0612 34", caret: 2, expected: "06".length },
		{ action: "au début", text: "06 12", caret: 0, expected: 0 },
	])("garde le curseur $action", ({ text, caret, expected }) => {
		// when
		const moved = maskedCaret(text, caret, phone);
		// then
		expect(moved).toBe(expected);
	});

	it.each([
		{ value: "06 12 34 56 78", mask: phone, isComplete: true },
		{ value: "06 12 34 56 7", mask: phone, isComplete: false },
		{ value: "(1)/é", mask: "(9)/a", isComplete: true },
		{ value: "1/é", mask: "(9)/a", isComplete: false },
	])("reconnaît une valeur complète : « $value », $isComplete", ({ value, mask, isComplete }) => {
		// given
		const field = document.createElement("input");
		field.pattern = maskPattern(mask);
		// when
		field.value = value;
		// then
		expect(field.checkValidity()).toBe(isComplete);
	});

	it("montre le format attendu", () => {
		// when
		const example = maskExample("aa-999-*");
		// then
		expect(example).toBe("AA-000-X");
	});
});
