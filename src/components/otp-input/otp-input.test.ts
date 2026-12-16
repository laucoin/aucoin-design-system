import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { pasteInto } from "../../testing/clipboard.js";
import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "./otp-input.js";
import type { AdsOtpInput } from "./otp-input.js";

function createCode(options: Partial<AdsOtpInput> = {}): AdsOtpInput {
	return Object.assign(document.createElement("ads-otp-input"), { label: "Adresse", name: "adresse", ...options });
}

function shownCharacters(field: AdsOtpInput): string[] {
	return [...(field.shadowRoot?.querySelectorAll(".segment") ?? [])].map((segment) => segment.textContent.trim());
}

// Le champ natif est caché : c'est une case que l'utilisateur touche
async function enterCode(): Promise<void> {
	const segment = document.querySelector("ads-otp-input")?.shadowRoot?.querySelector(".segment");
	if (!segment) throw new Error("Case absente");
	await userEvent.click(segment);
}

const textbox = () => page.getByRole("textbox", { name: "Adresse" });

describe("ads-otp-input", () => {
	testFieldContract({
		tag: "ads-otp-input",
		role: "textbox",
		fill: (field) => userEvent.fill(page.elementLocator(field).getByRole("textbox"), "123456"),
		filled: "123456",
		initial: { attributes: { value: "654321" }, value: "654321" },
		control: "input",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["label", ".segment", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
	});

	it("avance seul pendant la frappe, et signale une fois le code complet", async () => {
		// given
		const { field } = await addForm(createCode());
		const complete = vi.fn((event: Event) => (event as CustomEvent<{ value: string }>).detail.value);
		const leaked = vi.fn();
		document.body.addEventListener("ads-complete", complete);
		document.body.addEventListener("wa-complete", leaked);
		await enterCode();
		// when
		await userEvent.keyboard("12345");
		// then
		expect(complete).not.toHaveBeenCalled();
		// when
		await userEvent.keyboard("6");
		// then
		expect(shownCharacters(field)).toEqual(["1", "2", "3", "4", "5", "6"]);
		expect(complete).toHaveBeenCalledOnce();
		expect(complete).toHaveReturnedWith("123456");
		expect(leaked).not.toHaveBeenCalled();
	});

	it("remplit toutes les cases avec un code collé, sans ses espaces", async () => {
		// given
		const { field } = await addForm(createCode());
		// when
		await enterCode();
		pasteInto(field, "123 456");
		await field.updateComplete;
		// then
		expect(field.value).toBe("123456");
		expect(shownCharacters(field)).toEqual(["1", "2", "3", "4", "5", "6"]);
	});

	it("laisse corriger la fin du code", async () => {
		// given
		const { field } = await addForm(createCode());
		await enterCode();
		await userEvent.keyboard("123456");
		// when
		await userEvent.keyboard("{Backspace}{Backspace}");
		// then
		expect(field.value).toBe("1234");
		// when
		await userEvent.keyboard("78");
		// then
		expect(field.value).toBe("123478");
	});

	it.each([
		{ type: "numeric" as const, typed: "1a2-3", expected: "123" },
		{ type: "alphanumeric" as const, typed: "1a2-3", expected: "1a23" },
	])("n'accepte que les caractères d'un code $type", async ({ type, typed, expected }) => {
		// given
		const { field } = await addForm(createCode({ type }));
		await enterCode();
		// when
		await userEvent.keyboard(typed);
		// then
		expect(field.value).toBe(expected);
	});

	it("se laisse remplir d'un coup par le téléphone", async () => {
		// given
		const { field } = await addForm(createCode());
		await expect.element(textbox()).toHaveAttribute("autocomplete", "one-time-code");
		await expect.element(textbox()).toHaveAttribute("inputmode", "numeric");
		// when
		await userEvent.fill(textbox(), "123456");
		// then
		expect(shownCharacters(field)).toEqual(["1", "2", "3", "4", "5", "6"]);
	});

	it.each([
		{ lang: "fr", type: "numeric" as const, typed: "1234", expected: "Il manque 2 chiffres" },
		{ lang: "fr", type: "numeric" as const, typed: "12345", expected: "Il manque 1 chiffre" },
		{ lang: "fr", type: "alphanumeric" as const, typed: "a234", expected: "Il manque 2 caractères" },
		{ lang: "en", type: "numeric" as const, typed: "1234", expected: "2 digits are missing" },
		{ lang: "en", type: "alphanumeric" as const, typed: "a2345", expected: "1 character is missing" },
	])("bloque l'envoi d'un code incomplet et l'explique : $expected", async ({ lang, type, typed, expected }) => {
		// given
		document.documentElement.lang = lang;
		const { field, sent, submit } = await addForm(createCode({ type }));
		await enterCode();
		await userEvent.keyboard(typed);
		// when
		await submit();
		// then
		expect(sent).toHaveLength(0);
		await expect.poll(() => shownError(field)).toBe(expected);
	});

	it.each([
		{ isCanceled: false, expected: ["123456"] },
		{ isCanceled: true, expected: [] },
	])("avec autosubmit, envoie le code complet une fois (annulé : $isCanceled)", async ({ isCanceled, expected }) => {
		// given
		const { field, sent } = await addForm(createCode({ autosubmit: true }));
		field.addEventListener("ads-complete", (event) => {
			if (isCanceled) event.preventDefault();
		});
		await enterCode();
		// when
		await userEvent.keyboard("123456");
		await new Promise((resolve) => setTimeout(resolve));
		// then
		expect(sent.map((data) => data.get("adresse"))).toEqual(expected);
	});

	it("avec autosubmit, envoie aussi un formulaire sans bouton", async () => {
		// given
		const { form, sent } = await addForm(createCode({ autosubmit: true }));
		form.querySelector("button")?.remove();
		await enterCode();
		// when
		await userEvent.keyboard("123456");
		// then
		await expect.poll(() => sent.map((data) => data.get("adresse"))).toEqual(["123456"]);
	});

	it.each([
		{ how: "sur le code complet", select: false, pasted: "654321", expected: "654321", count: 1 },
		{ how: "sur le code sélectionné", select: true, pasted: "654321", expected: "654321", count: 1 },
		{ how: "plus court, sur le code sélectionné", select: true, pasted: "65", expected: "65", count: 0 },
	])("remplace un code refusé par un code collé $how", async ({ select, pasted, expected, count }) => {
		// given
		const { field } = await addForm(createCode({ value: "111111" }));
		const complete = vi.fn();
		field.addEventListener("ads-complete", complete);
		await enterCode();
		if (select) await userEvent.keyboard("{ControlOrMeta>}a{/ControlOrMeta}");
		// when
		pasteInto(field, pasted);
		await field.updateComplete;
		// then
		expect(field.value).toBe(expected);
		expect(complete).toHaveBeenCalledTimes(count);
	});

	it.each([
		{ length: "4", cells: 4 },
		{ length: -1, cells: 1 },
		{ length: undefined, cells: 6 },
	])("accepte une longueur $length, et se complète", async ({ length, cells }) => {
		// given
		const { field } = await addForm(Object.assign(createCode(), { length }));
		const complete = vi.fn();
		field.addEventListener("ads-complete", complete);
		await enterCode();
		// when
		await userEvent.keyboard("123456".slice(0, cells));
		// then
		expect(shownCharacters(field)).toHaveLength(cells);
		expect(complete).toHaveBeenCalledOnce();
	});

	it("se lit comme un seul champ", async () => {
		// when
		await addForm(createCode({ value: "123456" }));
		// then
		expect(page.getByRole("textbox").elements()).toHaveLength(1);
		expect(page.getByRole("group").elements()).toHaveLength(0);
	});

	it("en lecture seule, garde son code et l'envoie", async () => {
		// given
		const { sent, submit } = await addForm(createCode({ readonly: true, value: "123456" }));
		// when
		await enterCode();
		await userEvent.keyboard("{Backspace}9");
		await submit();
		// then
		expect(sent[0]?.get("adresse")).toBe("123456");
	});

	it.each([null, undefined])("se vide quand l'application donne %s", async (absent) => {
		// given
		const { field } = await addForm(createCode({ value: "123456" }));
		// when
		Object.assign(field, { value: absent });
		// then
		expect(field.value).toBe("");
	});
});
