import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import type { FormFieldElement } from "../form-field.js";
import { modes, setMode, textContrast } from "./contrast.js";
import { addForm, shownError } from "./form.js";
import "./theme.js";

type ContractField = FormFieldElement & { disabled: boolean; required: boolean };

interface FieldContract {
	tag: keyof HTMLElementTagNameMap;
	role: "textbox" | "slider" | "button" | "spinbutton" | "checkbox" | "switch" | "radiogroup" | "group" | "combobox";
	/** Ce que l'utilisateur fait pour remplir le champ, et la valeur alors envoyée. */
	fill: (field: HTMLElement) => Promise<void>;
	filled: string;
	/** Attributs et contenu d'un champ déjà rempli, et sa valeur envoyée. */
	initial: { attributes: Record<string, string>; content?: string; value: string };
	/** Le libellé est le contenu du champ, et non son attribut « label ». */
	isLabelledByContent?: boolean;
	/** Contenu d'un champ vide : les options d'une liste. */
	content?: string;
	/** Ce qu'un champ vide lit avant son aide. */
	emptyDescription?: string;
	/** Élément désactivé avec le champ, en lui ou dans son contenu. */
	control: string;
	/** Absent quand le champ a toujours une valeur : `required` n'a alors pas d'effet. */
	requiredMessage?: { fr: string; en: string };
	/** Textes dont le contraste est mesuré, dans le champ. */
	texts: string[];
}

