import nativeStyles from "@awesome.me/webawesome/dist/styles/native.css?inline";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./footer.js";
import type { AdsFooter } from "./footer.js";

const brand = `<strong slot="brand">Atelier</strong>`;
const links = `<a href="#contact">Contact</a><a href="#aide">Aide</a>`;
const legal = `<a slot="legal" href="#mentions">Mentions légales</a>`;

async function addFooter(content = brand + links + legal, options: Partial<AdsFooter> = {}): Promise<AdsFooter> {
	const footer = Object.assign(document.createElement("ads-footer"), options);
	footer.innerHTML = content;
	document.body.append(footer);
	await footer.updateComplete;
	return footer;
}

const topOf = (element: Element | null) => element?.getBoundingClientRect().top ?? 0;

describe("ads-footer", () => {
	beforeEach(async () => {
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
	});

	it("est annoncé comme le pied de la page", async () => {
		// when
		await addFooter();
		// then
		await expect.element(page.getByRole("contentinfo")).toBeVisible();
	});

	it("montre le focus de chaque lien au clavier", async () => {
		// given
		const footer = await addFooter();
		// when
		for (const link of footer.querySelectorAll("a")) {
			await userEvent.tab();
			// then
			expect(document.activeElement).toBe(link);
			expect(getComputedStyle(link).outlineStyle).toBe("solid");
		}
	});

	it("aligne le logo et les liens, puis les empile à 320 px", async () => {
		// given
		const footer = await addFooter();
		const [name, contact, help] = footer.children;
		expect(topOf(contact ?? null)).toBe(topOf(help ?? null));
		// when
		await page.viewport(320, 600);
		// then
		const tops = [name, contact, help, footer.querySelector("[slot=legal]")].map((block) => topOf(block ?? null));
		expect(tops).toEqual([...tops].sort((first, second) => first - second));
		expect(new Set(tops).size).toBe(4);
		expect(document.documentElement.scrollWidth).toBe(320);
	});

	it.each([
		{ missing: "logo", content: links + legal },
		{ missing: "liens", content: `${brand}\n${legal}` },
		{ missing: "mentions", content: brand + links },
		{ missing: "liens, remplacés par un commentaire", content: `${brand}<!-- v-if -->${legal}` },
		{ missing: "liens, transmis vides", content: `${brand}<slot></slot>${legal}` },
	])("ne laisse aucun vide sans $missing", async ({ content }) => {
		// when
		const footer = await addFooter(content);
		// then
		const blocks = footer.shadowRoot?.querySelectorAll(".brand, .links, .legal") ?? [];
		const shown = Array.from(blocks).filter((block) => block.getClientRects().length > 0);
		expect(shown).toHaveLength(2);
		for (const block of shown) expect(block.getBoundingClientRect().width).toBeGreaterThan(0);
	});

	it("montre un bloc ajouté plus tard", async () => {
		// given
		const footer = await addFooter(links);
		// when
		footer.insertAdjacentHTML("beforeend", legal);
		// then
		await expect.element(page.getByRole("link", { name: "Mentions légales" })).toBeVisible();
	});

	it.each(modes.flatMap((mode) => (["soft", "solid"] as const).map((appearance) => ({ mode, appearance }))))(
		"reste lisible : $appearance, $mode",
		async ({ mode, appearance }) => {
			// given
			setMode(mode);
			// when
			const footer = await addFooter(`${brand}${links}<span slot="legal">© Atelier</span>`, { appearance });
			// then
			for (const element of footer.children) expect(textContrast(element)).toBeGreaterThanOrEqual(4.5);
		},
	);

	it.each(modes)(
		"garde ses liens et leur focus lisibles en solid avec les styles de page de Web Awesome, en %s",
		async (mode) => {
			// given
			setMode(mode);
			const pageStyles = document.head.appendChild(document.createElement("style"));
			pageStyles.textContent = nativeStyles;
			// when
			const footer = await addFooter(undefined, { appearance: "solid" });
			await userEvent.tab();
			// then
			const link = footer.querySelector("a");
			expect(link?.matches(":focus-visible")).toBe(true);
			expect(link && textContrast(link)).toBeGreaterThanOrEqual(4.5);
			expect(link && getComputedStyle(link).outlineColor).toBe(link && getComputedStyle(link).color);
			pageStyles.remove();
		},
	);
});
