import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./split-panel.js";
import type { AdsSplitPanel } from "./split-panel.js";

const size = 400;

const nextFrames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

async function addSplitPanel(options: Partial<AdsSplitPanel> = {}, style = ""): Promise<AdsSplitPanel> {
	const panel = Object.assign(document.createElement("ads-split-panel"), options);
	panel.style.cssText = `inline-size: ${String(size)}px; block-size: ${String(size)}px; ${style}`;
	panel.innerHTML = `<p slot="start">Liste</p><p slot="end">Devis</p>`;
	document.body.append(panel);
	await panel.updateComplete;
	await nextFrames();
	return panel;
}

function listenTo(panel: AdsSplitPanel): number[] {
	const positions: number[] = [];
	panel.addEventListener("ads-reposition", (event) => {
		positions.push(Math.round((event as CustomEvent<{ position: number }>).detail.position));
	});
	return positions;
}

const divider = () => page.getByRole("separator");
const sizeOf = (panel: AdsSplitPanel, side: "start" | "end", dimension: "width" | "height" = "width") =>
	panel.shadowRoot?.querySelector(`.${side}`)?.getBoundingClientRect()[dimension] ?? 0;

async function drag(panel: AdsSplitPanel, position: number): Promise<void> {
	const { left, top } = panel.getBoundingClientRect();
	const move = (target: Element, type: string, offset: number) =>
		target.dispatchEvent(
			new PointerEvent(type, {
				clientX: left + offset,
				clientY: top + offset,
				bubbles: true,
				composed: true,
				cancelable: true,
				pointerId: 1,
				buttons: 1,
			}),
		);
	move(divider().element(), "pointerdown", size / 2);
	move(document.documentElement, "pointermove", position);
	await panel.updateComplete;
	move(document.documentElement, "pointerup", position);
	await nextFrames();
}

