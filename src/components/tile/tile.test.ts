import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./tile.js";
import type { AdsTile } from "./tile.js";

const content = `<span slot="icon">◆</span>Créer et suivre<span slot="badge">3 en attente</span>`;

async function addTile(options: Partial<AdsTile> = {}, markup = content): Promise<AdsTile> {
	const tile = Object.assign(document.createElement("ads-tile"), { title: "Devis", ...options });
	tile.innerHTML = markup;
	document.body.append(tile);
	await tile.updateComplete;
	return tile;
}

const name = "Devis Créer et suivre 3 en attente";
const link = () => page.getByRole("link", { name, exact: true });
const button = () => page.getByRole("button", { name, exact: true });

describe("ads-tile", () => {
	beforeEach(async () => {
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		vi.restoreAllMocks();
		history.replaceState(null, "", location.pathname + location.search);
	});

	it.each([
		{ where: "son cadre", selector: ".tile" },
		{ where: "sa description", selector: ".description" },
		{ where: "son badge", selector: ".badge" },
	])("ouvre sa page en cliquant sur $where", async ({ selector }) => {
		// given
		const tile = await addTile({ href: "#devis" });
		const target = tile.shadowRoot?.querySelector(selector);
		if (!target) throw new Error(`Élément absent : ${selector}`);
		// when
		await userEvent.click(target);
		// then
		expect(location.hash).toBe("#devis");
	});

	it.each(["{Enter}", " "])("sans lien, émet click une fois avec la touche « %s »", async (key) => {
		// given
		const tile = await addTile();
		const click = vi.fn();
		tile.addEventListener("click", click);
		await userEvent.tab();
		// when
		await userEvent.keyboard(key);
		// then
		expect(button().element()).toBe(tile.shadowRoot?.activeElement);
		expect(click).toHaveBeenCalledOnce();
	});

	it("n'est qu'un arrêt au clavier, dont l'anneau entoure la tuile", async () => {
		// given
		const tile = await addTile({ href: "#devis" });
		const after = document.body.appendChild(document.createElement("button"));
		// when
		await userEvent.tab();
		// then
		const focused = tile.shadowRoot?.activeElement;
		if (!focused) throw new Error("La tuile n'a pas le focus");
		expect(getComputedStyle(focused).outlineStyle).toBe("solid");
		expect(focused.getBoundingClientRect().toJSON()).toEqual(tile.getBoundingClientRect().toJSON());
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(after);
	});

	it("se lit comme un lien, avec son titre puis sa description, sans infobulle", async () => {
		// when
		await addTile({ href: "#devis" });
		// then
		await expect.element(link()).toBeVisible();
		await expect.element(link()).toHaveAttribute("title", "");
	});

	it("laisse l'application router elle-même", async () => {
		// given
		const tile = await addTile({ href: "#devis" });
		const navigate = vi.fn((event: Event) => {
			event.preventDefault();
		});
		tile.addEventListener("ads-navigate", navigate);
		// when
		await userEvent.click(link());
		// then
		expect((navigate.mock.lastCall?.[0] as CustomEvent).detail).toEqual({ href: "#devis" });
		expect(location.hash).toBe("");
	});

	it.each([{ href: "#devis" }, { href: null }])("désactivée avec %o, reste lue mais ne fait rien", async (options) => {
		// given
		const tile = await addTile({ ...options, disabled: true });
		const activated = vi.fn();
		for (const type of ["click", "ads-navigate"]) tile.addEventListener(type, activated);
		const control = options.href ? link() : button();
		// when
		await userEvent.click(control, { force: true });
		await userEvent.tab();
		await userEvent.keyboard("{Enter}");
		tile.click();
		// then
		expect(activated).not.toHaveBeenCalled();
		expect(location.hash).toBe("");
		await expect.element(control).toHaveAttribute("aria-disabled", "true");
	});

	it("s'active par programme", async () => {
		// given
		const tile = await addTile({ href: "#devis" });
		// when
		tile.click();
		// then
		expect(location.hash).toBe("#devis");
	});

	it("protège un lien vers un nouvel onglet", async () => {
		// when
		await addTile({ href: "#devis", target: "_blank" });
		// then
		await expect.element(link()).toHaveAttribute("rel", "noopener noreferrer");
	});

	it("préfère le titre mis en forme à l'attribut", async () => {
		// when
		await addTile({}, `<em slot="title">Factures</em>`);
		// then
		await expect.element(page.getByRole("button", { name: "Factures", exact: true })).toBeVisible();
	});

	it("affiche une description et un badge ajoutés après coup", async () => {
		// given
		const tile = await addTile({}, "");
		// when
		tile.innerHTML = content;
		// then
		await expect.element(button()).toBeVisible();
	});

	it("avertit sans titre", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		await addTile({ title: "" });
		// then
		expect(warn).toHaveBeenCalledOnce();
	});

	it("passe un long titre à la ligne à 320 px", async () => {
		// given
		await page.viewport(320, 640);
		// when
		await addTile({ title: "Anticonstitutionnellement".repeat(3) });
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const tile = await addTile();
		// then
		for (const selector of [".title", ".description", ".icon"]) {
			const element = tile.shadowRoot?.querySelector(selector);
			if (!element) throw new Error(`Élément absent : ${selector}`);
			expect(textContrast(element), selector).toBeGreaterThanOrEqual(4.5);
		}
	});
});
