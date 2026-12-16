import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { testFieldContract } from "../../testing/field-contract.js";
import { addForm } from "../../testing/form.js";
import { emulateMedia } from "../../testing/media.js";
import type { AdsRadio, AdsRadioAppearance } from "../radio/radio.js";
import "./radio-group.js";
import type { AdsRadioGroup } from "./radio-group.js";

const options = `
	<ads-radio value="agence">En agence</ads-radio>
	<ads-radio value="domicile">À domicile</ads-radio>
	<ads-radio value="relais">En point relais</ads-radio>`;

function createGroup(properties: Partial<AdsRadioGroup> = {}, value?: string, content = options): AdsRadioGroup {
	const group = document.createElement("ads-radio-group");
	group.innerHTML = content;
	if (value) group.setAttribute("value", value);
	return Object.assign(group, { label: "Livraison", name: "livraison", ...properties });
}

const radio = (name: string) => page.getByRole("radio", { name });
const checkedNames = () =>
	Array.from(document.querySelectorAll('ads-radio[aria-checked="true"]'), (element) => element.textContent);

describe("ads-radio-group", () => {
	testFieldContract({
		tag: "ads-radio-group",
		role: "radiogroup",
		content: options,
		fill: (field) => userEvent.click(page.elementLocator(field).getByRole("radio").first()),
		filled: "agence",
		initial: { attributes: { value: "relais" }, content: options, value: "relais" },
		control: "ads-radio",
		requiredMessage: { fr: "Choisissez une option", en: "Choose an option" },
		texts: ["label", "#hint"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		await emulateMedia({});
	});

	it("retient la seule option cliquée, et le dit une fois à l'application", async () => {
		// given
		const { field } = await addForm(createGroup({}, "agence"));
		const heard: (string | null)[] = [];
		field.addEventListener("change", () => heard.push(field.value));
		// when
		await userEvent.click(radio("À domicile"));
		await userEvent.click(radio("À domicile"));
		// then
		await expect.poll(() => heard).toEqual(["domicile"]);
		await expect.poll(checkedNames).toEqual(["À domicile"]);
	});

	it.each<AdsRadioAppearance>(["default", "button"])(
		"en présentation « %s », s'atteint avec Tab puis se choisit avec les flèches",
		async (appearance) => {
			// given
			const { field } = await addForm(createGroup({}, "domicile"));
			for (const option of field.querySelectorAll("ads-radio")) option.appearance = appearance;
			await expect.poll(checkedNames).toEqual(["À domicile"]);
			const change = vi.fn();
			field.addEventListener("change", change);
			// when
			await userEvent.tab();
			// then
			await expect.element(radio("À domicile")).toHaveFocus();
			// when
			await userEvent.keyboard("{ArrowDown}");
			// then
			await expect.element(radio("En point relais")).toHaveFocus();
			expect(field.value).toBe("relais");
			await expect.poll(() => change).toHaveBeenCalledOnce();
		},
	);

	it("saute une option désactivée, au clavier comme au clic", async () => {
		// given
		const content = options.replace('value="domicile"', 'value="domicile" disabled');
		const { field } = await addForm(createGroup({}, "agence", content));
		await expect.poll(checkedNames).toEqual(["En agence"]);
		// when
		await userEvent.click(radio("À domicile"), { force: true });
		// then
		expect(field.value).toBe("agence");
		// when
		field.focus();
		await userEvent.keyboard("{ArrowDown}");
		// then
		expect(field.value).toBe("relais");
	});

	it("en lecture seule, garde son choix et l'envoie", async () => {
		// given
		const { field, sent, submit } = await addForm(createGroup({ readonly: true }, "agence"));
		await expect.poll(checkedNames).toEqual(["En agence"]);
		// when
		await userEvent.click(radio("À domicile"));
		await userEvent.click(radio("En agence"));
		await userEvent.keyboard("{ArrowDown}");
		await submit();
		// then
		expect(checkedNames()).toEqual(["En agence"]);
		expect(sent[0]?.get("livraison")).toBe("agence");
		await expect.element(page.getByRole("radiogroup")).toHaveAttribute("aria-readonly", "true");
		expect(field.value).toBe("agence");
	});

	it("dit à un lecteur d'écran qu'un choix est obligatoire", async () => {
		// when
		await addForm(createGroup({ required: true }));
		// then
		await expect.element(page.getByRole("radiogroup")).toHaveAttribute("aria-required", "true");
	});

	it("suit un changement de sens", async () => {
		// given
		const { field } = await addForm(createGroup());
		const tops = () => new Set(Array.from(field.querySelectorAll("ads-radio"), (option) => option.offsetTop)).size;
		expect(tops()).toBe(3);
		// when
		field.orientation = "horizontal";
		// then
		await expect.poll(tops).toBe(1);
		expect(field.querySelector("ads-radio")?.hasAttribute("data-wa-radio-horizontal")).toBe(true);
	});

	it("offre des cibles d'au moins 24 pixels, même petites", async () => {
		// when
		const { field } = await addForm(createGroup({ size: "small" }));
		// then
		await expect.poll(() => field.querySelector("ads-radio")?.getAttribute("size")).toBe("small");
		expect(radio("En agence").element().getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
	});

	it("en boutons et couleurs forcées, distingue l'option choisie", async () => {
		// given
		await emulateMedia({ "forced-colors": "active" });
		const { field } = await addForm(createGroup({}, "agence"));
		for (const option of field.querySelectorAll("ads-radio")) option.appearance = "button";
		// when
		await expect.poll(checkedNames).toEqual(["En agence"]);
		// then
		const background = (name: string) => getComputedStyle(radio(name).element()).backgroundColor;
		await expect.poll(() => background("En agence")).not.toBe(background("À domicile"));
	});

	it("en lecture seule, garde son choix même si l'option contient un élément, et laisse les autres touches", async () => {
		// given
		const content = `<ads-radio value="a">A</ads-radio><ads-radio value="b"><strong>Deux</strong></ads-radio>`;
		const { field } = await addForm(createGroup({ readonly: true }, "a", content));
		const keys: boolean[] = [];
		document.body.addEventListener("keydown", (event) => keys.push(event.defaultPrevented));
		// when
		await userEvent.click(page.getByText("Deux"));
		await userEvent.keyboard("{Escape}");
		// then
		expect(field.value).toBe("a");
		await expect.poll(checkedNames).toEqual(["A"]);
		expect(keys).toEqual([false]);
	});

	it.each([
		{
			change: "sa première option est désactivée",
			act: (radios: AdsRadio[]) => {
				if (radios[0]) radios[0].disabled = true;
			},
		},
		{
			change: "ses options sont désactivées puis réactivées",
			act: (radios: AdsRadio[]) => {
				for (const option of radios) option.disabled = true;
				setTimeout(() => {
					for (const option of radios) option.disabled = false;
				});
			},
		},
		{
			change: "il est déplacé",
			act: (radios: AdsRadio[]) => {
				const form = radios[0]?.closest("form");
				if (form) document.body.append(form);
			},
		},
	])("s'atteint avec Tab, une seule fois, quand $change", async ({ act }) => {
		// given
		const { field } = await addForm(createGroup());
		const radios = Array.from(field.querySelectorAll("ads-radio"));
		await expect.poll(() => radios.filter((option) => option.tabIndex === 0)).toHaveLength(1);
		// when
		act(radios);
		await new Promise((resolve) => setTimeout(resolve));
		// then
		await expect.poll(() => radios.filter((option) => option.tabIndex === 0 && !option.disabled)).toHaveLength(1);
		expect(radios.filter((option) => option.tabIndex === 0)).toHaveLength(1);
	});

	it.each([
		{
			change: "retirée",
			act: (option: AdsRadio) => {
				option.remove();
			},
		},
		{
			change: "désactivée",
			act: (option: AdsRadio) => {
				option.disabled = true;
			},
		},
	])("obligatoire, ne s'envoie pas avec une option choisie puis $change", async ({ act }) => {
		// given
		const { field, sent, submit } = await addForm(createGroup({ required: true }, "agence"));
		await expect.poll(checkedNames).toEqual(["En agence"]);
		const chosen = field.querySelector("ads-radio");
		// when
		if (chosen) act(chosen);
		await new Promise((resolve) => setTimeout(resolve));
		await submit();
		// then
		expect(sent).toHaveLength(0);
	});

	it("obligatoire, accepte une option « Aucune » sans valeur", async () => {
		// given
		const content = `<ads-radio value="">Aucune</ads-radio><ads-radio value="a">A</ads-radio>`;
		const { sent, submit } = await addForm(createGroup({ required: true }, undefined, content));
		// when
		await userEvent.click(radio("Aucune"));
		await submit();
		// then
		expect(sent).toHaveLength(1);
	});

	it("réactivé avec son fieldset, laisse désactivée l'option désactivée entre-temps", async () => {
		// given
		const { field, form } = await addForm(createGroup());
		const fieldset = form.appendChild(document.createElement("fieldset"));
		fieldset.append(field);
		fieldset.disabled = true;
		const option = field.querySelector("ads-radio");
		// when
		if (option) option.disabled = true;
		fieldset.disabled = false;
		await field.updateComplete;
		// then
		expect(option?.disabled).toBe(true);
		await expect.element(radio("À domicile")).toHaveAttribute("aria-disabled", "false");
	});
});
