import { html, render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { backgroundBehind, modes, setMode } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../theme/dark.css";
import "../../theme/light.css";
import "../../theme/theme.css";
import "./skeleton.js";

async function renderSkeleton(content: TemplateResult): Promise<HTMLElement> {
	render(content, document.body);
	const skeleton = document.querySelector("ads-skeleton");
	await skeleton?.updateComplete;
	const inner = skeleton?.shadowRoot?.querySelector("wa-skeleton");
	await inner?.updateComplete;
	const indicator = inner?.shadowRoot?.querySelector<HTMLElement>(".indicator");
	if (!indicator) throw new Error("ads-skeleton absent de la page de test");
	return indicator;
}

describe("ads-skeleton", () => {
	afterEach(async () => {
		render(html``, document.body);
		setMode(undefined);
		await emulateMedia({});
	});

	it("n'est pas annoncé", async () => {
		// when
		await renderSkeleton(html`<main><ads-skeleton></ads-skeleton></main>`);
		// then
		await expect.element(page.getByRole("main")).toMatchAriaInlineSnapshot(`- main`);
	});

	it.each(["text", "rectangle", "circle"])("prend la taille donnée par l'application : %s", async (shape) => {
		// when
		const indicator = await renderSkeleton(
			html`<ads-skeleton shape=${shape} style="width: 12px; height: 12px"></ads-skeleton>`,
		);
		// then
		const { width, height } = indicator.getBoundingClientRect();
		expect([width, height]).toEqual([12, 12]);
	});

	it.each(["text", "rectangle", "circle"])("est visible sans taille donnée : %s", async (shape) => {
		// when
		const indicator = await renderSkeleton(html`<ads-skeleton shape=${shape}></ads-skeleton>`);
		// then
		const { width, height } = indicator.getBoundingClientRect();
		expect(Math.min(width, height)).toBeGreaterThan(0);
	});

	it.each(modes)("se détache du fond de la page : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const indicator = await renderSkeleton(html`<ads-skeleton></ads-skeleton>`);
		// then
		expect(backgroundBehind(indicator)).not.toEqual(backgroundBehind(document.body));
	});

	it("reste visible et immobile quand l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		// when
		const indicator = await renderSkeleton(html`<ads-skeleton></ads-skeleton>`);
		// then
		expect(indicator.getAnimations()).toEqual([]);
		expect(getComputedStyle(indicator).opacity).toBe("1");
	});
});
