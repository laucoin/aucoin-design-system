import { html, render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../theme/dark.css";
import "../../theme/light.css";
import "../../theme/theme.css";
import "./badge.js";
import type { AdsBadge } from "./badge.js";

async function renderBadge(content: TemplateResult): Promise<AdsBadge> {
	render(content, document.body);
	const badge = document.querySelector("ads-badge");
	if (!badge) throw new Error("ads-badge absent de la page de test");
	await badge.updateComplete;
	await badge.shadowRoot?.querySelector("wa-badge")?.updateComplete;
	return badge;
}

function shownColours(badge: AdsBadge): string[] {
	const surface = badge.shadowRoot?.querySelector("wa-badge");
	if (!surface) throw new Error("wa-badge absent");
	const { color, backgroundColor, borderColor } = getComputedStyle(surface);
	return [color, backgroundColor, borderColor];
}

describe("ads-badge", () => {
	afterEach(async () => {
		setMode(undefined);
		render(html``, document.body);
		await page.viewport(414, 896);
	});

	it("dit l'état dans son texte", async () => {
		// when
		await renderBadge(html`<ads-badge variant="danger">En retard</ads-badge>`);
		// then
		await expect.element(page.getByText("En retard", { exact: true })).toBeVisible();
	});

	it("distingue chaque variante et chaque apparence", async () => {
		// given
		const looks = [];
		// when
		for (const variant of ["neutral", "brand", "success", "warning", "danger"]) {
			for (const appearance of ["solid", "soft", "outlined"]) {
				const badge = await renderBadge(html`<ads-badge variant=${variant} appearance=${appearance}>État</ads-badge>`);
				looks.push(shownColours(badge).join());
			}
		}
		// then
		expect(new Set(looks).size).toBe(15);
	});

	it.each(modes)("reste lisible dans chaque variante et chaque apparence : %s", async (mode) => {
		// given
		setMode(mode);
		for (const variant of ["neutral", "brand", "success", "warning", "danger"]) {
			for (const appearance of ["solid", "soft", "outlined"]) {
				render(html``, document.body);
				// when
				const badge = await renderBadge(html`<ads-badge variant=${variant} appearance=${appearance}>État</ads-badge>`);
				// then
				const surface = badge.shadowRoot?.querySelector("wa-badge") ?? badge;
				expect(textContrast(surface), `${variant} ${appearance}`).toBeGreaterThanOrEqual(4.5);
			}
		}
	});

	it("n'est pas annoncé quand son texte change", async () => {
		// when
		const badge = await renderBadge(html`<ads-badge>3 demandes</ads-badge>`);
		// then
		await expect
			.poll(() => badge.shadowRoot?.querySelector("wa-badge")?.shadowRoot?.querySelector("[role]"))
			.toBeNull();
	});

	it("est neutre et doux par défaut", async () => {
		// given
		const expected = shownColours(
			await renderBadge(html`<ads-badge variant="neutral" appearance="soft">État</ads-badge>`),
		);
		// when
		render(html``, document.body);
		const badge = await renderBadge(html`<ads-badge>État</ads-badge>`);
		// then
		expect(shownColours(badge)).toEqual(expected);
	});

	it("tient sur un écran de 320 pixels avec un texte long", async () => {
		// given
		await page.viewport(320, 640);
		// when
		await renderBadge(html`<ads-badge>En attente de la validation du conseil d'administration</ads-badge>`);
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});
});
