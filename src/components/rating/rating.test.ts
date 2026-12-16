import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { testFieldContract } from "../../testing/field-contract.js";
import { addForm } from "../../testing/form.js";
import "./rating.js";
import type { AdsRating } from "./rating.js";

function createRating(attributes: Record<string, string> = {}): AdsRating {
	const field = document.createElement("ads-rating");
	for (const [name, value] of Object.entries({ label: "Accueil", name: "accueil", ...attributes })) {
		field.setAttribute(name, value);
	}
	return field;
}

function starsOf(field: HTMLElement): HTMLElement[] {
	const root = field.shadowRoot?.querySelector("wa-rating")?.shadowRoot;
	return [...(root?.querySelectorAll<HTMLElement>(".symbol") ?? [])];
}

function clickStar(field: HTMLElement, position: number, part = 0.5): void {
	const star = starsOf(field)[position - 1];
	if (!star) throw new Error(`Étoile absente : ${String(position)}`);
	const { left, top, width, height } = star.getBoundingClientRect();
	const point = { clientX: left + width * part, clientY: top + height / 2, bubbles: true, composed: true };
	const root = star.getRootNode() as ShadowRoot;
	root.host.dispatchEvent(new MouseEvent("click", point));
}

const slider = () => page.getByRole("slider", { name: "Accueil", exact: true });

