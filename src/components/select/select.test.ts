import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { testFieldContract } from "../../testing/field-contract.js";
import { addForm, shownError } from "../../testing/form.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "./select.js";
import type { AdsOption } from "../option/option.js";
import type { AdsSelect } from "./select.js";

const options = `
	<ads-option value="charpente">Charpente</ads-option>
	<ads-option value="menuiserie">Menuiserie</ads-option>
	<ads-option value="plomberie">Plomberie</ads-option>
	<ads-option value="toiture">Toiture</ads-option>
	<ads-option value="vitrerie">Vitrerie</ads-option>`;

function createSelect(properties: Partial<AdsSelect> = {}, content = options): AdsSelect {
	const field = document.createElement("ads-select");
	field.innerHTML = content;
	return Object.assign(field, { label: "Métier", name: "metier", ...properties });
}

const combobox = () => page.getByRole("combobox", { name: "Métier" });
const option = (name: string) => page.getByRole("option", { name });
const tagTexts = (field: AdsSelect) =>
	Array.from(field.shadowRoot?.querySelectorAll("wa-tag") ?? [], (tag) => tag.textContent.trim());

async function openList(field: AdsSelect): Promise<void> {
	const opened = new Promise((resolve) => {
		field.addEventListener("ads-after-show", resolve, { once: true });
	});
	await userEvent.click(combobox());
	await opened;
}

