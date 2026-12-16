import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { today, writeDay } from "../../day.js";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "./calendar.js";
import type { AdsCalendar } from "./calendar.js";

async function addCalendar(options: Partial<AdsCalendar> = {}): Promise<AdsCalendar> {
	const calendar = Object.assign(document.createElement("ads-calendar"), { month: "2026-10", ...options });
	document.body.append(calendar);
	await calendar.updateComplete;
	return calendar;
}

const day = (name: string) => page.getByRole("gridcell", { name, exact: true });
const focusedDay = (calendar: AdsCalendar) => calendar.shadowRoot?.activeElement?.getAttribute("data-day");
const weekdays = () =>
	page
		.getByRole("columnheader")
		.elements()
		.map((header) => header.getAttribute("aria-label"));

describe("ads-calendar", () => {
	beforeEach(async () => {
		document.documentElement.lang = "";
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		await emulateMedia({});
		document.body.replaceChildren();
		document.body.dir = "";
		document.documentElement.lang = "";
		setMode(undefined);
		vi.restoreAllMocks();
	});

	it("choisit un jour au clic", async () => {
		// given
		const calendar = await addCalendar();
		const change = vi.fn();
		calendar.addEventListener("change", change);
		// when
		await userEvent.click(day("mercredi 14 octobre 2026"));
		// then
		expect(calendar.value).toBe("2026-10-14");
		expect(change).toHaveBeenCalledOnce();
		await expect.element(day("mercredi 14 octobre 2026")).toHaveAttribute("aria-selected", "true");
	});

	it.each([
		{ keys: "{ArrowLeft}", expected: "2026-10-13" },
		{ keys: "{ArrowRight}", expected: "2026-10-15" },
		{ keys: "{ArrowUp}", expected: "2026-10-07" },
		{ keys: "{ArrowDown}", expected: "2026-10-21" },
		{ keys: "{Home}", expected: "2026-10-12" },
		{ keys: "{End}", expected: "2026-10-18" },
		{ keys: "{PageDown}", expected: "2026-11-14" },
		{ keys: "{PageUp}", expected: "2026-09-14" },
		{ keys: "{Shift>}{PageDown}{/Shift}", expected: "2027-10-14" },
		{ keys: "{Shift>}{PageUp}{/Shift}", expected: "2025-10-14" },
	])("va au $expected avec $keys, puis le choisit", async ({ keys, expected }) => {
		// given
		const calendar = await addCalendar({ value: "2026-10-14" });
		calendar.focus();
		await calendar.updateComplete;
		// when
		await userEvent.keyboard(keys);
		// then
		await expect.poll(() => focusedDay(calendar)).toBe(expected);
		// when
		await userEvent.keyboard("{Enter}");
		// then
		expect(calendar.value).toBe(expected);
	});

	it("choisit avec Espace", async () => {
		// given
		const calendar = await addCalendar({ value: "2026-10-14" });
		calendar.focus();
		await calendar.updateComplete;
		// when
		await userEvent.keyboard("{ArrowRight} ");
		// then
		expect(calendar.value).toBe("2026-10-15");
	});

	it("repart au clavier du jour cliqué, même interdit", async () => {
		// given
		const calendar = await addCalendar({
			value: "2026-10-05",
			min: "2026-10-02",
			isDateDisabled: (d) => d === "2026-10-14",
		});
		await userEvent.click(day("mercredi 14 octobre 2026"), { force: true });
		// when
		await userEvent.keyboard("{Enter}");
		// then
		expect(calendar.value).toBe("2026-10-05");
		// when
		await userEvent.keyboard("{ArrowRight}{Enter}");
		// then
		expect(calendar.value).toBe("2026-10-15");
	});

	it("garde le focus sur le jour choisi dans le mois voisin", async () => {
		// given
		const calendar = await addCalendar();
		// when
		await userEvent.click(day("dimanche 1 novembre 2026"));
		// then
		expect(calendar.month).toBe("2026-11");
		await expect.poll(() => focusedDay(calendar)).toBe("2026-11-01");
	});

	it("s'arrête à la fin du calendrier", async () => {
		// given
		const calendar = await addCalendar({ month: "", value: "9999-12-31", max: "9999-12-31" });
		calendar.focus();
		await calendar.updateComplete;
		// when
		await userEvent.keyboard("{ArrowRight}{PageDown}{Enter}");
		// then
		expect(calendar.value).toBe("9999-12-31");
		await expect.element(page.getByRole("button", { name: "Mois suivant" })).toBeDisabled();
	});

	it("entre par le premier jour permis du mois", async () => {
		// given
		const calendar = await addCalendar({ min: "2026-10-15" });
		// when
		calendar.focus();
		// then
		await expect.poll(() => focusedDay(calendar)).toBe("2026-10-15");
	});

	it("signale aujourd'hui par un cadre en couleurs forcées", async () => {
		// given
		await emulateMedia({ "forced-colors": "active" });
		// when
		const calendar = await addCalendar({ month: "" });
		// then
		const colour = (selector: string) => {
			const element = calendar.shadowRoot?.querySelector(selector);
			return element && getComputedStyle(element).borderTopColor;
		};
		expect(colour(".day[aria-current]")).not.toBe(colour(".day:not([aria-current])"));
	});

	it("inverse les flèches quand la page se lit de droite à gauche", async () => {
		// given
		document.body.dir = "rtl";
		const calendar = await addCalendar({ value: "2026-10-14" });
		calendar.focus();
		await calendar.updateComplete;
		// when
		await userEvent.keyboard("{ArrowLeft}");
		// then
		await expect.poll(() => focusedDay(calendar)).toBe("2026-10-15");
	});

	it("passe du 31 octobre au 30 novembre", async () => {
		// given
		const calendar = await addCalendar({ value: "2026-10-31" });
		calendar.focus();
		await calendar.updateComplete;
		// when
		await userEvent.keyboard("{PageDown}");
		// then
		await expect.poll(() => focusedDay(calendar)).toBe("2026-11-30");
	});

	it("n'a qu'un jour dans l'ordre de tabulation", async () => {
		// given
		const calendar = await addCalendar();
		const after = document.body.appendChild(document.createElement("button"));
		// when
		await userEvent.tab();
		await userEvent.tab();
		await userEvent.tab();
		// then
		expect(focusedDay(calendar)).toBe("2026-10-01");
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(after);
	});

	it("change de mois, l'annonce et le dit à l'application", async () => {
		// given
		const calendar = await addCalendar();
		const monthChange = vi.fn();
		calendar.addEventListener("ads-month-change", monthChange);
		// when
		await userEvent.click(page.getByRole("button", { name: "Mois suivant" }));
		// then
		const title = page.getByText("novembre 2026", { exact: true });
		await expect.element(title).toHaveAttribute("aria-live", "polite");
		expect((monthChange.mock.lastCall?.[0] as CustomEvent).detail).toEqual({ month: "2026-11" });
		expect(calendar.month).toBe("2026-11");
	});

	it("ne dit rien quand l'application change le mois", async () => {
		// given
		const calendar = await addCalendar();
		const monthChange = vi.fn();
		calendar.addEventListener("ads-month-change", monthChange);
		// when
		calendar.month = "2026-12";
		await calendar.updateComplete;
		// then
		await expect.element(page.getByText("décembre 2026", { exact: true })).toBeVisible();
		expect(monthChange).not.toHaveBeenCalled();
	});

	it("suit le jour donné par l'application", async () => {
		// given
		const calendar = await addCalendar();
		// when
		calendar.value = "2027-02-28";
		await calendar.updateComplete;
		// then
		expect(calendar.month).toBe("2027-02");
	});

	it("s'ouvre sur le mois courant et signale aujourd'hui", async () => {
		// when
		await addCalendar({ month: "" });
		// then
		const current = day(writeDay(today(), "fr", { dateStyle: "full" }));
		await expect.element(current).toHaveAttribute("aria-current", "date");
		await expect.element(current).toHaveAttribute("tabindex", "0");
	});

	it.each([
		{ reason: "avant min", options: { min: "2026-10-15" } },
		{ reason: "après max", options: { max: "2026-10-13" } },
		{ reason: "refusé par l'application", options: { isDateDisabled: (text: string) => text === "2026-10-14" } },
		{ reason: "calendrier désactivé", options: { disabled: true } },
	])("ne choisit pas un jour interdit : $reason", async ({ options }) => {
		// given
		const calendar = await addCalendar(options);
		const change = vi.fn();
		calendar.addEventListener("change", change);
		const forbidden = day("mercredi 14 octobre 2026");
		// when
		await userEvent.click(forbidden, { force: true });
		// then
		expect(calendar.value).toBe("");
		expect(change).not.toHaveBeenCalled();
		await expect.element(forbidden).toHaveAttribute("aria-disabled", "true");
	});

	it.each([
		{ limit: "min", text: "2026-10-14" },
		{ limit: "max", text: "2026-10-14" },
	])("accepte le jour de la borne $limit", async ({ limit, text }) => {
		// given
		const calendar = await addCalendar({ [limit]: text });
		// when
		await userEvent.click(day("mercredi 14 octobre 2026"));
		// then
		expect(calendar.value).toBe(text);
	});

	it("s'arrête au dernier mois permis sans perdre le focus", async () => {
		// given
		const calendar = await addCalendar({ max: "2026-11-10", value: "2026-10-14" });
		const next = page.getByRole("button", { name: "Mois suivant" });
		// when
		await userEvent.click(next);
		// then
		await expect.element(next).toBeDisabled();
		await expect.poll(() => focusedDay(calendar)).toBe("2026-11-10");
	});

	it("relie les jours d'une période et marque ses bornes", async () => {
		// given
		const calendar = await addCalendar({ rangeStart: "2026-10-12", rangeEnd: "2026-10-15" });
		// when
		const selected = [...(calendar.shadowRoot?.querySelectorAll('[aria-selected="true"]') ?? [])];
		// then
		expect(selected.map((cell) => cell.getAttribute("data-day"))).toEqual([
			"2026-10-12",
			"2026-10-13",
			"2026-10-14",
			"2026-10-15",
		]);
		expect(selected.map((cell) => cell.classList.contains("chosen"))).toEqual([true, false, false, true]);
		const boxes = selected.map((cell) => cell.getBoundingClientRect());
		expect(boxes[1]?.left).toBeCloseTo(boxes[0]?.right ?? 0, 0);
	});

	it.each([
		{ lang: "fr", options: {}, expected: "lundi" },
		{ lang: "en-US", options: {}, expected: "Sunday" },
		{ lang: "fr", options: { firstDayOfWeek: 6 }, expected: "samedi" },
		{ lang: "fr", options: { firstDayOfWeek: 9 }, expected: "lundi" },
	])("commence la semaine par $expected : $lang, $options", async ({ lang, options, expected }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await addCalendar(options);
		// then
		expect(weekdays()[0]).toBe(expected);
	});

	it("nomme ses boutons en anglais", async () => {
		// given
		document.documentElement.lang = "en";
		// when
		await addCalendar();
		// then
		await expect.element(page.getByRole("button", { name: "Next month" })).toBeVisible();
		await expect.element(day("Wednesday, October 14, 2026")).toBeVisible();
	});

	it.each([{ value: "14/10/2026" }, { month: "octobre" }])(
		"ignore une option illisible et le dit : %o",
		async (options) => {
			// given
			const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
			// when
			const calendar = await addCalendar(options);
			// then
			expect(warn).toHaveBeenCalledOnce();
			expect(calendar.shadowRoot?.querySelector('[aria-selected="true"]')).toBeNull();
		},
	);

	it("tient à 320 px, avec des jours d'au moins 24 pixels", async () => {
		// given
		await page.viewport(320, 640);
		// when
		const calendar = await addCalendar();
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		const box = calendar.shadowRoot?.querySelector(".day")?.getBoundingClientRect();
		expect(box?.width).toBeGreaterThanOrEqual(24);
		expect(box?.height).toBeGreaterThanOrEqual(24);
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const calendar = await addCalendar({ value: "2026-10-20", rangeStart: "2026-10-12", rangeEnd: "2026-10-15" });
		// then
		const ordinary = ".day:not(.outside, .chosen, .in-range)";
		for (const selector of [ordinary, ".outside", ".chosen", ".in-range", ".weekday"]) {
			const element = calendar.shadowRoot?.querySelector(selector);
			if (!element) throw new Error(`Élément absent : ${selector}`);
			expect(textContrast(element), selector).toBeGreaterThanOrEqual(4.5);
		}
	});
});
