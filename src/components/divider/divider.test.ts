import { html, render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";

import { announcedNames } from "../../testing/announced-roles.js";
import { backgroundBehind, modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./divider.js";
import type { AdsDivider } from "./divider.js";

async function renderDivider(content: TemplateResult): Promise<AdsDivider> {
	render(content, document.body);
	const divider = document.querySelector("ads-divider");
	if (!divider) throw new Error("ads-divider absent de la page de test");
	await divider.updateComplete;
	return divider;
}

describe("ads-divider", () => {
	afterEach(async () => {
		render(html``, document.body);
		setMode(undefined);
		await page.viewport(414, 896);
	});

	it.each(["horizontal", "vertical"] as const)("s'annonce comme une séparation : %s", async (orientation) => {
		// when
		const divider = await renderDivider(html`<ads-divider orientation=${orientation}></ads-divider>`);
		// then
		await expect.element(page.getByRole("separator")).toBeInTheDocument();
		expect(divider.getAttribute("aria-orientation")).toBe(orientation);
	});

	it("lit son texte avec la séparation", async () => {
		// when
		await renderDivider(html`<ads-divider>ou</ads-divider>`);
		// then
		await expect.poll(() => announcedNames("separator")).toEqual(["ou"]);
	});

	it.each([
		{ before: "ou", after: "et" },
		{ before: "", after: "ou" },
	])("lit le texte qui passe de « $before » à « $after »", async ({ before, after }) => {
		// given
		const divider = await renderDivider(html`<ads-divider></ads-divider>`);
		const text = new Text(before);
		divider.append(text);
		await divider.updateComplete;
		// when
		text.data = after;
		// then
		await expect.poll(() => announcedNames("separator")).toEqual([after]);
		await expect.element(page.getByText(after)).toBeVisible();
	});

	it("prend la largeur de la page", async () => {
		// when
		const divider = await renderDivider(html`<ads-divider></ads-divider>`);
		// then
		expect(divider.offsetWidth).toBe(document.body.clientWidth);
		expect(getComputedStyle(divider).borderTopStyle).toBe("solid");
	});

	it("prend la hauteur de la ligne à la verticale", async () => {
		// when
		const divider = await renderDivider(
			html`<div style="display: flex; align-items: center">
				<div style="height: 90px">Gauche</div>
				<ads-divider orientation="vertical"></ads-divider>
				<div>Droite</div>
			</div>`,
		);
		// then
		expect(divider.offsetHeight).toBe(90);
	});

	it("coupe un long texte au lieu de faire défiler la page à 320 px", async () => {
		// given
		await page.viewport(320, 640);
		// when
		await renderDivider(html`<ads-divider>${"anticonstitutionnellement".repeat(4)}</ads-divider>`);
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it.each(modes)("garde un texte lisible et un trait visible en %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const divider = await renderDivider(html`<ads-divider>ou</ads-divider>`);
		// then
		const label = divider.shadowRoot?.querySelector(".label");
		expect(label && textContrast(label)).toBeGreaterThanOrEqual(4.5);
		const line = getComputedStyle(divider, "::before").borderTopColor;
		expect(line).not.toBe(`rgb(${backgroundBehind(divider).slice(0, 3).join(", ")})`);
	});
});
