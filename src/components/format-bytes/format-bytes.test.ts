import { afterEach, beforeEach, describe, expect, it } from "vitest";

import "./format-bytes.js";
import type { AdsFormatBytes } from "./format-bytes.js";

const pageLanguage = document.documentElement.lang;

async function format(options: Partial<AdsFormatBytes>): Promise<string> {
	const bytes = Object.assign(document.createElement("ads-format-bytes"), options);
	document.body.append(bytes);
	await bytes.updateComplete;
	return (bytes.shadowRoot?.textContent ?? "").replaceAll(/\s/g, " ").trim();
}

describe("ads-format-bytes", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});

	afterEach(() => {
		document.body.replaceChildren();
		document.documentElement.lang = pageLanguage;
	});

	it.each([
		{ lang: "fr", expected: "5 Mo" },
		{ lang: "en", expected: "5 MB" },
	])("écrit une taille dans la langue de la page : $lang", async ({ lang, expected }) => {
		// given
		document.documentElement.lang = lang;
		// when
		const text = await format({ value: 5_000_000 });
		// then
		expect(text).toBe(expected);
	});

	it.each([
		{ options: { value: 0 }, expected: "0 o" },
		{ options: { value: "999" }, expected: "999 o" },
		{ options: { value: 1000 }, expected: "1 ko" },
		{ options: { value: 5_000_000, display: "long" as const }, expected: "5 mégaoctets" },
		{ options: { value: 5_000_000, unit: "bit" as const }, expected: "5 Mbit" },
	])("écrit $options", async ({ options, expected }) => {
		// when
		const text = await format(options);
		// then
		expect(text).toBe(expected);
	});

	it.each(["abc", "", undefined, -1, Number.POSITIVE_INFINITY])(
		"n'affiche rien pour une taille absente, illisible ou impossible : %j",
		async (value) => {
			// when
			const text = await format({ value });
			// then
			expect(text).toBe("");
		},
	);
});
