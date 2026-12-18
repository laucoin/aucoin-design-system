import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { pasteInto } from "../../testing/clipboard.js";
import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "./tag-input.js";
import type { AdsTagInput } from "./tag-input.js";

function createTagInput(attributes: Record<string, string> = {}): AdsTagInput {
	const field = document.createElement("ads-tag-input");
	for (const [name, value] of Object.entries({ label: "Adresse", name: "adresse", ...attributes })) {
		field.setAttribute(name, value);
	}
	return field;
}

const textbox = () => page.getByRole("textbox", { name: "Adresse", exact: true });
const shownTags = (field: AdsTagInput) =>
	[...(field.shadowRoot?.querySelectorAll("wa-tag") ?? [])].map((tag) => tag.textContent.trim());
const shownNotice = (field: AdsTagInput) => field.shadowRoot?.querySelector('[role="status"]')?.textContent ?? "";
const announced = () => document.body.textContent;

describe("ads-tag-input", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	// Web Awesome garde la même zone d'annonce pour toute la page : elle reste, vidée seule
	afterEach(() => {
		for (const element of document.querySelectorAll("body > :not([role='log'])")) element.remove();
	});

	it.each(["{Enter}", ","])("ajoute un mot-clé avec %s et l'annonce, sans envoyer le formulaire", async (key) => {
		// given
		const { field, sent } = await addForm(createTagInput());
		const change = vi.fn();
		field.addEventListener("change", change);
		await userEvent.click(textbox());
		// when
		await userEvent.keyboard(`toiture${key}`);
		// then
		expect(field.value).toEqual(["toiture"]);
		expect(shownTags(field)).toEqual(["toiture"]);
		await expect.element(textbox()).toHaveValue("");
		await expect.poll(announced).toContain("toiture ajouté");
		expect(change).toHaveBeenCalledOnce();
		expect(sent).toHaveLength(0);
	});

	it("ajoute chaque mot-clé d'un texte collé", async () => {
		// given
		const { field, sent, submit } = await addForm(createTagInput());
		// when
		await userEvent.click(textbox());
		pasteInto(field, "toiture, façade");
		await field.updateComplete;
		await submit();
		// then
		expect(shownTags(field)).toEqual(["toiture", "façade"]);
		expect(sent[0]?.getAll("adresse")).toEqual(["toiture", "façade"]);
	});

	it("retire le dernier mot-clé avec Retour arrière et l'annonce", async () => {
		// given
		const { field } = await addForm(createTagInput({ value: "toiture,façade" }));
		await userEvent.click(textbox());
		// when
		await userEvent.keyboard("{Backspace}");
		// then
		expect(field.value).toEqual(["toiture"]);
		await expect.poll(announced).toContain("façade retiré");
	});

	it("retire un mot-clé du milieu au clavier, et garde le focus dans la liste", async () => {
		// given
		const { field } = await addForm(createTagInput({ value: "toiture,façade,mur" }));
		await userEvent.click(textbox());
		// when
		await userEvent.keyboard("{ArrowLeft}{ArrowLeft}{Delete}");
		// then
		expect(field.value).toEqual(["toiture", "mur"]);
		await expect.poll(() => field.shadowRoot?.activeElement?.textContent.trim()).toBe("mur");
	});

	it.each([
		{ lang: "fr", name: "Retirer façade" },
		{ lang: "en", name: "Remove façade" },
	])("retire un mot-clé avec sa croix, nommée « $name »", async ({ lang, name }) => {
		// given
		document.documentElement.lang = lang;
		const { field } = await addForm(createTagInput({ value: "toiture,façade" }));
		// when
		await userEvent.click(page.getByRole("button", { name }));
		// then
		expect(field.value).toEqual(["toiture"]);
	});

	it("refuse un doublon et dit pourquoi, jusqu'à la saisie suivante", async () => {
		// given
		const { field } = await addForm(createTagInput({ value: "toiture" }));
		await userEvent.click(textbox());
		// when
		await userEvent.keyboard("toiture{Enter}");
		// then
		expect(field.value).toEqual(["toiture"]);
		await expect.poll(() => shownNotice(field)).toBe("toiture existe déjà");
		// when
		await userEvent.keyboard("s{Enter}");
		// then
		expect(field.value).toEqual(["toiture", "toitures"]);
		await expect.poll(() => shownNotice(field)).toBe("");
	});

	it("accepte un doublon avec allow-duplicates", async () => {
		// given
		const { field } = await addForm(createTagInput({ value: "toiture", "allow-duplicates": "" }));
		await userEvent.click(textbox());
		// when
		await userEvent.keyboard("toiture{Enter}");
		// then
		expect(field.value).toEqual(["toiture", "toiture"]);
	});

	it.each([
		{ lang: "fr", value: "a,b,c", expected: "3 étiquettes au plus : retirez-en une pour en ajouter une autre" },
		{ lang: "en", value: "a,b,c", expected: "3 tags at most: remove one to add another" },
		{ lang: "fr", value: "a", expected: "Une seule étiquette : retirez-la pour en ajouter une autre" },
	])("au maximum, n'ajoute rien et l'explique : $expected", async ({ lang, value, expected }) => {
		// given
		document.documentElement.lang = lang;
		const count = value.split(",").length;
		const { field } = await addForm(createTagInput({ value, "max-tags": String(count) }));
		await userEvent.click(textbox());
		// when
		await userEvent.keyboard("d{Enter}");
		// then
		expect(field.value).toHaveLength(count);
		await expect.poll(() => shownNotice(field)).toBe(expected);
	});

	it.each([
		{ attributes: {}, pasted: 101, added: 100, notice: /^100 étiquettes au plus/ },
		{ attributes: {}, pasted: 100, added: 100, notice: /^$/ },
		{ attributes: { "max-tags": "101" }, pasted: 101, added: 101, notice: /^$/ },
	])("avec $attributes, garde $added des $pasted mots-clés collés", async ({ attributes, pasted, added, notice }) => {
		// given
		const { field } = await addForm(createTagInput(attributes));
		await userEvent.click(textbox());
		// when
		pasteInto(field, Array.from({ length: pasted }, (_, index) => `mot${String(index)}`).join(","));
		// then
		expect(field.value).toHaveLength(added);
		await expect.poll(() => shownNotice(field)).toMatch(notice);
	});

	it("retrouve la limite par défaut quand l'application retire max-tags", async () => {
		// given
		const { field } = await addForm(createTagInput({ "max-tags": "2" }));
		// when
		field.removeAttribute("max-tags");
		await field.updateComplete;
		// then
		expect(field.maxTags).toBe(100);
	});

	it("garde affichés les mots-clés donnés au-delà de la limite par défaut, et bloque l'envoi", async () => {
		// given
		const value = Array.from({ length: 101 }, (_, index) => `mot${String(index)}`).join(",");
		const { field, sent, submit } = await addForm(createTagInput({ value }));
		// when
		await submit();
		// then
		expect(shownTags(field)).toHaveLength(101);
		expect(sent).toHaveLength(0);
		await expect.poll(() => shownError(field)).toBe("Ajoutez au plus 100 étiquettes");
	});

	it.each([
		{ attributes: { "min-tags": "2", value: "a" }, expected: "Ajoutez au moins 2 étiquettes" },
		{ attributes: { "max-tags": "1", value: "a,b" }, expected: "Ajoutez au plus 1 étiquette" },
	])("bloque l'envoi hors des limites : $expected", async ({ attributes, expected }) => {
		// given
		const { field, sent, submit } = await addForm(createTagInput(attributes));
		// when
		await submit();
		// then
		expect(sent).toHaveLength(0);
		await expect.poll(() => shownError(field)).toBe(expected);
	});

	it("laisse l'application refuser un mot-clé, qui reste à corriger", async () => {
		// given
		const { field } = await addForm(createTagInput());
		const created: unknown[] = [];
		const leaked = vi.fn();
		document.body.addEventListener("wa-create", leaked);
		field.addEventListener("ads-create", (event) => {
			created.push((event as CustomEvent).detail);
			event.preventDefault();
		});
		await userEvent.click(textbox());
		// when
		await userEvent.keyboard("toiture{Enter}");
		// then
		expect(created).toEqual([{ value: "toiture" }]);
		expect(field.value).toEqual([]);
		await expect.element(textbox()).toHaveValue("toiture");
		expect(leaked).not.toHaveBeenCalled();
	});

	it("affiche le texte exact, même avec du HTML", async () => {
		// given
		const { field } = await addForm(createTagInput());
		await userEvent.click(textbox());
		// when
		await userEvent.fill(textbox(), "<img src=x onerror=alert(1)>");
		await userEvent.keyboard("{Enter}");
		// then
		expect(shownTags(field)).toEqual(["<img src=x onerror=alert(1)>"]);
		expect(field.shadowRoot?.querySelector("img")).toBeNull();
	});

	it("efface tout au clavier avec with-clear", async () => {
		// given
		const { field } = await addForm(createTagInput({ value: "toiture,façade", "with-clear": "" }));
		const change = vi.fn();
		field.addEventListener("change", change);
		await userEvent.click(textbox());
		// when
		await userEvent.tab();
		await userEvent.keyboard("{Enter}");
		// then
		expect(field.value).toEqual([]);
		await expect.poll(() => change.mock.calls.length).toBe(1);
	});

	it("en lecture seule, garde ses mots-clés et les envoie", async () => {
		// given
		const { sent, submit } = await addForm(createTagInput({ value: "toiture,façade", readonly: "" }));
		// when
		await userEvent.click(textbox());
		await userEvent.keyboard("{Backspace}");
		await submit();
		// then
		expect(page.getByRole("button", { name: /Retirer/ }).elements()).toHaveLength(0);
		expect(sent[0]?.getAll("adresse")).toEqual(["toiture", "façade"]);
	});

	it("ne dit plus pourquoi un mot-clé était refusé quand la liste change", async () => {
		// given
		const { field } = await addForm(createTagInput({ value: "toiture", "max-tags": "1" }));
		await userEvent.click(textbox());
		await userEvent.keyboard("façade{Enter}");
		expect(shownNotice(field)).not.toBe("");
		// when
		await userEvent.click(page.getByRole("button", { name: "Retirer toiture" }));
		// then
		await expect.poll(() => field.value).not.toContain("toiture");
		await expect.poll(() => shownNotice(field)).toBe("");
	});

	it("ne dit plus pourquoi un mot-clé était refusé après la remise à zéro", async () => {
		// given
		const { field, form } = await addForm(createTagInput({ value: "toiture" }));
		await userEvent.click(textbox());
		await userEvent.keyboard("toiture{Enter}");
		// when
		form.reset();
		await field.updateComplete;
		// then
		expect(shownNotice(field)).toBe("");
	});

	it("explique le doublon d'un texte collé avec un nouveau mot-clé", async () => {
		// given
		const { field } = await addForm(createTagInput({ value: "toiture" }));
		// when
		await userEvent.click(textbox());
		pasteInto(field, "toiture, mur");
		await field.updateComplete;
		// then
		expect(field.value).toEqual(["toiture", "mur"]);
		await expect.poll(() => shownNotice(field)).toBe("toiture existe déjà");
	});

	it("garde dans la saisie un mot-clé refusé en quittant le champ", async () => {
		// given
		const { field } = await addForm(createTagInput());
		field.addEventListener("ads-create", (event) => {
			event.preventDefault();
		});
		await userEvent.click(textbox());
		await userEvent.keyboard("interdit");
		// when
		await userEvent.tab();
		// then
		expect(field.value).toEqual([]);
		await expect.element(textbox()).toHaveValue("interdit");
	});

	it("se lit obligatoire", async () => {
		// when
		await addForm(createTagInput({ required: "" }));
		// then
		await expect.element(page.getByRole("textbox")).toHaveAttribute("aria-required", "true");
	});

	it.each(["small", "medium", "large"])("garde sa hauteur au premier mot-clé, en taille %s", async (size) => {
		// given
		const { field } = await addForm(createTagInput({ size }));
		const heightOf = () => field.shadowRoot?.querySelector('[part~="tag-input"]')?.getBoundingClientRect().height;
		const emptyHeight = heightOf();
		// when
		field.value = ["toiture"];
		await field.updateComplete;
		// then
		expect(heightOf()).toBe(emptyHeight);
	});

	it("garde beaucoup de mots-clés, même longs, dans un écran de 320 px", async () => {
		// given
		await page.viewport(320, 640);
		const long = "anticonstitutionnellement".repeat(3);
		// when
		const { field } = await addForm(createTagInput({ value: `${long},a,b,c,d,e,f,g,h,i,j,k,l,m,n` }));
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		const content = field.shadowRoot?.querySelector("wa-tag")?.shadowRoot?.querySelector(".content");
		expect(content?.scrollWidth).toBeLessThanOrEqual(content?.clientWidth ?? 0);
	});

	testFieldContract({
		tag: "ads-tag-input",
		role: "textbox",
		fill: async (field) => {
			await userEvent.fill(page.elementLocator(field).getByRole("textbox"), "toiture");
			await userEvent.keyboard("{Enter}");
		},
		filled: "toiture",
		initial: { attributes: { value: "façade" }, value: "façade" },
		control: "input",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["label", "wa-tag", "#hint"],
	});
});
