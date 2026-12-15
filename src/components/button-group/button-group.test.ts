import { html, render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "../../theme/theme.css";
import { announcedNames } from "../../testing/announced-roles.js";
import "../button/button.js";
import type { AdsButton } from "../button/button.js";
import "./button-group.js";

/** En pixels : un trait sépare deux boutons pleins, deux contours se recouvrent. */
const separatorLimit = 2;

const threeButtons = html`<ads-button appearance="outlined">Gras</ads-button
	><ads-button appearance="outlined">Italique</ads-button><ads-button appearance="outlined">Barré</ads-button>`;

async function renderGroup(content: TemplateResult): Promise<AdsButton[]> {
	render(content, document.body);
	const group = document.querySelector("ads-button-group");
	if (!group) throw new Error("ads-button-group absent de la page de test");
	await group.updateComplete;
	await group.shadowRoot?.querySelector("wa-button-group")?.updateComplete;
	const buttons = [...group.querySelectorAll("ads-button")];
	for (const button of buttons) {
		await button.updateComplete;
		await button.shadowRoot?.querySelector("wa-button")?.updateComplete;
	}
	return buttons;
}

function nativeControl(button: AdsButton | undefined): HTMLElement {
	const control = button?.shadowRoot?.querySelector("wa-button")?.shadowRoot?.querySelector<HTMLElement>("button");
	if (!control) throw new Error("Bouton natif absent");
	return control;
}

/** Coins arrondis, dans l'ordre haut gauche, haut droit, bas droit, bas gauche. */
function roundedCorners(button: AdsButton | undefined): boolean[] {
	const style = getComputedStyle(nativeControl(button));
	return [
		style.borderTopLeftRadius,
		style.borderTopRightRadius,
		style.borderBottomRightRadius,
		style.borderBottomLeftRadius,
	].map((radius) => Number.parseFloat(radius) > 0);
}

describe("ads-button-group", () => {
	afterEach(async () => {
		render(html``, document.body);
		await page.viewport(414, 896);
	});

	it.each(["solid", "outlined", "text"])("met les boutons côte à côte, sans espace : %s", async (appearance) => {
		// when
		const [first, second] = await renderGroup(
			html`<ads-button-group
				><ads-button appearance=${appearance}>Gras</ads-button
				><ads-button appearance=${appearance}>Italique</ads-button></ads-button-group
			>`,
		);
		// then
		const left = nativeControl(first).getBoundingClientRect();
		const right = nativeControl(second).getBoundingClientRect();
		expect(Math.abs(right.left - left.right)).toBeLessThan(separatorLimit);
		expect(right.top).toBe(left.top);
	});

	it.each([
		{
			orientation: "horizontal",
			corners: [
				[true, false, false, true],
				[false, false, false, false],
				[false, true, true, false],
			],
		},
		{
			orientation: "vertical",
			corners: [
				[true, true, false, false],
				[false, false, false, false],
				[false, false, true, true],
			],
		},
	])("n'arrondit que les coins extérieurs : $orientation", async ({ orientation, corners }) => {
		// when
		const buttons = await renderGroup(
			html`<ads-button-group orientation=${orientation}>${threeButtons}</ads-button-group>`,
		);
		// then
		expect(buttons.map(roundedCorners)).toEqual(corners);
	});

	it("empile des boutons de même largeur en orientation verticale", async () => {
		// when
		const buttons = await renderGroup(
			html`<ads-button-group orientation="vertical">${threeButtons}</ads-button-group>`,
		);
		// then
		const boxes = buttons.map((button) => nativeControl(button).getBoundingClientRect());
		expect(new Set(boxes.map(({ width }) => width)).size).toBe(1);
		expect(new Set(boxes.map(({ left }) => left)).size).toBe(1);
		expect(new Set(boxes.map(({ top }) => top)).size).toBe(3);
	});

	it("garde des boutons de même hauteur quand un libellé passe à la ligne", async () => {
		// given
		await page.viewport(320, 640);
		// when
		const buttons = await renderGroup(
			html`<ads-button-group
				><ads-button>Gras</ads-button><ads-button>Mettre le texte sélectionné en italique</ads-button
				><ads-button>Barré</ads-button></ads-button-group
			>`,
		);
		// then
		const heights = buttons.map((button) => Math.round(nativeControl(button).getBoundingClientRect().height));
		expect(new Set(heights).size).toBe(1);
	});

	it("redevient horizontal quand orientation est retiré", async () => {
		// given
		const buttons = await renderGroup(
			html`<ads-button-group orientation="vertical">${threeButtons}</ads-button-group>`,
		);
		// when
		const group = document.querySelector("ads-button-group");
		group?.removeAttribute("orientation");
		await group?.updateComplete;
		// then
		await expect.poll(() => roundedCorners(buttons[0])).toEqual([true, false, false, true]);
	});

	it("annonce le nom du groupe", async () => {
		// when
		await renderGroup(html`<ads-button-group label="Mise en forme">${threeButtons}</ads-button-group>`);
		// then
		await expect.poll(() => announcedNames("group")).toEqual(["Mise en forme"]);
	});

	it("donne le focus à chaque bouton, l'anneau au-dessus et détaché des voisins", async () => {
		// given
		const buttons = await renderGroup(html`<ads-button-group>${threeButtons}</ads-button-group>`);
		for (const button of buttons) {
			// when
			await userEvent.tab();
			// then
			expect(document.activeElement).toBe(button);
			expect(getComputedStyle(button).zIndex).toBe("2");
			expect(getComputedStyle(nativeControl(button)).outlineStyle).toBe("solid");
			expect(getComputedStyle(nativeControl(button)).boxShadow).not.toBe("none");
		}
	});

	it("arrondit le nouveau dernier bouton quand le dernier est retiré", async () => {
		// given
		const buttons = await renderGroup(html`<ads-button-group>${threeButtons}</ads-button-group>`);
		// when
		buttons[2]?.remove();
		// then
		expect(roundedCorners(buttons[1])).toEqual([false, true, true, false]);
	});

	it("tient sur un écran de 320 pixels, sur une seule ligne", async () => {
		// given
		await page.viewport(320, 640);
		// when
		const buttons = await renderGroup(html`<ads-button-group>${threeButtons}</ads-button-group>`);
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		expect(new Set(buttons.map((button) => button.getBoundingClientRect().top)).size).toBe(1);
	});

	it("n'affiche rien sans bouton", async () => {
		// when
		await renderGroup(html`<ads-button-group label="Mise en forme"></ads-button-group>`);
		// then
		const { width, height } = document.querySelector("ads-button-group")?.getBoundingClientRect() ?? {};
		expect([width, height]).toEqual([0, 0]);
	});
});
