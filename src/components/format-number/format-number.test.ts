import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "./format-number.js";
import type { AdsFormatNumber } from "./format-number.js";

const pageLanguage = document.documentElement.lang;

async function format(options: Partial<AdsFormatNumber>): Promise<AdsFormatNumber> {
	const number = Object.assign(document.createElement("ads-format-number"), options);
	document.body.append(number);
	await number.updateComplete;
	return number;
}

/** Texte affiché, espaces insécables remplacées par des espaces. */
function shownText(element: AdsFormatNumber): string {
	return (element.shadowRoot?.textContent ?? "").replaceAll(/\s/g, " ").trim();
}

describe("ads-format-number", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});

	afterEach(() => {
		document.body.replaceChildren();
		document.documentElement.lang = pageLanguage;
		vi.restoreAllMocks();
	});

	it.each([
		{ lang: "fr", expected: "1 234,50 €" },
		{ lang: "en", expected: "€1,234.50" },
	])("écrit un montant dans la langue de la page : $lang", async ({ lang, expected }) => {
		// given
		document.documentElement.lang = lang;
		// when
		const number = await format({ value: 1234.5, type: "currency", currency: "EUR" });
		// then
		expect(shownText(number)).toBe(expected);
	});

	it.each([
		{ removed: "minimum-fraction-digits", expected: "1 234,50 €" },
		{ removed: "maximum-fraction-digits", expected: "1 234,50 €" },
		{ removed: "type", expected: "1 234,5" },
		{ removed: "value", expected: "" },
	])("retrouve sa valeur par défaut quand $removed est retiré", async ({ removed, expected }) => {
		// given
		const number = await format({ value: 1234.5, type: "currency", currency: "EUR" });
		number.setAttribute(removed, number.getAttribute(removed) ?? "2");
		await number.updateComplete;
		// when
		number.removeAttribute(removed);
		await number.updateComplete;
		// then
		expect(shownText(number)).toBe(expected);
	});

	it("suit la langue qui change", async () => {
		// given
		const number = await format({ value: 0.5 });
		// when
		number.lang = "en";
		await number.updateComplete;
		// then
		expect(shownText(number)).toBe("0.5");
	});

	it.each([
		{ options: { value: 0 }, expected: "0" },
		{ options: { value: "1234.5" }, expected: "1 234,5" },
		{ options: { value: 0.25, type: "percent" as const }, expected: "25 %" },
		{ options: { value: 2, minimumFractionDigits: 2 }, expected: "2,00" },
		{ options: { value: 1.2345, maximumFractionDigits: 1 }, expected: "1,2" },
	])("écrit $options", async ({ options, expected }) => {
		// when
		const number = await format(options);
		// then
		expect(shownText(number)).toBe(expected);
	});

	it.each(["abc", "", " ", undefined])("n'affiche rien pour un nombre absent ou illisible : %j", async (value) => {
		// when
		const number = await format({ value });
		// then
		expect(shownText(number)).toBe("");
	});

	it.each([
		{ value: 5, type: "currency" as const },
		{ value: 5, type: "currency" as const, currency: "euro" },
		{ value: 5, minimumFractionDigits: 3, maximumFractionDigits: 1 },
	])("n'affiche rien et le dit au développeur quand les options ne vont pas ensemble : %j", async (options) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const number = await format(options);
		// then
		expect(shownText(number)).toBe("");
		expect(warn).toHaveBeenCalledOnce();
	});
});
