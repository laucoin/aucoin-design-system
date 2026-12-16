import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "./time-picker.js";
import type { AdsTimePicker } from "./time-picker.js";

function createTime(options: Partial<AdsTimePicker> = {}): AdsTimePicker {
	return Object.assign(document.createElement("ads-time-picker"), { label: "Heure", name: "heure", ...options });
}

const entry = () => page.getByRole("combobox", { name: "Heure", exact: true });
const option = (name: string) => page.getByRole("option", { name, exact: true });
const options = () =>
	page
		.getByRole("option")
		.elements()
		.map((element) => element.textContent.trim());
const isListOpen = () => page.getByRole("combobox").element().getAttribute("aria-expanded") === "true";

describe("ads-time-picker", () => {
	testFieldContract({
		tag: "ads-time-picker",
		role: "combobox",
		fill: (field) => userEvent.fill(page.elementLocator(field).getByRole("combobox"), "9h30"),
		filled: "09:30",
		initial: { attributes: { value: "14:30" }, value: "14:30" },
		control: "input",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["#label", "input", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		document.documentElement.removeAttribute("lang");
		vi.restoreAllMocks();
	});

	it("lit l'heure tapée et la remet en forme une fois le champ quitté", async () => {
		// given
		const { field } = await addForm(createTime());
		const change = vi.fn();
		field.addEventListener("change", change);
		// when
		await userEvent.type(entry(), "9h30");
		// then
		expect(field.value).toBe("09:30");
		await expect.element(entry()).toHaveValue("9h30");
		expect(change).not.toHaveBeenCalled();
		// when
		await userEvent.tab();
		// then
		await expect.element(entry()).toHaveValue("09:30");
		expect(change).toHaveBeenCalledOnce();
	});

	it("montre l'heure selon la langue, sans changer la valeur", async () => {
		// given
		const { field } = await addForm(createTime({ value: "14:30" }));
		await expect.element(entry()).toHaveValue("14:30");
		// when
		document.documentElement.lang = "en";
		// then
		await expect.element(entry()).toHaveValue("2:30 PM");
		expect(field.value).toBe("14:30");
	});

	it("choisit une heure au clavier dans la liste, qui se ferme", async () => {
		// given
		const { field } = await addForm(createTime({ step: 30, value: "13:30" }));
		const change = vi.fn();
		field.addEventListener("change", change);
		field.focus();
		// when
		await userEvent.keyboard("{ArrowDown}");
		// then
		expect(isListOpen()).toBe(true);
		await expect.element(option("13:30")).toHaveAttribute("aria-selected", "true");
		// when
		await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
		// then
		expect(field.value).toBe("14:30");
		await expect.poll(isListOpen).toBe(false);
		expect(change).toHaveBeenCalledOnce();
	});

	it("garde la frappe quand l'application réécrit la valeur à chaque événement", async () => {
		// given
		const { field } = await addForm(createTime());
		const change = vi.fn();
		field.addEventListener("change", change);
		field.addEventListener("input", () => {
			const { value } = field;
			field.value = value;
		});
		// when
		await userEvent.type(entry(), "9h30");
		// then
		await expect.element(entry()).toHaveValue("9h30");
		// when
		await userEvent.tab();
		// then
		expect(field.value).toBe("09:30");
		expect(change).toHaveBeenCalledOnce();
	});

	it.each(["9h47", "25:00"])("garde %s avec Entrée, même après avoir ouvert la liste", async (typed) => {
		// given
		await addForm(createTime());
		await userEvent.click(page.getByRole("button", { name: "Choisir l'heure Heure" }));
		// when
		await userEvent.keyboard(`${typed}{Enter}`);
		// then
		await expect.element(entry()).toHaveValue(typed === "9h47" ? "09:47" : typed);
	});

	it("montre l'heure du champ en ouvrant la liste", async () => {
		// given
		const { field } = await addForm(createTime({ value: "14:30" }));
		field.focus();
		// when
		await userEvent.keyboard("{ArrowDown}");
		// then
		const bottomOf = (element?: Element | null) => element?.getBoundingClientRect().bottom ?? 0;
		const list = field.shadowRoot?.querySelector("ul");
		await expect.poll(() => bottomOf(option("14:30").element()) <= bottomOf(list)).toBe(true);
		expect(list?.scrollTop).toBeGreaterThan(0);
	});

	it("ferme la liste en passant au bouton Effacer", async () => {
		// given
		const { field } = await addForm(createTime({ value: "14:30", withClear: true }));
		field.focus();
		await userEvent.keyboard("{ArrowDown}");
		// when
		await userEvent.tab();
		// then
		await expect.poll(isListOpen).toBe(false);
		expect(field.matches(":focus-within")).toBe(true);
	});

	it("ferme la liste quand le champ passe en lecture seule", async () => {
		// given
		const { field } = await addForm(createTime({ value: "14:30" }));
		field.focus();
		await userEvent.keyboard("{ArrowDown}");
		// when
		field.readonly = true;
		// then
		await expect.poll(isListOpen).toBe(false);
	});

	it("donne sa valeur dès que l'attribut change", () => {
		// given
		const field = createTime();
		// when
		field.setAttribute("value", "09:30");
		// then
		expect(field.value).toBe("09:30");
	});

	it("avertit d'une borne illisible, et l'ignore", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const { field } = await addForm(createTime({ min: "8h", value: "07:00" }));
		// then
		expect(warn).toHaveBeenCalledOnce();
		expect(field.validity.valid).toBe(true);
	});

	it("annonce l'heure atteinte par les flèches", async () => {
		// given
		const { field } = await addForm(createTime({ min: "08:00" }));
		field.focus();
		// when
		await userEvent.keyboard("{ArrowDown}{ArrowDown}");
		// then
		const active = entry().element().getAttribute("aria-activedescendant") ?? "";
		expect(field.shadowRoot?.getElementById(active)?.textContent.trim()).toBe("08:30");
	});

	it("choisit une heure à la souris, depuis son bouton", async () => {
		// given
		const { field } = await addForm(createTime({ min: "08:00", max: "10:00" }));
		// when
		await userEvent.click(page.getByRole("button", { name: "Choisir l'heure Heure" }));
		await userEvent.click(option("09:30"));
		// then
		expect(field.value).toBe("09:30");
		await expect.poll(isListOpen).toBe(false);
		expect(field.matches(":focus-within")).toBe(true);
	});

	it("ne propose que les heures acceptées", async () => {
		// given
		const { field } = await addForm(createTime({ min: "08:00", max: "10:00", step: 60 }));
		field.focus();
		// when
		await userEvent.keyboard("{ArrowDown}");
		// then
		expect(options()).toEqual(["08:00", "09:00", "10:00"]);
	});

	it("ferme la liste avec Échap sans rien changer, ni fermer la fenêtre autour", async () => {
		// given
		const { field } = await addForm(createTime({ value: "09:00" }));
		const escape = vi.fn();
		document.body.addEventListener("keydown", escape, { once: true });
		field.focus();
		await userEvent.keyboard("{ArrowDown}{ArrowDown}");
		escape.mockClear();
		document.body.addEventListener("keydown", escape, { once: true });
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(isListOpen).toBe(false);
		expect(field.value).toBe("09:00");
		expect(escape).not.toHaveBeenCalled();
	});

	it("ferme la liste quand on quitte le champ", async () => {
		// given
		const { field } = await addForm(createTime());
		field.focus();
		await userEvent.keyboard("{ArrowDown}");
		// when
		await userEvent.tab();
		// then
		await expect.poll(isListOpen).toBe(false);
		expect(document.activeElement?.textContent).toBe("Envoyer");
	});

	it.each([
		{ typed: "25:00", options: {}, message: "Saisissez une heure qui existe, par exemple 14:30" },
		{ typed: "07:59", options: { min: "08:00" }, message: "Saisissez 08:00 ou une heure plus tardive" },
		{ typed: "18:01", options: { max: "18:00" }, message: "Saisissez 18:00 ou une heure plus tôt" },
	])("explique pourquoi $typed est refusée", async ({ typed, options: limits, message }) => {
		// given
		const { field, sent, submit } = await addForm(createTime(limits));
		await userEvent.type(entry(), typed);
		expect(shownError(field)).toBe("");
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => shownError(field)).toBe(message);
		await expect.element(entry()).toHaveValue(typed);
		// when
		await submit();
		// then
		expect(sent).toHaveLength(0);
	});

	it.each(["08:00", "18:00"])("accepte la borne %s", async (value) => {
		// when
		const { field } = await addForm(createTime({ min: "08:00", max: "18:00", value }));
		// then
		expect(field.validity.valid).toBe(true);
	});

	it("vide, n'est jamais minuit", async () => {
		// given
		const { field } = await addForm(createTime({ value: "09:30" }));
		expect(createTime().value).toBe("");
		// when
		await userEvent.clear(entry());
		await userEvent.tab();
		// then
		expect(field.value).toBe("");
	});

	it("s'efface avec son bouton, et garde le focus", async () => {
		// given
		const { field } = await addForm(createTime({ withClear: true, value: "09:30" }));
		const clear = page.getByRole("button", { name: "Effacer" });
		// when
		await userEvent.click(clear);
		// then
		expect(field.value).toBe("");
		expect(field.matches(":focus-within")).toBe(true);
		await expect.element(clear).not.toBeInTheDocument();
	});

	it("en lecture seule, n'ouvre pas la liste et ne bloque pas l'envoi", async () => {
		// given
		const { field, sent, submit } = await addForm(createTime({ readonly: true, required: true }));
		field.focus();
		// when
		await userEvent.keyboard("{ArrowDown}");
		await submit();
		// then
		await expect.poll(isListOpen).toBe(false);
		expect(sent).toHaveLength(1);
	});

	it("envoie le formulaire avec Entrée", async () => {
		// given
		const { sent } = await addForm(createTime());
		// when
		await userEvent.type(entry(), "9h30{Enter}");
		// then
		await expect.poll(() => sent[0]?.get("heure")).toBe("09:30");
	});

	it("ignore une valeur illisible de l'application et le dit", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const { field } = await addForm(createTime({ value: "9h30" }));
		// then
		expect(field.value).toBe("");
		expect(warn).toHaveBeenCalledOnce();
	});

	it.each([null, undefined, 0, "abc"])("garde une liste utilisable avec un pas de %s", async (step) => {
		// given
		const { field } = await addForm(createTime({ step: step as number, max: "01:00" }));
		field.focus();
		// when
		await userEvent.keyboard("{ArrowDown}");
		// then
		expect(options().at(-1)).toBe("01:00");
	});

	it("masque son libellé sans le perdre", async () => {
		// when
		await addForm(createTime({ withoutLabel: true }));
		// then
		await expect.element(entry()).toBeVisible();
		expect(page.getByText("Heure", { exact: true }).element().getBoundingClientRect().width).toBeLessThanOrEqual(1);
	});

	it("reprend sa valeur avec le bouton Précédent du navigateur", async () => {
		// given
		const { field } = await addForm(createTime());
		const state = new FormData();
		state.set("value", "09:30");
		// when
		field.formStateRestoreCallback(state);
		// then
		await expect.element(entry()).toHaveValue("09:30");
	});
});
