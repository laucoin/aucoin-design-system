import { html, render } from "lit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "../accordion-item/accordion-item.js";
import type { AdsAccordionItem } from "../accordion-item/accordion-item.js";
import "./accordion.js";
import type { AdsAccordion } from "./accordion.js";

async function renderAccordion(
	options: Partial<AdsAccordion> = {},
	opened: number[] = [],
): Promise<AdsAccordionItem[]> {
	render(
		html`<ads-accordion>
			${["Prix", "Garantie", "Délai"].map(
				(title, index) =>
					html`<ads-accordion-item title=${title} ?expanded=${opened.includes(index)}>
						<a href="#${title}">Détail ${title}</a>
					</ads-accordion-item>`,
			)}
		</ads-accordion>`,
		document.body,
	);
	const accordion = document.querySelector("ads-accordion");
	if (!accordion) throw new Error("ads-accordion absent de la page de test");
	Object.assign(accordion, options);
	await accordion.updateComplete;
	const items = [...accordion.querySelectorAll("ads-accordion-item")];
	await Promise.all(items.map((item) => item.updateComplete));
	return items;
}

const title = (name: string) => page.getByRole("button", { name });
const openTitles = (items: AdsAccordionItem[]) => items.filter((item) => item.expanded).map((item) => item.title);

function record(item: AdsAccordionItem | undefined, ...names: string[]): string[] {
	const events: string[] = [];
	for (const name of names) item?.addEventListener(name, () => events.push(name));
	return events;
}