describe("ads-select", () => {
	testFieldContract({
		tag: "ads-select",
		role: "combobox",
		content: options,
		fill: async (field) => {
			await userEvent.click(page.elementLocator(field).getByRole("combobox"));
			await userEvent.click(page.elementLocator(field).getByRole("option").first());
		},
		filled: "charpente",
		initial: { attributes: { value: "plomberie" }, content: options, value: "plomberie" },
		control: "input",
		requiredMessage: { fr: "Choisissez une option", en: "Choose an option" },
		texts: ["label", "#hint", ".display-input"],
	});

	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		setMode(undefined);
		await emulateMedia({});
	});

	it("se ferme et affiche l'option cliquée, en le disant une fois à l'application", async () => {
		// given
		const { field } = await addForm(createSelect());
		const events: string[] = [];
		for (const name of ["ads-show", "ads-after-show", "ads-hide", "ads-after-hide", "input", "change"]) {
			field.addEventListener(name, () => events.push(name));
		}
		await openList(field);
		// when
		await userEvent.click(option("Plomberie"));
		// then
		await expect.element(combobox()).toHaveValue("Plomberie");
		await expect.poll(() => combobox().element().matches(":focus")).toBe(true);
		expect(field.value).toBe("plomberie");
		await expect.poll(() => events.at(-1)).toBe("ads-after-hide");
		expect(events.toSorted()).toEqual(
			["ads-show", "ads-after-show", "ads-hide", "ads-after-hide", "input", "change"].toSorted(),
		);
	});

	it("s'ouvre, avance et choisit au clavier", async () => {
		// given
		const { field } = await addForm(createSelect());
		field.focus();
		// when
		await userEvent.keyboard("{ArrowDown}");
		await expect.element(option("Charpente")).toHaveFocus();
		await userEvent.keyboard("{ArrowDown}{Enter}");
		// then
		await expect.element(combobox()).toHaveValue("Menuiserie");
		await expect.poll(() => combobox().element().matches(":focus")).toBe(true);
		await expect.element(combobox()).toHaveAttribute("aria-expanded", "false");
	});

	it("rend active la première option qui commence par la lettre tapée", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openList(field);
		// when
		await userEvent.keyboard("p");
		// then
		await expect.element(option("Plomberie")).toHaveFocus();
	});

	it("se ferme avec Échap sans changer la valeur", async () => {
		// given
		const { field } = await addForm(createSelect({ value: "toiture" }));
		await openList(field);
		// when
		await userEvent.keyboard("{ArrowDown}{Escape}");
		// then
		await expect.poll(() => field.open).toBe(false);
		expect(field.value).toBe("toiture");
		await expect.poll(() => combobox().element().matches(":focus")).toBe(true);
	});

	it("reste ouvert quand l'application annule la fermeture", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openList(field);
		field.addEventListener("ads-hide", (event) => {
			event.preventDefault();
		});
		// when
		await userEvent.keyboard("{Escape}");
		await field.updateComplete;
		// then
		expect(field.open).toBe(true);
	});

	it("ne dit pas à l'application que le focus est sorti quand il passe aux options", async () => {
		// given
		const { field } = await addForm(createSelect());
		const heard: string[] = [];
		field.addEventListener("focus", () => heard.push("focus"));
		field.addEventListener("blur", () => heard.push("blur"));
		// when
		await openList(field);
		await expect.element(option("Charpente")).toHaveFocus();
		// then
		expect(heard).toEqual(["focus"]);
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => field.open).toBe(false);
		expect(heard).toEqual(["focus", "blur"]);
	});

	it("à choix multiple, reste ouvert et montre chaque choix dans une étiquette à retirer", async () => {
		// given
		const { field, sent, submit } = await addForm(createSelect({ multiple: true }));
		await openList(field);
		// when
		for (const name of ["Toiture", "Charpente", "Plomberie"]) await userEvent.click(option(name));
		// then
		expect(field.open).toBe(true);
		await expect.poll(() => tagTexts(field)).toEqual(["Toiture", "Charpente", "Plomberie"]);
		// when
		await userEvent.click(page.getByRole("button", { name: "Retirer Charpente" }));
		// then
		await expect.poll(() => tagTexts(field)).toEqual(["Toiture", "Plomberie"]);
		expect(field.value).toEqual(["toiture", "plomberie"]);
		// when
		await userEvent.keyboard("{Escape}");
		await expect.poll(() => field.open).toBe(false);
		await submit();
		// then
		expect(sent[0]?.getAll("metier")).toEqual(["toiture", "plomberie"]);
	});

	it("obligatoire à choix multiple, n'accepte pas que tous les choix soient retirés", async () => {
		// given
		const content = options.replace('value="toiture"', 'value="toiture" selected');
		const { field, sent, submit } = await addForm(createSelect({ multiple: true, required: true }, content));
		// when
		await userEvent.click(page.getByRole("button", { name: "Retirer Toiture" }));
		await submit();
		// then
		expect(sent).toHaveLength(0);
		await expect.poll(() => shownError(field)).toBe("Choisissez une option");
	});

	it("limite les étiquettes affichées et compte les autres", async () => {
		// given
		const content = options.replaceAll("<ads-option", "<ads-option selected");
		// when
		const { field } = await addForm(createSelect({ multiple: true, maxOptionsVisible: 2 }, content));
		// then
		await expect.poll(() => tagTexts(field)).toEqual(["Charpente", "Menuiserie", "+3"]);
	});

	it("s'efface d'un bouton atteint au clavier, et le dit à l'application", async () => {
		// given
		const { field } = await addForm(createSelect({ withClear: true, value: "toiture" }));
		const change = vi.fn();
		field.addEventListener("change", change);
		await field.updateComplete;
		field.focus();
		// when
		await userEvent.tab();
		await expect.poll(() => page.getByRole("button", { name: "Effacer" }).element().matches(":focus")).toBe(true);
		await userEvent.keyboard("{Enter}");
		// then
		await expect.element(combobox()).toHaveValue("");
		expect(field.value).toBeNull();
		await expect.poll(() => change).toHaveBeenCalledOnce();
		await expect.poll(() => combobox().element().matches(":focus")).toBe(true);
	});

	it("lit une option désactivée sans permettre de la choisir", async () => {
		// given
		const content = options.replace('value="menuiserie"', 'value="menuiserie" disabled');
		const { field } = await addForm(createSelect({}, content));
		await openList(field);
		// when
		await userEvent.keyboard("{ArrowDown}{Enter}");
		await userEvent.click(option("Menuiserie"), { force: true });
		// then
		await expect.element(option("Menuiserie")).toHaveFocus();
		await expect.element(option("Menuiserie")).toHaveAttribute("aria-disabled", "true");
		expect(field.value).toBeNull();
	});

	it.each([
		{ lang: "fr", message: "Aucune option" },
		{ lang: "en", message: "No options" },
	])("sans option, affiche et annonce : $message", async ({ lang, message }) => {
		// given
		document.documentElement.lang = lang;
		const { field } = await addForm(createSelect({}, ""));
		const status = page.getByRole("status");
		await expect.element(status).toHaveTextContent("");
		// when
		await openList(field);
		// then
		await expect.element(status).toHaveTextContent(message);
		await expect.element(page.elementLocator(field.popup).getByText(message)).toBeVisible();
	});

	it.each([
		{
			source: "l'attribut",
			give: (field: AdsSelect) => {
				field.setAttribute("value", "plomberie");
			},
		},
		{
			source: "la propriété",
			give: (field: AdsSelect) => {
				field.value = "plomberie";
			},
		},
	])("choisit l'option donnée par $source quand elle arrive après", async ({ give }) => {
		// given
		const field = createSelect({}, "");
		give(field);
		await addForm(field);
		// when
		field.innerHTML = options;
		// then
		await expect.element(combobox()).toHaveValue("Plomberie");
		expect(field.value).toBe("plomberie");
	});

	it("oublie une option active retirée par l'application", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openList(field);
		await userEvent.keyboard("{Escape}");
		await expect.poll(() => field.open).toBe(false);
		field.replaceChildren();
		await field.updateComplete;
		// when
		await openList(field);
		await userEvent.keyboard("{Enter}");
		// then
		expect(field.value).toBeNull();
	});

	it("en lecture seule, ne s'ouvre pas, garde son choix et l'envoie", async () => {
		// given
		const properties = { readonly: true, withClear: true, value: "toiture" };
		const { field, sent, submit } = await addForm(createSelect(properties));
		// when
		await userEvent.click(combobox());
		await userEvent.keyboard("{ArrowDown}{Enter}");
		await field.updateComplete;
		// then
		expect(field.open).toBe(false);
		await expect.element(combobox()).toHaveAttribute("aria-readonly", "true");
		await expect.element(page.getByRole("button", { name: "Effacer" })).not.toBeInTheDocument();
		// when
		await submit();
		// then
		expect(sent[0]?.get("metier")).toBe("toiture");
	});

	it("s'affiche ouvert avec l'attribut open, et garde sa liste dans l'écran", async () => {
		// given
		await page.viewport(320, 300);
		const many = Array.from(
			{ length: 40 },
			(_, index) => `<ads-option value="${String(index)}">${"Métier ".repeat(12)}</ads-option>`,
		);
		const field = createSelect({}, many.join(""));
		field.setAttribute("open", "");
		// when
		await addForm(field);
		// then
		const list = () => field.shadowRoot?.querySelector(".listbox")?.getBoundingClientRect();
		await expect.poll(() => list()?.height ?? 0).toBeGreaterThan(0);
		await expect.poll(() => list()?.bottom ?? Infinity).toBeLessThanOrEqual(300);
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it.each(modes)("garde ses options lisibles, active ou non : %s", async (mode) => {
		// given
		setMode(mode);
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		const { field } = await addForm(createSelect());
		// when
		await openList(field);
		// then
		for (const name of ["Charpente", "Menuiserie"]) {
			const label = option(name).element().shadowRoot?.querySelector(".label");
			expect(label && textContrast(label), name).toBeGreaterThanOrEqual(4.5);
		}
	});

	it("distingue l'option active en couleurs forcées", async () => {
		// given
		await emulateMedia({ "forced-colors": "active" });
		const { field } = await addForm(createSelect());
		// when
		await openList(field);
		// then
		const background = (name: string) => getComputedStyle(option(name).element()).backgroundColor;
		await expect.poll(() => background("Charpente")).not.toBe(background("Menuiserie"));
	});

	it("ne garde pas comme choix une option désactivée depuis", async () => {
		// given
		const { field, submit, sent } = await addForm(createSelect({ required: true }));
		field.value = "plomberie";
		await expect.element(page.getByRole("combobox")).toHaveValue("Plomberie");
		const chosen = field.querySelector<AdsOption>("ads-option[value='plomberie']");
		if (!chosen) throw new Error("Option absente");
		// when
		chosen.disabled = true;
		// then
		await expect.element(page.getByRole("combobox")).toHaveValue("");
		await submit();
		expect(sent).toHaveLength(0);
		expect(shownError(field)).toBe("Choisissez une option");
		// when
		chosen.disabled = false;
		// then
		await expect.element(page.getByRole("combobox")).toHaveValue("Plomberie");
		await submit();
		expect(sent.at(-1)?.getAll("metier")).toEqual(["plomberie"]);
	});

	it("n'affiche pas d'étiquette pour une option de départ désactivée", async () => {
		// when
		const { field } = await addForm(
			createSelect(
				{ multiple: true },
				`<ads-option value="a" selected disabled>Alpha</ads-option><ads-option value="b" selected>Beta</ads-option>`,
			),
		);
		// then
		await expect.poll(() => tagTexts(field)).toEqual(["Beta"]);
		expect(field.value).toEqual(["b"]);
	});

	it("s'efface quand l'application lui donne null, même avec un choix de départ", async () => {
		// given
		const field = createSelect();
		field.setAttribute("value", "plomberie");
		await addForm(field);
		await expect.element(combobox()).toHaveValue("Plomberie");
		// when
		field.value = null;
		// then
		await expect.element(combobox()).toHaveValue("");
		expect(field.value).toBeNull();
	});

	it("donne au navigateur un état à rendre quand il est effacé", async () => {
		// given
		const { field } = await addForm(createSelect({ value: "plomberie" }));
		const setFormValue = vi.spyOn(ElementInternals.prototype, "setFormValue");
		// when
		field.value = null;
		// then
		await expect.poll(() => setFormValue.mock.lastCall).toEqual([null, ""]);
		setFormValue.mockRestore();
	});

	it.each(["clic", "Entrée"])(
		"ne dit rien à l'application quand l'option choisie est reprise : %s",
		async (gesture) => {
			// given
			const { field } = await addForm(createSelect({ value: "plomberie" }));
			const change = vi.fn();
			field.addEventListener("input", change);
			field.addEventListener("change", change);
			const closed = new Promise((resolve) => {
				field.addEventListener("ads-after-hide", resolve, { once: true });
			});
			await openList(field);
			// when
			if (gesture === "clic") await userEvent.click(option("Plomberie"));
			else await userEvent.keyboard("{Enter}");
			await closed;
			// then
			expect(change).not.toHaveBeenCalled();
		},
	);

	it("n'affiche que le texte de l'option, sans ses slots, et le suit s'il change", async () => {
		// given
		const { field } = await addForm(
			createSelect(
				{ value: "a" },
				`<ads-option value="a"><span slot="start">Icône</span>Alpha<span slot="end">12 €</span></ads-option>`,
			),
		);
		await expect.element(combobox()).toHaveValue("Alpha");
		// when
		const text = Array.from(field.querySelector("ads-option")?.childNodes ?? []).find((node) => node instanceof Text);
		if (text) text.data = "Omega";
		// then
		await expect.element(combobox()).toHaveValue("Omega");
	});

	it("suit la langue pour le nombre de choix", async () => {
		// given
		const { field } = await addForm(createSelect({ multiple: true, value: ["toiture", "vitrerie"] }));
		await expect.element(combobox()).toHaveValue("2 options sélectionnées");
		// when
		field.lang = "en";
		// then
		await expect.element(combobox()).toHaveValue("2 options selected");
	});

	it("rend le focus à une option de la liste quand l'option active est retirée", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openList(field);
		await userEvent.keyboard("{ArrowDown}");
		await expect.element(option("Menuiserie")).toHaveFocus();
		// when
		field.querySelector("ads-option[value='menuiserie']")?.remove();
		// then
		await expect.element(option("Charpente")).toHaveFocus();
	});

	it("rend le focus au champ quand toutes les options sont retirées", async () => {
		// given
		const { field } = await addForm(createSelect());
		await openList(field);
		// when
		field.replaceChildren();
		// then
		await expect.poll(() => combobox().element().matches(":focus")).toBe(true);
	});

	it("se ferme et refuse tout choix dès qu'il passe en lecture seule", async () => {
		// given
		const { field } = await addForm(createSelect({ value: "toiture" }));
		field.addEventListener("ads-hide", (event) => {
			event.preventDefault();
		});
		await openList(field);
		// when
		field.readonly = true;
		// then
		await expect.poll(() => page.getByRole("option").elements()).toHaveLength(0);
		expect(field.open).toBe(false);
		expect(field.value).toBe("toiture");
		expect(combobox().element().matches(":focus")).toBe(true);
	});

	it("envoie ses choix sous son nouveau nom", async () => {
		// given
		const { field, submit, sent } = await addForm(createSelect({ multiple: true, value: ["toiture"] }));
		// when
		field.name = "corps";
		await submit();
		// then
		expect(sent.at(-1)?.getAll("corps")).toEqual(["toiture"]);
	});

	it.each([
		{ multiple: false, expected: null },
		{ multiple: true, expected: [] },
	])("oublie un ancien choix retiré de la liste dès qu'un autre est fait (multiple : $multiple)", async (scene) => {
		// given
		const { field } = await addForm(createSelect({ multiple: scene.multiple, value: "charpente" }));
		field.innerHTML = `<ads-option value="plomberie">Plomberie</ads-option>`;
		await openList(field);
		await userEvent.click(option("Plomberie"));
		// when
		field.innerHTML = `<ads-option value="charpente">Charpente</ads-option>`;
		// then
		await expect.poll(() => field.getAllOptions().map(({ value }) => value)).toEqual(["charpente"]);
		expect(field.value).toEqual(scene.expected);
	});
});
