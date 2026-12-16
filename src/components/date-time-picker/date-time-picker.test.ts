import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "./date-time-picker.js";
import type { AdsDateTimePicker } from "./date-time-picker.js";

function createDate(options: Partial<AdsDateTimePicker> = {}): AdsDateTimePicker {
	return Object.assign(document.createElement("ads-date-time-picker"), { label: "Départ", name: "depart", ...options });
}

const dateEntry = () => page.getByRole("textbox", { name: "Départ", exact: true });
const timeEntry = () => page.getByRole("combobox", { name: "Départ Heure", exact: true });
const day = (name: string) => page.getByRole("gridcell", { name, exact: true });
const calendarOf = (field: AdsDateTimePicker) => field.shadowRoot?.querySelector("ads-calendar");
const openCalendar = () => userEvent.click(page.getByRole("button", { name: "Choisir la date" }));

describe("ads-date-time-picker", () => {
	testFieldContract({
		tag: "ads-date-time-picker",
		role: "textbox",
		fill: (field) => userEvent.fill(page.elementLocator(field).getByRole("textbox"), "31/10/2026"),
		filled: "2026-10-31",
		initial: { attributes: { value: "2026-11-02" }, value: "2026-11-02" },
		control: "input",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["#label", "input", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 700);
	});
	afterEach(() => {
		document.body.replaceChildren();
		document.documentElement.removeAttribute("lang");
		vi.restoreAllMocks();
	});

	it.each([
		{ lang: "fr", typed: "31102026", shown: "31/10/2026" },
		{ lang: "en-US", typed: "10312026", shown: "10/31/2026" },
	])("lit une date tapée d'un trait dans l'ordre de la langue : $lang", async ({ lang, typed, shown }) => {
		// given
		const { field } = await addForm(createDate({ lang }));
		// when
		await userEvent.type(dateEntry(), typed);
		// then
		await expect.element(dateEntry()).toHaveValue(shown);
		expect(field.value).toBe("2026-10-31");
	});

	it("remet en forme une date une fois le champ quitté, et l'annonce une fois", async () => {
		// given
		const { field } = await addForm(createDate());
		const change = vi.fn();
		field.addEventListener("change", change);
		// when
		await userEvent.type(dateEntry(), "1/2/2026");
		await expect.element(dateEntry()).toHaveValue("1/2/2026");
		await userEvent.click(page.getByRole("button", { name: "Envoyer" }));
		// then
		await expect.element(dateEntry()).toHaveValue("01/02/2026");
		expect(change).toHaveBeenCalledOnce();
	});

	it("ouvre le calendrier sur le jour du champ, se ferme au choix et reprend le focus", async () => {
		// given
		const { field } = await addForm(createDate({ value: "2026-10-14" }));
		const events: string[] = [];
		for (const name of ["ads-show", "input", "change", "ads-hide"]) {
			field.addEventListener(name, () => events.push(name));
		}
		// when
		await openCalendar();
		// then
		await expect.poll(() => calendarOf(field)?.shadowRoot?.activeElement?.getAttribute("data-day")).toBe("2026-10-14");
		// when
		await userEvent.click(day("samedi 31 octobre 2026"));
		// then
		expect(field.value).toBe("2026-10-31");
		await expect.poll(() => calendarOf(field)).toBeNull();
		await expect.poll(() => dateEntry().element().matches(":focus")).toBe(true);
		await expect.element(dateEntry()).toHaveValue("31/10/2026");
		expect(events.toSorted()).toEqual(["ads-hide", "ads-show", "change", "input"]);
	});

	it("rouvre le calendrier sur le jour du champ, même après avoir parcouru les mois", async () => {
		// given
		const { field } = await addForm(createDate({ value: "2026-10-14" }));
		const reached = () => calendarOf(field)?.shadowRoot?.activeElement?.getAttribute("data-day");
		await openCalendar();
		await expect.poll(reached).toBe("2026-10-14");
		await userEvent.keyboard("{PageDown}{Escape}");
		await expect.poll(() => calendarOf(field)).toBeNull();
		// when
		await openCalendar();
		// then
		await expect.poll(reached).toBe("2026-10-14");
	});

	it("s'utilise au clavier seul : flèche bas, flèches, Entrée", async () => {
		// given
		const { field } = await addForm(createDate({ value: "2026-10-14" }));
		field.focus();
		// when
		await userEvent.keyboard("{ArrowDown}");
		await expect.poll(() => calendarOf(field)?.matches(":focus-within")).toBe(true);
		await userEvent.keyboard("{ArrowRight}{Enter}");
		// then
		expect(field.value).toBe("2026-10-15");
		await expect.poll(() => dateEntry().element().matches(":focus")).toBe(true);
	});

	it("ferme le calendrier avec Échap sans rien changer", async () => {
		// given
		const { field } = await addForm(createDate({ value: "2026-10-14" }));
		await openCalendar();
		await expect.poll(() => calendarOf(field)?.matches(":focus-within")).toBe(true);
		// when
		await userEvent.keyboard("{ArrowRight}{Escape}");
		// then
		await expect.poll(() => calendarOf(field)).toBeNull();
		expect(field.value).toBe("2026-10-14");
		expect(field.matches(":focus-within")).toBe(true);
	});

	it("laisse l'application garder le calendrier ouvert", async () => {
		// given
		const { field } = await addForm(createDate({ value: "2026-10-14" }));
		field.addEventListener("ads-hide", (event) => {
			event.preventDefault();
		});
		await openCalendar();
		await expect.poll(() => calendarOf(field)?.matches(":focus-within")).toBe(true);
		// when
		await userEvent.keyboard("{Escape}");
		await field.updateComplete;
		// then
		expect(calendarOf(field)).not.toBeNull();
	});

	it.each([
		{
			typed: "31/02/2026",
			options: {},
			message: "Saisissez une date qui existe, avec l'année sur quatre chiffres, par exemple 31/10/2026",
		},
		{
			typed: "15/09/2026",
			options: { min: "2026-10-01" },
			message: "Saisissez le 01/10/2026 ou une date plus tardive",
		},
		{ typed: "15/11/2026", options: { max: "2026-10-31" }, message: "Saisissez le 31/10/2026 ou une date antérieure" },
		{
			typed: "31/10/2026",
			options: { isDateDisabled: (tested: string) => tested === "2026-10-31" },
			message: "Cette date n'est pas disponible, choisissez-en une autre",
		},
	])("explique pourquoi $typed est refusée", async ({ typed, options, message }) => {
		// given
		const { field, sent, submit } = await addForm(createDate(options));
		// when
		await userEvent.type(dateEntry(), typed);
		await submit();
		// then
		await expect.poll(() => shownError(field)).toBe(message);
		expect(sent).toHaveLength(0);
	});

	it("ajoute l'heure à la date", async () => {
		// given
		const { field, sent, submit } = await addForm(createDate({ withTime: true }));
		// when
		await userEvent.type(dateEntry(), "31102026");
		// then
		expect(field.value).toBe("2026-10-31");
		// when
		await userEvent.type(timeEntry(), "14h30");
		await submit();
		// then
		expect(sent[0]?.get("depart")).toBe("2026-10-31T14:30");
	});

	it("garde la date tapée, même fausse, au choix d'une heure", async () => {
		// given
		await addForm(createDate({ withTime: true }));
		await userEvent.type(dateEntry(), "31/02/2026");
		await userEvent.click(timeEntry());
		// when
		await userEvent.keyboard("{ArrowDown}{Enter}");
		// then
		await expect.element(dateEntry()).toHaveValue("31/02/2026");
	});

	it.each([
		{ label: "l'heure sans la date", date: "", time: "14:30", message: "Saisissez aussi la date", invalid: dateEntry },
		{
			label: "une heure qui n'existe pas",
			date: "31102026",
			time: "25:00",
			message: "Saisissez une heure qui existe, par exemple 14:30",
			invalid: timeEntry,
		},
	])("refuse $label, et place le focus sur la saisie à corriger", async ({ date, time, message, invalid }) => {
		// given
		const { field, sent, submit } = await addForm(createDate({ withTime: true }));
		if (date) await userEvent.type(dateEntry(), date);
		await userEvent.type(timeEntry(), time);
		// when
		await submit();
		// then
		await expect.poll(() => shownError(field)).toBe(message);
		await expect.poll(() => invalid().element().matches(":focus")).toBe(true);
		await expect.element(invalid()).toHaveAttribute("aria-invalid", "true");
		expect(field.shadowRoot?.querySelectorAll("[aria-invalid]")).toHaveLength(1);
		expect(sent).toHaveLength(0);
	});

	it("demande l'heure quand elle est obligatoire", async () => {
		// given
		const { field, sent, submit } = await addForm(createDate({ withTime: true, timeRequired: true }));
		await submit();
		expect(sent).toHaveLength(1);
		await userEvent.type(dateEntry(), "31102026");
		// when
		await submit();
		// then
		await expect.poll(() => shownError(field)).toBe("Saisissez aussi l'heure");
		await expect.poll(() => timeEntry().element().matches(":focus")).toBe(true);
	});

	it("efface la date et l'heure ensemble", async () => {
		// given
		const { field } = await addForm(createDate({ withTime: true, withClear: true, value: "2026-10-31T14:30" }));
		// when
		await userEvent.click(page.getByRole("button", { name: "Effacer" }));
		// then
		expect(field.value).toBe("");
		await expect.poll(() => dateEntry().element().matches(":focus")).toBe(true);
		await expect.element(timeEntry()).toHaveValue("");
	});

	it("sans heure, ignore celle de la valeur, et la retrouve quand elle est demandée", async () => {
		// given
		const { field } = await addForm(createDate({ value: "2026-10-31T14:30" }));
		expect(field.value).toBe("2026-10-31");
		// when
		field.withTime = true;
		// then
		expect(field.value).toBe("2026-10-31T14:30");
	});

	it("empile la date et l'heure à 320 px, et garde le calendrier dans l'écran", async () => {
		// given
		await page.viewport(320, 700);
		const { field } = await addForm(createDate({ withTime: true, value: "2026-10-14" }));
		// when
		await openCalendar();
		await expect.poll(() => calendarOf(field)?.matches(":focus-within")).toBe(true);
		// then
		const { top } = timeEntry().element().getBoundingClientRect();
		expect(top).toBeGreaterThan(dateEntry().element().getBoundingClientRect().bottom);
		const box = calendarOf(field)?.getBoundingClientRect();
		expect(box?.left).toBeGreaterThanOrEqual(0);
		expect(box?.right).toBeLessThanOrEqual(320);
	});

	it("en lecture seule, n'ouvre pas le calendrier", async () => {
		// given
		const { field } = await addForm(createDate({ readonly: true, value: "2026-10-14" }));
		field.focus();
		// when
		await userEvent.keyboard("{ArrowDown}");
		await field.updateComplete;
		// then
		expect(calendarOf(field)).toBeNull();
		await expect.element(page.getByRole("button", { name: "Choisir la date" })).toBeDisabled();
	});

	const refuseToHide = (field: AdsDateTimePicker) => {
		field.addEventListener("ads-hide", (event) => {
			event.preventDefault();
		});
	};
	const whenCalendarFocused = (field: AdsDateTimePicker) =>
		expect.poll(() => calendarOf(field)?.matches(":focus-within")).toBe(true);

	it("garde le calendrier entier quand l'application refuse sa fermeture après un choix", async () => {
		// given
		const { field } = await addForm(createDate({ value: "2026-10-14" }));
		refuseToHide(field);
		await openCalendar();
		await whenCalendarFocused(field);
		// when
		await userEvent.click(day("jeudi 15 octobre 2026"));
		await field.updateComplete;
		// then
		expect(field.value).toBe("2026-10-15");
		await expect.element(day("vendredi 16 octobre 2026")).toBeVisible();
	});

	it("ferme le calendrier en passant en lecture seule, même si l'application refuse", async () => {
		// given
		const { field } = await addForm(createDate({ value: "2026-10-14" }));
		refuseToHide(field);
		await openCalendar();
		await whenCalendarFocused(field);
		// when
		field.readonly = true;
		// then
		await expect.poll(() => calendarOf(field)).toBeNull();
		await expect.poll(() => field.shadowRoot?.querySelector("ads-popover")?.open).toBe(false);
	});

	it("rend le focus à la saisie qui a ouvert le calendrier", async () => {
		// given
		const { field } = await addForm(createDate());
		field.focus();
		await userEvent.keyboard("{ArrowDown}");
		await whenCalendarFocused(field);
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => dateEntry().element().matches(":focus")).toBe(true);
	});

	it("garde la date fausse quand l'application réécrit la valeur après l'événement", async () => {
		// given
		const { field } = await addForm(createDate({ value: "2026-10-14" }));
		field.addEventListener("change", () => {
			void Promise.resolve(field.value).then((value) => (field.value = value));
		});
		await userEvent.fill(dateEntry(), "31/02/2026");
		// when
		await userEvent.click(page.getByRole("button", { name: "Envoyer" }));
		// then
		await expect.element(dateEntry()).toHaveValue("31/02/2026");
		// when
		(document.activeElement as HTMLElement).blur();
		field.value = "";
		// then
		await expect.element(dateEntry()).toHaveValue("");
	});

	it("réécrit la date tapée quand la langue change", async () => {
		// given
		const { field } = await addForm(createDate({ lang: "fr" }));
		await userEvent.type(dateEntry(), "01/02/2026");
		// when
		field.lang = "en";
		// then
		await expect.element(dateEntry()).toHaveValue("02/01/2026");
		expect(field.value).toBe("2026-02-01");
	});

	it("conseille le premier jour vraiment permis", async () => {
		// given
		const isDateDisabled = (tested: string) => ["2026-10-03", "2026-10-04"].includes(tested);
		const { field, submit } = await addForm(createDate({ min: "2026-10-03", isDateDisabled, value: "2026-09-15" }));
		// when
		await submit();
		// then
		await expect.poll(() => shownError(field)).toBe("Saisissez le 05/10/2026 ou une date plus tardive");
	});

	it("n'entoure d'une erreur que la saisie à corriger", async () => {
		// given
		const { field, submit } = await addForm(createDate({ withTime: true, value: "2026-10-14" }));
		await userEvent.fill(timeEntry(), "25:00");
		// when
		await submit();
		await expect.poll(() => shownError(field)).not.toBe("");
		// then
		const widths = [...(field.shadowRoot?.querySelectorAll(".box") ?? [])].map(
			(box) => getComputedStyle(box).borderTopWidth,
		);
		expect(widths[0]).not.toBe(widths[1]);
	});
});
