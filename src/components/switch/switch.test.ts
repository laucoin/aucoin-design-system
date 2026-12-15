import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import { emulateMedia } from "../../testing/media.js";
import "./switch.js";
import type { AdsSwitch } from "./switch.js";

function createSwitch(options: Partial<AdsSwitch> = {}): AdsSwitch {
	const field = Object.assign(document.createElement("ads-switch"), { name: "alertes", ...options });
	field.textContent = "Alertes";
	return field;
}

function thumbOffset(field: AdsSwitch): number {
	const thumb = field.shadowRoot?.querySelector(".thumb")?.getBoundingClientRect();
	return (thumb?.left ?? 0) - field.getBoundingClientRect().left;
}

const label = () => page.getByText("Alertes", { exact: true });
const control = () => page.getByRole("switch", { name: "Alertes" });

describe("ads-switch", () => {
	testFieldContract({
		tag: "ads-switch",
		role: "switch",
		isLabelledByContent: true,
		fill: (field) => userEvent.click(page.elementLocator(field).getByRole("switch"), { force: true }),
		filled: "on",
		initial: { attributes: { checked: "", value: "oui" }, value: "oui" },
		control: "input",
		requiredMessage: { fr: "Activez ce réglage pour continuer", en: "Turn on this setting to continue" },
		texts: ["[part~='label']", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		await emulateMedia({});
	});

	it.each([
		{ action: "un clic", act: () => userEvent.click(label()) },
		{
			action: "Espace",
			act: async (field: AdsSwitch) => {
				field.focus();
				await userEvent.keyboard(" ");
			},
		},
	])("s'active avec $action, et le dit à l'application", async ({ act }) => {
		// given
		const { field } = await addForm(createSwitch());
		const change = vi.fn();
		field.addEventListener("change", change);
		// when
		await act(field);
		// then
		await expect.element(control()).toBeChecked();
		await expect.poll(() => change).toHaveBeenCalledOnce();
	});

	it("n'envoie rien quand il est coupé", async () => {
		// given
		const { sent, submit } = await addForm(createSwitch());
		// when
		await submit();
		// then
		expect(sent[0]?.has("alertes")).toBe(false);
	});

	it("activé, se distingue par la place de son rond, sans glissement si l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		const { field } = await addForm(createSwitch());
		const offset = thumbOffset(field);
		// when
		field.checked = true;
		await field.updateComplete;
		// then
		expect(thumbOffset(field)).toBeGreaterThan(offset + 8);
		expect(document.getAnimations()).toEqual([]);
	});

	it("revient en arrière et explique pourquoi quand l'application n'a pas pu enregistrer", async () => {
		// given
		const { field } = await addForm(createSwitch());
		await userEvent.click(label());
		// when
		field.checked = false;
		field.error = "Réglage non enregistré : réessayez";
		await field.updateComplete;
		// then
		await expect.element(control()).not.toBeChecked();
		expect(shownError(field)).toBe("Réglage non enregistré : réessayez");
	});

	it("désactivé, ne change pas au clic", async () => {
		// given
		const { field } = await addForm(createSwitch({ disabled: true }));
		// when
		await userEvent.click(label(), { force: true });
		// then
		expect(field.checked).toBe(false);
	});

	it("garde son rond visible en couleurs forcées", async () => {
		// given
		await emulateMedia({ "forced-colors": "active" });
		const { field } = await addForm(createSwitch());
		const color = (selector: string) => {
			const element = field.shadowRoot?.querySelector(selector);
			return element ? getComputedStyle(element).backgroundColor : "";
		};
		expect(color(".thumb")).not.toBe(color(".switch"));
		// when
		field.checked = true;
		// then
		await expect.poll(() => color(".switch")).not.toBe(color(".thumb"));
		const enabled = color(".switch");
		const resting = color(".thumb");
		// when
		await userEvent.hover(label());
		await Promise.all(document.getAnimations().map((animation) => animation.finished));
		// then
		expect(color(".thumb")).toBe(resting);
		// when
		field.disabled = true;
		// then
		await expect.poll(() => color(".switch")).not.toBe(enabled);
	});

	it("offre une cible d'au moins 24 pixels, même petite", async () => {
		// when
		const { field } = await addForm(createSwitch({ size: "small" }));
		// then
		expect(field.shadowRoot?.querySelector("label")?.offsetHeight).toBeGreaterThanOrEqual(24);
	});
});
