import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { emulateTimeZone } from "../../testing/time-zone.js";
import "./format-date.js";
import type { AdsFormatDate, AdsFormatDateMonth } from "./format-date.js";

async function addDate(options: Partial<AdsFormatDate>): Promise<AdsFormatDate> {
	const element = Object.assign(document.createElement("ads-format-date"), options);
	document.body.append(element);
	await element.updateComplete;
	return element;
}

/** Les espaces insécables de la typographie deviennent des espaces simples. */
const shownText = (element: AdsFormatDate) => element.shadowRoot?.textContent.trim().replace(/\s/g, " ");
const machineText = (element: AdsFormatDate) => element.shadowRoot?.querySelector("time")?.getAttribute("datetime");

describe("ads-format-date", () => {
	beforeEach(() => {
		document.documentElement.lang = "";
	});
	afterEach(async () => {
		document.body.replaceChildren();
		vi.restoreAllMocks();
		await emulateTimeZone("");
	});

	it.each(["America/New_York", "Europe/Paris", "Pacific/Auckland"])("montre le même jour à %s", async (timeZone) => {
		// given
		await emulateTimeZone(timeZone);
		// when
		const element = await addDate({ date: "2026-10-31" });
		// then
		expect(shownText(element)).toBe("31 octobre 2026");
		expect(machineText(element)).toBe("2026-10-31");
	});

	it("montre un instant à l'heure du fuseau demandé", async () => {
		// given
		await emulateTimeZone("America/New_York");
		// when
		const element = await addDate({
			date: "2026-07-14T22:30:00Z",
			timeZone: "Europe/Paris",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
		// then
		expect(shownText(element)).toBe("15 00:30");
		expect(machineText(element)).toBe("2026-07-14T22:30:00.000Z");
	});

	it("montre un instant à l'heure de l'appareil sans fuseau demandé", async () => {
		// given
		await emulateTimeZone("America/New_York");
		// when
		const element = await addDate({ date: "2026-07-14T22:30:00Z", hour: "2-digit", minute: "2-digit" });
		// then
		expect(shownText(element)).toBe("18:30");
	});

	it("montre une heure sans fuseau telle quelle, même avec time-zone", async () => {
		// when
		const element = await addDate({
			date: "2026-10-31T14:30",
			timeZone: "Asia/Tokyo",
			hour: "2-digit",
			minute: "2-digit",
		});
		// then
		expect(shownText(element)).toBe("14:30");
		expect(machineText(element)).toBe("2026-10-31T14:30");
	});

	it("n'invente pas d'heure pour un jour seul", async () => {
		// when
		const element = await addDate({ date: "2026-10-31", weekday: "long", hour: "2-digit", minute: "2-digit" });
		// then
		expect(shownText(element)).toBe("samedi");
	});

	it.each([
		{ lang: "fr", expected: "31 octobre 2026" },
		{ lang: "fr_FR", expected: "31 octobre 2026" },
		{ lang: "en", expected: "October 31, 2026" },
		{ lang: "en-GB", expected: "31 October 2026" },
	])("suit la langue de la page : $lang", async ({ lang, expected }) => {
		// given
		document.documentElement.lang = lang;
		// when
		const element = await addDate({ date: "2026-10-31" });
		// then
		expect(shownText(element)).toBe(expected);
	});

	it("change de langue avec lang", async () => {
		// given
		const element = await addDate({ date: "2026-10-31" });
		// when
		element.lang = "en";
		await element.updateComplete;
		// then
		expect(shownText(element)).toBe("October 31, 2026");
		expect(element.shadowRoot?.querySelector("time")?.lang).toBe("en");
	});

	it.each(["", "medium", null])("ignore une option inconnue : %s", async (month) => {
		// when
		const element = await addDate({ date: "2026-10-31", month: month as AdsFormatDateMonth });
		// then
		expect(shownText(element)).toBe("31 octobre 2026");
	});

	it.each([
		{ date: "2026-02-31" },
		{ date: "31/10/2026" },
		{ date: "2026-10-31T13:30:00Z", timeZone: "Europe/Lutèce" },
	])("n'affiche rien pour une valeur illisible, et le dit : %o", async (options) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const element = await addDate(options);
		// then
		expect(shownText(element)).toBe("");
		expect(warn).toHaveBeenCalledOnce();
	});

	it.each(["", null, undefined] as string[])("n'affiche rien sans valeur, sans avertir : %s", async (date) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const element = await addDate({ date });
		// then
		expect(shownText(element)).toBe("");
		expect(warn).not.toHaveBeenCalled();
	});
});
