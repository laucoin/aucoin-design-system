import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./comparison.js";
import type { AdsComparison } from "./comparison.js";

const width = 320;
const height = 160;

function picture(ratio: number, alt: string, slot: string): string {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${String(ratio * 100)}" height="100"><rect width="100%" height="100%" fill="gray"/></svg>`;
	return `<img slot="${slot}" alt="${alt}" src="data:image/svg+xml,${encodeURIComponent(svg)}">`;
}

async function addComparison(options: Partial<AdsComparison> = {}, afterRatio = 2): Promise<AdsComparison> {
	const comparison = Object.assign(document.createElement("ads-comparison"), options);
	comparison.style.inlineSize = `${String(width)}px`;
	comparison.innerHTML = picture(2, "Avant", "before") + picture(afterRatio, "Après", "after");
	document.body.append(comparison);
	await comparison.updateComplete;
	await Promise.all(Array.from(comparison.querySelectorAll("img"), (image) => image.decode()));
	return comparison;
}

function countChanges(comparison: AdsComparison): () => number {
	let count = 0;
	comparison.addEventListener("change", () => count++);
	return () => count;
}

const handle = () => page.getByRole("slider");
const press = (target: Element, type: string, clientX: number, options: PointerEventInit = {}) =>
	target.dispatchEvent(
		new PointerEvent(type, {
			clientX,
			clientY: 20,
			bubbles: true,
			composed: true,
			pointerId: 1,
			buttons: 1,
			...options,
		}),
	);
const clipOf = (comparison: AdsComparison) => {
	const before = comparison.shadowRoot?.querySelector(".before");
	return before && getComputedStyle(before).clipPath;
};

