import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "../../testing/theme.js";
import "./slider.js";
import type { AdsSlider } from "./slider.js";

function createSlider(options: Partial<AdsSlider> = {}, attributes: Record<string, string> = {}): AdsSlider {
	const field = document.createElement("ads-slider");
	for (const [name, value] of Object.entries({ label: "Distance", name: "distance", ...attributes })) {
		field.setAttribute(name, value);
	}
	return Object.assign(field, options);
}

function part(field: AdsSlider, selector: string): HTMLElement {
	const element = field.shadowRoot?.querySelector<HTMLElement>(selector);
	if (!element) throw new Error(`Élément absent : ${selector}`);
	return element;
}

/** Point de l'échelle, de 0 au minimum à 1 au maximum. */
function pointOn(field: AdsSlider, ratio: number): PointerEventInit {
	const { left, top, width, height } = part(field, "#track").getBoundingClientRect();
	return { clientX: left + width * ratio, clientY: top + height / 2, bubbles: true, composed: true };
}

function drag(field: AdsSlider, target: string, ...ratios: number[]): void {
	const [start = 0, ...moves] = ratios;
	part(field, target).dispatchEvent(new PointerEvent("pointerdown", pointOn(field, start)));
	for (const ratio of moves) document.dispatchEvent(new PointerEvent("pointermove", pointOn(field, ratio)));
	document.dispatchEvent(new PointerEvent("pointerup", pointOn(field, ratios.at(-1) ?? 0)));
}

const slider = (name = "Distance") => page.getByRole("slider", { name, exact: true });

