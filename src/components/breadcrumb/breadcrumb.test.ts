import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./breadcrumb.js";
import type { AdsBreadcrumb } from "./breadcrumb.js";

const levels = `
	<ads-breadcrumb-item href="#chantiers">Chantiers</ads-breadcrumb-item>
	<ads-breadcrumb-item href="#lilas">Rue des Lilas</ads-breadcrumb-item>
	<ads-breadcrumb-item current>Devis</ads-breadcrumb-item>`;

async function addBreadcrumb(content = levels): Promise<AdsBreadcrumb> {
	const breadcrumb = document.createElement("ads-breadcrumb");
	breadcrumb.innerHTML = content;
	document.body.append(breadcrumb);
	await breadcrumb.updateComplete;
	await Promise.all(Array.from(breadcrumb.querySelectorAll("ads-breadcrumb-item"), (item) => item.updateComplete));
	return breadcrumb;
}

const separators = (breadcrumb: AdsBreadcrumb) =>
	Array.from(
		breadcrumb.querySelectorAll("ads-breadcrumb-item"),
		(item) => item.shadowRoot?.querySelector(".separator") ?? null,
	);

describe("ads-breadcrumb", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		history.replaceState(null, "", location.pathname + location.search);
	});

	it.each([
		{ pageLang: "fr", label: "", expected: "Fil d'Ariane" },
		{ pageLang: "en", label: "", expected: "Breadcrumb" },
		{ pageLang: "en", label: "Chemin", expected: "Chemin" },
	])("s'annonce comme la navigation « $expected », une liste de trois éléments", async (names) => {
		// given
		document.documentElement.lang = names.pageLang;
		// when
		const breadcrumb = await addBreadcrumb();
		breadcrumb.label = names.label;
		// then
		const navigation = page.getByRole("navigation", { name: names.expected });
		await expect.element(navigation.getByRole("list")).toBeVisible();
		expect(page.getByRole("listitem").elements()).toHaveLength(3);
	});

	it("annonce le niveau courant comme la page courante", async () => {
		// when
		const breadcrumb = await addBreadcrumb();
		// then
		const current = breadcrumb.lastElementChild?.shadowRoot?.querySelector("[aria-current='page']");
		expect(current).toBeInstanceOf(HTMLElement);
		expect(page.getByRole("link").elements()).toHaveLength(2);
	});

	it("ouvre la page d'un niveau au clavier", async () => {
		// given
		await addBreadcrumb();
		// when
		await userEvent.tab();
		await userEvent.tab();
		await userEvent.keyboard("{Enter}");
		// then
		expect(location.hash).toBe("#lilas");
	});

	it("laisse l'application router elle-même", async () => {
		// given
		const breadcrumb = await addBreadcrumb();
		const navigate = vi.fn((event: Event) => {
			event.preventDefault();
		});
		breadcrumb.addEventListener("ads-navigate", navigate);
		// when
		await userEvent.click(page.getByRole("link", { name: "Chantiers" }));
		// then
		expect((navigate.mock.lastCall?.[0] as CustomEvent).detail).toEqual({ href: "#chantiers" });
		expect(location.hash).toBe("");
	});

	it("sépare les niveaux sans l'annoncer, sauf après le dernier", async () => {
		// given
		const breadcrumb = await addBreadcrumb();
		const shown = () => separators(breadcrumb).map((separator) => separator?.ariaHidden ?? null);
		await expect.poll(shown).toEqual(["true", "true", null]);
		// when
		breadcrumb.lastElementChild?.remove();
		// then
		await expect.poll(shown).toEqual(["true", null]);
	});

	it("prend le séparateur de l'application", async () => {
		// when
		const breadcrumb = await addBreadcrumb(`<span slot="separator" id="barre">/</span>${levels}`);
		// then
		await expect.poll(() => separators(breadcrumb).map((item) => item?.textContent ?? "")).toEqual(["/", "/", ""]);
		expect(separators(breadcrumb)[0]?.querySelector("#barre")).toBeNull();
	});

	it("n'a pas de séparateur avec un seul niveau", async () => {
		// when
		const breadcrumb = await addBreadcrumb(`<ads-breadcrumb-item current>Accueil</ads-breadcrumb-item>`);
		// then
		expect(separators(breadcrumb)).toEqual([null]);
	});

	it("passe à la ligne sur un petit écran, avec des cibles d'au moins 24 pixels", async () => {
		// given
		await page.viewport(320, 640);
		const long = "Anticonstitutionnellement".repeat(3);
		// when
		const breadcrumb = await addBreadcrumb(
			`<ads-breadcrumb-item href="#a">${long}</ads-breadcrumb-item>${levels.repeat(3)}`,
		);
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		const link = breadcrumb.querySelector("ads-breadcrumb-item[href='#lilas']")?.shadowRoot?.querySelector("a");
		expect(link?.offsetHeight).toBeGreaterThanOrEqual(24);
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const breadcrumb = await addBreadcrumb();
		// then
		for (const item of breadcrumb.querySelectorAll("ads-breadcrumb-item")) {
			for (const part of item.shadowRoot?.querySelectorAll(".level, .separator") ?? []) {
				expect(textContrast(part), part.className).toBeGreaterThanOrEqual(4.5);
			}
		}
	});

	it("suit un séparateur dont le texte change", async () => {
		// given
		const breadcrumb = await addBreadcrumb(`<span slot="separator">/</span>${levels}`);
		const separator = breadcrumb.querySelector('[slot="separator"]')?.firstChild as Text;
		// when
		separator.data = "->";
		// then
		await expect.poll(() => separators(breadcrumb).map((shown) => shown?.textContent)).toEqual(["->", "->", undefined]);
	});

	it("ne laisse pas de séparateur en fin de ligne quand le dernier niveau est masqué", async () => {
		// given
		const breadcrumb = await addBreadcrumb();
		// when
		breadcrumb.querySelectorAll("ads-breadcrumb-item")[2]?.toggleAttribute("hidden", true);
		// then
		await expect.poll(() => separators(breadcrumb)[1]).toBeNull();
	});

	it.each([null, undefined])("affiche un niveau sans lien pour l'adresse %s", async (href) => {
		// given
		const breadcrumb = await addBreadcrumb();
		const level = breadcrumb.querySelector("ads-breadcrumb-item");
		// when
		Object.assign(level ?? {}, { href });
		// then
		await expect.poll(() => level?.shadowRoot?.querySelector("a")).toBeNull();
	});
});
