import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "../list/list.js";
import "../progress-bar/progress-bar.js";
import type { AdsListItem } from "./list-item.js";

const content = `<span slot="start">◆</span>Rue des Lilas<span slot="description">Rénovation</span>
	<span slot="end">En cours</span><button slot="actions">Modifier</button>`;

async function addItem(options: Partial<AdsListItem> = {}, markup = content): Promise<AdsListItem> {
	const list = document.createElement("ads-list");
	const item = Object.assign(document.createElement("ads-list-item"), options);
	item.innerHTML = markup;
	list.label = "Chantiers";
	list.append(item);
	document.body.append(list);
	await item.updateComplete;
	return item;
}

function clickCentreOf(item: AdsListItem, selector: string): void {
	const block = item.shadowRoot?.querySelector(selector);
	if (!block) throw new Error(`Élément absent : ${selector}`);
	const { left, top, width, height } = block.getBoundingClientRect();
	const reached = item.shadowRoot?.elementFromPoint(left + width / 2, top + height / 2);
	if (reached instanceof HTMLElement) reached.click();
}

const link = () => page.getByRole("link", { name: "Rue des Lilas", exact: true });
const action = () => page.getByRole("button", { name: "Modifier" });

describe("ads-list-item", () => {
	beforeEach(async () => {
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		history.replaceState(null, "", location.pathname + location.search);
	});

	it.each([".start", ".description", ".end", ".item"])("ouvre sa page en cliquant sur %s", async (selector) => {
		// given
		const item = await addItem({ href: "#lilas" });
		// when
		clickCentreOf(item, selector);
		// then
		expect(location.hash).toBe("#lilas");
	});

	it("ouvre sa page même en cliquant sur une barre de progression", async () => {
		// given
		const item = await addItem(
			{ href: "#lilas" },
			`Rue des Lilas<ads-progress-bar slot="description" value="40" label="Avancement"></ads-progress-bar>`,
		);
		// when
		clickCentreOf(item, ".description");
		// then
		expect(location.hash).toBe("#lilas");
	});

	it("s'ouvre par programme", async () => {
		// given
		const item = await addItem({ href: "#lilas" });
		// when
		item.click();
		// then
		expect(location.hash).toBe("#lilas");
	});

	it("ne déclenche que l'action quand on clique sur elle", async () => {
		// given
		const item = await addItem({ href: "#lilas" });
		const navigate = vi.fn();
		const act = vi.fn();
		item.addEventListener("ads-navigate", navigate);
		action().element().addEventListener("click", act);
		// when
		await userEvent.click(action());
		// then
		expect(act).toHaveBeenCalledOnce();
		expect(navigate).not.toHaveBeenCalled();
		expect(location.hash).toBe("");
	});

	it("se parcourt au clavier : le lien, puis l'action", async () => {
		// given
		const item = await addItem({ href: "#lilas" });
		// when
		await userEvent.tab();
		// then
		expect(item.shadowRoot?.activeElement).toBe(link().element());
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(action().element());
	});

	it("lit son titre, puis sa description et son état", async () => {
		// when
		await addItem({ href: "#lilas" });
		// then
		await expect.element(link()).toHaveAccessibleDescription("Rénovation En cours");
	});

	it("laisse l'application router elle-même", async () => {
		// given
		const item = await addItem({ href: "#lilas" });
		const navigate = vi.fn((event: Event) => {
			event.preventDefault();
		});
		item.addEventListener("ads-navigate", navigate);
		// when
		await userEvent.click(link());
		// then
		expect((navigate.mock.lastCall?.[0] as CustomEvent).detail).toEqual({ href: "#lilas" });
		expect(location.hash).toBe("");
	});

	it("sans lien, ne prend pas le focus et ne change pas au survol", async () => {
		// given
		const item = await addItem();
		const row = item.shadowRoot?.querySelector(".item");
		if (!row) throw new Error("Ligne absente");
		const background = getComputedStyle(row).backgroundColor;
		// when
		await userEvent.hover(row);
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(action().element());
		expect(page.getByRole("link").elements()).toHaveLength(0);
		expect(getComputedStyle(row).backgroundColor).toBe(background);
	});

	it("désactivé, n'ouvre rien et se dit indisponible", async () => {
		// given
		const item = await addItem({ href: "#lilas", disabled: true });
		// when
		clickCentreOf(item, ".item");
		item.focus();
		await userEvent.keyboard("{Enter}");
		// then
		expect(location.hash).toBe("");
		expect(item.shadowRoot?.activeElement).toBe(link().element());
		await expect.element(link()).toHaveAttribute("aria-disabled", "true");
	});

	it.each(modes)("désactivé, garde une description lisible : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const item = await addItem({ href: "#lilas", disabled: true });
		// then
		const description = item.querySelector('[slot="description"]');
		if (!description) throw new Error("Description absente");
		expect(textContrast(description)).toBeGreaterThanOrEqual(4.5);
	});

	it("protège un lien vers un nouvel onglet", async () => {
		// when
		await addItem({ href: "#lilas", target: "_blank" });
		// then
		await expect.element(link()).toHaveAttribute("rel", "noopener noreferrer");
	});

	it("passe ses blocs à la ligne à 320 px", async () => {
		// given
		await page.viewport(320, 640);
		// when
		const item = await addItem(
			{ href: "#lilas" },
			`${"Anticonstitutionnellement".repeat(2)}<span slot="description">Rénovation de la toiture</span>
			<span slot="end">En attente de validation</span>
			<button slot="actions">Modifier le chantier</button><button slot="actions">Supprimer le chantier</button>`,
		);
		// then
		const row = item.shadowRoot?.querySelector(".item");
		if (!row) throw new Error("Ligne absente");
		expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
		const top = (selector: string) => item.shadowRoot?.querySelector(selector)?.getBoundingClientRect().top ?? 0;
		expect(top(".actions")).toBeGreaterThan(top(".main"));
	});
});
