import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "./textarea.js";
import type { AdsTextarea } from "./textarea.js";

function createTextarea(options: Partial<AdsTextarea> = {}): AdsTextarea {
	return Object.assign(document.createElement("ads-textarea"), { label: "Adresse", name: "adresse", ...options });
}

function nativeTextarea(field: AdsTextarea): HTMLTextAreaElement {
	const native = field.shadowRoot?.querySelector("textarea");
	if (!native) throw new Error("Champ natif absent");
	return native;
}

function textOf(field: AdsTextarea, selector: string): string | undefined {
	return field.shadowRoot?.querySelector(selector)?.textContent.trim();
}

const textbox = () => page.getByRole("textbox", { name: "Adresse" });

describe("ads-textarea", () => {
	testFieldContract({
		tag: "ads-textarea",
		role: "textbox",
		fill: (field) => userEvent.fill(page.elementLocator(field).getByRole("textbox"), "Paris"),
		filled: "Paris",
		initial: { attributes: { value: "Lyon", "with-count": "" }, value: "Lyon" },
		control: "textarea",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["label", "textarea", "#hint", ".count"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
	});

	it("grandit avec le texte, puis retrouve sa hauteur à la remise à zéro", async () => {
		// given
		const { field, form } = await addForm(createTextarea());
		const { offsetHeight } = field;
		// when
		await userEvent.fill(textbox(), "ligne\n".repeat(8));
		// then
		await expect.poll(() => field.offsetHeight).toBeGreaterThan(offsetHeight);
		expect(nativeTextarea(field).scrollHeight).toBeLessThanOrEqual(nativeTextarea(field).clientHeight);
		// when
		form.reset();
		// then
		await expect.poll(() => field.offsetHeight).toBe(offsetHeight);
	});

	it("garde sa hauteur avec resize « none »", async () => {
		// given
		const { field } = await addForm(createTextarea({ resize: "none" }));
		const { offsetHeight } = field;
		// when
		await userEvent.fill(textbox(), "ligne\n".repeat(8));
		await field.updateComplete;
		// then
		expect(field.offsetHeight).toBe(offsetHeight);
	});

	it.each([
		{ lang: "fr", typed: "", expected: "3 caractères restants" },
		{ lang: "fr", typed: "ab", expected: "1 caractère restant" },
		{ lang: "fr", typed: "abc", expected: "0 caractère restant" },
		{ lang: "en", typed: "ab", expected: "1 character remaining" },
	])("affiche $expected après « $typed »", async ({ lang, typed, expected }) => {
		// given
		document.documentElement.lang = lang;
		const { field } = await addForm(createTextarea({ maxlength: 3, withCount: true }));
		// when
		await userEvent.fill(textbox(), typed);
		// then
		await expect.poll(() => textOf(field, ".count")).toBe(expected);
	});

	it("affiche son compteur en français, et le signale, dans une langue sans traduction", async () => {
		// given
		document.documentElement.lang = "de";
		// when
		const { field } = await addForm(createTextarea({ maxlength: 3, withCount: true }));
		// then
		expect(field.shadowRoot?.querySelector<HTMLElement>(".count")?.lang).toBe("fr");
		expect(field.shadowRoot?.querySelector<HTMLElement>('.footer [aria-live="polite"]')?.lang).toBe("fr");
	});

	it("émet change une fois quitté", async () => {
		// given
		const { field } = await addForm(createTextarea());
		const change = vi.fn();
		field.addEventListener("change", change);
		// when
		await userEvent.type(textbox(), "Bonjour");
		await userEvent.tab();
		// then
		expect(change).toHaveBeenCalledOnce();
	});

	it("annonce les caractères restants après une pause, sans couper la frappe", async () => {
		// given
		const { field } = await addForm(createTextarea({ maxlength: 200, withCount: true }));
		// when
		await userEvent.type(textbox(), "Bonjour");
		// then
		expect(textOf(field, '.footer [aria-live="polite"]')).toBe("");
		await expect
			.poll(() => textOf(field, '.footer [aria-live="polite"]'), { timeout: 3000 })
			.toBe("193 caractères restants");
	});

	it("désactivé, grise son texte", async () => {
		// given
		const { field } = await addForm(createTextarea());
		const { color } = getComputedStyle(nativeTextarea(field));
		// when
		field.disabled = true;
		await field.updateComplete;
		// then
		expect(getComputedStyle(nativeTextarea(field)).color).not.toBe(color);
	});

	it("s'arrête à sa limite", async () => {
		// given
		const { field } = await addForm(createTextarea({ maxlength: 3 }));
		// when
		await userEvent.type(textbox(), "abcd");
		// then
		expect(field.value).toBe("abc");
	});

	it("ajoute une ligne avec Entrée, sans envoyer le formulaire", async () => {
		// given
		const { field, sent } = await addForm(createTextarea());
		// when
		await userEvent.type(textbox(), "a{Enter}b");
		// then
		expect(field.value).toBe("a\nb");
		expect(sent).toHaveLength(0);
	});

	it("quitté sans être modifié, ne montre aucune erreur", async () => {
		// given
		const { field } = await addForm(createTextarea({ required: true }));
		// when
		await userEvent.click(textbox());
		await userEvent.tab();
		await field.updateComplete;
		// then
		expect(shownError(field)).toBe("");
		expect(document.activeElement).not.toBe(field);
	});

	it("explique un texte trop court une fois quitté", async () => {
		// given
		const { field } = await addForm(createTextarea({ minlength: 5 }));
		// when
		await userEvent.type(textbox(), "abc");
		await userEvent.tab();
		// then
		await expect.poll(() => shownError(field)).toBe("Saisissez au moins 5 caractères");
	});

	it("explique un texte devenu trop long", async () => {
		// given
		const { field } = await addForm(createTextarea());
		await userEvent.type(textbox(), "abcdef");
		// when
		field.maxlength = 3;
		await field.updateComplete;
		await userEvent.tab();
		// then
		await expect.poll(() => shownError(field)).toBe("Saisissez au plus 3 caractères");
	});
});
