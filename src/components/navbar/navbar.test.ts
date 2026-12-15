import nativeStyles from "@awesome.me/webawesome/dist/styles/native.css?inline";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./navbar.js";
import type { AdsNavbar } from "./navbar.js";

const brand = `<a slot="brand" href="#accueil">Atelier</a>`;
const actions = `<button slot="actions">Mon compte</button>`;
const items = `
	<ads-nav-item href="#devis">Devis</ads-nav-item>
	<ads-nav-item href="#clients">Clients</ads-nav-item>
	<ads-nav-item href="#chantiers">Chantiers</ads-nav-item>
	<ads-nav-item slot="end" href="#aide" current>Aide</ads-nav-item>`;

async function addNavbar(content = brand + items + actions, options: Partial<AdsNavbar> = {}): Promise<AdsNavbar> {
	const navbar = Object.assign(document.createElement("ads-navbar"), options);
	navbar.innerHTML = content;
	document.body.append(navbar);
	await navbar.updateComplete;
	return navbar;
}

const moreButton = () => page.getByRole("button", { name: "Plus" });
const link = (name: string) => page.getByRole("link", { name });

async function openMoreOnSmallScreen(): Promise<AdsNavbar> {
	await page.viewport(320, 600);
	const navbar = await addNavbar();
	await userEvent.click(moreButton());
	await expect.element(link("Aide")).toBeVisible();
	return navbar;
}

