import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm } from "../../testing/form.js";
import "./color-picker.js";
import type { AdsColorPicker } from "./color-picker.js";

function createPicker(attributes: Record<string, string> = {}, options: Partial<AdsColorPicker> = {}): AdsColorPicker {
	const field = document.createElement("ads-color-picker");
	for (const [name, value] of Object.entries({ label: "Adresse", name: "adresse", ...attributes })) {
		field.setAttribute(name, value);
	}
	return Object.assign(field, options);
}

const trigger = () => page.getByRole("button", { name: "Adresse", exact: true });
const codeInput = () => page.getByRole("textbox");
const isShown = (field: AdsColorPicker) => {
	const panel = field.shadowRoot?.querySelector(".color-picker");
	return panel?.checkVisibility() ?? false;
};

async function openPanel(field: AdsColorPicker): Promise<void> {
	await userEvent.click(trigger());
	await expect.poll(() => isShown(field)).toBe(true);
}

async function typeCode(code: string): Promise<void> {
	await userEvent.fill(codeInput(), code);
	await userEvent.tab();
}

describe("ads-color-picker", () => {
	testFieldContract({
		tag: "ads-color-picker",
		role: "button",
		fill: async (field) => {
			await userEvent.click(page.elementLocator(field).getByRole("button", { name: "Adresse", exact: true }));
			await typeCode("#0f6466");
			await userEvent.keyboard("{Escape}");
		},
		filled: "#0f6466",
		initial: { attributes: { value: "#aa3311" }, value: "#aa3311" },
		emptyDescription: "Aucune couleur",
		control: "#trigger",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ['[part~="form-control-label"]', "#shown-value", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
	});

	it("choisit à vue, dans la grille", async () => {
		// given
		const { field } = await addForm(createPicker({ value: "#ff0000" }));
		const events: string[] = [];
		for (const name of ["input", "change"]) field.addEventListener(name, () => events.push(name));
		await openPanel(field);
		const grid = field.shadowRoot?.querySelector(".grid");
		const { left, top } = grid?.getBoundingClientRect() ?? new DOMRect();
		// when
		grid?.dispatchEvent(
			new PointerEvent("pointerdown", { clientX: left, clientY: top, bubbles: true, composed: true }),
		);
		document.dispatchEvent(new PointerEvent("pointerup"));
		// then
		await expect.poll(() => field.value).toBe("#ffffff");
		await expect.poll(() => events).toEqual(["input", "change"]);
	});

	it.each([
		{ lang: "fr", shade: "Nuance", hue: "Teinte", value: "saturation 99 %, luminosité 100 %" },
		{ lang: "en", shade: "Shade", hue: "Hue", value: "saturation 99%, brightness 100%" },
	])("se règle au clavier, et lit chaque réglage ($lang)", async ({ lang, shade, hue, value }) => {
		// given
		document.documentElement.lang = lang;
		const { field } = await addForm(createPicker({ value: "#ff0000" }));
		await openPanel(field);
		field.shadowRoot?.querySelector<HTMLElement>(".grid-handle")?.focus();
		// when
		await userEvent.keyboard("{ArrowLeft}");
		// then
		expect(field.value).toBe("#ff0303");
		await expect.element(page.getByRole("slider", { name: shade })).toHaveAttribute("aria-valuetext", value);
		// when
		await userEvent.tab();
		await userEvent.keyboard("{ArrowRight}");
		// then
		await expect.element(page.getByRole("slider", { name: hue })).toHaveAttribute("aria-valuetext", "1°");
	});

	it("choisit par le code, et l'affiche à côté du bouton", async () => {
		// given
		const { field } = await addForm(createPicker());
		const change = vi.fn();
		field.addEventListener("change", change);
		await openPanel(field);
		// when
		await typeCode("#0f6466");
		// then
		expect(field.value).toBe("#0f6466");
		await expect.element(trigger()).toHaveAccessibleDescription("#0f6466");
		expect(change).toHaveBeenCalledOnce();
	});

	it("reprend l'ancienne couleur après un code refusé", async () => {
		// given
		const { field } = await addForm(createPicker({ value: "#0f6466" }));
		await openPanel(field);
		// when
		await typeCode("bleu-vert");
		// then
		expect(field.value).toBe("#0f6466");
		await expect.element(codeInput()).toHaveValue("#0f6466");
	});

	it("choisit au clavier une couleur proposée, lue par son nom ou son code", async () => {
		// given
		const swatches = [{ color: "#0f6466", label: "Pétrole" }, "#aa3311", "#ffffff"];
		const { field } = await addForm(createPicker({}, { swatches }));
		await openPanel(field);
		await expect.element(page.getByRole("button", { name: "#aa3311" })).toBeVisible();
		const swatch = page.getByRole("button", { name: "Pétrole" });
		(swatch.element() as HTMLElement).focus();
		// when
		await userEvent.keyboard("{Enter}");
		// then
		expect(field.value).toBe("#0f6466");
		await expect.element(swatch).toHaveAttribute("aria-pressed", "true");
		await expect.element(page.getByRole("button", { name: "#aa3311" })).toHaveAttribute("aria-pressed", "false");
	});

	it("Échap ferme le panneau et rend le focus au bouton", async () => {
		// given
		const { field } = await addForm(createPicker());
		const events: string[] = [];
		for (const name of ["ads-show", "ads-hide", "wa-show", "wa-hide"]) {
			field.addEventListener(name, () => events.push(name));
		}
		await openPanel(field);
		await userEvent.click(codeInput());
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => isShown(field)).toBe(false);
		expect(field.shadowRoot?.activeElement?.id).toBe("trigger");
		expect(events).toEqual(["ads-show", "ads-hide"]);
	});

	it("change de format, entre hex, rgb et hsl", async () => {
		// given
		const { field, form } = await addForm(createPicker({ value: "#0f6466" }));
		await openPanel(field);
		const toggle = () => page.getByRole("button", { name: `${field.format}, Changer le format de couleur` });
		const changed: unknown[] = [];
		field.addEventListener("change", () => changed.push(new FormData(form).get("adresse")));
		for (const expected of ["rgb(15, 100, 102)", "hsl(181, 74%, 23%)", "#0f6466"]) {
			// when
			await userEvent.click(toggle());
			// then
			await expect.poll(() => field.value).toBe(expected);
			await expect.poll(() => changed.at(-1)).toBe(expected);
		}
	});

	it.each(["rgb", "hsl"] as const)("reste vide dans un autre format : %s", async (format) => {
		// given
		const { field } = await addForm(createPicker());
		// when
		field.format = format;
		await field.updateComplete;
		// then
		expect(field.value ?? "").toBe("");
	});

	it("garde la transparence de départ avec opacity, et la retire sans", async () => {
		// when
		const { field } = await addForm(createPicker({ value: "#0f646680", opacity: "" }));
		const { field: opaque } = await addForm(createPicker({ value: "#0f646680" }));
		// then
		expect(field.value).toBe("#0f646680");
		expect(opaque.value).toBe("#0f6466");
	});

	it.each(["attribut", "propriété"])(
		"donnée par %s, une valeur qui n'est pas une couleur compte comme vide",
		async (by) => {
			// given
			const { field, sent, submit } = await addForm(createPicker(by === "attribut" ? { value: "bleu-vert" } : {}));
			// when
			if (by === "propriété") field.value = "bleu-vert";
			await field.updateComplete;
			await submit();
			// then
			expect(field.value).toBeNull();
			expect(sent[0]?.getAll("adresse")).toEqual([""]);
			await expect.element(trigger()).toHaveAccessibleDescription("Aucune couleur");
			// when
			field.required = true;
			await field.updateComplete;
			// then
			expect(field.checkValidity()).toBe(false);
		},
	);

	it("donnée en nombre, une valeur compte comme vide", async () => {
		// given
		const { field } = await addForm(createPicker({ value: "#0f6466" }));
		// when
		Object.assign(field, { value: 123 });
		await field.updateComplete;
		// then
		expect(field.value).toBeNull();
		await expect.element(trigger()).toHaveAccessibleDescription("Aucune couleur");
	});

	it("revient à vide à la remise à zéro quand la couleur de départ n'en est pas une", async () => {
		// given
		const { field } = await addForm(createPicker({ value: "bleu-vert" }));
		field.value = "#0f6466";
		await field.updateComplete;
		// when
		field.form?.reset();
		await field.updateComplete;
		// then
		expect(field.value).toBeNull();
	});

	it("retire le bouton de format avec without-format-toggle", async () => {
		// when
		const { field } = await addForm(createPicker({ "without-format-toggle": "" }));
		// then
		expect(field.shadowRoot?.querySelector('[part~="format-button"]')).toBeNull();
	});

	it("en lecture seule, ne s'ouvre pas et s'envoie", async () => {
		// given
		const { field, sent, submit } = await addForm(createPicker({ value: "#0f6466", readonly: "", open: "" }));
		// when
		await userEvent.click(trigger(), { force: true });
		await submit();
		// then
		expect(isShown(field)).toBe(false);
		expect(sent[0]?.get("adresse")).toBe("#0f6466");
	});

	it("passé en lecture seule, ferme son panneau", async () => {
		// given
		const { field } = await addForm(createPicker({ value: "#0f6466" }));
		await openPanel(field);
		// when
		field.readonly = true;
		// then
		await expect.poll(() => isShown(field)).toBe(false);
	});

	it("n'ouvre pas son panneau quand l'envoi est bloqué", async () => {
		// given
		const { field, submit } = await addForm(createPicker({ required: "" }));
		// when
		await submit();
		field.reportValidity();
		await field.updateComplete;
		// then
		expect(field.open).toBe(false);
	});

	it.each(["small", "medium", "large"])("garde son panneau dans un écran de 320 px en taille %s", async (size) => {
		// given
		await page.viewport(320, 640);
		const swatches = ["#0f6466", "#aa3311", "#ffffff"];
		const { field } = await addForm(createPicker({ size, opacity: "", value: "#0f6466" }, { swatches }));
		// when
		await openPanel(field);
		// then
		const { left, right } = field.shadowRoot?.querySelector(".color-picker")?.getBoundingClientRect() ?? new DOMRect();
		expect(left).toBeGreaterThanOrEqual(0);
		expect(right).toBeLessThanOrEqual(320);
	});

	it.each([undefined, null])("accepte %s comme couleurs proposées", async (swatches) => {
		// given
		const field = createPicker();
		Object.assign(field, { swatches });
		// when
		await addForm(field);
		// then
		expect(field.shadowRoot?.querySelector(".swatches")).toBeNull();
	});
});