describe("ads-comparison", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});
	afterEach(() => {
		document.body.replaceChildren();
		document.documentElement.removeAttribute("dir");
		setMode(undefined);
	});

	it("découvre l'image « avant » quand la poignée va vers la droite", async () => {
		// given
		const comparison = await addComparison();
		const changes = countChanges(comparison);
		const { left } = comparison.getBoundingClientRect();
		// when
		press(handle().element(), "pointerdown", left + width / 2);
		press(document.documentElement, "pointermove", left + width * 0.75);
		await comparison.updateComplete;
		press(document.documentElement, "pointerup", left + width * 0.75);
		// then
		expect(comparison.position).toBe(75);
		await expect.poll(() => clipOf(comparison)).toBe("inset(0px 25% 0px 0px)");
		expect(changes()).toBe(1);
	});

	it.each([0, 50, 100])("ne bouge pas quand on appuie sur la poignée sans glisser, à %i", async (position) => {
		// given
		const comparison = await addComparison({ position });
		const changes = countChanges(comparison);
		// when
		await userEvent.click(handle(), { position: { x: 14, y: 22 } });
		await comparison.updateComplete;
		// then
		expect(comparison.position).toBe(position);
		expect(changes()).toBe(0);
	});

	it.each([
		{
			end: "un appui interrompu",
			stop: () => {
				press(document.documentElement, "pointercancel", 0);
			},
		},
		{
			end: "un relâchement hors de la fenêtre",
			stop: () => {
				press(document.documentElement, "pointermove", 0, { buttons: 0 });
			},
		},
		{
			end: "un retrait de la page",
			stop: (comparison: AdsComparison) => {
				comparison.remove();
			},
		},
	])("ne suit plus le pointeur après $end", async ({ stop }) => {
		// given
		const comparison = await addComparison();
		press(handle().element(), "pointerdown", width / 2);
		// when
		stop(comparison);
		press(document.documentElement, "pointermove", width);
		// then
		expect(comparison.position).toBe(50);
		expect(comparison.matches(":state(dragging)")).toBe(false);
	});

	it("suit le premier doigt, même quand un second se pose puis se lève", async () => {
		// given
		const comparison = await addComparison();
		press(handle().element(), "pointerdown", width / 2);
		press(document.documentElement, "pointermove", width * 0.6);
		// when
		press(handle().element(), "pointerdown", width * 0.6, { pointerId: 2 });
		press(document.documentElement, "pointerup", width * 0.6, { pointerId: 2 });
		press(document.documentElement, "pointermove", width * 0.7);
		// then
		expect(comparison.position).toBeCloseTo(70, 0);
	});

	it("suit le pointeur quand la page est réduite par transform", async () => {
		// given
		const comparison = await addComparison();
		comparison.style.transform = "scale(0.5)";
		press(handle().element(), "pointerdown", 0);
		// when
		press(document.documentElement, "pointermove", width / 8);
		// then
		expect(comparison.position).toBeCloseTo(75, 0);
	});

	it("ne suit pas le bouton droit", async () => {
		// given
		const comparison = await addComparison();
		// when
		press(handle().element(), "pointerdown", width / 2, { button: 2, buttons: 2 });
		press(document.documentElement, "pointermove", width, { buttons: 2 });
		// then
		expect(comparison.position).toBe(50);
	});

	it("laisse à un lien placé dans une image son activation au clavier", async () => {
		// given
		const comparison = await addComparison();
		const link = document.createElement("a");
		link.href = "#plan";
		link.slot = "before";
		link.textContent = "Voir le plan";
		comparison.append(link);
		// when
		link.click();
		// then
		expect(comparison.position).toBe(50);
	});

	it.each([
		{ keys: "{ArrowRight}", position: 51 },
		{ keys: "{ArrowLeft}", position: 49 },
		{ keys: "{ArrowUp}", position: 51 },
		{ keys: "{ArrowDown}", position: 49 },
		{ keys: "{Shift>}{ArrowRight}{/Shift}", position: 60 },
		{ keys: "{Home}", position: 0 },
		{ keys: "{End}", position: 100 },
	])("place la limite à $position avec $keys", async ({ keys, position }) => {
		// given
		const comparison = await addComparison();
		const changes = countChanges(comparison);
		await userEvent.tab();
		// when
		await userEvent.keyboard(keys);
		await comparison.updateComplete;
		// then
		expect(comparison.position).toBe(position);
		expect(changes()).toBe(1);
	});

	it("ne dépasse pas le bord et ne signale rien de plus", async () => {
		// given
		const comparison = await addComparison({ position: 100 });
		const changes = countChanges(comparison);
		await userEvent.tab();
		// when
		await userEvent.keyboard("{ArrowRight}");
		await comparison.updateComplete;
		// then
		expect(comparison.position).toBe(100);
		expect(changes()).toBe(0);
	});

	it("suit le sens de lecture de droite à gauche", async () => {
		// given
		document.documentElement.dir = "rtl";
		const comparison = await addComparison();
		await userEvent.tab();
		// when
		await userEvent.keyboard("{Shift>}{ArrowLeft}{/Shift}");
		// then
		expect(comparison.position).toBe(60);
		await expect.poll(() => clipOf(comparison)).toBe("inset(0px 0px 0px 40%)");
	});

	it("ne signale pas un déplacement fait par l'application", async () => {
		// given
		const comparison = await addComparison();
		const changes = countChanges(comparison);
		// when
		comparison.position = 20;
		await comparison.updateComplete;
		// then
		expect(changes()).toBe(0);
	});

	it("annonce son nom et la part visible", async () => {
		// when
		await addComparison({ position: 40 });
		// then
		await expect.element(page.getByRole("slider", { name: "Comparer avant et après" })).toBeVisible();
		expect(handle().element().getAttribute("aria-valuetext")?.replace(/\s/g, " ")).toBe("40 %");
	});

	it.each([0, 100])("garde les deux images lisibles par un lecteur d'écran à %i", async (position) => {
		// when
		await addComparison({ position });
		// then
		await expect.element(page.getByRole("img", { name: "Avant" })).toBeInTheDocument();
		await expect.element(page.getByRole("img", { name: "Après" })).toBeInTheDocument();
	});

	it("superpose sans les déformer des images de proportions différentes", async () => {
		// when
		const comparison = await addComparison({}, 1);
		// then
		const [before, after] = Array.from(comparison.querySelectorAll("img"), (image) => image.getBoundingClientRect());
		expect(after).toEqual(before);
		for (const image of comparison.querySelectorAll("img")) {
			expect(getComputedStyle(image).objectFit).toBe("contain");
		}
	});

	it("va où l'on touche, et laisse la page défiler", async () => {
		// given
		const comparison = await addComparison();
		// when
		await userEvent.click(comparison, { position: { x: width / 4, y: height / 4 } });
		// then
		expect(comparison.position).toBeCloseTo(25, 0);
		expect(getComputedStyle(comparison).touchAction).toBe("auto");
	});

	it.each([0, 100])("garde une poignée entière au bord, à %i", async (position) => {
		// when
		const comparison = await addComparison({ position });
		// then
		const bounds = comparison.getBoundingClientRect();
		const grip = handle().element().getBoundingClientRect();
		expect(grip.left).toBeGreaterThan(bounds.left);
		expect(grip.right).toBeLessThan(bounds.right);
		expect(Math.min(grip.width, grip.height)).toBeGreaterThanOrEqual(24);
	});

	it.each([
		{ lang: "fr", name: "Comparer avant et après" },
		{ lang: "en", name: "Compare before and after" },
	])("nomme la poignée en $lang avec la page", async ({ lang, name }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await addComparison();
		// then
		await expect.element(page.getByRole("slider", { name })).toHaveAttribute("lang", lang);
	});

	it("laisse l'application nommer la poignée", async () => {
		// when
		await addComparison({ handleLabel: "Comparer les façades" });
		// then
		await expect.element(page.getByRole("slider", { name: "Comparer les façades" })).toBeVisible();
	});

	it.each(modes)("garde une poignée lisible en %s", async (mode) => {
		// given
		setMode(mode);
		// when
		await addComparison();
		// then
		expect(textContrast(handle().element())).toBeGreaterThanOrEqual(4.5);
	});
});