describe("ads-navbar", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		document.body.style.margin = "0";
		await page.viewport(1000, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		history.replaceState(null, "", location.pathname + location.search);
	});

	it("tient sur une ligne, dans une navigation nommée, sans « Plus »", async () => {
		// when
		const navbar = await addNavbar();
		// then
		await expect.element(page.getByRole("navigation", { name: "Navigation principale" })).toBeVisible();
		const middles = Array.from(navbar.children, (child) => {
			const { top, height } = child.getBoundingClientRect();
			return top + height / 2;
		});
		expect(Math.max(...middles) - Math.min(...middles)).toBeLessThan(2);
		expect(moreButton().elements()).toHaveLength(0);
	});

	it("passe les dernières rubriques dans « Plus » quand la fenêtre rétrécit, et les rend quand elle s'agrandit", async () => {
		// given
		await addNavbar();
		// when
		await page.viewport(420, 600);
		// then
		await expect.element(moreButton()).toBeVisible();
		await expect.element(link("Devis")).toBeVisible();
		expect(link("Aide").elements()).toHaveLength(0);
		// when
		await page.viewport(1000, 600);
		// then
		await expect.element(link("Aide")).toBeVisible();
		expect(moreButton().elements()).toHaveLength(0);
	});

	it("garde logo, « Plus » et actions visibles à 320 px, sans défilement", async () => {
		// given
		await page.viewport(320, 600);
		// when
		await addNavbar();
		// then
		for (const element of [link("Atelier"), moreButton(), page.getByRole("button", { name: "Mon compte" })]) {
			await expect.element(element).toBeVisible();
			expect(element.element().getBoundingClientRect().right).toBeLessThanOrEqual(320);
		}
		expect(document.documentElement.scrollWidth).toBe(320);
	});

	it("parcourt « Plus » au clavier et le ferme avec Échap, en rendant le focus", async () => {
		// given
		await page.viewport(320, 600);
		await addNavbar();
		moreButton().element().focus();
		// when
		await userEvent.keyboard("{Enter}");
		await expect.element(link("Devis")).toBeVisible();
		await userEvent.tab();
		// then
		expect(document.activeElement?.textContent).toBe("Devis");
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.element(moreButton()).toHaveAttribute("aria-expanded", "false");
		expect(moreButton().element().matches(":focus")).toBe(true);
	});

	it("ferme « Plus » quand le focus ou un clic en sort", async () => {
		// given
		await openMoreOnSmallScreen();
		// when
		page.getByRole("button", { name: "Mon compte" }).element().focus();
		document.querySelector<HTMLElement>("ads-nav-item")?.focus();
		page.getByRole("button", { name: "Mon compte" }).element().focus();
		// then
		await expect.element(moreButton()).toHaveAttribute("aria-expanded", "false");
		// when
		await userEvent.click(moreButton());
		await userEvent.click(document.documentElement, { position: { x: 10, y: 500 } });
		// then
		await expect.element(moreButton()).toHaveAttribute("aria-expanded", "false");
	});

	it("ferme « Plus » quand une rubrique est choisie", async () => {
		// given
		const navbar = await openMoreOnSmallScreen();
		const chosen: string[] = [];
		navbar.addEventListener("ads-navigate", (event) => {
			event.preventDefault();
			chosen.push((event as CustomEvent<{ href: string }>).detail.href);
		});
		// when
		await userEvent.click(link("Clients"));
		// then
		await expect.element(moreButton()).toHaveAttribute("aria-expanded", "false");
		expect(chosen).toEqual(["#clients"]);
	});

	it("signale sur « Plus » la rubrique courante cachée, annoncée comme page courante à l'ouverture", async () => {
		// given
		await page.viewport(320, 600);
		await addNavbar();
		await expect.element(moreButton()).toHaveAttribute("aria-current", "true");
		// when
		await userEvent.click(moreButton());
		// then
		await expect.element(link("Aide")).toHaveAttribute("aria-current", "page");
	});

	it("souligne la rubrique courante dans la barre, et la borde dans « Plus », où les rubriques sont en colonne", async () => {
		// given
		await addNavbar();
		const markOf = (element: Element) => getComputedStyle(element, "::before");
		// then
		expect(markOf(link("Aide").element()).borderBlockEndWidth).not.toBe("0px");
		expect(markOf(link("Aide").element()).borderInlineStartWidth).toBe("0px");
		// when
		await page.viewport(320, 600);
		await userEvent.click(moreButton());
		// then
		expect(markOf(moreButton().element()).borderBlockEndWidth).not.toBe("0px");
		expect(markOf(link("Aide").element()).borderBlockEndWidth).toBe("0px");
		expect(markOf(link("Aide").element()).borderInlineStartWidth).not.toBe("0px");
	});

	it("garde le focus quand la rubrique qui l'a passe dans « Plus », puis en revient", async () => {
		// given
		const navbar = await addNavbar();
		navbar.querySelector<HTMLElement>("[slot=end]")?.focus();
		// when
		await page.viewport(320, 600);
		// then
		await expect.poll(() => navbar.shadowRoot?.activeElement?.id).toBe("more");
		// when
		await page.viewport(1000, 600);
		// then
		await expect.poll(() => document.activeElement?.textContent).toBe("Aide");
	});

	it("garde « Plus » ouvert et le focus dedans quand la largeur change un peu", async () => {
		// given
		const navbar = await openMoreOnSmallScreen();
		navbar.querySelector<HTMLElement>("[slot=end]")?.focus();
		// when
		await page.viewport(330, 600);
		await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
		// then
		expect(document.activeElement?.textContent).toBe("Aide");
		await expect.element(link("Aide")).toBeVisible();
	});

	it("tient compte d'une rubrique ajoutée, masquée ou retirée", async () => {
		// given
		await page.viewport(420, 600);
		const navbar = await addNavbar(brand + actions);
		expect(moreButton().elements()).toHaveLength(0);
		// when
		navbar.insertAdjacentHTML("beforeend", items);
		// then
		await expect.element(moreButton()).toBeVisible();
		// when
		for (const item of navbar.querySelectorAll("ads-nav-item")) item.hidden = true;
		// then
		await expect.element(moreButton()).not.toBeInTheDocument();
		await expect.poll(() => page.getByRole("navigation").elements().length).toBe(0);
		// when
		for (const item of navbar.querySelectorAll("ads-nav-item")) item.remove();
		// then
		await expect.element(moreButton()).not.toBeInTheDocument();
	});

	it("nomme le second niveau à part, et ne le montre que s'il est donné", async () => {
		// given
		const navbar = await addNavbar();
		expect(page.getByRole("navigation").elements()).toHaveLength(1);
		// when
		navbar.insertAdjacentHTML("beforeend", `<ads-nav-item slot="subnav" href="#signes">Signés</ads-nav-item>`);
		// then
		await expect.element(page.getByRole("navigation", { name: "Navigation secondaire" })).toBeVisible();
		await expect.element(link("Signés")).toBeVisible();
	});

	it("suit l'ordre logo, sélecteur, rubriques, actions puis second niveau au clavier", async () => {
		// given
		const subnav = `<ads-nav-item slot="subnav" href="#signes">Signés</ads-nav-item>`;
		const context = `<button slot="context">Rue des Lilas</button>`;
		await addNavbar(subnav + actions + items + context + brand);
		const visited: (string | null | undefined)[] = [];
		// when
		for (let step = 0; step < 8; step++) {
			await userEvent.tab();
			visited.push(document.activeElement?.textContent);
		}
		// then
		expect(visited).toEqual([
			"Atelier",
			"Rue des Lilas",
			"Devis",
			"Clients",
			"Chantiers",
			"Aide",
			"Mon compte",
			"Signés",
		]);
	});

	it("n'a pas de navigation vide quand il n'a aucune rubrique", async () => {
		// when
		await addNavbar(brand);
		// then
		await expect.element(link("Atelier")).toBeVisible();
		expect(moreButton().elements()).toHaveLength(0);
		expect(page.getByRole("navigation").elements()).toHaveLength(0);
	});

	it.each([
		{ lang: "fr", main: "Navigation principale", second: "Navigation secondaire", more: "Plus" },
		{ lang: "en", main: "Main navigation", second: "Secondary navigation", more: "More" },
	])("parle $lang avec la page", async ({ lang, main, second, more }) => {
		// given
		document.documentElement.lang = lang;
		await page.viewport(320, 600);
		// when
		await addNavbar(`${brand}${items}<ads-nav-item slot="subnav" href="#">Signés</ads-nav-item>`);
		// then
		await expect.element(page.getByRole("navigation", { name: main })).toBeVisible();
		await expect.element(page.getByRole("navigation", { name: second })).toBeVisible();
		await expect.element(page.getByRole("button", { name: more })).toBeVisible();
	});

	it("prend les libellés de l'application", async () => {
		// given
		await page.viewport(320, 600);
		// when
		await addNavbar(brand + items, { label: "Rubriques", moreLabel: "Autres" });
		// then
		await expect.element(page.getByRole("navigation", { name: "Rubriques" })).toBeVisible();
		await expect.element(page.getByRole("button", { name: "Autres" })).toBeVisible();
	});

	it.each(modes.flatMap((mode) => (["solid", "soft"] as const).map((appearance) => ({ mode, appearance }))))(
		"reste lisible, « Plus » ouvert : $appearance, $mode",
		async ({ mode, appearance }) => {
			// given
			setMode(mode);
			await page.viewport(420, 600);
			const navbar = await addNavbar(undefined, { appearance });
			// when
			await userEvent.click(moreButton());
			await expect.element(link("Aide")).toBeVisible();
			// then
			const links = Array.from(navbar.querySelectorAll("ads-nav-item"), (item) => item.shadowRoot?.querySelector("a"));
			for (const element of [...links, moreButton().element(), link("Atelier").element()]) {
				expect(element && textContrast(element)).toBeGreaterThanOrEqual(4.5);
			}
		},
	);

	it("garde le nom de l'application lisible avec les styles de page de Web Awesome", async () => {
		// given
		const pageStyles = document.head.appendChild(document.createElement("style"));
		pageStyles.textContent = nativeStyles;
		// when
		await addNavbar();
		// then
		expect(textContrast(link("Atelier").element())).toBeGreaterThanOrEqual(4.5);
		pageStyles.remove();
	});

	it.each([
		{ content: `<ads-nav-item href="#" current>Devis</ads-nav-item>` },
		{ content: `<ads-nav-item href="#" current>Devis</ads-nav-item><ads-nav-item href="#">Clients</ads-nav-item>` },
		{
			content: `<span slot="context">Rue des Lilas</span><ads-nav-item href="#">Devis</ads-nav-item>
				<ads-nav-item href="#" current>Clients</ads-nav-item>`,
		},
	])(
		"reste stable à toute largeur de téléphone : $content",
		async ({ content }) => {
			// given
			const navbar = await addNavbar(brand + content + actions);
			const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
			const stateOf = () => {
				const isUnused = navbar.shadowRoot?.querySelector(".more")?.matches(".unused");
				return `${String(isUnused)} ${String(navbar.offsetHeight)}`;
			};
			const unstableWidths: number[] = [];
			// when
			for (let width = 420; width >= 200; width -= 3) {
				navbar.style.inlineSize = `${String(width)}px`;
				for (let frame = 0; frame < 4; frame++) await nextFrame();
				const states = new Set<string>();
				for (let frame = 0; frame < 4; frame++) {
					states.add(stateOf());
					await nextFrame();
				}
				if (states.size > 1) unstableWidths.push(width);
			}
			// then
			expect(unstableWidths).toEqual([]);
		},
		60_000,
	);

	it("garde « Plus » ouvert quand on presse le bord de son panneau", async () => {
		// given
		const navbar = await openMoreOnSmallScreen();
		// when
		const panel = navbar.shadowRoot?.querySelector(".panel");
		panel?.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, composed: true }));
		await navbar.updateComplete;
		// then
		await expect.element(moreButton()).toHaveAttribute("aria-expanded", "true");
	});

	it("donne au bouton d'un menu un anneau visible sur la couleur du logiciel, sans toucher au menu", async () => {
		// given
		await addNavbar(`${brand}<div slot="actions"><button slot="trigger">Compte</button><a href="#">Profil</a></div>`);
		const ringOf = (selector: string) => {
			const element = document.querySelector(selector);
			return element && getComputedStyle(element).getPropertyValue("--wa-focus-ring");
		};
		// then
		expect(ringOf("[slot=trigger]")).not.toBe(ringOf("[slot=actions]"));
		expect(ringOf("[slot=actions] a")).toBe(ringOf("body"));
	});
});
