import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "./date-time-range-picker.js";
import type { AdsDateTimeRangePicker } from "./date-time-range-picker.js";

function createPeriod(options: Partial<AdsDateTimeRangePicker> = {}): AdsDateTimeRangePicker {
	return Object.assign(document.createElement("ads-date-time-range-picker"), {
		label: "Séjour",
		name: "sejour",
		...options,
	});
}

const startEntry = () => page.getByRole("textbox", { name: "Début", exact: true });
const endEntry = () => page.getByRole("textbox", { name: "Fin", exact: true });
const startTime = () => page.getByRole("combobox", { name: "Heure de début", exact: true });
const endTime = () => page.getByRole("combobox", { name: "Heure de fin", exact: true });
const day = (name: string) => page.getByRole("gridcell", { name, exact: true });
const calendarOf = (field: AdsDateTimeRangePicker) => field.shadowRoot?.querySelector("ads-calendar");
const isFocused = (element: Element) => element.matches(":focus");

async function openCalendar(field: AdsDateTimeRangePicker): Promise<void> {
	await userEvent.click(page.getByRole("button", { name: "Choisir la date" }));
	await expect.poll(() => calendarOf(field)?.matches(":focus-within")).toBe(true);
}

describe("ads-date-time-range-picker", () => {
	testFieldContract({
		tag: "ads-date-time-range-picker",
		role: "group",
		fill: async (field) => {
			const inputs = page.elementLocator(field).getByRole("textbox");
			await userEvent.fill(inputs.nth(0), "12/10/2026");
			await userEvent.fill(inputs.nth(1), "15/10/2026");
		},
		filled: "2026-10-12/2026-10-15",
		initial: { attributes: { value: "2026-11-02/2026-11-05" }, value: "2026-11-02/2026-11-05" },
		control: "input",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["#label", ".entry-label", "input", "#hint"],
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

	it("choisit la période en deux clics, et annonce ce qui est attendu", async () => {
		// given
		const { field } = await addForm(createPeriod({ min: "2026-10-01", max: "2026-10-31" }));
		const change = vi.fn();
		field.addEventListener("change", change);
		await openCalendar(field);
		await expect.element(page.getByRole("status").getByText("Choisissez le début")).toBeVisible();
		// when
		await userEvent.click(day("lundi 12 octobre 2026"));
		// then
		await expect.element(page.getByRole("status").getByText("Début le 12 octobre. Choisissez la fin")).toBeVisible();
		expect(field.value).toBe("");
		// when
		await userEvent.click(day("jeudi 15 octobre 2026"));
		// then
		expect(field.value).toBe("2026-10-12/2026-10-15");
		await expect.poll(() => calendarOf(field)).toBeNull();
		await expect.poll(() => isFocused(endEntry().element())).toBe(true);
		expect(change).toHaveBeenCalledOnce();
	});

	it.each([
		{ label: "recommence à un jour avant le début", clicked: "samedi 10 octobre 2026", start: "10/10/2026", value: "" },
		{
			label: "dure un jour quand le même est choisi deux fois",
			clicked: "lundi 12 octobre 2026",
			start: "12/10/2026",
			value: "2026-10-12/2026-10-12",
		},
	])("$label", async ({ clicked, start, value }) => {
		// given
		const { field } = await addForm(createPeriod({ min: "2026-10-01", max: "2026-10-31" }));
		await openCalendar(field);
		await userEvent.click(day("lundi 12 octobre 2026"));
		// when
		await userEvent.click(day(clicked));
		// then
		await expect.element(startEntry()).toHaveValue(start);
		expect(field.value).toBe(value);
	});

	it("complète une fin déjà tapée avec le début choisi", async () => {
		// given
		const { field } = await addForm(createPeriod({ min: "2026-10-01", max: "2026-10-31" }));
		await userEvent.type(endEntry(), "15102026");
		await openCalendar(field);
		// when
		await userEvent.click(day("lundi 12 octobre 2026"));
		// then
		expect(field.value).toBe("2026-10-12/2026-10-15");
		await expect.poll(() => isFocused(startEntry().element())).toBe(true);
	});

	it("recommence une période déjà complète", async () => {
		// given
		const { field } = await addForm(createPeriod({ value: "2026-10-12/2026-10-15" }));
		await openCalendar(field);
		// when
		await userEvent.click(day("mardi 20 octobre 2026"));
		// then
		await expect.element(startEntry()).toHaveValue("20/10/2026");
		await expect.element(endEntry()).toHaveValue("");
		expect(calendarOf(field)).not.toBeNull();
	});

	it("choisit la période au clavier seul", async () => {
		// given
		const { field } = await addForm(createPeriod({ min: "2026-10-12" }));
		await userEvent.type(startEntry(), "12102026");
		// when
		await userEvent.keyboard("{ArrowDown}");
		await expect.poll(() => calendarOf(field)?.matches(":focus-within")).toBe(true);
		await userEvent.keyboard("{ArrowRight}{ArrowRight}{Enter}");
		// then
		expect(field.value).toBe("2026-10-12/2026-10-14");
	});

	it("lit deux dates tapées", async () => {
		// given
		const { sent, submit } = await addForm(createPeriod());
		// when
		await userEvent.type(startEntry(), "12102026");
		await userEvent.type(endEntry(), "15/10/2026");
		await submit();
		// then
		expect(sent[0]?.get("sejour")).toBe("2026-10-12/2026-10-15");
	});

	it.each([
		{
			label: "une fin avant le début",
			typed: ["15/10/2026", "12/10/2026"],
			message: "La fin précède le début : corrigez l'un des deux",
			toFix: ["end"],
		},
		{
			label: "un début seul",
			typed: ["15/10/2026", ""],
			message: "Saisissez aussi la fin de la période",
			toFix: ["end"],
		},
		{
			label: "une fin seule",
			typed: ["", "15/10/2026"],
			message: "Saisissez aussi le début de la période",
			toFix: ["start"],
		},
		{
			label: "deux dates qui n'existent pas",
			typed: ["31/02/2026", "31/04/2026"],
			message:
				"Début : Saisissez une date qui existe, avec l'année sur quatre chiffres, par exemple 31/10/2026. Fin : Saisissez une date qui existe, avec l'année sur quatre chiffres, par exemple 31/10/2026",
			toFix: ["start", "end"],
		},
	])("refuse $label, même non obligatoire", async ({ typed, message, toFix }) => {
		// given
		const { field, sent, submit } = await addForm(createPeriod());
		const [start = "", end = ""] = typed;
		await userEvent.fill(startEntry(), start);
		await userEvent.fill(endEntry(), end);
		// when
		await submit();
		// then
		await expect.poll(() => shownError(field)).toBe(message);
		const marked = [...(field.shadowRoot?.querySelectorAll("input[aria-invalid]") ?? [])].map(({ id }) => id);
		expect(marked).toEqual(toFix);
		await expect.poll(() => field.shadowRoot?.activeElement?.id).toBe(toFix[0]);
		expect(sent).toHaveLength(0);
	});

	it("accepte un jour refusé au milieu, pas au début ni à la fin", async () => {
		// given
		const isDateDisabled = (tested: string) => tested === "2026-10-13";
		const { field } = await addForm(createPeriod({ isDateDisabled, value: "2026-10-12/2026-10-15" }));
		expect(field.validity.valid).toBe(true);
		// when
		field.value = "2026-10-13/2026-10-15";
		await field.updateComplete;
		// then
		expect(field.validity.valid).toBe(false);
	});

	it("nomme le début et la fin avec les mots de l'application", async () => {
		// when
		await addForm(createPeriod({ startLabel: "Arrivée", endLabel: "Départ" }));
		// then
		await expect.element(page.getByRole("textbox", { name: "Arrivée", exact: true })).toBeVisible();
		await expect.element(page.getByRole("textbox", { name: "Départ", exact: true })).toBeVisible();
	});

	it.each(["2026-10-12", "2026-10-12/", "2026-10-12/2026-10-15/2026-10-16", "2026-10-12/2026-02-31"])(
		"ignore une période illisible de l'application et le dit : %s",
		async (value) => {
			// given
			const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
			// when
			const { field } = await addForm(createPeriod({ value }));
			// then
			expect(field.value).toBe("");
			await expect.element(startEntry()).toHaveValue("");
			expect(warn).toHaveBeenCalledOnce();
		},
	);

	it("donne une période avec ses heures, saisies dans l'ordre de lecture", async () => {
		// given
		const { field } = await addForm(createPeriod({ withTime: true }));
		field.focus();
		const order: (string | undefined)[] = [];
		// when
		for (const text of ["12102026", "9h", "12102026", "17h"]) {
			order.push(field.shadowRoot?.activeElement?.id);
			await userEvent.keyboard(text);
			await userEvent.tab();
			// Le bouton du calendrier suit la date de fin
			if (order.at(-1) === "end") await userEvent.tab();
		}
		// then
		expect(order).toEqual(["start", "start-time", "end", "end-time"]);
		expect(field.value).toBe("2026-10-12T09:00/2026-10-12T17:00");
	});

	it("refuse une fin avant le début le même jour", async () => {
		// given
		const { field, submit } = await addForm(
			createPeriod({ withTime: true, value: "2026-10-12T17:00/2026-10-12T09:00" }),
		);
		// when
		await submit();
		// then
		await expect.poll(() => shownError(field)).toBe("La fin précède le début : corrigez l'un des deux");
		await expect.poll(() => isFocused(endTime().element())).toBe(true);
	});

	it("accepte une seule heure, sans compléter l'autre", async () => {
		// given
		const { field } = await addForm(createPeriod({ withTime: true, value: "2026-10-12/2026-10-12" }));
		// when
		await userEvent.fill(startTime(), "17:00");
		// then
		expect(field.value).toBe("2026-10-12T17:00/2026-10-12");
		expect(field.validity.valid).toBe(true);
	});

	it("demande chaque heure obligatoire qui manque", async () => {
		// given
		const { field, sent, submit } = await addForm(
			createPeriod({ withTime: true, timeRequired: true, value: "2026-10-12/2026-10-15" }),
		);
		// when
		await submit();
		// then
		await expect.poll(() => shownError(field)).toBe("Début : Saisissez aussi l'heure. Fin : Saisissez aussi l'heure");
		expect(sent).toHaveLength(0);
	});

	it("demande le jour d'une heure donnée seule", async () => {
		// given
		const { field, submit } = await addForm(createPeriod({ withTime: true }));
		await userEvent.fill(startEntry(), "12/10/2026");
		await userEvent.fill(endTime(), "17:00");
		// when
		await submit();
		// then
		await expect.poll(() => shownError(field)).toBe("Fin : Saisissez aussi la date");
		await expect.poll(() => isFocused(endEntry().element())).toBe(true);
	});

	it("annonce la période tapée même si l'application retire les heures entre-temps", async () => {
		// given
		const { field } = await addForm(createPeriod({ withTime: true, value: "2026-10-12/2026-10-15" }));
		const onChange = vi.fn();
		field.addEventListener("change", onChange);
		await userEvent.fill(startEntry(), "13/10/2026");
		// when
		field.withTime = false;
		await field.updateComplete;
		(document.activeElement as HTMLElement).blur();
		// then
		await expect.poll(() => onChange.mock.calls.length).toBe(1);
	});

	it("garde les jours quand l'application retire les heures", async () => {
		// given
		const { field } = await addForm(createPeriod({ withTime: true, value: "2026-10-12T09:00/2026-10-15T17:00" }));
		// when
		field.withTime = false;
		await field.updateComplete;
		// then
		expect(field.value).toBe("2026-10-12/2026-10-15");
		await expect.element(startEntry()).toHaveValue("12/10/2026");
	});

	it("nomme les heures avec les mots de l'application", async () => {
		// when
		await addForm(createPeriod({ withTime: true, startTimeLabel: "Ouverture", endTimeLabel: "Fermeture" }));
		// then
		await expect.element(page.getByRole("combobox", { name: "Ouverture", exact: true })).toBeVisible();
		await expect.element(page.getByRole("combobox", { name: "Fermeture", exact: true })).toBeVisible();
	});

	it("empile les deux dates à 320 px", async () => {
		// given
		await page.viewport(320, 700);
		// when
		await addForm(createPeriod());
		// then
		const { top } = endEntry().element().getBoundingClientRect();
		expect(top).toBeGreaterThan(startEntry().element().getBoundingClientRect().bottom);
	});
});
