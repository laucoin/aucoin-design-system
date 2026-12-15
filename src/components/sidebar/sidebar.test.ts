import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./sidebar.js";
import type { AdsSidebar } from "./sidebar.js";

const items = `
	<strong slot="header">Atelier</strong>
	<ads-nav-item href="#devis" current><span slot="icon" aria-hidden="true">◆</span>Devis</ads-nav-item>
	<ads-nav-group title="Chantiers" collapsible>
		<ads-nav-item href="#lilas"><span slot="icon" aria-hidden="true">◆</span>Rue des Lilas</ads-nav-item>
	</ads-nav-group>
	<span slot="footer">Mon compte</span>`;

async function addSidebar(options: Partial<AdsSidebar> = {}, content = items): Promise<AdsSidebar> {
	const sidebar = Object.assign(document.createElement("ads-sidebar"), { label: "Rubriques", ...options });
	sidebar.innerHTML = content;
	document.body.append(sidebar);
	await sidebar.updateComplete;
	return sidebar;
}

function listenTo(sidebar: AdsSidebar): string[] {
	const events: string[] = [];
	for (const type of ["ads-show", "ads-hide", "wa-show", "wa-hide", "wa-after-hide", "wa-load"]) {
		sidebar.addEventListener(type, () => events.push(type));
	}
	return events;
}

