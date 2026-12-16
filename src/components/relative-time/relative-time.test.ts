import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "./relative-time.js";
import type { AdsRelativeTime, AdsRelativeTimeFormat } from "./relative-time.js";

const now = new Date("2026-10-31T12:00:00Z");
const minute = 60_000;

async function addTime(options: Partial<AdsRelativeTime>): Promise<AdsRelativeTime> {
	const element = Object.assign(document.createElement("ads-relative-time"), options);
	document.body.append(element);
	await settle(element);
	return element;
}

async function settle(element: AdsRelativeTime): Promise<void> {
	await element.updateComplete;
	await element.shadowRoot?.querySelector("wa-relative-time")?.updateComplete;
}

const shownText = (element: AdsRelativeTime) =>
	element.shadowRoot?.querySelector("wa-relative-time")?.shadowRoot?.textContent.trim().replace(/\s/g, " ");

describe("ads-relative-time", () => {
	beforeEach(() => {
		document.documentElement.lang = "";
		vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"], now });
	});
	afterEach(() => {
		vi.useRealTimers();
		document.body.replaceChildren();
		vi.restoreAllMocks();
	});

	it.each([
		{ lang: "fr", date: "2026-10-28T12:00:00Z", format: "long", expected: "il y a 3 jours" },
		{ lang: "en", date: "2026-10-28T12:00:00Z", format: "long", expected: "3 days ago" },
		{ lang: "fr", date: "2026-10-31T14:00:00Z", format: "long", expected: "dans 2 heures" },
		{ lang: "fr", date: "2026-10-31T16:00:00+02:00", format: "long", expected: "dans 2 heures" },
		{ lang: "fr", date: "2026-10-31T14:00:00Z", format: "short", expected: "dans 2 h" },
		{ lang: "fr", date: "2026-10-30T15:00:00Z", format: "long", expected: "il y a 1 jour" },
		{ lang: "fr", date: "2025-11-20T12:00:00Z", format: "long", expected: "il y a 1 an" },
		{ lang: "fr", date: "2026-10-31T14:00:00Z", format: "medium", expected: "dans 2 heures" },
		{ lang: "fr", date: "2026-10-31T14:00:00Z", format: null, expected: "dans 2 heures" },
	] as const)("écrit $date en $lang, $format : $expected", async ({ lang, date, format, expected }) => {
		// given
		document.documentElement.lang = lang;
		// when
		const element = await addTime({ date, format: format as AdsRelativeTimeFormat });
		// then
		expect(shownText(element)).toBe(expected);
	});

	it.each([
		{ sync: true, expected: "il y a 2 minutes" },
		{ sync: false, expected: "il y a 1 minute" },
	])("une minute plus tard, avec sync à $sync : $expected", async ({ sync, expected }) => {
		// given
		const element = await addTime({ date: new Date(now.getTime() - 59_000).toISOString(), sync });
		expect(shownText(element)).toBe("il y a 1 minute");
		// when
		await vi.advanceTimersByTimeAsync(minute);
		await settle(element);
		// then
		expect(shownText(element)).toBe(expected);
		const live = "[aria-live], [role=status], [role=alert], [role=timer]";
		const inner = element.shadowRoot?.querySelector("wa-relative-time");
		expect(element.matches(live) || inner?.matches(live)).toBe(false);
		expect(element.shadowRoot?.querySelector(live) ?? inner?.shadowRoot?.querySelector(live)).toBeNull();
	});

	it.each(["hier", "2026-10-28", "2026-10-28T12:00"])("sans fuseau, n'affiche rien et le dit : %s", async (date) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const element = await addTime({ date });
		// then
		expect(shownText(element)).toBeUndefined();
		expect(warn).toHaveBeenCalledOnce();
	});

	it.each(["", null] as string[])("n'affiche rien sans valeur, sans avertir : %s", async (date) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const element = await addTime({ date });
		// then
		expect(shownText(element)).toBeUndefined();
		expect(warn).not.toHaveBeenCalled();
	});
});