describe("ads-slider", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		vi.restoreAllMocks();
	});

	it("suit le geste, puis signale la valeur choisie", async () => {
		// given
		const { field } = await addForm(createSlider());
		const events: string[] = [];
		for (const name of ["input", "change"]) {
			field.addEventListener(name, () => events.push(`${name} ${String(field.value)}`));
		}
		// when
		drag(field, "#slider", 0.2, 0.4);
		await field.updateComplete;
		await field.updateComplete;
		// then
		expect(field.value).toBe(40);
		expect(events[0]).toContain("input");
		expect(events.at(-1)).toBe("change 40");
		expect(events.filter((event) => event.startsWith("change"))).toHaveLength(1);
	});

	it("va au point cliqué sur l'échelle", async () => {
		// given
		const { field } = await addForm(createSlider({ step: 5 }));
		// when
		drag(field, "#slider", 0.73);
		// then
		expect(field.value).toBe(75);
	});

	it("ne bouge pas quand on clique sur l'aide", async () => {
		// given
		const { field } = await addForm(createSlider({ hint: "À vol d'oiseau, depuis le siège" }, { value: "10" }));
		// when
		await userEvent.click(part(field, "#hint"));
		// then
		expect(field.value).toBe(10);
	});

	it("se règle au clavier, d'un pas ou jusqu'aux bornes", async () => {
		// given
		const { field } = await addForm(createSlider({ min: 10, max: 50, step: 5 }, { value: "20" }));
		const change = vi.fn();
		field.addEventListener("change", change);
		await userEvent.tab();
		for (const { key, expected } of [
			{ key: "{ArrowRight}", expected: 25 },
			{ key: "{ArrowLeft}{ArrowLeft}", expected: 15 },
			{ key: "{End}", expected: 50 },
			{ key: "{Home}", expected: 10 },
		]) {
			// when
			await userEvent.keyboard(key);
			// then
			expect(field.value).toBe(expected);
		}
		await expect.poll(() => change.mock.calls.length).toBe(5);
	});

	it("lit la valeur telle que l'application l'écrit", async () => {
		// given
		await addForm(createSlider({ valueFormatter: (value) => `${String(value)} km` }, { value: "11" }));
		await expect.element(slider()).toHaveAttribute("aria-valuetext", "11 km");
		await userEvent.tab();
		// when
		await userEvent.keyboard("{ArrowRight}");
		// then
		await expect.element(slider()).toHaveAttribute("aria-valuetext", "12 km");
		await expect.element(slider()).toHaveAttribute("aria-valuenow", "12");
	});

	it("montre la valeur dans une infobulle pendant le réglage, sans émettre ses événements", async () => {
		// given
		const { field } = await addForm(createSlider({ withTooltip: true }, { value: "11" }));
		const leaked = vi.fn();
		for (const name of ["wa-show", "wa-after-show", "wa-hide"]) document.body.addEventListener(name, leaked);
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => part(field, "wa-tooltip").hasAttribute("open")).toBe(true);
		expect(part(field, "wa-tooltip").textContent.trim()).toBe("11");
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => part(field, "wa-tooltip").hasAttribute("open")).toBe(false);
		expect(leaked).not.toHaveBeenCalled();
	});

	it("n'émet focus et blur qu'une fois", async () => {
		// given
		const { field } = await addForm(createSlider());
		const events: string[] = [];
		for (const name of ["focus", "blur"]) field.addEventListener(name, () => events.push(name));
		// when
		await userEvent.tab();
		await userEvent.tab();
		// then
		expect(events).toEqual(["focus", "blur"]);
	});

	describe("avec un intervalle", () => {
		const range = { "min-value": "20", "max-value": "60", range: "" };

		it.each([
			{ lang: "fr", options: {}, names: ["Distance, minimum", "Distance, maximum"] },
			{ lang: "en", options: {}, names: ["Distance, minimum", "Distance, maximum"] },
			{ lang: "fr", options: { minLabel: "de", maxLabel: "à" }, names: ["Distance, de", "Distance, à"] },
		])("nomme ses deux curseurs : $names ($lang)", async ({ lang, options, names }) => {
			// given
			document.documentElement.lang = lang;
			// when
			await addForm(createSlider({ withTooltip: true, hint: "En km", ...options }, range));
			// then
			for (const name of names) {
				await expect.element(slider(name)).toBeVisible();
				await expect.element(slider(name)).toHaveAccessibleDescription("En km");
			}
		});

		it("ne laisse pas ses curseurs se croiser", async () => {
			// given
			const { field } = await addForm(createSlider({}, range));
			// when
			drag(field, "#thumb-min", 0.2, 0.8);
			// then
			expect([field.minValue, field.maxValue]).toEqual([80, 80]);
		});

		it("envoie ses deux valeurs, puis celles de départ après une remise à zéro", async () => {
			// given
			const { field, form, sent, submit } = await addForm(createSlider({}, range));
			drag(field, "#thumb-max", 0.6, 0.9);
			// when
			await submit();
			form.reset();
			await field.updateComplete;
			await submit();
			// then
			expect(sent.map((data) => data.getAll("distance"))).toEqual([
				["20", "90"],
				["20", "60"],
			]);
		});

		it("couvre toute l'échelle par défaut", async () => {
			// when
			const { field } = await addForm(createSlider({ min: 10, max: 30, range: true }));
			// then
			expect([field.minValue, field.maxValue]).toEqual([10, 30]);
		});

		it("se règle encore après un passage d'une valeur à un intervalle", async () => {
			// given
			const { field, sent, submit } = await addForm(createSlider());
			field.range = true;
			await field.updateComplete;
			// when
			await submit();
			drag(field, "#thumb-max", 1, 0.5);
			await submit();
			// then
			expect(sent.map((data) => data.getAll("distance"))).toEqual([
				["0", "100"],
				["0", "50"],
			]);
		});

		it("passé à un intervalle en lecture seule, ne bouge pas", async () => {
			// given
			const { field } = await addForm(createSlider({ readonly: true }));
			field.range = true;
			await field.updateComplete;
			// when
			drag(field, "#thumb-max", 1, 0.5);
			// then
			expect([field.minValue, field.maxValue]).toEqual([0, 100]);
		});

		it.each([{ readonly: true }, { disabled: true }])("ne bouge pas avec %o", async (state) => {
			// given
			const { field } = await addForm(createSlider(state, range));
			const before = [field.minValue, field.maxValue];
			// when
			drag(field, "#thumb-max", 0.9, 0.5);
			// then
			expect([field.minValue, field.maxValue]).toEqual(before);
		});

		it("retrouve ses deux valeurs avec le bouton Précédent du navigateur", async () => {
			// given
			const { field } = await addForm(createSlider({}, range));
			const state = new FormData();
			state.append("distance", "30");
			state.append("distance", "40");
			// when
			(field as unknown as { formStateRestoreCallback(state: FormData): void }).formStateRestoreCallback(state);
			await field.updateComplete;
			// then
			expect([field.minValue, field.maxValue]).toEqual([30, 40]);
		});

		it("sans nom, n'envoie rien", async () => {
			// given
			const { sent, submit } = await addForm(createSlider({}, { ...range, name: "" }));
			// when
			await submit();
			// then
			expect([...(sent[0]?.keys() ?? [])]).toEqual([]);
		});
	});

	it("envoie une valeur de départ entre deux pas", async () => {
		// given
		const { field, sent, submit } = await addForm(createSlider({}, { value: "15", step: "10" }));
		// when
		await submit();
		// then
		expect(sent[0]?.get("distance")).toBe("15");
		expect(shownError(field)).toBe("");
	});

	it("envoie sa valeur, puis celle de départ après une remise à zéro", async () => {
		// given
		const { field, form, sent, submit } = await addForm(createSlider({}, { value: "30" }));
		drag(field, "#slider", 0.7);
		// when
		await submit();
		form.reset();
		await field.updateComplete;
		await submit();
		// then
		expect(sent.map((data) => data.get("distance"))).toEqual(["70", "30"]);
	});

	it("affiche l'erreur de l'application, reliée au curseur", async () => {
		// when
		const { field } = await addForm(createSlider({ hint: "En km", error: "Trop loin" }));
		// then
		expect(shownError(field)).toBe("Trop loin");
		await expect.element(slider()).toHaveAccessibleDescription("En km Trop loin");
		await expect.element(slider()).toHaveAttribute("aria-invalid", "true");
	});

	it.each([{ readonly: true }, { disabled: true }])("ne bouge pas avec %o", async (state) => {
		// given
		const { field, sent, submit } = await addForm(createSlider(state, { value: "30" }));
		// when
		drag(field, "#slider", 0.7);
		field.focus();
		await userEvent.keyboard("{ArrowRight}");
		// then
		expect(field.value).toBe(30);
		await submit();
		expect(sent[0]?.get("distance")).toBe("readonly" in state ? "30" : null);
		await expect.element(slider()).toHaveAttribute("aria-readonly", String("readonly" in state));
	});

	it("accepte des nombres donnés en texte, et un pas impossible, sans se bloquer", async () => {
		// given
		const field = createSlider({ withMarkers: true });
		Object.assign(field, { min: "0", max: "10", step: "0", value: undefined });
		// when
		await addForm(field);
		// then
		expect(field.shadowRoot?.querySelectorAll(".marker")).toHaveLength(11);
		expect(field.value).toBe(0);
	});

	it.each([
		{ min: 0, max: 999, step: 1, expected: 1000 },
		{ min: 0, max: 1000, step: 1, expected: 1001 },
		{ min: 0, max: 1001, step: 1, expected: 0 },
		{ min: 1.7, max: 2.7, step: 0.001, expected: 1001 },
		{ min: 1e17, max: 1e17 + 96, step: 1, expected: 0 },
	])("de $min à $max par pas de $step, dessine $expected repères", async ({ expected, ...scale }) => {
		// when
		const { field } = await addForm(createSlider({ withMarkers: true, ...scale }));
		// then
		expect(field.shadowRoot?.querySelectorAll(".marker")).toHaveLength(expected);
		expect(field.withMarkers).toBe(true);
	});

	it("redessine ses repères quand l'échelle retrouve assez peu de pas", async () => {
		// given
		const { field } = await addForm(createSlider({ withMarkers: true, max: 5000 }));
		// when
		field.max = 10;
		await field.updateComplete;
		// then
		expect(field.shadowRoot?.querySelectorAll(".marker")).toHaveLength(11);
	});

	it.each(["small", "medium", "large"] as const)("garde un curseur d'au moins 24 pixels en taille %s", async (size) => {
		// when
		const { field } = await addForm(createSlider({ size }));
		// then
		expect(part(field, "#thumb").offsetWidth).toBeGreaterThanOrEqual(24);
		expect(part(field, "#thumb").offsetHeight).toBeGreaterThanOrEqual(24);
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const { field } = await addForm(createSlider({ hint: "En km", error: "Trop loin" }));
		// then
		for (const selector of ["label", "#hint", "ads-field-error"]) {
			expect(textContrast(part(field, selector)), selector).toBeGreaterThanOrEqual(4.5);
		}
	});

	it("tient dans un écran de 320 px avec un long libellé", async () => {
		// given
		await page.viewport(320, 640);
		// when
		await addForm(createSlider({ label: "Anticonstitutionnellement".repeat(3) }));
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	testFieldContract({
		tag: "ads-slider",
		role: "slider",
		fill: async (field) => {
			field.focus();
			await userEvent.keyboard("{End}");
		},
		filled: "100",
		initial: { attributes: { value: "30" }, value: "30" },
		control: '[role="slider"]',
		texts: ["label", "#hint"],
	});
});
