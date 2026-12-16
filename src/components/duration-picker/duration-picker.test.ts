import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm } from "../../testing/form.js";
import "./duration-picker.js";
import type { AdsDurationPicker } from "./duration-picker.js";

function createDuration(options: Partial<AdsDurationPicker> = {}): AdsDurationPicker {
	return Object.assign(document.createElement("ads-duration-picker"), { label: "Durée", name: "duree", ...options });
}

const unit = (name: string) =>
	page.getByRole("group", { name: "Durée" }).getByRole("spinbutton", { name: `Durée ${name}`, exact: true });

describe("ads-duration-picker", () => {
	testFieldContract({
		tag: "ads-duration-picker",
		role: "group",
		fill: (field) => userEvent.fill(page.elementLocator(field).getByRole("spinbutton").nth(2), "45"),
		filled: "PT45M",
		initial: { attributes: { value: "PT2H" }, value: "PT2H" },
		control: "input",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["#label", ".units label", "#hour", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.lang = "";
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		document.documentElement.lang = "";
		vi.restoreAllMocks();
	});

	it.each([
		{ units: "hours minutes", typed: { heures: "1", minutes: "30" }, expected: "PT1H30M" },
		{ units: "minutes", typed: { minutes: "90" }, expected: "PT90M" },
		{ units: "minutes", typed: { minutes: "0" }, expected: "PT0M" },
		{ units: "months days", typed: { mois: "1", jours: "2" }, expected: "P1M2D" },
	])("donne $expected, sans convertir d'unité", async ({ units, typed, expected }) => {
		// given
		const { field } = await addForm(createDuration({ units }));
		expect(field.value).toBe("");
		// when
		for (const [name, amount] of Object.entries(typed)) await userEvent.type(unit(name), amount);
		// then
		expect(field.value).toBe(expected);
	});

	it("change une unité avec les flèches, sans descendre sous zéro", async () => {
		// given
		const { field } = await addForm(createDuration({ units: "hours", value: "PT1H" }));
		field.focus();
		// when
		await userEvent.keyboard("{ArrowUp}");
		// then
		expect(field.value).toBe("PT2H");
		// when
		await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
		// then
		expect(field.value).toBe("PT0H");
	});

	it("change une unité avec ses boutons, et l'annonce", async () => {
		// given
		const { field } = await addForm(createDuration({ value: "PT1H" }));
		const events: string[] = [];
		for (const name of ["input", "change"]) field.addEventListener(name, () => events.push(name));
		// when
		await userEvent.click(page.getByRole("button", { name: "Augmenter, heures" }));
		// then
		expect(field.value).toBe("PT2H");
		expect(events).toEqual(["input", "change"]);
	});

	it("refuse une lettre et un signe moins", async () => {
		// given
		const { field } = await addForm(createDuration());
		// when
		await userEvent.type(unit("minutes"), "a-4b5");
		// then
		await expect.element(unit("minutes")).toHaveValue("45");
		expect(field.value).toBe("PT45M");
	});

	it("garde les chiffres tels que tapés jusqu'à la sortie du champ", async () => {
		// given
		const { field } = await addForm(createDuration({ value: "PT100M" }));
		await userEvent.click(unit("minutes"));
		// when
		await userEvent.keyboard("{Home}{Delete}2");
		// then
		expect(field.value).toBe("PT200M");
		// when
		await userEvent.keyboard("{Home}0");
		field.blur();
		// then
		await expect.element(unit("minutes")).toHaveValue("200");
	});

	it.each([
		{ text: "1,5", expected: "" },
		{ text: "1:30", expected: "" },
		{ text: "-5", expected: "" },
		{ text: " 45 ", expected: "PT45M" },
	])("colle « $text » sans jamais changer le nombre", async ({ text, expected }) => {
		// given
		const { field } = await addForm(createDuration({ units: "minutes" }));
		const source = document.createElement("textarea");
		source.value = text;
		document.body.append(source);
		source.select();
		await userEvent.copy();
		field.focus();
		// when
		await userEvent.paste();
		// then
		expect(field.value).toBe(expected);
	});

	it("garde le focus dans la case quand son bouton se désactive", async () => {
		// given
		const { field } = await addForm(createDuration({ value: "PT1H" }));
		// when
		await userEvent.click(page.getByRole("button", { name: "Diminuer, heures" }));
		await userEvent.keyboard("{ArrowUp}{ArrowUp}");
		// then
		expect(field.value).toBe("PT2H");
	});

	it("dit au lecteur d'écran que la durée est obligatoire", async () => {
		// when
		await addForm(createDuration({ required: true }));
		// then
		await expect.element(page.getByRole("group")).toHaveAccessibleDescription("Obligatoire");
	});

	it("garde une unité qui n'est pas affichée", async () => {
		// given
		const { field } = await addForm(createDuration({ units: "hours", value: "P1DT2H" }));
		// when
		await userEvent.fill(unit("heures"), "5");
		// then
		expect(field.value).toBe("P1DT5H");
	});

	it("nomme les unités dans la langue de la page", async () => {
		// given
		document.documentElement.lang = "en";
		// when
		await addForm(createDuration());
		// then
		await expect.element(unit("hours")).toBeVisible();
	});

	it("retire ses boutons, et garde les flèches", async () => {
		// given
		const { field } = await addForm(createDuration({ withoutSteppers: true, units: "minutes" }));
		expect(field.shadowRoot?.querySelectorAll("button")).toHaveLength(0);
		field.focus();
		// when
		await userEvent.keyboard("{ArrowUp}");
		// then
		expect(field.value).toBe("PT1M");
	});

	it.each(["", "heures", null] as string[])("affiche jours, heures et minutes avec units « %s »", async (units) => {
		// given
		vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const { field } = await addForm(createDuration({ units }));
		// then
		const shown = [...(field.shadowRoot?.querySelectorAll("input") ?? [])].map(({ id }) => id);
		expect(shown).toEqual(["day", "hour", "minute"]);
	});

	it("avertit d'une unité inconnue", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		await addForm(createDuration({ units: "hours minute" }));
		// then
		expect(warn).toHaveBeenCalledOnce();
	});

	it("en lecture seule, ne change pas avec les flèches", async () => {
		// given
		const { field } = await addForm(createDuration({ readonly: true, value: "PT1H" }));
		await userEvent.click(unit("heures"));
		// when
		await userEvent.keyboard("{ArrowUp}");
		// then
		expect(field.value).toBe("PT1H");
	});

	it("efface toute la durée", async () => {
		// given
		const { field } = await addForm(createDuration({ withClear: true, value: "P1DT2H" }));
		// when
		await userEvent.click(page.getByRole("button", { name: "Effacer" }));
		// then
		expect(field.value).toBe("");
		expect(field.shadowRoot?.activeElement?.id).toBe("day");
	});

	it("passe ses cases à la ligne à 320 px", async () => {
		// given
		await page.viewport(320, 600);
		// when
		await addForm(createDuration());
		// then
		const topOf = (name: string) => unit(name).element().getBoundingClientRect().top;
		expect(topOf("minutes")).toBeGreaterThan(topOf("jours"));
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});
});
