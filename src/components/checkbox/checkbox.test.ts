import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "./checkbox.js";
import type { AdsCheckbox } from "./checkbox.js";

function createCheckbox(content = "Conditions", options: Partial<AdsCheckbox> = {}): AdsCheckbox {
	const field = Object.assign(document.createElement("ads-checkbox"), { name: "conditions", ...options });
	field.innerHTML = content;
	return field;
}

const checkbox = () => page.getByRole("checkbox");

describe("ads-checkbox", () => {
	testFieldContract({
		tag: "ads-checkbox",
		role: "checkbox",
		isLabelledByContent: true,
		fill: (field) => userEvent.click(page.elementLocator(field).getByRole("checkbox"), { force: true }),
		filled: "on",
		initial: { attributes: { checked: "", value: "oui" }, value: "oui" },
		control: "input",
		requiredMessage: { fr: "Cochez cette case pour continuer", en: "Check this box to continue" },
		texts: ["[part~='label']", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
	});

	it.each([
		{
			action: "un clic sur la case",
			act: (field: AdsCheckbox) => userEvent.click(field, { position: { x: 8, y: 12 } }),
		},
		{ action: "un clic sur le libellé", act: () => userEvent.click(page.getByText("Conditions")) },
		{
			action: "Espace",
			act: async (field: AdsCheckbox) => {
				field.focus();
				await userEvent.keyboard(" ");
			},
		},
	])("se coche avec $action, et le dit à l'application", async ({ act }) => {
		// given
		const { field } = await addForm(createCheckbox());
		const change = vi.fn();
		field.addEventListener("change", change);
		// when
		await act(field);
		// then
		await expect.element(checkbox()).toBeChecked();
		expect(field.checked).toBe(true);
		await expect.poll(() => change).toHaveBeenCalledOnce();
	});

	it("n'envoie rien quand elle n'est pas cochée", async () => {
		// given
		const { sent, submit } = await addForm(createCheckbox());
		// when
		await submit();
		// then
		expect(sent[0]?.has("conditions")).toBe(false);
	});

	it("annonce un état mixte, qu'un clic transforme en coché", async () => {
		// given
		const { field } = await addForm(createCheckbox("Tout", { indeterminate: true }));
		await expect.element(checkbox()).toBePartiallyChecked();
		// when
		await userEvent.click(page.getByText("Tout"));
		// then
		await expect.element(checkbox()).toBeChecked();
		expect(field.indeterminate).toBe(false);
	});

	it("laisse suivre un lien de son libellé sans se cocher", async () => {
		// given
		const { field } = await addForm(createCheckbox(`J'accepte les <a href="#conditions">conditions</a>`));
		// when
		await userEvent.click(page.getByRole("link", { name: "conditions" }));
		// then
		expect(location.hash).toBe("#conditions");
		expect(field.checked).toBe(false);
		history.replaceState(null, "", location.pathname + location.search);
	});

	it("désactivée, ne change pas au clic", async () => {
		// given
		const { field } = await addForm(createCheckbox("Conditions", { disabled: true }));
		// when
		await userEvent.click(page.getByText("Conditions"), { force: true });
		// then
		expect(field.checked).toBe(false);
	});

	it("oublie son erreur dès qu'elle est cochée", async () => {
		// given
		const { field, submit } = await addForm(createCheckbox("Conditions", { required: true }));
		await submit();
		await expect.poll(() => shownError(field)).not.toBe("");
		// when
		await userEvent.click(checkbox(), { force: true });
		// then
		await expect.poll(() => shownError(field)).toBe("");
	});

	it("offre une cible d'au moins 24 pixels, même petite", async () => {
		// when
		const { field } = await addForm(createCheckbox("A", { size: "small" }));
		// then
		const target = field.shadowRoot?.querySelector("label")?.getBoundingClientRect();
		expect(target?.height).toBeGreaterThanOrEqual(24);
		expect(target?.width).toBeGreaterThanOrEqual(24);
	});

	it("obligatoire et décochée, attend que l'utilisateur la quitte pour l'expliquer", async () => {
		// given
		const { field } = await addForm(createCheckbox("Conditions", { required: true, checked: true }));
		// when
		field.focus();
		await userEvent.keyboard(" ");
		await field.updateComplete;
		// then
		expect(shownError(field)).toBe("");
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => shownError(field)).toBe("Cochez cette case pour continuer");
	});

	it("désactivée, atténue aussi son libellé", async () => {
		// given
		const { field } = await addForm(createCheckbox());
		const color = () => {
			const label = field.shadowRoot?.querySelector("[part~='label']");
			return label ? getComputedStyle(label).color : "";
		};
		const enabled = color();
		// when
		field.disabled = true;
		// then
		await expect.poll(color).not.toBe(enabled);
	});
});
