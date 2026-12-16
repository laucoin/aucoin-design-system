import { html, render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./card.js";
import type { AdsCard } from "./card.js";

const picture =
	"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='gray'/%3E%3C/svg%3E";

const fullContent = html`<p slot="footer-actions" data-block="actions">
		<button>Ouvrir</button><button>Partager</button>
	</p>
	<p slot="footer" data-block="pied">Modifié hier</p>
	<p data-block="contenu">Trois pièces à peindre</p>
	<h3 slot="header" data-block="titre">Chantier du port</h3>
	<img slot="media" data-block="image" src=${picture} alt="Façade" />`;

async function renderCard(content: TemplateResult, options: Partial<AdsCard> = {}): Promise<AdsCard> {
	render(html`<ads-card>${content}</ads-card>`, document.body);
	const card = document.querySelector("ads-card");
	if (!card) throw new Error("ads-card absent de la page de test");
	Object.assign(card, options);
	await card.updateComplete;
	await frameOf(card).updateComplete;
	await Promise.all([...card.querySelectorAll("img")].map((image) => image.decode()));
	return card;
}

function frameOf(card: AdsCard) {
	const frame = card.shadowRoot?.querySelector("wa-card");
	if (!frame) throw new Error("Cadre absent");
	return frame;
}

function boxOf(block: string): DOMRect {
	const element = document.querySelector(`[data-block="${block}"]`);
	if (!element) throw new Error(`Bloc ${block} absent`);
	return element.getBoundingClientRect();
}

describe("ads-card", () => {
	afterEach(async () => {
		render(html``, document.body);
		setMode(undefined);
		await page.viewport(414, 896);
	});

	it("montre un texte arrivé après l'affichage", async () => {
		// given
		const card = await renderCard(html``);
		const text = new Text("");
		card.append(text);
		await card.updateComplete;
		// when
		text.data = "Trois pièces à peindre";
		// then
		await expect.element(page.getByText("Trois pièces à peindre")).toBeVisible();
	});

	it("ne laisse pas de bande vide sous une image seule", async () => {
		// when
		const card = await renderCard(html`<img slot="media" data-block="image" src=${picture} alt="Façade" />`);
		// then
		expect(card.getBoundingClientRect().bottom - boxOf("image").bottom).toBeLessThanOrEqual(1);
	});

	it("garde les proportions d'une image qui donne ses dimensions", async () => {
		// when
		await renderCard(
			html`<img slot="media" data-block="image" src=${picture} width="800" height="400" alt="Façade" />`,
		);
		// then
		const { width, height } = boxOf("image");
		expect(width / height).toBeCloseTo(2, 1);
	});

	it("empile l'image, le titre, le contenu et le pied, dans cet ordre", async () => {
		// when
		await renderCard(fullContent);
		// then
		const tops = ["image", "titre", "contenu", "pied"].map((block) => boxOf(block).top);
		expect(tops).toEqual(tops.toSorted((first, second) => first - second));
		expect(new Set(tops).size).toBe(tops.length);
	});

	it("étend l'image jusqu'aux bords arrondis du cadre", async () => {
		// when
		const card = await renderCard(fullContent);
		// then
		const inside = card.getBoundingClientRect();
		const media = frameOf(card).shadowRoot?.querySelector('[part="media"]');
		if (!media) throw new Error("Image absente");
		const { overflowX, borderTopLeftRadius } = getComputedStyle(media);
		expect(boxOf("image").width).toBeGreaterThan(inside.width - 4);
		expect(boxOf("image").top - inside.top).toBeLessThan(2);
		expect(overflowX).toBe("hidden");
		expect(Number.parseFloat(borderTopLeftRadius)).toBeGreaterThan(0);
	});

	it("ne laisse aucun espace pour les blocs absents", async () => {
		// when
		const card = await renderCard(html`<div data-block="contenu">Seul</div>`);
		// then
		const inside = card.getBoundingClientRect();
		const { top, bottom, left } = boxOf("contenu");
		expect(top - inside.top).toBeCloseTo(left - inside.left, 0);
		expect(inside.bottom - bottom).toBeCloseTo(left - inside.left, 0);
	});

	it("fait une place à un bloc ajouté plus tard", async () => {
		// given
		const card = await renderCard(html`<div data-block="contenu">Seul</div>`);
		const height = card.offsetHeight;
		const footer = Object.assign(document.createElement("div"), { slot: "footer", textContent: "Pied" });
		// when
		card.append(footer);
		// then
		await expect.poll(() => card.offsetHeight).toBeGreaterThan(height);
	});

	it("met l'image à côté du titre, du contenu et du pied à l'horizontale", async () => {
		// when
		await renderCard(fullContent, { orientation: "horizontal" });
		// then
		for (const block of ["titre", "contenu", "pied"]) {
			expect(boxOf(block).left).toBeGreaterThanOrEqual(boxOf("image").right);
			expect(boxOf(block).height).toBeGreaterThan(0);
		}
	});

	it.each(["vertical", "horizontal"] as const)("tient à 320 px : %s", async (orientation) => {
		// given
		await page.viewport(320, 640);
		// when
		await renderCard(
			html`${fullContent}<span>Anticonstitutionnellement-anticonstitutionnellement-anticonstitutionnellement</span>`,
			{ orientation },
		);
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it("ne s'arrête au clavier que sur ses boutons", async () => {
		// given
		await renderCard(fullContent);
		// when
		const stops: (string | null | undefined)[] = [];
		for (let step = 0; step < 2; step++) {
			await userEvent.tab();
			stops.push(document.activeElement?.textContent);
		}
		// then
		expect(stops).toEqual(["Ouvrir", "Partager"]);
	});

	it.each(modes.flatMap((mode) => (["outlined", "soft", "text"] as const).map((appearance) => ({ mode, appearance }))))(
		"reste lisible en $mode : $appearance",
		async ({ mode, appearance }) => {
			// given
			setMode(mode);
			// when
			const card = await renderCard(html`<div data-block="contenu">Texte</div>`, { appearance });
			// then
			const text = card.querySelector("[data-block]");
			expect(text && textContrast(text)).toBeGreaterThanOrEqual(4.5);
		},
	);
});
