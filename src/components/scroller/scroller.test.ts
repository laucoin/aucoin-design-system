import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "./scroller.js";
import type { AdsScroller } from "./scroller.js";

const size = 200;

async function addScroller(contentSize: number, options: Partial<AdsScroller> = {}): Promise<AdsScroller> {
	const scroller = Object.assign(document.createElement("ads-scroller"), { label: "Dépenses" }, options);
	scroller.style.cssText = `inline-size: ${String(size)}px; block-size: ${String(size)}px`;
	const side = scroller.orientation === "vertical" ? "block-size" : "inline-size";
	scroller.innerHTML = `<div style="${side}: ${String(contentSize)}px">Contenu<b><span hidden style="white-space: nowrap">${"Devis ".repeat(50)}</span></b></div>`;
	document.body.append(scroller);
	await scroller.updateComplete;
	await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
	return scroller;
}

const contentOf = (scroller: AdsScroller) => scroller.shadowRoot?.querySelector<HTMLElement>("#content");

function shadowsOf(scroller: AdsScroller): string[] {
	return ["start", "end"].filter((side) => {
		const shadow = scroller.shadowRoot?.querySelector(`#${side}-shadow`);
		return shadow && getComputedStyle(shadow).opacity === "1";
	});
}

describe("ads-scroller", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
	});
	afterEach(async () => {
		document.documentElement.removeAttribute("dir");
		document.body.replaceChildren();
		await emulateMedia({});
	});

	it.each(["horizontal", "vertical"] as const)(
		"montre de quel côté le contenu continue, en %s",
		async (orientation) => {
			// given
			const scroller = await addScroller(size * 4, { orientation });
			const scrollTo = (position: number) => contentOf(scroller)?.scrollTo({ left: position, top: position });
			await expect.poll(() => shadowsOf(scroller)).toEqual(["end"]);
			// when
			scrollTo(size);
			// then
			await expect.poll(() => shadowsOf(scroller)).toEqual(["start", "end"]);
			// when
			scrollTo(size * 5);
			// then
			await expect.poll(() => shadowsOf(scroller)).toEqual(["start"]);
		},
	);

	it("prend le focus, annonce son nom et défile aux flèches", async () => {
		// given
		const scroller = await addScroller(size * 4);
		// when
		await userEvent.tab();
		await userEvent.keyboard("{ArrowRight}");
		// then
		const region = page.getByRole("region", { name: "Dépenses" });
		expect(region.element().matches(":focus")).toBe(true);
		await expect.poll(() => contentOf(scroller)?.scrollLeft).toBeGreaterThan(0);
		expect(getComputedStyle(scroller).outlineStyle).toBe("solid");
	});

	it("n'est ni dans le parcours du clavier ni ombrée quand tout tient", async () => {
		// given
		const scroller = await addScroller(size / 2);
		// when
		await userEvent.tab();
		// then
		expect(scroller.shadowRoot?.activeElement).toBeNull();
		expect(page.getByRole("region").elements()).toHaveLength(0);
		expect(shadowsOf(scroller)).toEqual([]);
	});

	it.each([
		{
			change: "un élément ajouté",
			apply: (scroller: AdsScroller) => {
				const wide = document.createElement("div");
				wide.style.inlineSize = `${String(size * 2)}px`;
				scroller.append(wide);
			},
		},
		{
			change: "un élément élargi",
			apply: ({ firstElementChild }: AdsScroller) => {
				(firstElementChild as HTMLElement).style.inlineSize = `${String(size * 2)}px`;
			},
		},
		{
			change: "un texte allongé sur place",
			apply: ({ firstElementChild }: AdsScroller) => {
				const text = firstElementChild?.firstChild as Text;
				text.data = "A".repeat(100);
			},
		},
		{
			change: "un élément révélé en profondeur",
			apply: ({ firstElementChild }: AdsScroller) => {
				firstElementChild?.querySelector("span")?.removeAttribute("hidden");
			},
		},
	])("montre la suite après $change", async ({ apply }) => {
		// given
		const scroller = await addScroller(size / 2);
		// when
		apply(scroller);
		// then
		await expect.poll(() => shadowsOf(scroller)).toEqual(["end"]);
		await expect.element(page.getByRole("region")).toBeVisible();
	});

	it("va au bout avec Fin, de droite à gauche", async () => {
		// given
		document.documentElement.dir = "rtl";
		const scroller = await addScroller(size * 4);
		await userEvent.tab();
		// when
		await userEvent.keyboard("{End}");
		// then
		await expect.poll(() => shadowsOf(scroller)).toEqual(["start"]);
	});

	it("suit un changement d'orientation", async () => {
		// given
		const scroller = await addScroller(size * 4);
		// when
		scroller.orientation = "vertical";
		// then
		await expect.poll(() => shadowsOf(scroller)).toEqual([]);
		expect(page.getByRole("region").elements()).toHaveLength(0);
	});

	it("observe encore son contenu après un déplacement dans la page", async () => {
		// given
		const scroller = await addScroller(size / 2);
		const section = document.createElement("section");
		document.body.append(section);
		section.append(scroller);
		// when
		(scroller.firstElementChild as HTMLElement).style.inlineSize = `${String(size * 2)}px`;
		// then
		await expect.poll(() => shadowsOf(scroller)).toEqual(["end"]);
	});

	it.each([
		{ lang: "fr", name: "Zone défilante", nameLang: "fr" },
		{ lang: "en", name: "Scrollable area", nameLang: "en" },
		{ lang: "de", name: "Zone défilante", nameLang: "fr" },
	])("a un nom de secours dans une page en $lang", async ({ lang, name, nameLang }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await addScroller(size * 2, { label: "" });
		// then
		await expect.element(page.getByRole("region", { name })).toHaveAttribute("lang", nameLang);
	});
});
