import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./page-title.js";
import type { AdsPageTitle } from "./page-title.js";

const actions = `<button slot="actions">Archiver</button><button slot="actions">Modifier</button>`;

async function addPageTitle(options: Partial<AdsPageTitle> = {}, content = ""): Promise<AdsPageTitle> {
	const pageTitle = Object.assign(document.createElement("ads-page-title"), { title: "Mes chantiers", ...options });
	pageTitle.innerHTML = content;
	document.body.append(pageTitle);
	await pageTitle.updateComplete;
	return pageTitle;
}

const heading = () => page.getByRole("heading");

describe("ads-page-title", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		vi.restoreAllMocks();
	});

	it("est un titre de niveau 1 par défaut", async () => {
		// when
		await addPageTitle();
		// then
		await expect.element(page.getByRole("heading", { name: "Mes chantiers", level: 1, exact: true })).toBeVisible();
	});

	it.each([
		{ level: 0, expected: 1 },
		{ level: 1, expected: 1 },
		{ level: 2, expected: 2 },
		{ level: 6, expected: 6 },
		{ level: 7, expected: 6 },
		{ level: Number.NaN, expected: 1 },
	])("annonce le niveau $expected pour level $level, avec la même apparence", async ({ level, expected }) => {
		// given
		await addPageTitle();
		const { fontSize } = getComputedStyle(heading().element());
		document.body.replaceChildren();
		// when
		await addPageTitle({ level });
		// then
		await expect.element(page.getByRole("heading", { level: expected })).toBeVisible();
		expect(getComputedStyle(heading().element()).fontSize).toBe(fontSize);
	});

	it("émet ads-back quand « Retour » est activé au clavier", async () => {
		// given
		const pageTitle = await addPageTitle({ withBack: true });
		const handleBack = vi.fn();
		pageTitle.addEventListener("ads-back", handleBack);
		await expect.element(page.getByRole("button", { name: "Retour" })).toBeVisible();
		// when
		await userEvent.tab();
		await userEvent.keyboard("{Enter}");
		// then
		expect(handleBack).toHaveBeenCalledOnce();
	});

	it("n'a pas de bouton de retour par défaut", async () => {
		// when
		await addPageTitle();
		// then
		expect(page.getByRole("button").elements()).toHaveLength(0);
	});

	it("laisse le surtitre et le chapeau hors du titre", async () => {
		// when
		await addPageTitle({ eyebrow: "Atelier", lede: "Ceux en cours." });
		// then
		await expect.element(page.getByText("Atelier")).toBeVisible();
		await expect.element(page.getByText("Ceux en cours.")).toBeVisible();
		await expect.element(page.getByRole("heading", { name: "Mes chantiers", exact: true })).toBeVisible();
	});

	it("passe au clavier du retour aux actions, placées après le titre", async () => {
		// given
		await addPageTitle({ withBack: true }, actions);
		const visited: string[] = [];
		// when
		for (let step = 0; step < 3; step++) {
			await userEvent.tab();
			visited.push(document.activeElement?.localName === "button" ? document.activeElement.textContent : "retour");
		}
		// then
		expect(visited).toEqual(["retour", "Archiver", "Modifier"]);
		const action = page.getByRole("button", { name: "Archiver" }).element().getBoundingClientRect();
		expect(action.left).toBeGreaterThan(heading().element().getBoundingClientRect().left);
	});

	it("passe un titre long à la ligne et les actions dessous à 320 px", async () => {
		// given
		await page.viewport(320, 600);
		// when
		const title = "Rénovation de la copropriété Anticonstitutionnellement, bâtiment principal";
		await addPageTitle({ title }, actions);
		// then
		const { bottom } = heading().element().getBoundingClientRect();
		for (const name of ["Archiver", "Modifier"]) {
			expect(page.getByRole("button", { name }).element().getBoundingClientRect().top).toBeGreaterThanOrEqual(bottom);
		}
		expect(document.documentElement.scrollWidth).toBe(320);
	});

	it("passe à la ligne un long libellé de retour à 320 px", async () => {
		// given
		await page.viewport(320, 600);
		// when
		await addPageTitle({ withBack: true, backLabel: "Retour à la liste de tous les chantiers de rénovation" });
		// then
		await expect.element(page.getByRole("button")).toBeVisible();
		expect(document.documentElement.scrollWidth).toBe(320);
	});

	it("garde son titre quand un composant de l'application transmet un slot vide", async () => {
		// given
		const wrapper = document.body.appendChild(document.createElement("div"));
		const root = wrapper.attachShadow({ mode: "open" });
		// when
		root.innerHTML = `<ads-page-title title="Secours"><slot name="titre" slot="title"></slot></ads-page-title>`;
		// then
		await expect.element(page.getByRole("heading", { name: "Secours" })).toBeVisible();
		// when
		wrapper.innerHTML = `<em slot="titre">Rue des Lilas</em>`;
		// then
		await expect.element(page.getByRole("heading", { name: "Rue des Lilas", exact: true })).toBeVisible();
	});

	it("laisse à l'application les événements de ses actions, et garde ceux de son icône", async () => {
		// given
		const heard = vi.fn();
		document.body.addEventListener("wa-load", heard);
		const pageTitle = await addPageTitle({ withBack: true }, actions);
		const icon = pageTitle.shadowRoot?.querySelector("wa-icon");
		await expect.poll(() => icon?.shadowRoot?.querySelector("svg")).toBeTruthy();
		expect(heard).not.toHaveBeenCalled();
		// when
		pageTitle.querySelector("button")?.dispatchEvent(new Event("wa-load", { bubbles: true, composed: true }));
		// then
		expect(heard).toHaveBeenCalledOnce();
		document.body.removeEventListener("wa-load", heard);
	});

	it("prend le titre du slot", async () => {
		// when
		await addPageTitle({ title: "" }, `<em slot="title">Rue des Lilas</em>`);
		// then
		await expect.element(page.getByRole("heading", { name: "Rue des Lilas" })).toBeVisible();
	});

	it("signale un titre absent, sans laisser de titre vide", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockReturnValue();
		// when
		const pageTitle = await addPageTitle({ title: "" });
		// then
		expect(warn).toHaveBeenCalledWith("ads-page-title : le titre est absent.", pageTitle);
		expect(heading().elements()).toHaveLength(0);
		// when
		pageTitle.innerHTML = `<em slot="title">Rue des Lilas</em>`;
		// then
		await expect.element(heading()).toBeVisible();
	});

	it.each([
		{ lang: "fr", back: "Retour" },
		{ lang: "en", back: "Back" },
	])("dit « $back » dans une page en $lang", async ({ lang, back }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await addPageTitle({ withBack: true });
		// then
		await expect.element(page.getByRole("button", { name: back })).toBeVisible();
	});

	it("prend le libellé de retour de l'application", async () => {
		// when
		await addPageTitle({ withBack: true, backLabel: "Tous les chantiers" });
		// then
		await expect.element(page.getByRole("button", { name: "Tous les chantiers" })).toBeVisible();
	});

	it.each(modes)("reste lisible en %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const pageTitle = await addPageTitle({ eyebrow: "Atelier", lede: "Ceux en cours." });
		// then
		for (const element of pageTitle.shadowRoot?.querySelectorAll("p, .heading") ?? []) {
			expect(textContrast(element)).toBeGreaterThanOrEqual(4.5);
		}
	});
});