describe("ads-split-panel", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});
	afterEach(() => {
		document.body.replaceChildren();
		document.documentElement.removeAttribute("dir");
		setMode(undefined);
	});

	it.each([
		{ orientation: "horizontal", dimension: "width" },
		{ orientation: "vertical", dimension: "height" },
	] as const)("suit le séparateur glissé, en $orientation", async ({ orientation, dimension }) => {
		// given
		const panel = await addSplitPanel({ orientation });
		const positions = listenTo(panel);
		// when
		await drag(panel, size * 0.75);
		// then
		expect(positions).toEqual([75]);
		expect(sizeOf(panel, "start", dimension)).toBeGreaterThan(sizeOf(panel, "end", dimension) * 2);
	});

	it.each([
		{ orientation: "horizontal", keys: "{ArrowRight}", position: 51 },
		{ orientation: "horizontal", keys: "{ArrowLeft}", position: 49 },
		{ orientation: "horizontal", keys: "{Shift>}{ArrowRight}{/Shift}", position: 60 },
		{ orientation: "vertical", keys: "{ArrowDown}", position: 51 },
		{ orientation: "vertical", keys: "{ArrowUp}", position: 49 },
		{ orientation: "horizontal", keys: "{Home}", position: 3 },
		{ orientation: "horizontal", keys: "{End}", position: 97 },
	] as const)("va à $position avec $keys, en $orientation", async ({ orientation, keys, position }) => {
		// given
		const panel = await addSplitPanel({ orientation });
		const positions = listenTo(panel);
		await userEvent.tab();
		// when
		await userEvent.keyboard(keys);
		// then
		await expect.poll(() => positions).toEqual([position]);
		await expect.element(divider()).toHaveAttribute("aria-valuenow", String(position));
	});

	it.each([
		{ keys: "{Home}", position: 3 },
		{ keys: "{End}", position: 97 },
		{ keys: "{ArrowLeft}", position: 51 },
	])("règle la taille du second panneau avec primary=end : $keys", async ({ keys, position }) => {
		// given
		const panel = await addSplitPanel({ primary: "end" });
		const positions = listenTo(panel);
		await userEvent.tab();
		// when
		await userEvent.keyboard(keys);
		// then
		await expect.poll(() => positions).toEqual([position]);
	});

	it("avance d'un pas juste avec une bordure et une marge intérieure", async () => {
		// given
		const panel = await addSplitPanel({ position: 25 }, "padding: 24px; border: 8px solid; box-sizing: border-box");
		await userEvent.tab();
		// when
		await userEvent.keyboard("{ArrowRight}{ArrowRight}{ArrowRight}");
		// then
		await expect.poll(() => panel.position).toBeCloseTo(28, 0);
	});

	it("donne sa part au premier panneau de droite à gauche", async () => {
		// given
		document.documentElement.dir = "rtl";
		const panel = await addSplitPanel({ position: 25 });
		expect(sizeOf(panel, "start")).toBeLessThan(sizeOf(panel, "end"));
		await userEvent.tab();
		// when
		await userEvent.keyboard("{ArrowLeft}");
		// then
		await expect.poll(() => panel.position).toBeCloseTo(26, 0);
	});

	it.each([
		{
			end: "un appui interrompu",
			stop: () => document.dispatchEvent(new PointerEvent("pointercancel", { pointerId: 1 })),
		},
		{ end: "disabled", stop: (panel: AdsSplitPanel) => Object.assign(panel, { disabled: true }) },
	])("ne suit plus le pointeur après $end", async ({ stop }) => {
		// given
		const panel = await addSplitPanel();
		const positions = listenTo(panel);
		divider()
			.element()
			.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true, pointerId: 1, buttons: 1 }));
		// when
		stop(panel);
		document.dispatchEvent(new PointerEvent("pointermove", { clientX: 100, pointerId: 1, buttons: 1 }));
		await nextFrames();
		// then
		expect(panel.position).toBe(50);
		expect(positions).toEqual([]);
	});

	it("prend la place donnée pendant qu'il est caché", async () => {
		// given
		const panel = await addSplitPanel({ primary: "start" });
		panel.hidden = true;
		panel.position = 25;
		await nextFrames();
		// when
		panel.style.inlineSize = `${String(size * 2)}px`;
		panel.hidden = false;
		// then
		await expect.element(divider()).toHaveAttribute("aria-valuenow", "25");
	});

	it("fixe la taille du moment quand primary est donné après un redimensionnement", async () => {
		// given
		const panel = await addSplitPanel();
		panel.style.inlineSize = `${String(size * 2)}px`;
		await nextFrames();
		panel.primary = "start";
		await nextFrames();
		const sizeBefore = sizeOf(panel, "start");
		// when
		panel.style.inlineSize = `${String(size * 2 + 20)}px`;
		await nextFrames();
		// then
		expect(sizeOf(panel, "start")).toBeCloseTo(sizeBefore, 0);
	});

	it("bouge sans événement quand l'application change sa position", async () => {
		// given
		const panel = await addSplitPanel();
		const positions = listenTo(panel);
		// when
		panel.position = 75;
		// then
		await expect.element(divider()).toHaveAttribute("aria-valuenow", "75");
		expect(positions).toEqual([]);
	});

	it("annonce son nom, son sens et sa position", async () => {
		// when
		await addSplitPanel({ position: 25 });
		// then
		const separator = page.getByRole("separator", { name: "Redimensionner" });
		await expect.element(separator).toHaveAttribute("aria-orientation", "vertical");
		expect(separator.element().getAttribute("aria-valuetext")?.replace(/\s/g, " ")).toBe("25 %");
	});

	it("garde la taille minimale, et repart aussitôt de cette borne", async () => {
		// given
		const panel = await addSplitPanel({}, "--ads-split-panel-min: 100px");
		const positions = listenTo(panel);
		// when
		await drag(panel, 0);
		// then
		expect(sizeOf(panel, "start")).toBe(100);
		expect(positions).toEqual([28]);
		// when
		await userEvent.keyboard("{ArrowLeft}{ArrowRight}");
		// then
		await expect.poll(() => positions).toEqual([28, 29]);
	});

	it.each(["start", "end"] as const)("garde la taille du panneau %s quand la fenêtre change", async (primary) => {
		// given
		const panel = await addSplitPanel({ primary });
		const before = sizeOf(panel, primary);
		// when
		panel.style.inlineSize = `${String(size * 1.5)}px`;
		// then
		await expect.poll(() => sizeOf(panel, primary === "start" ? "end" : "start")).toBeCloseTo(before + size / 2, 0);
		expect(sizeOf(panel, primary)).toBeCloseTo(before, 0);
	});

	it("garde sa place quand il est affiché après coup", async () => {
		// given
		const panel = await addSplitPanel({ primary: "start", position: 25 }, "display: none");
		// when
		panel.style.removeProperty("display");
		// then
		await expect.element(divider()).toHaveAttribute("aria-valuenow", "25");
		expect(panel.position).toBeCloseTo(25, 0);
	});

	it("accroche le séparateur aux places données", async () => {
		// given
		const panel = await addSplitPanel({ snap: "25%" });
		// when
		await drag(panel, size / 4 + 8);
		// then
		expect(panel.position).toBe(25);
	});

	it("ne bouge pas et ne prend pas le focus désactivé", async () => {
		// given
		const panel = await addSplitPanel({ disabled: true });
		const positions = listenTo(panel);
		// when
		await drag(panel, size * 0.75);
		await userEvent.tab();
		// then
		expect(panel.position).toBe(50);
		expect(positions).toEqual([]);
		expect(panel.shadowRoot?.activeElement).toBeNull();
	});

	it("passe en vertical, avec la même part", async () => {
		// given
		const panel = await addSplitPanel({ position: 25 });
		// when
		panel.orientation = "vertical";
		// then
		await expect.poll(() => sizeOf(panel, "start", "width")).toBe(size);
		expect(sizeOf(panel, "start", "height")).toBeCloseTo(size / 4 - 12, 0);
		await expect.element(divider()).toHaveAttribute("aria-orientation", "horizontal");
	});

	it("offre une zone d'au moins 24 pixels", async () => {
		// when
		await addSplitPanel();
		// then
		expect(divider().element().getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
	});

	it.each([
		{ disabled: false, hasGrip: true },
		{ disabled: true, hasGrip: false },
	])("montre une poignée sauf désactivé : $hasGrip", async ({ disabled, hasGrip }) => {
		// when
		const panel = await addSplitPanel({ disabled });
		// then
		const grip = panel.shadowRoot?.querySelector(".grip");
		expect((grip?.getBoundingClientRect().height ?? 0) > 0).toBe(hasGrip);
	});

	it.each([
		{ lang: "fr", name: "Redimensionner" },
		{ lang: "en", name: "Resize" },
	])("nomme le séparateur en $lang avec la page", async ({ lang, name }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await addSplitPanel();
		// then
		await expect.element(page.getByRole("separator", { name })).toHaveAttribute("lang", lang);
	});

	it.each(modes)("reste lisible en %s", async (mode) => {
		// given
		setMode(mode);
		// when
		await addSplitPanel();
		// then
		expect(textContrast(divider().element())).toBeGreaterThanOrEqual(4.5);
	});
});
