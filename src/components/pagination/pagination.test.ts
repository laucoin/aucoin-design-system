import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "./pagination.js";
import type { AdsPagination } from "./pagination.js";

/** Comme un framework, qui peut donner undefined à une propriété. */
type PaginationOptions = { [Key in keyof AdsPagination]?: AdsPagination[Key] | undefined };

async function addPagination(options: PaginationOptions = {}): Promise<AdsPagination> {
	const pagination = Object.assign(document.createElement("ads-pagination"), { total: 95, ...options });
	document.body.append(pagination);
	await pagination.updateComplete;
	return pagination;
}

const button = (name: string) => page.getByRole("button", { name, exact: true });
const pageNames = () =>
	page
		.getByRole("button", { name: /^Page \d/ })
		.elements()
		.map((element) => element.textContent.trim());

describe("ads-pagination", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		setMode(undefined);
		await emulateMedia({});
	});

	it("change de page et le dit à l'application, en gardant le focus sur la flèche", async () => {
		// given
		const pagination = await addPagination();
		const change = vi.fn();
		pagination.addEventListener("ads-page-change", change);
		// when
		await userEvent.click(button("Page suivante"));
		await userEvent.keyboard("{Enter}");
		// then
		await expect.element(button("Page 3")).toHaveAttribute("aria-current", "page");
		expect(pagination.page).toBe(3);
		expect(change.mock.calls.map(([event]) => (event as CustomEvent<{ page: number }>).detail.page)).toEqual([2, 3]);
	});

	it("n'émet aucun événement de Web Awesome", async () => {
		// given
		const pagination = await addPagination();
		const heard = vi.fn();
		for (const name of ["wa-page-change", "wa-before-page-change", "wa-load"]) {
			document.body.addEventListener(name, heard);
		}
		// when
		await userEvent.click(button("Page 4"));
		// then
		await expect.poll(() => pagination.page).toBe(4);
		expect(heard).not.toHaveBeenCalled();
	});

	it("reste sur la même page quand l'application refuse le changement", async () => {
		// given
		const pagination = await addPagination();
		pagination.addEventListener("ads-before-page-change", (event) => {
			event.preventDefault();
		});
		// when
		await userEvent.click(button("Page 4"));
		// then
		await expect.element(button("Page 1")).toHaveAttribute("aria-current", "page");
		expect(pagination.page).toBe(1);
	});

	it.each([
		{ shown: 1, unavailable: "Page précédente", available: "Page suivante" },
		{ shown: 10, unavailable: "Page suivante", available: "Page précédente" },
	])("désactive « $unavailable » à la page $shown", async ({ shown, unavailable, available }) => {
		// when
		await addPagination({ page: shown });
		// then
		await expect.element(button(unavailable)).toHaveAttribute("aria-disabled", "true");
		await expect.element(button(available)).toHaveAttribute("aria-disabled", "false");
	});

	it("abrège les pages éloignées", async () => {
		// when
		await addPagination({ total: 500, page: 25 });
		// then
		expect(pageNames()).toEqual(["1", "23", "24", "25", "26", "27", "50"]);
	});

	it.each([
		{ total: 8, hideSinglePage: true, pages: [] },
		{ total: 10, hideSinglePage: true, pages: [] },
		{ total: 11, hideSinglePage: true, pages: ["1", "2"] },
		{ total: 8, hideSinglePage: false, pages: ["1"] },
		{ total: 0, hideSinglePage: false, pages: [] },
		{ total: Number.NaN, hideSinglePage: false, pages: [] },
		{ total: undefined, hideSinglePage: false, pages: [] },
	])("propose les pages $pages pour $total résultats (hide-single-page : $hideSinglePage)", async (options) => {
		// when
		await addPagination({ total: options.total, hideSinglePage: options.hideSinglePage });
		// then
		expect(pageNames()).toEqual(options.pages);
		expect(page.getByRole("navigation").elements()).toHaveLength(options.pages.length > 0 ? 1 : 0);
	});

	it("garde la page demandée quand le nombre de résultats arrive après elle", async () => {
		// given
		const pagination = await addPagination({ total: 0, page: 3 });
		// when
		pagination.total = 95;
		// then
		await expect.element(button("Page 3")).toHaveAttribute("aria-current", "page");
	});

	it("ne change rien et garde le focus pendant un chargement", async () => {
		// given
		const pagination = await addPagination();
		const change = vi.fn();
		await userEvent.click(button("Page 2"));
		pagination.addEventListener("ads-page-change", change);
		// when
		pagination.disabled = true;
		await pagination.updateComplete;
		await userEvent.keyboard("{Enter}");
		await userEvent.click(button("Page 5"), { force: true });
		// then
		expect(change).not.toHaveBeenCalled();
		expect(pagination.page).toBe(2);
		expect(button("Page 5").element().matches(":focus")).toBe(true);
	});

	it.each([
		{ lang: "fr", summary: "Résultats 1 231 à 1 237 sur 1 237", first: "Première page", navigation: "Pagination" },
		{ lang: "en", summary: "Results 1,231 to 1,237 of 1,237", first: "First page", navigation: "Pagination" },
	])("donne ses libellés en $lang", async ({ lang, summary, first, navigation }) => {
		// given
		document.documentElement.lang = lang;
		// when
		const pagination = await addPagination({ total: 1237, page: 124, withSummary: true, withEdges: true });
		// then
		await expect.element(button(first)).toBeVisible();
		await expect.element(page.getByRole("navigation", { name: navigation })).toBeVisible();
		const shown = pagination.shadowRoot?.querySelector(".summary")?.textContent.replace(/\s/g, " ");
		expect(shown).toBe(summary);
	});

	it("tient à 320 pixels, avec des cibles d'au moins 24 pixels", async () => {
		// given
		await page.viewport(320, 640);
		// when
		await addPagination({ total: 500, page: 25, withEdges: true, withSummary: true });
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		for (const element of page.getByRole("button").elements()) {
			expect(element.getBoundingClientRect().width).toBeGreaterThanOrEqual(24);
			expect(element.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
		}
	});

	it("reporte ses options sur ses attributs", async () => {
		// given
		const pagination = await addPagination();
		// when
		Object.assign(pagination, { pageSize: 25, siblingCount: 1, withEdges: true, withSummary: true, label: "Devis" });
		await pagination.updateComplete;
		// then
		const names = ["total", "page-size", "sibling-count", "with-edges", "with-summary", "label"];
		expect(names.map((name) => pagination.getAttribute(name))).toEqual(["95", "25", "1", "", "", "Devis"]);
		await expect.element(page.getByRole("navigation", { name: "Devis" })).toBeVisible();
	});

	it("annonce la page dans la langue du composant, même dans une page en anglais", async () => {
		// given
		document.documentElement.lang = "en";
		await addPagination({ lang: "fr" });
		// when
		await userEvent.click(button("Page 3"));
		// then
		const status = page.getByRole("status");
		await expect.element(status).toHaveTextContent("Page 3 sur 10");
		expect(status.element().closest("[lang]")?.getAttribute("lang")).toBe("fr");
	});

	it("retourne ses flèches dans une partie de page qui se lit de droite à gauche", async () => {
		// given
		const pagination = await addPagination({ page: 3 });
		const previousIcon = () => pagination.shadowRoot?.querySelector(".nav-button wa-icon")?.getAttribute("name");
		const iconBefore = previousIcon();
		// when
		const part = document.body.appendChild(document.createElement("div"));
		part.dir = "rtl";
		part.append(pagination);
		pagination.requestUpdate();
		// then
		await expect.poll(previousIcon).not.toBe(iconBefore);
	});

	it("garde un bouton désactivé gris au survol en couleurs forcées", async () => {
		// given
		await emulateMedia({ "forced-colors": "active" });
		await addPagination({ disabled: true });
		const second = button("Page 2");
		const colorBefore = getComputedStyle(second.element()).color;
		// when
		await userEvent.hover(second, { force: true });
		// then
		expect(getComputedStyle(second.element()).color).toBe(colorBefore);
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		await addPagination({ total: 500, page: 25 });
		// then
		for (const element of page.getByRole("button").elements()) {
			expect(textContrast(element), element.ariaLabel ?? "").toBeGreaterThanOrEqual(4.5);
		}
	});
});
