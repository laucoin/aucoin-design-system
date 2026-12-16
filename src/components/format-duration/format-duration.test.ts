import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "./format-duration.js";
import type { AdsFormatDuration, AdsFormatDurationFormat } from "./format-duration.js";

async function addDuration(options: Partial<AdsFormatDuration>): Promise<AdsFormatDuration> {
	const element = Object.assign(document.createElement("ads-format-duration"), options);
	document.body.append(element);
	await element.updateComplete;
	return element;
}

const shownText = (element: AdsFormatDuration) => element.shadowRoot?.textContent.trim().replace(/\s/g, " ");
const machineText = (element: AdsFormatDuration) => element.shadowRoot?.querySelector("time")?.getAttribute("datetime");

describe("ads-format-duration", () => {
	beforeEach(() => {
		document.documentElement.lang = "";
	});
	afterEach(() => {
		document.body.replaceChildren();
		vi.restoreAllMocks();
	});

	it.each([
		{ value: "PT1H30M", expected: "1 heure et 30 minutes" },
		{ value: "P2DT3H30M", expected: "2 jours, 3 heures et 30 minutes" },
		{ value: "PT90M", expected: "90 minutes" },
		{ value: "PT2H0M", expected: "2 heures" },
		{ value: "PT0M", expected: "0 minute" },
	])("écrit $value : $expected", async ({ value, expected }) => {
		// when
		const element = await addDuration({ value });
		// then
		expect(shownText(element)).toBe(expected);
		expect(machineText(element)).toBe(value);
	});

	it("suit la langue de la page", async () => {
		// given
		document.documentElement.lang = "en";
		// when
		const element = await addDuration({ value: "PT2H" });
		// then
		expect(shownText(element)).toBe("2 hours");
	});

	it("raccourcit les unités", async () => {
		// when
		const element = await addDuration({ value: "PT1H30M", format: "short" });
		// then
		expect(shownText(element)).toBe("1 h et 30 min");
	});

	it.each([
		{ start: "2026-10-12", end: "2026-10-15", expected: "4 jours" },
		{ start: "2026-10-20", end: "2026-11-05", expected: "17 jours" },
		{ start: "2026-10-12T09:00", end: "2026-10-12T09:00", expected: "0 minute" },
	])("du $start au $end : $expected", async ({ start, end, expected }) => {
		// when
		const element = await addDuration({ value: "PT5H", start, end });
		// then
		expect(shownText(element)).toBe(expected);
	});

	it.each([
		{ value: "P15D", expected: "2 semaines et 1 jour" },
		{ value: "P14D", expected: "2 semaines" },
		{ value: "P6D", expected: "6 jours" },
		{ value: "P0D", expected: "0 jour" },
		{ value: "P1M8DT2H", expected: "1 mois, 1 semaine, 1 jour et 2 heures" },
	])("compte $value en semaines : $expected", async ({ value, expected }) => {
		// when
		const element = await addDuration({ value, withWeeks: true });
		// then
		expect(shownText(element)).toBe(expected);
	});

	it.each([
		{ value: "2 heures" },
		{ start: "2026-10-15", end: "2026-10-12" },
		{ start: "2026-10-15" },
		{ value: "PT2H", start: "2026-02-31", end: "2026-03-12" },
	])("n'affiche rien pour une valeur illisible, et le dit : %o", async (options) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const element = await addDuration(options);
		// then
		expect(shownText(element)).toBe("");
		expect(warn).toHaveBeenCalledOnce();
	});

	it.each([undefined, null, "", "medium"])("écrit les unités en entier avec un format inconnu : %s", async (format) => {
		// when
		const element = await addDuration({ value: "PT1H30M", format: format as AdsFormatDurationFormat });
		// then
		expect(shownText(element)).toBe("1 heure et 30 minutes");
	});

	it("ne donne pas de mois aux machines : leur nombre de jours varie", async () => {
		// when
		const element = await addDuration({ start: "2026-10-12", end: "2026-11-15" });
		// then
		expect(shownText(element)).toBe("1 mois et 4 jours");
		expect(machineText(element)).toBeNull();
	});

	it.each(["", null] as string[])("n'affiche rien sans valeur, sans avertir : %s", async (value) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const element = await addDuration({ value, start: value, end: value });
		// then
		expect(shownText(element)).toBe("");
		expect(warn).not.toHaveBeenCalled();
	});
});