/** Rejoue sur un champ les tests du contrat commun (ADR-008). */
export function testFieldContract(contract: FieldContract): void {
	const { tag, role, fill, filled, initial, control } = contract;

	function create(attributes: Record<string, string> = {}, content = contract.content ?? ""): ContractField {
		const field = document.createElement(tag) as unknown as ContractField;
		field.innerHTML = content;
		for (const [name, value] of Object.entries({ label: "Adresse", name: "adresse", ...attributes })) {
			if (name === "label" && contract.isLabelledByContent) field.textContent = value;
			else field.setAttribute(name, value);
		}
		return field;
	}
	const createFilled = (attributes: Record<string, string> = {}) =>
		create({ ...initial.attributes, ...attributes }, initial.content);
	const read = contract.emptyDescription ? `${contract.emptyDescription} ` : "";
	const named = () => page.getByRole(role, { name: "Adresse", exact: true });
	const isDisabled = (field: HTMLElement) =>
		(field.shadowRoot?.querySelector(control) ?? field.querySelector(control))?.matches(
			":disabled, [aria-disabled='true']",
		);

	describe("respecte le contrat des champs", () => {
		beforeEach(async () => {
			document.documentElement.removeAttribute("lang");
			await page.viewport(800, 600);
		});
		afterEach(() => {
			document.body.replaceChildren();
			setMode(undefined);
			vi.restoreAllMocks();
		});

		it("se lit avec son libellé, puis son aide", async () => {
			// when
			await addForm(create({ hint: "Rue et numéro" }));
			// then
			await expect.element(named()).toHaveAccessibleDescription(`${read}Rue et numéro`);
		});

		it.skipIf(contract.isLabelledByContent)("masque son libellé, qu'un lecteur d'écran lit toujours", async () => {
			// when
			const { field } = await addForm(create({ "without-label": "" }));
			// then
			const label = field.shadowRoot?.querySelector('[part~="form-control-label"], #label');
			expect(label?.getBoundingClientRect().height).toBeLessThanOrEqual(1);
			await expect.element(named()).toBeInTheDocument();
		});

		it("affiche l'erreur de l'application, reliée au champ, sans bloquer l'envoi", async () => {
			// given
			const { field, sent, submit } = await addForm(create({ hint: "Rue et numéro", error: "Valeur refusée" }));
			// then
			expect(shownError(field)).toBe("Valeur refusée");
			await expect.element(named()).toHaveAccessibleDescription(`${read}Rue et numéro Valeur refusée`);
			// when
			await submit();
			// then
			expect(sent).toHaveLength(1);
		});

		it("envoie sa valeur sous son nom", async () => {
			// given
			const { field, sent, submit } = await addForm(create());
			// when
			await fill(field);
			await submit();
			// then
			expect(sent[0]?.getAll("adresse")).toEqual([filled]);
		});

		it("revient à sa valeur de départ, sans erreur, à la remise à zéro", async () => {
			// given
			const { field, form, sent, submit } = await addForm(createFilled({ required: "" }));
			await fill(field);
			field.reportValidity();
			const input = vi.fn();
			field.addEventListener("input", input);
			// when
			form.reset();
			await field.updateComplete;
			await submit();
			// then
			expect(sent[0]?.getAll("adresse")).toEqual([initial.value]);
			expect(input).not.toHaveBeenCalled();
		});

		it.each(["field", "fieldset"])("désactivé par $0, ne s'envoie pas, et redevient modifiable", async (source) => {
			// given
			const { field, form, sent, submit } = await addForm(createFilled());
			const fieldset = document.createElement("fieldset");
			form.prepend(fieldset);
			fieldset.append(field);
			const target = source === "field" ? field : fieldset;
			// when
			target.disabled = true;
			await field.updateComplete;
			// then
			expect(isDisabled(field)).toBe(true);
			await submit();
			expect(sent[0]?.has("adresse")).toBe(false);
			// when
			target.disabled = false;
			await field.updateComplete;
			// then
			expect(isDisabled(field)).toBe(false);
		});

		it("désactivé par l'application, le reste quand son fieldset ne l'est plus", async () => {
			// given
			const { field, form } = await addForm(create());
			const fieldset = form.appendChild(document.createElement("fieldset"));
			fieldset.disabled = true;
			fieldset.append(field);
			await field.updateComplete;
			// when
			field.disabled = true;
			await field.updateComplete;
			fieldset.disabled = false;
			await field.updateComplete;
			// then
			expect(isDisabled(field)).toBe(true);
		});

		it("réactivé par l'application dans un fieldset désactivé, reste désactivé", async () => {
			// given
			const { field, form } = await addForm(create({ disabled: "" }));
			const fieldset = form.appendChild(document.createElement("fieldset"));
			fieldset.disabled = true;
			fieldset.append(field);
			await field.updateComplete;
			// when
			field.disabled = false;
			await field.updateComplete;
			// then
			expect(isDisabled(field)).toBe(true);
		});

		it("avertit sans libellé", async () => {
			// given
			const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
			await addForm(create());
			expect(warn).not.toHaveBeenCalled();
			// when
			await addForm(create({ label: "" }));
			// then
			expect(warn).toHaveBeenCalledOnce();
		});

		it("tient dans un écran de 320 px avec un long libellé", async () => {
			// given
			await page.viewport(320, 640);
			// when
			await addForm(create({ required: "", label: "Anticonstitutionnellement".repeat(3) }));
			// then
			expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		});

		it.each(modes)("reste lisible : %s", async (mode) => {
			// given
			setMode(mode);
			// when
			const { field } = await addForm(createFilled({ hint: "Rue", error: "Refusée" }));
			// then
			for (const selector of [...contract.texts, "ads-field-error"]) {
				const element = field.shadowRoot?.querySelector(selector);
				if (!element) throw new Error(`Élément absent : ${selector}`);
				expect(textContrast(element), selector).toBeGreaterThanOrEqual(4.5);
			}
		});

		if (!contract.requiredMessage) return;
		const { requiredMessage } = contract;

		it("montre l'erreur de l'application avant celle de la validation", async () => {
			// given
			const { field, submit } = await addForm(create({ required: "", error: "Valeur refusée" }));
			// when
			await submit();
			// then
			expect(shownError(field)).toBe("Valeur refusée");
			// when
			field.error = "";
			await field.updateComplete;
			// then
			expect(shownError(field)).toBe(requiredMessage.fr);
		});

		it("obligatoire et vide, bloque l'envoi, prend le focus et l'explique", async () => {
			// given
			const { field, form, sent, submit } = await addForm(create({ required: "" }));
			const fieldset = document.createElement("fieldset");
			form.prepend(fieldset);
			fieldset.append(field);
			const second = form.appendChild(create({ required: "", label: "Ville", name: "ville" }));
			await second.updateComplete;
			expect(shownError(field)).toBe("");
			// when
			await submit();
			// then
			expect(sent).toHaveLength(0);
			await expect.poll(() => field.matches(":focus-within")).toBe(true);
			await expect.poll(() => shownError(field)).toBe(requiredMessage.fr);
			expect(shownError(second)).toBe(requiredMessage.fr);
		});

		it("invalide avant un champ natif, garde le focus à l'envoi", async () => {
			// given
			const { field, form, submit } = await addForm(create({ required: "" }));
			const native = form.appendChild(document.createElement("input"));
			native.required = true;
			// when
			await submit();
			await new Promise((resolve) => setTimeout(resolve));
			// then
			expect(field.matches(":focus-within")).toBe(true);
		});

		it("invalide, laisse l'application placer le focus ailleurs, sur un résumé des erreurs par exemple", async () => {
			// given
			const { form } = await addForm(create({ required: "" }));
			const summary = document.body.appendChild(document.createElement("h2"));
			summary.tabIndex = -1;
			// when
			form.reportValidity();
			summary.focus();
			await new Promise((resolve) => setTimeout(resolve));
			// then
			expect(document.activeElement).toBe(summary);
		});

		it.each([
			{
				change: "devenu obligatoire",
				attributes: {},
				act: (field: ContractField) => {
					field.required = true;
				},
			},
			{
				change: "obligatoire et réactivé",
				attributes: { required: "", disabled: "" },
				act: (field: ContractField) => {
					field.disabled = false;
				},
			},
		])("$change par l'application, bloque l'envoi s'il est vide", async ({ attributes, act }) => {
			// given
			const { field, sent, submit } = await addForm(create(attributes));
			// when
			act(field);
			await field.updateComplete;
			await submit();
			// then
			expect(sent).toHaveLength(0);
		});

		it("n'est plus obligatoire dès que l'application le dit", async () => {
			// given
			const { field, sent, submit } = await addForm(create({ required: "" }));
			// when
			field.required = false;
			await field.updateComplete;
			await submit();
			// then
			expect(sent).toHaveLength(1);
		});

		it("traversé au clavier sans être modifié, n'émet pas invalid", async () => {
			// given
			const { field } = await addForm(create({ required: "" }));
			const invalid = vi.fn();
			field.addEventListener("invalid", invalid);
			// when
			field.focus();
			await userEvent.tab();
			await userEvent.tab();
			await field.updateComplete;
			// then
			expect(shownError(field)).toBe("");
			expect(invalid).not.toHaveBeenCalled();
		});

		it("vérifié seul, prend le focus même après un autre champ invalide", async () => {
			// given
			const { form } = await addForm(create({ required: "" }));
			const second = form.appendChild(create({ required: "" }));
			await second.updateComplete;
			// when
			second.reportValidity();
			// then
			expect(second.matches(":focus-within")).toBe(true);
		});

		it("oublie son erreur de validation à la remise à zéro", async () => {
			// given
			const { field, form, submit } = await addForm(create({ required: "" }));
			await submit();
			await expect.poll(() => shownError(field)).toBe(requiredMessage.fr);
			// when
			form.reset();
			// then
			await expect.poll(() => shownError(field)).toBe("");
		});

		it.each([
			{ pageLang: "fr", own: "", expected: requiredMessage.fr },
			{ pageLang: "en", own: "", expected: requiredMessage.en },
			{ pageLang: "en", own: "fr", expected: requiredMessage.fr },
		])("explique l'erreur dans la langue de la page ($pageLang) ou la sienne ($own)", async (languages) => {
			// given
			document.documentElement.lang = languages.pageLang;
			const { field } = await addForm(create({ required: "", lang: languages.own }));
			// when
			field.reportValidity();
			// then
			await expect.poll(() => shownError(field)).toBe(languages.expected);
		});
	});
}
