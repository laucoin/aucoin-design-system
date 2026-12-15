import { html, render, type TemplateResult } from "lit";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../theme/dark.css";
import "../../theme/light.css";
import "../../theme/theme.css";
import "./progress-bar.js";

interface Bar {
	track: HTMLElement;
	indicator: HTMLElement;
}

async function renderBar(content: TemplateResult): Promise<Bar> {
	render(content, document.body);
	const bar = document.querySelector("ads-progress-bar");
	await bar?.updateComplete;
	const inner = bar?.shadowRoot?.querySelector("wa-progress-bar");
	await inner?.updateComplete;
	const track = inner?.shadowRoot?.querySelector<HTMLElement>(".progress-bar");
	const indicator = inner?.shadowRoot?.querySelector<HTMLElement>(".indicator");
	if (!track || !indicator) throw new Error("ads-progress-bar absent de la page de test");
	return { track, indicator };
}

function filledPart({ track, indicator }: Bar): number {
	return Math.round((100 * indicator.offsetWidth) / track.clientWidth);
}

describe("ads-progress-bar", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});
	afterEach(async () => {
		render(html``, document.body);
		setMode(undefined);
		await emulateMedia({});
	});

	it.each([
		{ value: -1, announced: 0 },
		{ value: 0, announced: 0 },
		{ value: 40, announced: 40 },
		{ value: 100, announced: 100 },
		{ value: 140, announced: 100 },
		{ value: Number.NaN, announced: 0 },
	])("annonce et remplit $announced % pour value=$value", async ({ value, announced }) => {
		// when
		const bar = await renderBar(html`<ads-progress-bar .value=${value} label="Envoi"></ads-progress-bar>`);
		// then
		const progress = page.getByRole("progressbar", { name: "Envoi", exact: true });
		await expect.element(progress).toHaveAttribute("aria-valuenow", String(announced));
		await expect.poll(() => filledPart(bar), { timeout: 3000 }).toBe(announced);
	});

	it("est animée et n'annonce aucune valeur quand l'avancement est inconnu", async () => {
		// when
		const { indicator } = await renderBar(html`<ads-progress-bar indeterminate></ads-progress-bar>`);
		// then
		await expect.element(page.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
		expect(indicator.getAnimations()).toHaveLength(1);
	});

	it("reste visible et immobile quand l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		// when
		const bar = await renderBar(html`<ads-progress-bar indeterminate></ads-progress-bar>`);
		// then
		expect(bar.indicator.getAnimations()).toEqual([]);
		expect(filledPart(bar)).toBe(100);
	});

	it("ne coupe pas son texte au début de la progression", async () => {
		// when
		const { indicator } = await renderBar(html`<ads-progress-bar value="1">1 % envoyé</ads-progress-bar>`);
		// then
		expect(indicator.scrollWidth).toBeLessThanOrEqual(indicator.clientWidth);
	});

	it("ne coupe pas son texte agrandi à 200 %", async () => {
		// when
		const { indicator } = await renderBar(
			html`<div style="--wa-font-size-s: 2rem">
				<ads-progress-bar value="60">60 % envoyé</ads-progress-bar>
			</div>`,
		);
		// then
		const rounding = 1;
		expect(indicator.scrollHeight).toBeLessThanOrEqual(indicator.clientHeight + rounding);
	});

	it("reste visible sans mouvement en contraste forcé", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce", "forced-colors": "active" });
		// when
		const { indicator } = await renderBar(html`<ads-progress-bar indeterminate></ads-progress-bar>`);
		// then
		expect(getComputedStyle(indicator).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
		expect(getComputedStyle(indicator).backgroundImage).toBe("none");
	});

	it.each(modes)("garde son texte lisible dans chaque variante, même à zéro : %s", async (mode) => {
		// given
		setMode(mode);
		for (const variant of ["brand", "success", "warning", "danger"]) {
			for (const value of [0, 60]) {
				render(html``, document.body);
				// when
				const { indicator } = await renderBar(
					html`<ads-progress-bar variant=${variant} value=${value}>${value} %</ads-progress-bar>`,
				);
				// then
				expect(textContrast(indicator), `${variant} ${String(value)}`).toBeGreaterThanOrEqual(4.5);
			}
		}
	});

	it.each([
		{ lang: "fr", name: "Progression" },
		{ lang: "en", name: "Progress" },
	])("s'appelle « $name » par défaut", async ({ lang, name }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await renderBar(html`<ads-progress-bar value="40"></ads-progress-bar>`);
		// then
		await expect.element(page.getByRole("progressbar", { name, exact: true })).toBeInTheDocument();
	});
});
