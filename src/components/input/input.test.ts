import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "./input.js";
import type { AdsInput } from "./input.js";

const phone = "99 99 99 99 99";

function createInput(options: Partial<AdsInput> = {}, attributes: Record<string, string> = {}): AdsInput {
	const field = document.createElement("ads-input");
	for (const [name, value] of Object.entries({ label: "Adresse", name: "adresse", ...attributes })) {
		field.setAttribute(name, value);
	}
	return Object.assign(field, options);
}

function nativeInput(field: AdsInput): HTMLInputElement {
	const native = field.shadowRoot?.querySelector("input");
	if (!native) throw new Error("Champ natif absent");
	return native;
}

function box(field: AdsInput): Element {
	const element = field.shadowRoot?.querySelector(".text-field");
	if (!element) throw new Error("Cadre absent");
	return element;
}

const textbox = () => page.getByRole("textbox", { name: "Adresse", exact: true });

describe("ads-input", () => {
	testFieldContract({
		tag: "ads-input",
		role: "textbox",
		fill: (field) => userEvent.fill(page.elementLocator(field).getByRole("textbox"), "Paris"),
		filled: "Paris",
		initial: { attributes: { value: "Lyon" }, value: "Lyon" },
		control: "input",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["label", "input", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		vi.restoreAllMocks();
		await emulateMedia({});
	});

	it("garde son libellé pour un lecteur d'écran quand il est masqué", async () => {
		// when
		const { field } = await addForm(createInput({ withoutLabel: true }));
		// then
		await expect.element(textbox()).toBeVisible();
		expect(field.shadowRoot?.querySelector("label")?.offsetHeight).toBe(1);
	});

	it("en erreur, se distingue par plus que la couleur", async () => {
		// given
		const { field } = await addForm(createInput());
		const { borderTopWidth } = getComputedStyle(box(field));
		// when
		field.error = "Valeur refusée";
		await field.updateComplete;
		// then
		expect(getComputedStyle(box(field)).borderTopWidth).not.toBe(borderTopWidth);
		await expect.element(textbox()).toHaveAttribute("aria-invalid", "true");
	});

	it("envoie sa valeur sous son nom, une seule fois avec Entrée", async () => {
		// given
		const { sent } = await addForm(createInput());
		// when
		await userEvent.fill(textbox(), "3 rue des Lilas");
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => sent.length).toBe(1);
		await new Promise((resolve) => setTimeout(resolve));
		expect(sent).toHaveLength(1);
		expect(sent[0]?.get("adresse")).toBe("3 rue des Lilas");
	});

	it("en lecture seule, garde sa valeur et l'envoie", async () => {
		// given
		const { field, sent, submit } = await addForm(createInput({ readonly: true }, { value: "Lyon" }));
		// when
		await userEvent.click(textbox());
		await userEvent.keyboard("Paris");
		await submit();
		// then
		expect(field.value).toBe("Lyon");
		expect(sent[0]?.get("adresse")).toBe("Lyon");
		expect(getComputedStyle(box(field)).borderTopStyle).toBe("dashed");
	});

	it("explique un format invalide une fois quitté, jusqu'à la correction", async () => {
		// given
		const { field } = await addForm(createInput({ type: "email" }));
		// when
		await userEvent.type(textbox(), "luc@");
		// then
		expect(shownError(field)).toBe("");
		// when
		await userEvent.tab();
		// then
		await expect
			.poll(() => shownError(field))
			.toBe("Saisissez une adresse e-mail complète, par exemple nom@exemple.fr");
		// when
		await userEvent.type(textbox(), "exemple.fr");
		// then
		await expect.poll(() => shownError(field)).toBe("");
	});

	it("quitté par un clic, n'empêche pas ce clic en affichant son erreur", async () => {
		// given
		const { field, form } = await addForm(createInput({ type: "email" }));
		const cancel = form.appendChild(document.createElement("button"));
		cancel.type = "button";
		cancel.textContent = "Annuler";
		cancel.style.display = "block";
		const clicked = vi.fn();
		cancel.addEventListener("click", clicked);
		await userEvent.type(textbox(), "luc@");
		// when
		await userEvent.click(cancel);
		// then
		expect(clicked).toHaveBeenCalledOnce();
		await expect.poll(() => shownError(field)).not.toBe("");
	});

	it("quitté au toucher, montre son erreur", async () => {
		// given
		const { field } = await addForm(createInput({ type: "email" }));
		await userEvent.type(textbox(), "luc@");
		// when : au toucher, le focus sort après « pointerup »
		const button = page.getByRole("button", { name: "Envoyer" }).element();
		vi.spyOn(document, "querySelector").mockReturnValueOnce(button);
		field.blur();
		button.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
		// then
		await expect.poll(() => shownError(field)).not.toBe("");
	});

	it("attend la sortie du champ, même s'il a déjà été visité", async () => {
		// given
		const { field } = await addForm(createInput({ type: "email" }));
		await userEvent.click(textbox());
		await userEvent.tab();
		// when
		await userEvent.type(textbox(), "l");
		await field.updateComplete;
		// then
		expect(shownError(field)).toBe("");
	});

	it.each([
		{ options: { type: "url" as const }, typed: "exemple", expected: "Saisissez une adresse web complète" },
		{ options: { minlength: 5 }, typed: "abc", expected: "Saisissez au moins 5 caractères" },
		{ options: { pattern: "[0-9]+" }, typed: "abc", expected: "Respectez le format demandé" },
		{ options: { mask: "(99)" }, typed: "0", expected: "Complétez la valeur, au format (00)" },
		{ options: { mask: phone }, typed: "06", expected: "Complétez la valeur, au format 00 00 00 00 00" },
	])("explique « $typed » : $expected", async ({ options, typed, expected }) => {
		// given
		const { field } = await addForm(createInput(options));
		// when
		await userEvent.type(textbox(), typed);
		await userEvent.tab();
		// then
		await expect.poll(() => shownError(field)).toContain(expected);
	});

	it("accepte une valeur plus longue quand l'application retire la limite", async () => {
		// given
		const { field } = await addForm(createInput({ maxlength: 3 }));
		// when
		field.maxlength = undefined;
		await field.updateComplete;
		await userEvent.type(textbox(), "abcd");
		// then
		expect(field.value).toBe("abcd");
	});

	it("explique une valeur devenue trop longue", async () => {
		// given
		const { field } = await addForm(createInput());
		await userEvent.type(textbox(), "abcdef");
		// when
		field.maxlength = 3;
		await field.updateComplete;
		await userEvent.tab();
		// then
		await expect.poll(() => shownError(field)).toBe("Saisissez au plus 3 caractères");
	});

	it("une fois corrigé, attend de nouveau sa sortie pour montrer une erreur", async () => {
		// given
		const { field } = await addForm(createInput({ mask: "99 99" }));
		await userEvent.type(textbox(), "1234");
		await userEvent.tab();
		// when
		await userEvent.type(textbox(), "{Backspace}");
		await field.updateComplete;
		// then
		expect(shownError(field)).toBe("");
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => shownError(field)).toBe("Complétez la valeur, au format 00 00");
	});

	it.each(["disabled", "readonly"] as const)(
		"garde l'erreur posée par l'application après un passage en %s",
		async (state) => {
			// given
			const { field, sent, submit } = await addForm(createInput());
			field.setCustomValidity("Adresse hors de France");
			// when
			for (const isOn of [true, false]) {
				field[state] = isOn;
				await field.updateComplete;
			}
			await submit();
			// then
			expect(sent).toHaveLength(0);
			await expect.poll(() => shownError(field)).toBe("Adresse hors de France");
		},
	);

	it("vide le champ et l'envoi quand l'application retire la valeur de départ", async () => {
		// given
		const { form } = await addForm(createInput());
		form.insertAdjacentHTML("beforeend", '<ads-input label="Ville" name="ville" value="Lyon"></ads-input>');
		const field = form.querySelector<AdsInput>('ads-input[name="ville"]');
		if (!field) throw new Error("Champ absent");
		await field.updateComplete;
		// when
		field.removeAttribute("value");
		await field.updateComplete;
		// then
		expect(nativeInput(field).value).toBe("");
		expect(new FormData(form).get("ville")).toBe("");
	});

	it("affiche l'erreur posée par setCustomValidity, et bloque l'envoi", async () => {
		// given
		const { field, sent, submit } = await addForm(createInput());
		field.setCustomValidity("Adresse hors de France");
		// when
		await submit();
		// then
		expect(sent).toHaveLength(0);
		await expect.poll(() => shownError(field)).toBe("Adresse hors de France");
	});

	it("se vérifie en silence avec checkValidity, et à voix haute avec reportValidity", async () => {
		// given
		const { field } = await addForm(createInput({ required: true }));
		const invalid = vi.fn();
		field.addEventListener("invalid", invalid);
		// when
		const isValid = field.checkValidity();
		await field.updateComplete;
		// then
		expect(isValid).toBe(false);
		expect(invalid).toHaveBeenCalledOnce();
		expect(shownError(field)).toBe("");
		expect(document.activeElement).not.toBe(field);
		// when
		field.reportValidity();
		await field.updateComplete;
		// then
		expect(shownError(field)).not.toBe("");
		expect(document.activeElement).toBe(field);
	});

	it("s'efface d'un bouton atteint au clavier, et garde le focus", async () => {
		// given
		const { field } = await addForm(createInput({ withClear: true }, { value: "Lyon" }));
		const input = vi.fn();
		field.addEventListener("input", input);
		nativeInput(field).focus();
		// when
		await userEvent.tab();
		expect(field.shadowRoot?.activeElement?.ariaLabel).toBe("Effacer");
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => field.value).toBe("");
		await expect.poll(() => input).toHaveBeenCalledOnce();
		expect(field.shadowRoot?.activeElement).toBe(nativeInput(field));
	});

	it("montre puis masque le mot de passe", async () => {
		// given
		const { field } = await addForm(createInput({ type: "password", passwordToggle: true }));
		// when
		await userEvent.click(page.getByRole("button", { name: "Afficher le mot de passe" }));
		// then
		expect(nativeInput(field).type).toBe("text");
		// when
		await userEvent.click(page.getByRole("button", { name: "Masquer le mot de passe" }));
		// then
		expect(nativeInput(field).type).toBe("password");
	});

	it.each([
		{ change: "le champ est désactivé", options: { disabled: true } },
		{ change: "le bouton est retiré", options: { passwordToggle: false } },
	])("masque de nouveau le mot de passe quand $change", async ({ options }) => {
		// given
		const { field } = await addForm(createInput({ type: "password", passwordToggle: true }));
		await userEvent.click(page.getByRole("button", { name: "Afficher le mot de passe" }));
		// when
		Object.assign(field, options);
		await field.updateComplete;
		// then
		expect(nativeInput(field).type).toBe("password");
	});

	describe("avec un masque", () => {
		it.each([
			{ mask: "(99)", typed: "12", expected: "(12)" },
			{ mask: "99 %", typed: "20", expected: "20 %" },
		])("ajoute seul le séparateur final de $mask, et laisse l'effacer", async ({ mask, typed, expected }) => {
			// given
			const { field } = await addForm(createInput({ mask }));
			await userEvent.click(textbox());
			// when
			await userEvent.keyboard(typed);
			// then
			expect(field.value).toBe(expected);
			expect(field.checkValidity()).toBe(true);
			// when
			await userEvent.keyboard("{End}{Backspace}");
			await field.updateComplete;
			// then
			expect(nativeInput(field).value).toBe(expected.slice(0, -1));
			expect(field.checkValidity()).toBe(true);
		});

		it.each([
			{ action: "tapé", enter: () => userEvent.keyboard("0612345678") },
			{
				action: "collé",
				enter: async () => {
					const source = document.body.appendChild(document.createElement("input"));
					source.value = "0612345678";
					source.select();
					await userEvent.copy();
					await userEvent.click(textbox());
					await userEvent.paste();
				},
			},
		])("met en forme un numéro $action, et l'envoie ainsi", async ({ enter }) => {
			// given
			const { field, sent, submit } = await addForm(createInput({ mask: phone }));
			await userEvent.click(textbox());
			// when
			await enter();
			await submit();
			// then
			expect(nativeInput(field).value).toBe("06 12 34 56 78");
			expect(sent[0]?.get("adresse")).toBe("06 12 34 56 78");
		});

		it("garde le curseur à sa place au milieu de la valeur", async () => {
			// given
			const { field } = await addForm(createInput({ mask: phone }, { value: "06 12 34" }));
			await userEvent.click(textbox());
			nativeInput(field).setSelectionRange(2, 2);
			// when
			await userEvent.keyboard("9");
			// then
			expect(nativeInput(field).value).toBe("06 91 23 4");
			expect(nativeInput(field).selectionStart).toBe("06 9".length);
		});

		it("laisse effacer dans les deux sens, séparateurs compris", async () => {
			// given
			const { field } = await addForm(createInput({ mask: phone }, { value: "06 12" }));
			await userEvent.click(textbox());
			nativeInput(field).setSelectionRange(2, 2);
			// when
			await userEvent.keyboard("{Delete}{Delete}");
			// then
			expect(nativeInput(field).value).toBe("06 2");
			// when
			nativeInput(field).setSelectionRange(3, 3);
			await userEvent.keyboard("{Backspace}{Backspace}");
			// then
			expect(nativeInput(field).value).toBe("02");
		});

		it("met en forme la valeur donnée par l'application", async () => {
			// when
			const { field, form } = await addForm(createInput({ mask: phone }, { value: "0612345678" }));
			// then
			expect(nativeInput(field).value).toBe("06 12 34 56 78");
			expect(field.checkValidity()).toBe(true);
			expect(new FormData(form).get("adresse")).toBe("06 12 34 56 78");
			// when
			field.setAttribute("value", "0712345678");
			await field.updateComplete;
			// then
			expect(new FormData(form).get("adresse")).toBe("07 12 34 56 78");
		});

		it("met en forme la valeur donnée par l'application pendant que le champ a le focus", async () => {
			// given
			const { field, form } = await addForm(createInput({ mask: phone }));
			nativeInput(field).focus();
			// when
			field.value = "0612345678";
			await field.updateComplete;
			// then
			expect(nativeInput(field).value).toBe("06 12 34 56 78");
			expect(new FormData(form).get("adresse")).toBe("06 12 34 56 78");
		});

		it("sans masque, n'impose plus son format", async () => {
			// given
			const { field } = await addForm(createInput({ mask: phone }));
			// when
			field.mask = "";
			field.value = "bonjour";
			await field.updateComplete;
			// then
			expect(field.checkValidity()).toBe(true);
		});

		it("accepte un champ sans curseur réglable", async () => {
			// given
			const { field } = await addForm(createInput({ mask: "aa-aa", type: "email" }));
			// when
			await userEvent.type(textbox(), "abcd");
			// then
			expect(field.value).toBe("ab-cd");
		});

		it("attend la fin d'une composition, puis donne la valeur en forme à l'application", async () => {
			// given
			const { field } = await addForm(createInput({ mask: "aa-aa" }));
			const heard: (string | null)[] = [];
			field.addEventListener("input", () => heard.push(field.value));
			const native = nativeInput(field);
			const compose = { bubbles: true, composed: true, isComposing: true };
			// when
			native.value = "abc";
			native.dispatchEvent(new InputEvent("input", compose));
			await field.updateComplete;
			// then
			expect(native.value).toBe("abc");
			// when
			native.dispatchEvent(new CompositionEvent("compositionend", compose));
			// then
			expect(native.value).toBe("ab-c");
			expect(heard.at(-1)).toBe("ab-c");
		});
	});

	it.each([
		{ pageLang: "fr", clear: "Effacer", show: "Afficher le mot de passe" },
		{ pageLang: "en", clear: "Clear", show: "Show password" },
	])("nomme ses boutons dans la langue de la page ($pageLang)", async ({ pageLang, clear, show }) => {
		// given
		document.documentElement.lang = pageLang;
		// when
		await addForm(createInput({ type: "password", passwordToggle: true, withClear: true }, { value: "Lyon" }));
		// then
		await expect.element(page.getByRole("button", { name: clear, exact: true })).toBeVisible();
		await expect.element(page.getByRole("button", { name: show, exact: true })).toBeVisible();
	});

	it("n'émet aucun événement de Web Awesome", async () => {
		// given
		const { field } = await addForm(createInput({ required: true, withClear: true }, { value: "Lyon" }));
		const leaked = vi.fn();
		for (const name of ["wa-clear", "wa-invalid", "wa-load"]) field.addEventListener(name, leaked);
		// when
		await userEvent.click(page.getByRole("button", { name: "Effacer" }));
		field.reportValidity();
		await field.updateComplete;
		// then
		expect(leaked).not.toHaveBeenCalled();
	});

	it("garde des boutons d'au moins 24 pixels dans un petit champ", async () => {
		// when
		await addForm(createInput({ size: "small", withClear: true }, { value: "Lyon" }));
		// then
		const { width, height } = page.getByRole("button", { name: "Effacer" }).element().getBoundingClientRect();
		expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
	});

	it("ne semble avoir le focus que s'il l'a, en couleurs forcées", async () => {
		// given
		await emulateMedia({ "forced-colors": "active" });
		const { field } = await addForm(createInput());
		expect(getComputedStyle(box(field)).outlineStyle).toBe("none");
		// when
		nativeInput(field).focus();
		// then
		expect(getComputedStyle(box(field)).outlineStyle).toBe("solid");
	});
});