describe("ads-rating", () => {
	testFieldContract({
		tag: "ads-rating",
		role: "slider",
		fill: async (field) => {
			const change = new Promise((resolve) => {
				field.addEventListener("change", resolve, { once: true });
			});
			clickStar(field, 4);
			await change;
		},
		filled: "4",
		initial: { attributes: { value: "2" }, value: "2" },
		control: "wa-rating",
		requiredMessage: { fr: "Ce champ est obligatoire", en: "This field is required" },
		texts: ["#label", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
	});

	it.each([
		{ before: "0", star: 4, expected: 4 },
		{ before: "4", star: 4, expected: 0 },
		{ before: "4", star: 2, expected: 2 },
	])("de $before, un clic sur l'étoile $star donne $expected", async ({ before, star, expected }) => {
		// given
		const { field } = await addForm(createRating({ value: before }));
		const events: string[] = [];
		const leaked = vi.fn();
		document.body.addEventListener("wa-hover", leaked);
		for (const name of ["input", "change"]) {
			field.addEventListener(name, () => events.push(`${name} ${String(field.value)}`));
		}
		// when
		clickStar(field, star);
		// then
		await expect.poll(() => events).toEqual([`input ${String(expected)}`, `change ${String(expected)}`]);
		expect(leaked).not.toHaveBeenCalled();
	});

	it("se donne au clavier, d'un cran ou jusqu'aux bornes", async () => {
		// given
		const { field } = await addForm(createRating({ value: "2" }));
		await userEvent.tab();
		for (const { key, expected } of [
			{ key: "{ArrowRight}", expected: 3 },
			{ key: "{ArrowLeft}{ArrowLeft}", expected: 1 },
			{ key: "{Home}", expected: 0 },
			{ key: "{End}", expected: 5 },
		]) {
			// when
			await userEvent.keyboard(key);
			// then
			await expect.poll(() => field.value).toBe(expected);
		}
	});

	it("peut être envoyée dès son changement", async () => {
		// given
		const { field, form, sent } = await addForm(createRating({ required: "" }));
		field.addEventListener("change", () => {
			form.requestSubmit();
		});
		// when
		clickStar(field, 3);
		// then
		await expect.poll(() => sent.map((entries) => entries.get("accueil"))).toEqual(["3"]);
	});

	it.each([
		{ lang: "fr", value: "4", expected: "4 sur 5" },
		{ lang: "fr", value: "3.5", expected: "3,5 sur 5" },
		{ lang: "en", value: "3.5", expected: "3.5 out of 5" },
	])("se lit « $expected »", async ({ lang, value, expected }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await addForm(createRating({ value }));
		// then
		await expect.element(slider()).toHaveAttribute("aria-valuetext", expected);
		await expect.element(slider()).toHaveAttribute("lang", lang);
	});

	it("se lit obligatoire", async () => {
		// when
		await addForm(createRating({ required: "", hint: "De 1 à 5" }));
		// then
		await expect.element(page.getByRole("slider")).toHaveAccessibleDescription("Obligatoire De 1 à 5");
	});

	it("remplit trois étoiles et demie", async () => {
		// when
		const { field } = await addForm(createRating({ readonly: "", precision: "0.5", value: "3.5" }));
		// then
		const stars = starsOf(field);
		const variants = stars.map((star) =>
			[...star.querySelectorAll("wa-icon")].map((icon) => icon.getAttribute("variant")).join("+"),
		);
		expect(variants).toEqual(["solid", "solid", "solid", "regular+solid", "regular"]);
		expect(stars[3]?.querySelector<HTMLElement>(".partial-filled")?.style.clipPath).toContain("50%");
	});

	it("donne une demi-étoile au clic sur la moitié d'une étoile", async () => {
		// given
		const { field } = await addForm(createRating({ precision: "0.5" }));
		// when
		clickStar(field, 3, 0.25);
		// then
		await expect.poll(() => field.value).toBe(2.5);
	});

	it("en lecture seule, se lit comme une image et ne change pas", async () => {
		// given
		const { field, sent, submit } = await addForm(createRating({ readonly: "", value: "4" }));
		// then
		await expect.element(page.getByRole("img", { name: "Accueil 4 sur 5" })).toBeVisible();
		expect(slider().elements()).toHaveLength(0);
		// when
		clickStar(field, 1);
		await userEvent.tab();
		await userEvent.keyboard("{ArrowRight}");
		await submit();
		// then
		expect(sent[0]?.get("accueil")).toBe("4");
	});

	it("montre la note survolée", async () => {
		// given
		const { field } = await addForm(createRating({ value: "1" }));
		const third = starsOf(field)[2];
		if (!third) throw new Error("Étoile absente");
		// when
		await userEvent.hover(third, { force: true });
		// then
		const full = () => starsOf(field).filter((star) => star.querySelector('[variant="solid"]')).length;
		await expect.poll(full).toBe(3);
		expect(field.value).toBe(1);
	});

	it("accepte des nombres donnés en texte, ou absents", async () => {
		// given
		const field = createRating();
		Object.assign(field, { max: "3", value: undefined, precision: "0" });
		// when
		await addForm(field);
		// then
		expect(starsOf(field)).toHaveLength(3);
		expect(field.value).toBe(0);
	});

	it.each(["small", "medium", "large"])("garde des étoiles d'au moins 24 pixels en taille %s", async (size) => {
		// when
		const { field } = await addForm(createRating({ size }));
		// then
		expect(starsOf(field)[0]?.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
	});

	it("ne dépasse pas le nombre d'étoiles", async () => {
		// given
		const { sent, submit } = await addForm(createRating({ value: "7" }));
		// when
		await submit();
		// then
		expect([...(sent[0]?.values() ?? [])]).toEqual(["5"]);
	});

	it("envoie une note sans erreur d'arrondi", async () => {
		// given
		const { field } = await addForm(createRating({ precision: "0.1" }));
		field.focus();
		// when
		await userEvent.keyboard("{ArrowRight}{ArrowRight}{ArrowRight}");
		// then
		await expect.poll(() => field.value).toBe(0.3);
	});

	it("affiche une aide ajoutée après coup", async () => {
		// given
		const { field } = await addForm(createRating());
		const hint = document.createElement("span");
		hint.slot = "hint";
		hint.textContent = "De 1 à 5";
		// when
		field.append(hint);
		// then
		await expect.element(page.getByText("De 1 à 5")).toBeVisible();
	});

	it("tient dans un écran de 320 px avec dix étoiles", async () => {
		// given
		await page.viewport(320, 640);
		document.body.style.margin = "16px";
		// when
		await addForm(createRating({ max: "10", size: "large" }));
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		document.body.style.removeProperty("margin");
	});

	it.each(modes)("garde des étoiles visibles : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const { field } = await addForm(createRating({ value: "3" }));
		// then
		for (const star of [starsOf(field)[0], starsOf(field)[4]]) {
			const icon = star?.querySelector("wa-icon");
			if (!icon) throw new Error("Étoile absente");
			expect(textContrast(icon)).toBeGreaterThanOrEqual(3);
		}
	});
});
