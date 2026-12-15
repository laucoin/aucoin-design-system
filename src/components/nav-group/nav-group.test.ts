import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "../nav-item/nav-item.js";
import "./nav-group.js";
import type { AdsNavGroup } from "./nav-group.js";

async function addGroup(options: Partial<AdsNavGroup> = {}, title = ""): Promise<AdsNavGroup> {
	const group = Object.assign(document.createElement("ads-nav-group"), { title: "Chantiers", ...options });
	group.innerHTML = `${title}<ads-nav-item href="#lilas">Rue des Lilas</ads-nav-item>
		<ads-nav-item href="#gare">Place de la Gare</ads-nav-item>`;
	document.body.append(group);
	await group.updateComplete;
	return group;
}

const button = () => page.getByRole("button", { name: "Chantiers" });
const items = () => page.getByRole("link").elements();

describe("ads-nav-group", () => {
	beforeEach(async () => {
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
	});

	it("nomme ses rubriques par son titre, toujours visibles sans collapsible", async () => {
		// when
		await addGroup();
		// then
		await expect.element(page.getByRole("group", { name: "Chantiers" })).toBeVisible();
		expect(items()).toHaveLength(2);
		expect(page.getByRole("button").elements()).toHaveLength(0);
	});

	it("masque ses rubriques avec Entrée sur son titre, jusqu'au parcours au clavier", async () => {
		// given
		const group = await addGroup({ collapsible: true, expanded: true });
		const field = document.body.appendChild(document.createElement("input"));
		const events: string[] = [];
		for (const type of ["ads-expand", "ads-collapse"]) {
			group.addEventListener(type, () => events.push(type));
		}
		await userEvent.tab();
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.element(button()).toHaveAttribute("aria-expanded", "false");
		expect(items()).toHaveLength(0);
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(field);
		// when
		await userEvent.click(button());
		// then
		await expect.poll(() => items().length).toBe(2);
		expect(events).toEqual(["ads-collapse", "ads-expand"]);
	});

	it("rend le focus à son titre quand l'application le replie autour", async () => {
		// given
		const group = await addGroup({ collapsible: true, expanded: true });
		const change = vi.fn();
		group.addEventListener("ads-collapse", change);
		group.querySelector("ads-nav-item")?.focus();
		// when
		group.expanded = false;
		// then
		await expect.poll(() => group.shadowRoot?.activeElement?.localName).toBe("button");
		expect(change).not.toHaveBeenCalled();
	});

	it("rend le focus à son titre quand il devient repliable autour", async () => {
		// given
		const group = await addGroup();
		group.querySelector("ads-nav-item")?.focus();
		// when
		group.collapsible = true;
		// then
		await expect.poll(() => group.shadowRoot?.activeElement?.localName).toBe("button");
	});

	it("prend le titre du slot", async () => {
		// when
		await addGroup({ title: "" }, `<span slot="title">Mes clients</span>`);
		// then
		await expect.element(page.getByRole("group", { name: "Mes clients" })).toBeVisible();
	});

	it("ne montre pas son titre en infobulle du navigateur", async () => {
		// when
		const group = await addGroup();
		// then
		const hovered = group.shadowRoot?.querySelector(".title");
		expect(hovered?.closest("[title]")?.getAttribute("title")).toBe("");
	});

	it.each(modes)("a un titre lisible : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const group = await addGroup();
		// then
		const title = group.shadowRoot?.querySelector(".title");
		expect(title && textContrast(title)).toBeGreaterThanOrEqual(4.5);
	});
});
