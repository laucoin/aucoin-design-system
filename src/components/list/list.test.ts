import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./list.js";
import type { AdsList } from "./list.js";

async function addList(options: Partial<AdsList> = {}): Promise<AdsList> {
	const list = Object.assign(document.createElement("ads-list"), { label: "Chantiers", ...options });
	list.innerHTML = ["Lilas", "Roses", "Tilleuls"]
		.map((name) => `<ads-list-item>${name}<span slot="description">Rénovation</span></ads-list-item>`)
		.join("");
	document.body.append(list);
	await list.updateComplete;
	return list;
}

describe("ads-list", () => {
	beforeEach(async () => {
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
	});

	it("se lit comme une liste nommée, avec ses éléments", async () => {
		// when
		await addList();
		// then
		await expect.element(page.getByRole("list", { name: "Chantiers" })).toBeVisible();
		expect(page.getByRole("listitem").elements()).toHaveLength(3);
	});

	it.each(["outlined", "soft", "text"] as const)("reste lisible en clair et en sombre : %s", async (appearance) => {
		// given
		const list = await addList({ appearance });
		const item = list.querySelector("ads-list-item");
		for (const mode of modes) {
			// when
			setMode(mode);
			// then
			for (const selector of [".title", ".description"]) {
				const element = item?.shadowRoot?.querySelector(selector);
				if (!element) throw new Error(`Élément absent : ${selector}`);
				expect(textContrast(element), `${mode} ${selector}`).toBeGreaterThanOrEqual(4.5);
			}
		}
	});
});
