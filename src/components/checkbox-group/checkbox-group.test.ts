import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { announcedNames } from "../../testing/announced-roles.js";
import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import "./checkbox-group.js";
import type { AdsCheckboxGroup } from "./checkbox-group.js";

const trades = `
	<ads-checkbox value="charpente">Charpente</ads-checkbox>
	<ads-checkbox value="plomberie">Plomberie</ads-checkbox>
	<ads-checkbox value="electricite">Électricité</ads-checkbox>`;

function createGroup(options: Partial<AdsCheckboxGroup> = {}, content = trades): AdsCheckboxGroup {
	const group = document.createElement("ads-checkbox-group");
	group.innerHTML = content;
	return Object.assign(group, { label: "Métiers", name: "metiers", ...options });
}

const checkbox = (name: string) => page.getByRole("checkbox", { name });
const toggle = (name: string) => userEvent.click(checkbox(name), { force: true });

describe("ads-checkbox-group", () => {
	testFieldContract({
		tag: "ads-checkbox-group",
		role: "group",
		content: trades,
		fill: (field) => userEvent.click(page.elementLocator(field).getByRole("checkbox").first(), { force: true }),
		filled: "charpente",
		initial: {
			attributes: {},
			content: `<ads-checkbox value="charpente">Charpente</ads-checkbox>
				<ads-checkbox value="plomberie" checked>Plomberie</ads-checkbox>`,
			value: "plomberie",
		},
		control: "ads-checkbox",
		requiredMessage: { fr: "Cochez au moins une option", en: "Check at least one option" },
		texts: ["label", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
	});

	it("donne toutes ses valeurs à chaque choix, et les envoie sous son nom", async () => {
		// given
		const { field, sent, submit } = await addForm(createGroup());
		const heard: string[][] = [];
		document.body.addEventListener("change", (event) => heard.push((event.target as AdsCheckboxGroup).value));
		// when
		await toggle("Charpente");
		await toggle("Électricité");
		await submit();
		// then
		expect(field.value).toEqual(["charpente", "electricite"]);
		expect(heard).toEqual([["charpente"], ["charpente", "electricite"]]);
		expect(sent[0]?.getAll("metiers")).toEqual(["charpente", "electricite"]);
	});

	it.each([
		{ lang: "fr", options: { min: 2 }, chosen: ["Charpente"], expected: "Cochez au moins 2 options" },
		{ lang: "fr", options: { min: 1 }, chosen: [], expected: "Cochez au moins une option" },
		{ lang: "fr", options: { max: 1 }, chosen: ["Charpente", "Plomberie"], expected: "Cochez au plus une option" },
		{ lang: "en", options: { max: 1 }, chosen: ["Charpente", "Plomberie"], expected: "Check at most one option" },
	])("avec $options et $chosen, explique : $expected", async ({ lang, options, chosen, expected }) => {
		// given
		document.documentElement.lang = lang;
		const { field, sent, submit } = await addForm(createGroup(options));
		for (const name of chosen) await toggle(name);
		// when
		await submit();
		// then
		expect(sent).toHaveLength(0);
		await expect.poll(() => shownError(field)).toBe(expected);
		expect(document.activeElement).toBe(field.querySelector("ads-checkbox"));
	});

	it("oublie son erreur dès que le choix est corrigé", async () => {
		// given
		const { field, submit } = await addForm(createGroup({ min: 1, max: 2 }));
		for (const name of ["Charpente", "Plomberie", "Électricité"]) await toggle(name);
		await submit();
		await expect.poll(() => shownError(field)).toBe("Cochez au plus 2 options");
		// when
		await toggle("Plomberie");
		// then
		await expect.poll(() => shownError(field)).toBe("");
	});

	it("attend que l'utilisateur quitte le groupe pour expliquer une erreur", async () => {
		// given
		const { field } = await addForm(createGroup({ min: 2 }));
		await toggle("Charpente");
		await userEvent.tab();
		await field.updateComplete;
		expect(shownError(field)).toBe("");
		// when
		await userEvent.tab();
		await userEvent.tab();
		// then
		await expect.poll(() => shownError(field)).toBe("Cochez au moins 2 options");
	});

	it("dit à un lecteur d'écran qu'il est obligatoire", async () => {
		// when
		await addForm(createGroup({ required: true, hint: "Deux au plus" }));
		// then
		await expect.element(page.getByRole("group").last()).toHaveAccessibleDescription("Obligatoire Deux au plus");
		expect(await announcedNames("group")).toContain("Métiers");
	});

	it("coche les cases de la valeur donnée avant leur arrivée", async () => {
		// given
		const { field, sent, submit } = await addForm(createGroup({ value: ["plomberie"] }, ""));
		// when
		field.innerHTML = trades;
		await expect.element(checkbox("Plomberie")).toBeChecked();
		await submit();
		// then
		expect(field.value).toEqual(["plomberie"]);
		expect(sent[0]?.getAll("metiers")).toEqual(["plomberie"]);
	});

	it("suit une case cochée par l'application", async () => {
		// given
		const { field, sent, submit } = await addForm(createGroup({ required: true }));
		const first = field.querySelector("ads-checkbox");
		if (!first) throw new Error("Case absente");
		// when
		first.checked = true;
		await submit();
		// then
		expect(sent[0]?.getAll("metiers")).toEqual(["charpente"]);
	});

	it("réactivé, laisse désactivée la case que l'application avait désactivée", async () => {
		// given
		const content = trades.replace('value="plomberie"', 'value="plomberie" disabled');
		const { field } = await addForm(createGroup({ disabled: true }, content));
		await toggle("Charpente");
		expect(field.value).toEqual([]);
		// when
		field.disabled = false;
		await field.updateComplete;
		// then
		await expect.element(checkbox("Charpente")).toBeEnabled();
		await expect.element(checkbox("Plomberie")).toBeDisabled();
	});

	it("horizontal, passe à la ligne sur un petit écran", async () => {
		// given
		await page.viewport(320, 640);
		const content = trades.replace("Électricité", "Électricité et éclairage");
		// when
		const { field } = await addForm(createGroup({ orientation: "horizontal" }, content));
		// then
		const [first, second, third] = Array.from(field.querySelectorAll("ads-checkbox"), (box) => box.offsetTop);
		expect(second).toBe(first);
		expect(third).toBeGreaterThan(first ?? 0);
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it("vide, montre son libellé et son aide sans erreur", async () => {
		// when
		const { field } = await addForm(createGroup({ hint: "Bientôt" }, ""));
		// then
		await expect.element(page.getByText("Bientôt")).toBeVisible();
		expect(shownError(field)).toBe("");
		expect(field.value).toEqual([]);
	});

	it("n'émet qu'un événement par choix", async () => {
		// given
		const { field } = await addForm(createGroup());
		const input = vi.fn();
		const change = vi.fn();
		field.addEventListener("input", input);
		field.addEventListener("change", change);
		// when
		await toggle("Charpente");
		await field.updateComplete;
		// then
		expect(change).toHaveBeenCalledTimes(1);
		expect(input).toHaveBeenCalledTimes(1);
	});

	it("réactivé, laisse désactivée une case que l'application a désactivée entre-temps", async () => {
		// given
		const { field } = await addForm(createGroup({ disabled: true }));
		const [first, second] = field.querySelectorAll("ads-checkbox");
		if (!first || !second) throw new Error("Cases absentes");
		// when
		first.disabled = true;
		second.disabled = false;
		await second.updateComplete;
		// then
		await expect.element(checkbox("Plomberie")).toBeDisabled();
		// when
		field.disabled = false;
		// then
		await expect.element(checkbox("Plomberie")).toBeEnabled();
		await expect.element(checkbox("Charpente")).toBeDisabled();
	});

	it("rend sa liberté à une case sortie d'un groupe désactivé", async () => {
		// given
		const { field, form } = await addForm(createGroup({ disabled: true }));
		const first = field.querySelector("ads-checkbox");
		// when
		if (first) form.append(first);
		// then
		await expect.element(checkbox("Charpente")).toBeEnabled();
	});

	it("désactivé après une erreur, ne la montre plus", async () => {
		// given
		const { field, submit } = await addForm(createGroup({ required: true }));
		await submit();
		await expect.poll(() => shownError(field)).not.toBe("");
		// when
		field.disabled = true;
		// then
		await expect.poll(() => shownError(field)).toBe("");
	});

	it.each([
		{
			change: "un choix de l'application",
			act: (field: AdsCheckboxGroup) => {
				const second = field.querySelectorAll("ads-checkbox")[1];
				if (second) second.checked = true;
			},
			expected: ["charpente", "plomberie"],
		},
		{
			change: "une remise à zéro",
			act: (field: AdsCheckboxGroup) => field.closest("form")?.reset(),
			expected: [],
		},
	])("garde $change quand une case arrive plus tard", async ({ act, expected }) => {
		// given
		const { field } = await addForm(createGroup());
		field.value = ["charpente"];
		act(field);
		// when
		field.insertAdjacentHTML("beforeend", `<ads-checkbox value="toiture">Toiture</ads-checkbox>`);
		await expect.element(checkbox("Toiture")).toBeVisible();
		await field.updateComplete;
		// then
		expect(field.value).toEqual(expected);
	});

	it("obligatoire, ne se contente pas d'une case cochée mais désactivée, qui ne s'envoie pas", async () => {
		// given
		const content = `<ads-checkbox value="a" checked disabled>A</ads-checkbox><ads-checkbox value="b">B</ads-checkbox>`;
		const { sent, submit } = await addForm(createGroup({ required: true }, content));
		// when
		await submit();
		// then
		expect(sent).toHaveLength(0);
	});

	it("retrouve ses cases au retour sur la page, même désactivées, sans que le navigateur les confonde", async () => {
		// given
		const setFormValue = vi.spyOn(ElementInternals.prototype, "setFormValue");
		const { field } = await addForm(createGroup());
		const [first, second] = field.getAllCheckboxes();
		if (!first || !second) throw new Error("Cases absentes");
		first.checked = true;
		first.disabled = true;
		second.checked = true;
		await first.updateComplete;
		await field.updateComplete;
		const state = setFormValue.mock.calls.findLast(
			(_, index) => setFormValue.mock.contexts[index] === field.internals,
		)?.[1];
		setFormValue.mockRestore();
		first.checked = false;
		// when
		field.formStateRestoreCallback(state as FormData);
		second.formStateRestoreCallback("unchecked");
		// then
		expect([first.checked, second.checked]).toEqual([true, true]);
	});
});