async function openPanel(sidebar: AdsSidebar): Promise<void> {
	sidebar.open = true;
	await expect.element(dialog()).toBeVisible();
	await expect.poll(() => document.activeElement).toBe(sidebar);
	// Web Awesome reprend le focus à l'image suivante
	await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

const dialog = () => page.getByRole("dialog", { name: "Rubriques" });
const isPageLocked = () => document.documentElement.classList.contains("wa-scroll-lock");

describe("ads-sidebar", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(1000, 600);
	});
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		history.replaceState(null, "", location.pathname + location.search);
	});

	it("montre ses rubriques dans une navigation nommée sur un grand écran", async () => {
		// when
		await addSidebar();
		// then
		await expect.element(page.getByRole("navigation", { name: "Rubriques" })).toBeVisible();
		await expect.element(page.getByRole("link", { name: "Devis" })).toBeVisible();
		expect(page.getByRole("dialog").elements()).toHaveLength(0);
	});

	it.each([
		{ lang: "fr", name: "Navigation latérale" },
		{ lang: "en", name: "Side navigation" },
	])("s'appelle « $name » sans label en $lang", async ({ lang, name }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await addSidebar({ label: "" });
		// then
		await expect.element(page.getByRole("navigation", { name })).toBeVisible();
	});

	it("ne garde que les icônes une fois réduit, toutes les rubriques restant nommées", async () => {
		// given
		const sidebar = await addSidebar();
		const wideWidth = sidebar.offsetWidth;
		// when
		sidebar.collapsed = true;
		// then
		await expect.poll(() => sidebar.offsetWidth).toBeLessThan(wideWidth / 2);
		expect(page.getByRole("link", { name: "Devis" }).elements()).toHaveLength(1);
		expect(page.getByRole("link", { name: "Rue des Lilas" }).elements()).toHaveLength(1);
		// when
		sidebar.collapsed = false;
		// then
		await expect.poll(() => sidebar.offsetWidth).toBe(wideWidth);
	});

	it("réduit aussi une rubrique ajoutée plus tard, et la rend entière quand elle le quitte", async () => {
		// given
		const sidebar = await addSidebar({ collapsed: true });
		const added = document.createElement("ads-nav-item");
		added.innerHTML = `<span slot="icon">◆</span>Clients`;
		const label = () => added.shadowRoot?.querySelector<HTMLElement>(".text")?.offsetWidth;
		// when
		sidebar.append(added);
		// then
		await expect.poll(label).toBe(1);
		// when
		document.body.append(added);
		// then
		await expect.poll(label).toBeGreaterThan(1);
		expect(added.collapsed).toBe(false);
	});

	it("s'ouvre en panneau sur un petit écran, y prend le focus et se ferme avec Échap", async () => {
		// given
		await page.viewport(400, 600);
		const sidebar = await addSidebar();
		const events = listenTo(sidebar);
		const button = document.body.appendChild(document.createElement("button"));
		button.focus();
		expect(page.getByRole("navigation").elements()).toHaveLength(0);
		// when
		await openPanel(sidebar);
		// then
		expect(isPageLocked()).toBe(true);
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => sidebar.open).toBe(false);
		await expect.poll(() => document.activeElement).toBe(button);
		expect(events).toEqual(["ads-show", "ads-hide"]);
		expect(isPageLocked()).toBe(false);
	});

	it("se ferme avec sa croix, nommée dans la langue de la page", async () => {
		// given
		document.documentElement.lang = "en";
		await page.viewport(400, 600);
		const sidebar = await addSidebar();
		await openPanel(sidebar);
		// when
		await userEvent.click(page.getByRole("button", { name: "Close" }));
		// then
		await expect.poll(() => sidebar.open).toBe(false);
	});

	it("se ferme quand une rubrique est choisie, même routée par l'application", async () => {
		// given
		await page.viewport(400, 600);
		const sidebar = await addSidebar();
		sidebar.addEventListener("ads-navigate", (event) => {
			event.preventDefault();
		});
		await openPanel(sidebar);
		// when
		await userEvent.click(page.getByRole("link", { name: "Devis" }));
		// then
		await expect.poll(() => sidebar.open).toBe(false);
		await expect.element(dialog()).not.toBeInTheDocument();
	});

	it("reprend sa place quand la fenêtre s'agrandit, avec le focus, sans bloquer la page", async () => {
		// given
		await page.viewport(400, 600);
		const sidebar = await addSidebar();
		await openPanel(sidebar);
		const events = listenTo(sidebar);
		const devis = sidebar.querySelector("ads-nav-item");
		devis?.focus();
		// when
		await page.viewport(1000, 600);
		// then
		await expect.element(dialog()).not.toBeInTheDocument();
		await expect.poll(() => document.activeElement).toBe(devis);
		expect(sidebar.open).toBe(false);
		expect(isPageLocked()).toBe(false);
		expect(events).toEqual(["ads-hide"]);
	});

	it("n'annonce qu'une fermeture quand l'application passe open à faux en réponse", async () => {
		// given
		await page.viewport(400, 600);
		const sidebar = await addSidebar();
		await openPanel(sidebar);
		const events = listenTo(sidebar);
		sidebar.addEventListener("ads-hide", () => {
			sidebar.open = false;
		});
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.element(dialog()).not.toBeInTheDocument();
		expect(events).toEqual(["ads-hide"]);
	});

	it("annonce la fermeture quand breakpoint change et remet le menu dans la page", async () => {
		// given
		await page.viewport(400, 600);
		const sidebar = await addSidebar();
		await openPanel(sidebar);
		const events = listenTo(sidebar);
		// when
		sidebar.breakpoint = 300;
		// then
		await expect.poll(() => events).toEqual(["ads-hide"]);
		expect(sidebar.open).toBe(false);
	});

	it("laisse à l'application les événements de ses propres éléments", async () => {
		// given
		await page.viewport(400, 600);
		const sidebar = await addSidebar();
		await openPanel(sidebar);
		const events = listenTo(sidebar);
		// when
		sidebar.querySelector("[slot=footer]")?.dispatchEvent(new Event("wa-hide", { bubbles: true, composed: true }));
		// then
		expect(events).toEqual(["wa-hide"]);
		expect(sidebar.open).toBe(true);
	});

	it("se ferme s'il est déplacé ouvert, et se rouvre ensuite en bloquant la page", async () => {
		// given
		await page.viewport(400, 600);
		const sidebar = await addSidebar();
		await openPanel(sidebar);
		const events = listenTo(sidebar);
		// when
		document.body.append(document.createElement("main"), sidebar);
		await sidebar.updateComplete;
		// then
		expect(sidebar.open).toBe(false);
		expect(events).toEqual(["ads-hide"]);
		expect(isPageLocked()).toBe(false);
		// when
		await openPanel(sidebar);
		expect(isPageLocked()).toBe(true);
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => sidebar.open).toBe(false);
	});

	it("ne laisse pas de vide dans la page sur un petit écran", async () => {
		// given
		await page.viewport(400, 600);
		const sidebar = await addSidebar();
		// when
		sidebar.style.cssText = "position: sticky; inset-block-start: 0; block-size: 100dvh";
		const main = document.body.appendChild(document.createElement("main"));
		// then
		expect(main.getBoundingClientRect().top).toBeLessThan(50);
	});

	it("garde la largeur de ses icônes une fois réduit, même avec un long nom en tête", async () => {
		// given
		const reference = await addSidebar({ collapsed: true }, `<ads-nav-item href="#">Devis</ads-nav-item>`);
		// when
		const sidebar = await addSidebar(
			{ collapsed: true },
			`<strong slot="header">Atelier de menuiserie Dupont</strong><ads-nav-item href="#">Devis</ads-nav-item>`,
		);
		// then
		expect(sidebar.offsetWidth).toBe(reference.offsetWidth);
	});

	it("garde la langue de la page pour un nom donné par l'application", async () => {
		// given
		document.documentElement.lang = "de";
		await page.viewport(400, 600);
		// when
		const sidebar = await addSidebar({ label: "Bereiche" });
		// then
		const root = sidebar.shadowRoot;
		expect(root?.querySelector("wa-drawer")?.lang).toBe("fr");
		expect(root?.querySelector<HTMLElement>("[slot=label]")?.lang).toBe("de");
		expect(root?.querySelector("nav")?.lang).toBe("de");
	});

	it.each(modes)("garde sa croix lisible et son focus visible sur la couleur du logiciel, en %s", async (mode) => {
		// given
		setMode(mode);
		await page.viewport(400, 600);
		const sidebar = await addSidebar({ appearance: "solid" });
		await openPanel(sidebar);
		const cross = page.getByRole("button", { name: "Fermer" });
		const button = sidebar.shadowRoot?.querySelector("wa-drawer")?.shadowRoot?.querySelector("wa-button");
		const base = button?.shadowRoot?.querySelector<HTMLElement>("[part~=base]");
		const background = getComputedStyle(sidebar.shadowRoot?.querySelector(".bar") ?? sidebar).backgroundColor;
		// when
		await userEvent.hover(cross);
		await userEvent.tab();
		// then
		await expect.poll(() => base && textContrast(base)).toBeGreaterThanOrEqual(4.5);
		expect(base?.matches(":focus-visible")).toBe(true);
		expect(base && getComputedStyle(base).outlineColor).not.toBe(background);
		expect(base && getComputedStyle(base).outlineColor).toBe(base && getComputedStyle(base).color);
	});

	it("ignore open sur un grand écran, pour ne pas s'ouvrir plus tard", async () => {
		// given
		const sidebar = await addSidebar();
		// when
		sidebar.open = true;
		// then
		await expect.poll(() => sidebar.open).toBe(false);
	});

	it("suit un autre breakpoint", async () => {
		// given
		const sidebar = await addSidebar();
		// when
		sidebar.breakpoint = 1200;
		// then
		await expect.poll(() => page.getByRole("navigation").elements().length).toBe(0);
	});

	it("ne fait défiler que ses rubriques quand la hauteur manque", async () => {
		// given
		const many = Array.from(
			{ length: 40 },
			(_, index) => `<ads-nav-item href="#">Rubrique ${String(index)}</ads-nav-item>`,
		);
		const sidebar = await addSidebar({}, items + many.join(""));
		const navigation = page.getByRole("navigation", { name: "Rubriques" }).element();
		// when
		navigation.scrollTop = navigation.scrollHeight;
		// then
		expect(navigation.scrollTop).toBeGreaterThan(0);
		for (const part of sidebar.querySelectorAll("[slot=header], [slot=footer]")) {
			const { top, bottom } = part.getBoundingClientRect();
			expect(top).toBeGreaterThanOrEqual(0);
			expect(bottom).toBeLessThanOrEqual(600);
		}
	});

	it.each(modes.flatMap((mode) => (["soft", "solid"] as const).map((appearance) => ({ mode, appearance }))))(
		"reste lisible : $appearance, $mode",
		async ({ mode, appearance }) => {
			// given
			setMode(mode);
			// when
			const sidebar = await addSidebar({ appearance });
			// then
			const links = Array.from(sidebar.querySelectorAll("ads-nav-item"), (item) => item.shadowRoot?.querySelector("a"));
			const title = sidebar.querySelector("ads-nav-group")?.shadowRoot?.querySelector("button");
			for (const element of [...links, title, sidebar.querySelector("strong")]) {
				expect(element && textContrast(element)).toBeGreaterThanOrEqual(4.5);
			}
		},
	);

	it("n'annonce rien de plus à son premier affichage", async () => {
		// given
		const heard = vi.fn();
		document.body.addEventListener("ads-hide", heard);
		// when
		await addSidebar();
		// then
		expect(heard).not.toHaveBeenCalled();
	});
});
