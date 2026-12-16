import { html, render } from "lit";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { announcedLevels } from "../../testing/announced-roles.js";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import type { AdsTreeItem } from "../tree-item/tree-item.js";
import "./tree.js";
import type { AdsTree } from "./tree.js";

async function renderTree(options: Partial<AdsTree> = {}): Promise<AdsTree> {
	render(
		html`<ads-tree label="Documents">
			<ads-tree-item id="devis" expanded
				>Devis
				<ads-tree-item id="cuisine">Cuisine</ads-tree-item>
				<ads-tree-item id="bain">Salle de bain</ads-tree-item>
			</ads-tree-item>
			<ads-tree-item id="factures"
				>Factures
				<ads-tree-item id="mars">Mars</ads-tree-item>
			</ads-tree-item>
			<ads-tree-item id="archives" disabled>Archives</ads-tree-item>
			<ads-tree-item id="notes">Notes</ads-tree-item>
		</ads-tree>`,
		document.body,
	);
	const tree = document.querySelector("ads-tree");
	if (!tree) throw new Error("ads-tree absent de la page de test");
	Object.assign(tree, options);
	await settle(tree);
	return tree;
}

async function settle(tree: AdsTree): Promise<void> {
	await tree.updateComplete;
	await Promise.all([...tree.querySelectorAll("ads-tree-item")].map((item) => item.updateComplete));
}

function item(id: string): AdsTreeItem {
	const found = document.querySelector<AdsTreeItem>(`ads-tree-item#${id}`);
	if (!found) throw new Error(`Élément ${id} absent de la page de test`);
	return found;
}

const row = (name: string) => page.getByRole("treeitem", { name, exact: true });
// Le milieu d'une branche ouverte est dans son contenu : le clic vise son texte
function clickText(id: string): void {
	item(id).shadowRoot?.querySelector<HTMLElement>(".label")?.click();
}

const focusedId = () => document.activeElement?.id;
const selectedIds = () =>
	[...document.querySelectorAll("ads-tree-item")].filter(({ selected }) => selected).map(({ id }) => id);

function recordSelections(tree: AdsTree): string[][] {
	const selections: string[][] = [];
	tree.addEventListener("ads-selection-change", (event) => {
		const { selection } = (event as CustomEvent<{ selection: AdsTreeItem[] }>).detail;
		selections.push(selection.map(({ id }) => id));
	});
	return selections;
}

function record(target: AdsTreeItem, ...names: string[]): string[] {
	const events: string[] = [];
	for (const name of names) target.addEventListener(name, () => events.push(name));
	return events;
}

