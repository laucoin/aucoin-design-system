import { html, render, type TemplateResult } from "lit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../theme/dark.css";
import "../../theme/light.css";
import "../../theme/theme.css";
import "./tag.js";
import type { AdsTag } from "./tag.js";

async function renderTag(content: TemplateResult): Promise<AdsTag> {
	render(content, document.body);
	const tag = document.querySelector("ads-tag");
	if (!tag) throw new Error("ads-tag absent de la page de test");
	await settle(tag);
	return tag;
}

async function settle(tag: AdsTag): Promise<void> {
	await tag.updateComplete;
	await tag.shadowRoot?.querySelector("wa-button")?.updateComplete;
	await tag.shadowRoot?.querySelector("wa-icon")?.updateComplete;
}

describe("ads-tag", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});
	afterEach(async () => {
		setMode(undefined);
		render(html``, document.body);
		await page.viewport(414, 896);
	});

	it("demande son retrait au clic sur la croix et reste dans la page", async () => {
		// given
		const remove = vi.fn();
		const click = vi.fn();
		const tag = await renderTag(html`<ads-tag removable @ads-remove=${remove} @click=${click}>Plomberie</ads-tag>`);
		// when
		await userEvent.click(page.getByRole("button", { name: "Retirer Plomberie", exact: true }));
		// then
		expect(remove).toHaveBeenCalledOnce();
		expect(click).not.toHaveBeenCalled();
		expect(tag.isConnected).toBe(true);
	});

	it("demande son retrait au clavier", async () => {
		// given
		const remove = vi.fn();
		const tag = await renderTag(html`<ads-tag removable @ads-remove=${remove}>Plomberie</ads-tag>`);
		// when
		await userEvent.tab();
		await userEvent.keyboard("{Enter}");
		// then
		expect(document.activeElement).toBe(tag);
		expect(remove).toHaveBeenCalledOnce();
	});

	it("ne prend pas le focus sans removable", async () => {
		// given
		await renderTag(html`<ads-tag>Plomberie</ads-tag>`);
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(document.body);
		expect(page.getByRole("button").elements()).toEqual([]);
	});

	it.each([
		{ lang: "fr", removeLabel: undefined, name: "Retirer Plomberie" },
		{ lang: "en", removeLabel: undefined, name: "Remove Plomberie" },
		{ lang: "pt", removeLabel: "Remover Encanamento", name: "Remover Encanamento" },
	])("nomme la croix « $name » dans sa langue", async ({ lang, removeLabel, name }) => {
		// given
		document.documentElement.lang = lang;
		// when
		const tag = await renderTag(html`<ads-tag removable .removeLabel=${removeLabel}>Plomberie</ads-tag>`);
		// then
		expect(tag.shadowRoot?.querySelector("wa-button")?.getAttribute("lang")).toBe(lang);
		await expect.element(page.getByRole("button", { name, exact: true })).toBeVisible();
	});

	it("renomme la croix quand le texte change", async () => {
		// given
		const tag = await renderTag(html`<ads-tag removable>Plomberie</ads-tag>`);
		// when
		tag.textContent = "Toiture";
		// then
		await expect.element(page.getByRole("button", { name: "Retirer Toiture", exact: true })).toBeVisible();
	});

	it("garde une croix d'au moins 24 pixels en taille small", async () => {
		// when
		const tag = await renderTag(html`<ads-tag removable size="small">Plomberie</ads-tag>`);
		// then
		const { width, height } = tag.shadowRoot?.querySelector("wa-button")?.getBoundingClientRect() ?? {};
		expect(width).toBeGreaterThanOrEqual(24);
		expect(height).toBeGreaterThanOrEqual(24);
	});

	it("grandit avec sa taille", async () => {
		// given
		const heights = [];
		// when
		for (const size of ["small", "medium", "large"]) {
			const tag = await renderTag(html`<ads-tag removable size=${size}>Plomberie</ads-tag>`);
			heights.push(tag.getBoundingClientRect().height);
		}
		// then
		expect(heights).toEqual([...new Set(heights)].sort((first, second) => first - second));
	});

	it.each(modes)("reste lisible, texte et croix, dans chaque variante et chaque apparence : %s", async (mode) => {
		// given
		setMode(mode);
		for (const variant of ["neutral", "brand", "success", "warning", "danger"]) {
			for (const appearance of ["solid", "soft", "outlined"]) {
				render(html``, document.body);
				// when
				const tag = await renderTag(
					html`<ads-tag removable variant=${variant} appearance=${appearance}>Plomberie</ads-tag>`,
				);
				// then
				const surface = tag.shadowRoot?.querySelector("wa-tag") ?? tag;
				const cross = tag.shadowRoot?.querySelector("wa-icon") ?? tag;
				expect(textContrast(surface), `${variant} ${appearance}`).toBeGreaterThanOrEqual(4.5);
				expect(textContrast(cross), `croix ${variant} ${appearance}`).toBeGreaterThanOrEqual(3);
			}
		}
	});

	it("tient sur un écran de 320 pixels avec un texte long", async () => {
		// given
		await page.viewport(320, 640);
		// when
		await renderTag(
			html`<ads-tag removable>Entretien des chaudières, des ballons d'eau chaude et des radiateurs</ads-tag>`,
		);
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});
});