describe("ads-accordion", () => {
	beforeEach(async () => {
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
	});

	afterEach(async () => {
		render(html``, document.body);
		setMode(undefined);
		vi.restoreAllMocks();
		await emulateMedia({});
		await page.viewport(414, 896);
	});

	it.each([
		{ way: "un clic", act: () => title("Prix").click() },
		{ way: "Entrée", act: () => userEvent.keyboard("{Tab}{Enter}") },
		{ way: "Espace", act: () => userEvent.keyboard("{Tab} ") },
	])("ouvre une section avec $way", async ({ act }) => {
		// given
		const [first] = await renderAccordion();
		const events = record(first, "ads-expand", "ads-after-expand");
		// when
		await act();
		// then
		await expect.element(title("Prix")).toHaveAttribute("aria-expanded", "true");
		await expect.element(page.getByRole("link", { name: "Détail Prix" })).toBeVisible();
		await expect.element(page.getByRole("region", { name: "Prix" })).toBeVisible();
		await expect.poll(() => events).toEqual(["ads-expand", "ads-after-expand"]);
	});

	it("referme une section et le signale", async () => {
		// given
		const [first] = await renderAccordion({}, [0]);
		const events = record(first, "ads-collapse", "ads-after-collapse");
		// when
		await title("Prix").click();
		// then
		await expect.poll(() => events).toEqual(["ads-collapse", "ads-after-collapse"]);
		expect(first?.expanded).toBe(false);
	});

	it("saute le contenu d'une section fermée au clavier", async () => {
		// given
		await renderAccordion({}, [1]);
		// when
		const stops: string[] = [];
		for (let step = 0; step < 4; step++) {
			await userEvent.tab();
			const { activeElement } = document;
			stops.push(activeElement?.localName === "a" ? "lien" : ((activeElement as AdsAccordionItem | null)?.title ?? ""));
		}
		// then
		expect(stops).toEqual(["Prix", "Garantie", "lien", "Délai"]);
	});

	it("s'ouvre quand le navigateur trouve un texte dans une section fermée", async () => {
		// given
		const [, second] = await renderAccordion();
		const panel = second?.shadowRoot?.querySelector(".panel");
		expect(panel?.getAttribute("hidden")).toBe("until-found");
		// when
		panel?.dispatchEvent(new Event("beforematch", { bubbles: true }));
		// then
		await expect.element(page.getByRole("link", { name: "Détail Garantie" })).toBeVisible();
		expect(second?.expanded).toBe(true);
	});

	it("garde plusieurs sections ouvertes en multiple", async () => {
		// given
		const items = await renderAccordion({ mode: "multiple" });
		// when
		await title("Prix").click();
		await title("Délai").click();
		// then
		expect(openTitles(items)).toEqual(["Prix", "Délai"]);
	});

	it("n'en garde qu'une en single-collapsible, et peut tout fermer", async () => {
		// given
		const items = await renderAccordion({ mode: "single-collapsible" }, [0]);
		// when
		await title("Délai").click();
		// then
		await expect.poll(() => openTitles(items)).toEqual(["Délai"]);
		// when
		await title("Délai").click();
		// then
		await expect.poll(() => openTitles(items)).toEqual([]);
	});

	it("en garde toujours une en single, et l'annonce", async () => {
		// given
		const items = await renderAccordion({ mode: "single" }, [0]);
		const events = record(items[0], "ads-collapse");
		// when
		items[0]?.focus();
		await userEvent.keyboard("{Enter}");
		// then
		expect(openTitles(items)).toEqual(["Prix"]);
		expect(events).toEqual([]);
		await expect.element(title("Prix")).toHaveAttribute("aria-disabled", "true");
		// when
		await title("Garantie").click();
		// then
		await expect.poll(() => openTitles(items)).toEqual(["Garantie"]);
	});

	it("ferme les autres quand l'application ouvre une section", async () => {
		// given
		const items = await renderAccordion({ mode: "single" }, [0, 1]);
		await expect.poll(() => openTitles(items)).toEqual(["Prix"]);
		// when
		if (items[2]) items[2].expanded = true;
		// then
		await expect.poll(() => openTitles(items)).toEqual(["Délai"]);
	});

	it("laisse les autres sections ouvertes quand l'application refuse une ouverture", async () => {
		// given
		const items = await renderAccordion({ mode: "single" }, [0]);
		items[1]?.addEventListener("ads-expand", (event) => {
			event.preventDefault();
		});
		// when
		await title("Garantie").click();
		// then
		expect(openTitles(items)).toEqual(["Prix"]);
	});

	it.each([
		{ headingLevel: 2, expected: 2 },
		{ headingLevel: 6, expected: 6 },
		{ headingLevel: 7, expected: 3 },
		{ headingLevel: 0, expected: 3 },
	])("donne le niveau $expected aux titres avec heading-level=$headingLevel", async ({ headingLevel, expected }) => {
		// when
		await renderAccordion({ headingLevel });
		// then
		await expect.poll(() => page.getByRole("heading", { level: expected }).elements()).toHaveLength(3);
	});

	it("passe d'un titre à l'autre aux flèches, sans les sections désactivées", async () => {
		// given
		const items = await renderAccordion();
		if (items[1]) items[1].disabled = true;
		items[0]?.focus();
		// when
		const stops: (string | undefined)[] = [];
		for (const key of ["{ArrowDown}", "{ArrowDown}", "{ArrowUp}", "{Home}", "{End}"]) {
			await userEvent.keyboard(key);
			stops.push((document.activeElement as AdsAccordionItem).title);
		}
		// then
		expect(stops).toEqual(["Délai", "Prix", "Délai", "Prix", "Délai"]);
	});

	it("n'ouvre pas une section désactivée, annoncée indisponible", async () => {
		// given
		const items = await renderAccordion();
		if (items[1]) items[1].disabled = true;
		// when
		await title("Garantie").click({ force: true });
		// then
		await expect.element(title("Garantie")).toBeDisabled();
		expect(openTitles(items)).toEqual([]);
	});

	it.each([
		{ motion: "avec mouvement", preferences: {}, moves: true },
		{ motion: "sans mouvement", preferences: { "prefers-reduced-motion": "reduce" } as const, moves: false },
	])("s'ouvre $motion selon le réglage du système", async ({ preferences, moves }) => {
		// given
		await emulateMedia(preferences);
		const [first] = await renderAccordion();
		const animate = vi.spyOn(Element.prototype, "animate");
		// when
		if (first) first.expanded = true;
		await first?.updateComplete;
		// then
		const { duration } = animate.mock.calls[0]?.[1] as KeyframeAnimationOptions;
		expect(Number(duration) > 0).toBe(moves);
	});

	it("reste fermée quand elle se referme pendant son ouverture", async () => {
		// given
		await emulateMedia({});
		const [first] = await renderAccordion();
		const events = record(first, "ads-after-expand", "ads-after-collapse");
		// when
		for (const expanded of [true, false]) {
			if (first) first.expanded = expanded;
			await first?.updateComplete;
		}
		// then
		await expect.poll(() => events).toEqual(["ads-after-collapse"]);
		expect(first?.shadowRoot?.querySelector(".panel")?.getAttribute("hidden")).toBe("until-found");
	});

	it("garde le focus quand une section se ferme autour de lui", async () => {
		// given
		const [first] = await renderAccordion({}, [0]);
		page.getByRole("link", { name: "Détail Prix" }).element().focus();
		// when
		if (first) first.expanded = false;
		await first?.updateComplete;
		// then
		expect(document.activeElement).toBe(first);
	});

	it("ferme aussi une section retirée de la page", async () => {
		// given
		const [first] = await renderAccordion({}, [0]);
		const accordion = first?.parentElement;
		// when
		first?.remove();
		if (first) first.expanded = false;
		await first?.updateComplete;
		if (first) accordion?.prepend(first);
		await first?.updateComplete;
		// then
		expect(first?.shadowRoot?.querySelector(".panel")?.getAttribute("hidden")).toBe("until-found");
	});

	it("tient à 320 px avec un long titre", async () => {
		// given
		await page.viewport(320, 640);
		// when
		const [first] = await renderAccordion();
		if (first) first.title = "anticonstitutionnellement".repeat(3);
		await first?.updateComplete;
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it.each(modes.flatMap((mode) => (["outlined", "soft", "text"] as const).map((appearance) => ({ mode, appearance }))))(
		"reste lisible en $mode : $appearance",
		async ({ mode, appearance }) => {
			// given
			setMode(mode);
			// when
			const items = await renderAccordion({ appearance }, [0]);
			// then
			for (const item of items) {
				const button = item.shadowRoot?.querySelector("button");
				expect(button && textContrast(button)).toBeGreaterThanOrEqual(4.5);
			}
		},
	);
});