describe("ads-tree", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});

	afterEach(async () => {
		render(html``, document.body);
		document.documentElement.lang = "en";
		document.documentElement.removeAttribute("dir");
		setMode(undefined);
		await page.viewport(414, 896);
	});

	it("nomme l'arborescence et chaque élément par son seul texte", async () => {
		// when
		await renderTree();
		// then
		await expect.element(page.getByRole("tree", { name: "Documents" })).toBeVisible();
		await expect.element(row("Devis")).toHaveAttribute("aria-expanded", "true");
		await expect.element(row("Factures")).toHaveAttribute("aria-expanded", "false");
		await expect.element(row("Cuisine")).not.toHaveAttribute("aria-expanded");
		expect(row("Mars").elements()).toHaveLength(0);
	});

	it.each([
		{ from: "devis", key: "{ArrowDown}", to: "cuisine" },
		{ from: "bain", key: "{ArrowDown}", to: "factures" },
		{ from: "factures", key: "{ArrowDown}", to: "notes" },
		{ from: "notes", key: "{ArrowDown}", to: "notes" },
		{ from: "devis", key: "{ArrowUp}", to: "devis" },
		{ from: "notes", key: "{ArrowUp}", to: "factures" },
		{ from: "devis", key: "{ArrowRight}", to: "cuisine" },
		{ from: "cuisine", key: "{ArrowRight}", to: "cuisine" },
		{ from: "bain", key: "{ArrowLeft}", to: "devis" },
		{ from: "bain", key: "{Home}", to: "devis" },
		{ from: "devis", key: "{End}", to: "notes" },
	])("va de $from à $to avec $key", async ({ from, key, to }) => {
		// given
		await renderTree();
		item(from).focus();
		// when
		await userEvent.keyboard(key);
		// then
		expect(focusedId()).toBe(to);
	});

	it.each([
		{ direction: "ltr", open: "{ArrowRight}", close: "{ArrowLeft}" },
		{ direction: "rtl", open: "{ArrowLeft}", close: "{ArrowRight}" },
	])("ouvre et ferme une branche aux flèches en $direction", async ({ direction, open, close }) => {
		// given
		document.documentElement.dir = direction;
		await renderTree();
		const events = record(item("factures"), "ads-expand", "ads-collapse");
		item("factures").focus();
		// when
		await userEvent.keyboard(open);
		// then
		await expect.element(row("Mars")).toBeVisible();
		// when
		await userEvent.keyboard(close);
		// then
		await expect.poll(() => row("Mars").elements()).toHaveLength(0);
		expect(events).toEqual(["ads-expand", "ads-collapse"]);
		expect(focusedId()).toBe("factures");
	});

	it("ne prend qu'un arrêt de Tab, et y revient", async () => {
		// given
		await renderTree();
		const after = document.createElement("button");
		document.body.append(after);
		await userEvent.tab();
		await userEvent.keyboard("{ArrowDown}");
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(after);
		// when
		await userEvent.tab({ shift: true });
		// then
		expect(focusedId()).toBe("cuisine");
		after.remove();
	});

	it("rend le focus à la branche qui se ferme sur l'élément courant", async () => {
		// given
		await renderTree();
		item("cuisine").focus();
		// when
		item("devis").expanded = false;
		// then
		await expect.poll(focusedId).toBe("devis");
	});

	it.each([
		{ way: "un clic", act: () => row("Cuisine").click() },
		{ way: "Entrée", act: () => userEvent.keyboard("{Enter}") },
		{ way: "Espace", act: () => userEvent.keyboard(" ") },
	])("choisit un seul élément avec $way", async ({ act }) => {
		// given
		const tree = await renderTree();
		item("notes").selected = true;
		const selections = recordSelections(tree);
		item("cuisine").focus();
		// when
		await act();
		// then
		expect(selections).toEqual([["cuisine"]]);
		await expect.element(row("Cuisine")).toHaveAttribute("aria-selected", "true");
		await expect.element(row("Notes")).toHaveAttribute("aria-selected", "false");
	});

	it("ouvre sans choisir quand on clique sur le chevron", async () => {
		// given
		const tree = await renderTree();
		const selections = recordSelections(tree);
		// when
		item("factures").shadowRoot?.querySelector<HTMLElement>(".toggle")?.click();
		// then
		await expect.element(row("Mars")).toBeVisible();
		expect(selections).toEqual([]);
	});

	it("en leaf, ouvre les branches et ne choisit que le dernier niveau", async () => {
		// given
		const tree = await renderTree({ selection: "leaf" });
		const selections = recordSelections(tree);
		await expect.element(row("Factures")).not.toHaveAttribute("aria-selected");
		// when
		await row("Factures").click();
		await row("Mars").click();
		// then
		expect(selections).toEqual([["mars"]]);
	});

	it("ne choisit pas un élément désactivé", async () => {
		// given
		const tree = await renderTree();
		const selections = recordSelections(tree);
		// when
		await row("Archives").click({ force: true });
		// then
		await expect.element(row("Archives")).toHaveAttribute("aria-disabled", "true");
		expect(selections).toEqual([]);
	});

	it("en multiple, coche une branche avec son contenu et montre l'état mixte", async () => {
		// given
		const tree = await renderTree({ selection: "multiple" });
		const selections = recordSelections(tree);
		// when
		clickText("devis");
		// then
		expect(selections.at(-1)).toEqual(["devis", "cuisine", "bain"]);
		await expect.element(row("Devis")).toHaveAttribute("aria-checked", "true");
		// when
		await row("Salle de bain").click();
		// then
		expect(selections.at(-1)).toEqual(["cuisine"]);
		await expect.element(row("Devis")).toHaveAttribute("aria-checked", "mixed");
		// when
		await row("Cuisine").click();
		// then
		expect(selections.at(-1)).toEqual([]);
		await expect.element(row("Devis")).toHaveAttribute("aria-checked", "false");
	});

	it("en multiple, laisse un élément désactivé inchangé", async () => {
		// given
		await renderTree({ selection: "multiple" });
		item("bain").disabled = true;
		await item("bain").updateComplete;
		// when
		clickText("devis");
		// then
		expect(selectedIds()).toEqual(["devis", "cuisine"]);
	});

	it("n'ouvre pas une branche désactivée avec son chevron", async () => {
		// given
		await renderTree();
		item("factures").disabled = true;
		await item("factures").updateComplete;
		// when
		item("factures").shadowRoot?.querySelector<HTMLElement>(".toggle")?.click();
		// then
		expect(item("factures").expanded).toBe(false);
	});

	it("saute les éléments masqués par l'application", async () => {
		// given
		await renderTree();
		item("devis").hidden = true;
		await userEvent.tab();
		// then
		await expect.poll(focusedId).toBe("factures");
		// when
		await userEvent.keyboard("{ArrowUp}");
		// then
		expect(focusedId()).toBe("factures");
	});

	it("laisse ses clics à un bouton placé dans le texte", async () => {
		// given
		const tree = await renderTree();
		const button = document.createElement("button");
		button.textContent = "Renommer";
		item("notes").append(button);
		const selections = recordSelections(tree);
		// when
		await page.getByRole("button", { name: "Renommer" }).click();
		// then
		expect(selections).toEqual([]);
		expect(document.activeElement).toBe(button);
	});

	it("en multiple, garde le choix que l'application donne élément par élément", async () => {
		// given
		await renderTree({ selection: "multiple" });
		clickText("devis");
		await expect.element(row("Devis")).toHaveAttribute("aria-checked", "true");
		// when
		Object.assign(item("devis"), { selected: false, expanded: false });
		item("cuisine").selected = false;
		// then
		await expect.element(row("Devis")).toHaveAttribute("aria-checked", "mixed");
		expect(selectedIds()).toEqual(["bain"]);
	});

	it("en multiple, prépare un élément ajouté pendant un déplacement de l'arborescence", async () => {
		// given
		const tree = await renderTree({ selection: "multiple" });
		const added = document.createElement("ads-tree-item");
		added.append("Plans");
		// when
		tree.append(added);
		tree.remove();
		document.body.append(tree);
		// then
		await expect.element(row("Plans")).toHaveAttribute("aria-checked", "false");
		tree.remove();
	});

	it("annonce le niveau de chaque élément", async () => {
		// when
		await renderTree();
		// then
		await expect
			.poll(() => announcedLevels("treeitem"))
			.toEqual({ Devis: 1, Cuisine: 2, "Salle de bain": 2, Factures: 1, Archives: 1, Notes: 1 });
	});

	it("en multiple, suit les choix de l'application", async () => {
		// given
		await renderTree({ selection: "multiple" });
		// when
		item("cuisine").selected = true;
		// then
		await expect.element(row("Devis")).toHaveAttribute("aria-checked", "mixed");
		// when
		item("devis").selected = true;
		// then
		await expect.poll(selectedIds).toEqual(["devis", "cuisine", "bain"]);
		// when
		item("devis").selected = false;
		// then
		await expect.poll(selectedIds).toEqual([]);
	});

	it("demande le contenu d'une branche à charger, l'attend puis l'affiche", async () => {
		// given
		await renderTree({ selection: "multiple" });
		const notes = item("notes");
		notes.lazy = true;
		notes.selected = true;
		await notes.updateComplete;
		const events = record(notes, "ads-lazy-load");
		notes.focus();
		// when
		await userEvent.keyboard("{ArrowRight}");
		// then
		await expect.element(row("Notes")).toHaveAttribute("aria-busy", "true");
		expect(notes.shadowRoot?.querySelector('[role="status"]')?.textContent).toBe("Chargement");
		expect(events).toEqual(["ads-lazy-load"]);
		// when
		const loaded = document.createElement("ads-tree-item");
		loaded.append("Chantier");
		notes.append(loaded);
		// then
		await expect.element(row("Chantier")).toBeVisible();
		await expect.element(row("Notes")).not.toHaveAttribute("aria-busy");
		await expect.element(row("Chantier")).toHaveAttribute("aria-checked", "true");
		expect(events).toEqual(["ads-lazy-load"]);
	});

	it("redemande le contenu quand la branche se rouvre après un échec", async () => {
		// given
		await renderTree();
		const notes = item("notes");
		notes.lazy = true;
		const events = record(notes, "ads-lazy-load");
		// when
		for (const expanded of [true, false, true]) {
			notes.expanded = expanded;
			await notes.updateComplete;
		}
		// then
		expect(events).toEqual(["ads-lazy-load", "ads-lazy-load"]);
	});

	it.each([
		{ place: "l'arborescence", treeLang: "en", itemLang: "" },
		{ place: "l'élément", treeLang: "fr", itemLang: "en" },
	])("annonce le chargement en anglais avec lang=en sur $place", async ({ treeLang, itemLang }) => {
		// given
		const tree = await renderTree({ lang: treeLang });
		const notes = item("notes");
		Object.assign(notes, { lang: itemLang, lazy: true, expanded: true });
		// when
		await settle(tree);
		// then
		expect(notes.shadowRoot?.querySelector('[role="status"]')?.textContent).toBe("Loading");
	});

	it("tient à 320 px avec un long texte", async () => {
		// given
		await page.viewport(320, 640);
		// when
		const tree = await renderTree();
		const third = document.createElement("ads-tree-item");
		const fourth = document.createElement("ads-tree-item");
		fourth.append("anticonstitutionnellement".repeat(3));
		third.append("Plomberie", fourth);
		third.expanded = true;
		item("cuisine").append(third);
		item("cuisine").expanded = true;
		await settle(tree);
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it.each(modes)("reste lisible en %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const tree = await renderTree();
		item("cuisine").selected = true;
		await settle(tree);
		// then
		for (const id of ["cuisine", "bain"]) {
			const label = item(id).shadowRoot?.querySelector(".label");
			expect(label && textContrast(label)).toBeGreaterThanOrEqual(4.5);
		}
	});
});
