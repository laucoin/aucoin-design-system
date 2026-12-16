import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./stat.js";
import type { AdsStat, AdsStatTrend } from "./stat.js";

const pageLanguage = document.documentElement.lang;

async function addStat(options: Partial<AdsStat> = {}, content = ""): Promise<AdsStat> {
	const stat = Object.assign(document.createElement("ads-stat"), { title: "Factures" }, options);
	stat.innerHTML = content;
	document.body.append(stat);
	await stat.updateComplete;
	return stat;
}

function part(stat: AdsStat, selector: string): HTMLElement {
	const element = stat.shadowRoot?.querySelector<HTMLElement>(selector);
	if (!element) throw new Error(`${selector} absent`);
	return element;
}

/** Textes qu'un lecteur d'écran lit, dans l'ordre : sans ceux qui lui sont cachés. */
function readText(element: Element): string {
	const copy = element.cloneNode(true) as Element;
	for (const hidden of copy.querySelectorAll('[aria-hidden="true"], [hidden]')) hidden.remove();
	return copy.textContent.replaceAll(/\s+/g, " ").trim();
}

const group = () => page.getByRole("group", { name: "Factures" });

describe("ads-stat", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});

	afterEach(async () => {
		document.body.replaceChildren();
		document.documentElement.lang = pageLanguage;
		setMode(undefined);
		await page.viewport(414, 896);
	});

	it("remplace le tiret par une valeur arrivée après l'affichage", async () => {
		// given
		const stat = await addStat();
		const text = new Text("");
		stat.append(text);
		await stat.updateComplete;
		// when
		text.data = "12";
		// then
		await expect.poll(() => readText(part(stat, ".value"))).toBe("");
		const range = document.createRange();
		range.selectNode(text);
		expect(range.getBoundingClientRect().width).toBeGreaterThan(0);
	});

	it("se lit par son titre, puis sa valeur et son unité", async () => {
		// when
		const stat = await addStat({ value: "12", unit: "h" });
		// then
		await expect.element(group()).toBeVisible();
		expect(readText(part(stat, ".stat"))).toBe("Factures 12 h");
	});

	it("accepte un titre et une valeur riches", async () => {
		// when
		const stat = await addStat({ title: "" }, '<h3 slot="title">Factures</h3><b>12</b>');
		// then
		await expect.element(group()).toBeVisible();
		expect(readText(part(stat, ".value"))).toBe("");
		expect(stat.querySelector("b")?.offsetHeight).toBeGreaterThan(0);
	});

	it.each([
		{ trend: "up", lang: "fr", text: "En hausse 8 %" },
		{ trend: "down", lang: "fr", text: "En baisse 8 %" },
		{ trend: "flat", lang: "fr", text: "Stable 8 %" },
		{ trend: "up", lang: "en", text: "Increasing 8 %" },
		{ trend: "down", lang: "en", text: "Decreasing 8 %" },
	] as const)("dit l'évolution par une flèche et un texte : $trend en $lang", async ({ trend, lang, text }) => {
		// given
		document.documentElement.lang = lang;
		// when
		const stat = await addStat({ value: "12", trend, delta: "8 %" });
		// then
		expect(readText(part(stat, ".trend"))).toBe(text);
		expect(part(stat, "ads-icon").offsetWidth).toBeGreaterThan(0);
	});

	it("écrit le sens de l'évolution quand elle n'est pas chiffrée", async () => {
		// when
		const stat = await addStat({ value: "12", trend: "up" });
		// then
		expect(part(stat, ".trend span").offsetWidth).toBeGreaterThan(10);
	});

	it("n'affiche aucune flèche pour un sens inconnu", async () => {
		// when
		const stat = await addStat({ value: "12", trend: "sideways" as AdsStatTrend });
		// then
		expect(stat.shadowRoot?.querySelector("ads-icon")).toBeNull();
	});

	it("prend la couleur de la variante, pas celle de la flèche", async () => {
		// given
		const rise = await addStat({ value: "12", trend: "up" });
		const fall = await addStat({ value: "12", trend: "down" });
		// when
		const badRise = await addStat({ value: "12", trend: "up", variant: "danger" });
		// then
		const colourOf = (stat: AdsStat) => getComputedStyle(part(stat, ".trend")).color;
		expect(colourOf(badRise)).toBe(colourOf(fall));
		expect(colourOf(badRise)).not.toBe(colourOf(rise));
	});

	it("garde la même hauteur quand la valeur arrive", async () => {
		// given
		const stat = await addStat({ loading: true, trend: "up", delta: "8 %", hint: "depuis mars" });
		const height = stat.getBoundingClientRect().height;
		expect(part(stat, ".stat").getAttribute("aria-busy")).toBe("true");
		expect(readText(part(stat, ".value"))).toBe("Chargement");
		// when
		Object.assign(stat, { loading: false, value: "12" });
		await stat.updateComplete;
		// then
		expect(stat.getBoundingClientRect().height).toBeCloseTo(height, 1);
		expect(readText(part(stat, ".value"))).toBe("12");
	});

	it.each([
		{ lang: "fr", text: "Non disponible" },
		{ lang: "en", text: "Not available" },
	])("remplace une valeur absente par un tiret, lu « $text »", async ({ lang, text }) => {
		// given
		document.documentElement.lang = lang;
		// when
		const stat = await addStat();
		// then
		expect(readText(part(stat, ".value"))).toBe(text);
		expect(part(stat, ".value [aria-hidden]").textContent).toBe("—");
	});

	it("affiche un zéro comme une valeur", async () => {
		// when
		const stat = await addStat({ value: 0 });
		// then
		expect(readText(part(stat, ".value"))).toBe("0");
	});

	it("tient à 320 px avec un long montant", async () => {
		// given
		await page.viewport(320, 640);
		// when
		await addStat({ value: "1 234 567 890 123 456,00 €", trend: "up", delta: "8 %", hint: "depuis le mois dernier" });
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it.each(
		modes.flatMap((mode) =>
			(["neutral", "brand", "success", "warning", "danger"] as const).map((variant) => ({ mode, variant })),
		),
	)("reste lisible en $mode : $variant", async ({ mode, variant }) => {
		// given
		setMode(mode);
		// when
		const stat = await addStat({ value: "12", unit: "h", trend: "up", delta: "8 %", hint: "depuis mars", variant });
		// then
		for (const selector of ["#title", ".value", ".unit", ".trend", ".hint"]) {
			expect(textContrast(part(stat, selector)), selector).toBeGreaterThanOrEqual(4.5);
		}
	});
});
