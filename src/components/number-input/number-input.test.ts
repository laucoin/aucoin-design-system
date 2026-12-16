import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "./number-input.js";
import type { AdsNumberInput } from "./number-input.js";

function createNumberInput(options: Partial<AdsNumberInput> = {}): AdsNumberInput {
	return Object.assign(document.createElement("ads-number-input"), { label: "Places", name: "places", ...options });
}

function nativeInput(field: AdsNumberInput): HTMLInputElement {
	const native = field.shadowRoot?.querySelector("input");
	if (!native) throw new Error("Champ natif absent");
	return native;
}

const spinbutton = () => page.getByRole("spinbutton", { name: "Places" });
const increase = () => page.getByRole("button", { name: "Augmenter" });
const decrease = () => page.getByRole("button", { name: "Diminuer" });

describe("ads-number-input", () => {
	testFieldContract({
		tag: "ads-number-input",
		role: "spinbutton",
		fill: (field) => userEvent.fill(page.elementLocator(field).getByRole("spinbutton"), "12"),
		filled: "12",
		initial: { attributes: { value: "3" }, value: "3" },
		control: "input",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["label", "input", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
	});

	it("s'ajuste avec ses boutons, et le dit à l'application à chaque pas", async () => {
		// given
		const { field } = await addForm(createNumberInput({ value: "3" }));
		const input = vi.fn();
		const change = vi.fn();
		field.addEventListener("input", input);
		field.addEventListener("change", change);
		// when
		await userEvent.click(increase());
		// then
		expect(field.value).toBe("4");
		expect(change).toHaveBeenCalledOnce();
		// when
		await userEvent.click(decrease());
		// then
		expect(field.value).toBe("3");
		expect(change).toHaveBeenCalledTimes(2);
		expect(input).toHaveBeenCalledTimes(2);
		expect(field.shadowRoot?.activeElement).toBe(nativeInput(field));
	});

	it("s'ajuste avec le clic d'une technologie d'assistance", async () => {
		// given
		const { field } = await addForm(createNumberInput({ value: "3" }));
		// when
		field.shadowRoot?.querySelector<HTMLButtonElement>(".stepper-increment")?.click();
		// then
		expect(field.value).toBe("4");
	});

	it.each([
		{ value: "1.3", max: undefined, expected: "2.3" },
		{ value: "9.5", max: 10, expected: "10" },
	])("avec step « any », passe de $value à $expected", async ({ value, max, expected }) => {
		// given
		const { field } = await addForm(createNumberInput({ value, max, step: "any" }));
		// when
		await userEvent.click(increase());
		// then
		await expect.poll(() => nativeInput(field).value).toBe(expected);
	});

	it("s'ajuste avec les flèches du clavier", async () => {
		// given
		const { field } = await addForm(createNumberInput({ value: "3" }));
		await userEvent.click(spinbutton());
		// when
		await userEvent.keyboard("{ArrowUp}");
		// then
		await expect.poll(() => field.value).toBe("4");
	});

	it("garde ses boutons hors du parcours au clavier, d'au moins 24 pixels", async () => {
		// given
		const { form } = await addForm(createNumberInput({ value: "3", size: "small" }));
		await userEvent.click(spinbutton());
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(form.querySelector("button"));
		const { width, height } = increase().element().getBoundingClientRect();
		expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
	});

	it.each([
		{ value: "10", increasing: true, decreasing: false },
		{ value: "1", increasing: false, decreasing: true },
		{ value: "9", increasing: false, decreasing: false },
	])("à $value, de 1 à 10, désactive le bouton de la borne atteinte", async ({ value, increasing, decreasing }) => {
		// when
		await addForm(createNumberInput({ value, min: 1, max: 10 }));
		// then
		expect((increase().element() as HTMLButtonElement).disabled).toBe(increasing);
		expect((decrease().element() as HTMLButtonElement).disabled).toBe(decreasing);
	});

	it.each([
		{ lang: "fr", options: { max: 10 }, typed: "12", expected: "Le maximum est 10" },
		{ lang: "fr", options: { max: 1.2345, step: "any" as const }, typed: "2", expected: "Le maximum est 1,2345" },
		{ lang: "fr", options: { min: 2 }, typed: "1", expected: "Le minimum est 2" },
		{ lang: "fr", options: { step: 0.5 }, typed: "1.3", expected: "Valeurs acceptées les plus proches : 1 et 1,5" },
		{ lang: "en", options: { step: 0.5 }, typed: "1.3", expected: "Nearest accepted values: 1 and 1.5" },
		{ lang: "fr", options: { max: 10, step: 3 }, typed: "9.5", expected: "Valeur acceptée la plus proche : 9" },
		{ lang: "fr", options: { required: true }, typed: "-", expected: "Saisissez un nombre" },
	])("garde $typed et explique en $lang : $expected", async ({ lang, options, typed, expected }) => {
		// given
		document.documentElement.lang = lang;
		const { field } = await addForm(createNumberInput(options));
		// when
		await userEvent.type(spinbutton(), typed);
		await userEvent.tab();
		// then
		await expect.poll(() => shownError(field)).toBe(expected);
		expect(field.value).toBe(typed === "-" ? "" : typed);
	});

	it("efface une saisie illisible à la remise à zéro, puis suit sa valeur de départ", async () => {
		// given
		const { field, form } = await addForm(createNumberInput());
		await userEvent.type(spinbutton(), "-");
		// when
		form.reset();
		await userEvent.type(spinbutton(), "5");
		// then
		expect(field.value).toBe("5");
		// when
		form.reset();
		field.setAttribute("value", "7");
		await field.updateComplete;
		// then
		expect(field.value).toBe("7");
	});

	it("rempli par l'application, s'envoie du premier coup", async () => {
		// given
		const { field, sent, submit } = await addForm(createNumberInput({ required: true }));
		// when
		field.value = "5";
		await field.updateComplete;
		await submit();
		// then
		expect(sent[0]?.get("places")).toBe("5");
	});

	it("suit une borne changée, puis retirée par l'application", async () => {
		// given
		const { field } = await addForm(createNumberInput({ value: "8", max: 10, min: -5 }));
		// when
		field.max = 5;
		await field.updateComplete;
		// then
		expect(field.checkValidity()).toBe(false);
		// when
		field.removeAttribute("max");
		field.removeAttribute("min");
		field.value = "0";
		await field.updateComplete;
		// then
		expect(field.checkValidity()).toBe(true);
		expect((decrease().element() as HTMLButtonElement).disabled).toBe(false);
	});

	it("désactivé, grise son nombre", async () => {
		// given
		const { field } = await addForm(createNumberInput({ value: "3" }));
		const { color } = getComputedStyle(nativeInput(field));
		// when
		field.disabled = true;
		await field.updateComplete;
		// then
		expect(getComputedStyle(nativeInput(field)).color).not.toBe(color);
	});

	it("ne change pas quand la page défile à la molette", async () => {
		// given
		const { field, form } = await addForm(createNumberInput({ value: "3" }));
		form.style.paddingBlockEnd = "2000px";
		await userEvent.click(spinbutton());
		// when
		await userEvent.wheel(spinbutton(), { delta: { y: 100 } });
		// then
		await expect.poll(() => document.documentElement.scrollTop).toBeGreaterThan(0);
		expect(field.value).toBe("3");
	});

	it.each([
		{ options: {}, expected: "numeric" },
		{ options: { step: 0.5 }, expected: "decimal" },
		{ options: { step: "any" as const }, expected: "decimal" },
		{ options: { min: 0.5 }, expected: "decimal" },
		{ options: { min: -5 }, expected: null },
	])("ouvre le clavier « $expected » pour $options", async ({ options, expected }) => {
		// when
		const { field } = await addForm(createNumberInput(options));
		// then
		expect(nativeInput(field).getAttribute("inputmode")).toBe(expected);
	});
});
