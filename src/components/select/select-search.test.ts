import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { addForm } from "../../testing/form.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "./select.js";
import type { AdsSelect } from "./select.js";

const names = ["Charpente", "Électricité", "Maçonnerie", "Plomberie", "Plomberie sanitaire", "Toiture"];

function createSelect(properties: Partial<AdsSelect> = {}): AdsSelect {
	const field = document.createElement("ads-select");
	field.innerHTML = names.map((name) => `<ads-option value="${name}">${name}</ads-option>`).join("");
	return Object.assign(field, { label: "Métier", name: "metier", withSearch: true, ...properties });
}

const combobox = () => page.getByRole("combobox", { name: "Métier" });
const search = () => page.getByRole("searchbox", { name: "Rechercher dans la liste" });
const option = (name: string) => page.getByRole("option", { name, exact: true });
const status = () => page.getByRole("status");
const isFocused = (locator: { element: () => Element }) => locator.element().matches(":focus");
const shownNames = (field: AdsSelect) =>
	Array.from(field.querySelectorAll("ads-option"))
		.filter((element) => element.checkVisibility())
		.map((element) => element.textContent);

async function openSearch(): Promise<void> {
	await userEvent.click(combobox());
	await expect.poll(() => isFocused(search())).toBe(true);
}

describe("ads-select avec recherche", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		await emulateMedia({});
	});

	it.each([
		{ query: "plom", expected: ["Plomberie", "Plomberie sanitaire"], announced: "2 résultats" },
		{ query: "elec", expected: ["Électricité"], announced: "1 résultat" },
		{ query: "xyz", expected: [], announced: "Aucun résultat" },
	])("« $query » ne laisse que $expected, et annonce « $announced »", async ({ query, expected, announced }) => {
		// given
		const { field } = await addForm(createSelect());
		const changed = vi.fn();
		field.addEventListener("input", changed);
		field.addEventListener("change", changed);
		await openSearch();
		// when
		await userEvent.keyboard(query);
		// then
		await expect.poll(() => shownNames(field)).toEqual(expected);
		await expect.element(status()).toHaveTextContent(announced);
		expect(changed).not.toHaveBeenCalled();
	});

	it("sans correspondance, l'affiche à la place des options", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openSearch();
		// when
		await userEvent.keyboard("xyz");
		// then
		await expect.element(page.elementLocator(field.popup).getByText("Aucun résultat")).toBeVisible();
	});

	it("choisit au clavier parmi les résultats, puis vide la recherche", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openSearch();
		await userEvent.keyboard("plom");
		await expect.poll(() => shownNames(field)).toHaveLength(2);
		// when
		await userEvent.keyboard("{ArrowDown}");
		await expect.element(option("Plomberie")).toHaveFocus();
		await userEvent.keyboard("{ArrowDown}{Enter}");
		// then
		await expect.element(combobox()).toHaveValue("Plomberie sanitaire");
		await expect.poll(() => field.open).toBe(false);
		// when
		await openSearch();
		// then
		await expect.element(search()).toHaveValue("");
		expect(shownNames(field)).toEqual(names);
	});

	it("reprend la frappe dans la recherche depuis une option", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openSearch();
		await userEvent.keyboard("{ArrowDown}");
		// when
		await userEvent.keyboard("toi");
		// then
		await expect.element(search()).toHaveValue("toi");
		await expect.poll(() => shownNames(field)).toEqual(["Toiture"]);
		// when
		await userEvent.keyboard("{Enter}");
		// then
		expect(field.value).toBeNull();
	});

	it("s'ouvre dès la première lettre tapée dans le champ fermé, sans la perdre", async () => {
		// given
		const { field } = await addForm(createSelect());
		field.focus();
		// when
		await userEvent.keyboard("plom");
		// then
		await expect.element(search()).toHaveValue("plom");
		await expect.poll(() => shownNames(field)).toEqual(["Plomberie", "Plomberie sanitaire"]);
	});

	it.each([
		{ state: { loading: true }, withSearch: true },
		{ state: { loading: true }, withSearch: false },
		{ state: { loadError: "Liste indisponible" }, withSearch: true },
		{ state: { loadError: "Liste indisponible" }, withSearch: false },
	])("ne choisit aucune option cachée par $state (recherche : $withSearch)", async ({ state, withSearch }) => {
		// given
		const { field } = await addForm(createSelect({ withSearch }));
		field.focus();
		await userEvent.keyboard("{ArrowDown}");
		await expect.poll(() => field.open).toBe(true);
		// when
		Object.assign(field, state);
		await field.updateComplete;
		await userEvent.keyboard("{ArrowDown}{Enter}");
		// then
		expect(field.value).toBeNull();
		expect(document.activeElement).toBe(field);
	});

	it("garde le focus quand un chargement remplace l'option active", async () => {
		// given
		const { field } = await addForm(createSelect({ withoutFilter: true }));
		const blur = vi.fn();
		await openSearch();
		await userEvent.keyboard("{ArrowDown}");
		await expect.element(option("Charpente")).toHaveFocus();
		field.addEventListener("blur", blur);
		// when
		field.loading = true;
		// then
		await expect.poll(() => isFocused(search())).toBe(true);
		expect(blur).not.toHaveBeenCalled();
	});

	it("n'annonce un nombre de résultats que quand l'application les a donnés", async () => {
		// given
		const { field } = await addForm(createSelect({ withoutFilter: true }));
		await openSearch();
		// when
		await userEvent.keyboard("x");
		await field.updateComplete;
		// then
		expect(status().element().textContent.trim()).toBe("");
		// when
		field.innerHTML = `<ads-option value="x">Xylographie</ads-option>`;
		// then
		await expect.element(status()).toHaveTextContent("1 résultat");
	});

	it("ne choisit rien quand le texte cherché est sélectionné à la souris jusqu'aux options", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openSearch();
		// when
		search()
			.element()
			.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, composed: true }));
		option("Plomberie")
			.element()
			.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, composed: true }));
		// then
		expect(field.value).toBeNull();
		expect(field.open).toBe(true);
	});

	it("accepte une espace dans la recherche, et ne choisit rien avec Entrée sans option active", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openSearch();
		// when
		await userEvent.keyboard("plomberie s{Enter}");
		// then
		await expect.poll(() => shownNames(field)).toEqual(["Plomberie sanitaire"]);
		expect(field.value).toBeNull();
		expect(field.open).toBe(true);
	});

	it("n'entoure que la recherche quand elle a le focus", async () => {
		// given
		const { field } = await addForm(createSelect());
		// when
		await openSearch();
		// then
		const outlineOf = (selector: string) => {
			const element = field.shadowRoot?.querySelector(selector);
			return element && getComputedStyle(element).outlineColor;
		};
		expect(outlineOf(".search")).not.toBe("rgba(0, 0, 0, 0)");
		await expect.poll(() => outlineOf('[part~="combobox"]')).toBe("rgba(0, 0, 0, 0)");
	});

	it("se ferme avec Échap et rend le focus au champ", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openSearch();
		await userEvent.keyboard("plom");
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => field.open).toBe(false);
		await expect.poll(() => isFocused(combobox())).toBe(true);
	});

	it("laisse l'application chercher, sans rien filtrer", async () => {
		// given
		const { field } = await addForm(createSelect({ withoutFilter: true }));
		const queries: string[] = [];
		field.addEventListener("ads-search", (event) => {
			queries.push((event as CustomEvent<{ query: string }>).detail.query);
		});
		await openSearch();
		// when
		await userEvent.keyboard("pl");
		// then
		expect(queries).toEqual(["p", "pl"]);
		expect(shownNames(field)).toEqual(names);
	});

	it("garde les choix faits avant de chercher autre chose", async () => {
		// given
		const { field, sent, submit } = await addForm(createSelect({ multiple: true }));
		await openSearch();
		await userEvent.click(option("Charpente"));
		await userEvent.click(option("Toiture"));
		// when
		await userEvent.keyboard("maco");
		await userEvent.click(option("Maçonnerie"));
		await userEvent.keyboard("{Escape}");
		await expect.poll(() => field.open).toBe(false);
		await submit();
		// then
		expect(sent[0]?.getAll("metier")).toEqual(["Charpente", "Toiture", "Maçonnerie"]);
	});

	it.each([
		{ lang: "fr", text: "Chargement" },
		{ lang: "en", text: "Loading" },
	])("pendant le chargement, remplace les options et l'annonce : $text", async ({ lang, text }) => {
		// given
		document.documentElement.lang = lang;
		const { field } = await addForm(createSelect({ loading: true, withSearch: false }));
		// when
		await userEvent.click(combobox());
		// then
		await expect.element(status()).toHaveTextContent(text);
		await expect.element(page.elementLocator(field.popup).getByText(text)).toBeVisible();
		expect(shownNames(field)).toEqual([]);
		// when
		field.loading = false;
		// then
		await expect.poll(() => shownNames(field)).toEqual(names);
	});

	it("après un échec de chargement, l'explique et permet de réessayer au clavier", async () => {
		// given
		const { field } = await addForm(createSelect({ loadError: "Métiers indisponibles", withSearch: false }));
		const retried = vi.fn();
		field.addEventListener("ads-retry", retried);
		await userEvent.click(combobox());
		await expect.element(status()).toHaveTextContent("Métiers indisponibles");
		// when
		await userEvent.tab();
		await userEvent.keyboard("{Enter}");
		// then
		expect(retried).toHaveBeenCalledOnce();
		expect(field.open).toBe(true);
		await expect.poll(() => isFocused(combobox())).toBe(true);
	});

	it("nomme la recherche avec le texte de l'application", async () => {
		// given
		await addForm(createSelect({ searchLabel: "Chercher un métier" }));
		// when
		await userEvent.click(combobox());
		// then
		await expect.element(page.getByRole("searchbox", { name: "Chercher un métier" })).toBeVisible();
	});
});
