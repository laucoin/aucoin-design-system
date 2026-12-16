import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "./tab-group.js";
import type { AdsTabGroup } from "./tab-group.js";

const names = ["Lignes", "Client", "Photos"];

function markup(tabs: string[], disabled = ""): string {
	const isDisabled = (name: string) => (name === disabled ? "disabled" : "");
	return (
		tabs.map((name) => `<ads-tab panel="${name}" ${isDisabled(name)}>${name}</ads-tab>`).join("") +
		tabs.map((name) => `<ads-tab-panel name="${name}">Contenu ${name}</ads-tab-panel>`).join("")
	);
}

async function addGroup(options: Partial<AdsTabGroup> = {}, content = markup(names)) {
	const group = Object.assign(document.createElement("ads-tab-group"), { label: "Devis", ...options });
	group.innerHTML = content;
	const events: string[] = [];
	for (const type of ["ads-tab-hide", "ads-tab-show"]) {
		group.addEventListener(type, (event) => {
			events.push(`${type} ${(event as CustomEvent<{ name: string }>).detail.name}`);
		});
	}
	document.body.append(group);
	await group.updateComplete;
	return { group, events };
}

const tab = (name: string) => page.getByRole("tab", { name });
const panel = (name: string) => page.getByRole("tabpanel", { name });
const shownPanels = () =>
	page
		.getByRole("tabpanel")
		.elements()
		.map((element) => element.textContent);

describe("ads-tab-group", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		document.documentElement.removeAttribute("dir");
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		document.documentElement.removeAttribute("dir");
		setMode(undefined);
		await emulateMedia({});
	});

	it("montre le premier panneau au départ, sans rien annoncer à l'application", async () => {
		// when
		const { group, events } = await addGroup();
		// then
		expect(shownPanels()).toEqual(["Contenu Lignes"]);
		expect(group.active).toBe("Lignes");
		expect(events).toEqual([]);
	});

	it("remplace le panneau au clic et le dit à l'application", async () => {
		// given
		const { group, events } = await addGroup();
		// when
		await userEvent.click(tab("Client"));
		// then
		await expect.element(panel("Client")).toBeVisible();
		expect(shownPanels()).toEqual(["Contenu Client"]);
		expect(group.active).toBe("Client");
		expect(events).toEqual(["ads-tab-hide Lignes", "ads-tab-show Client"]);
	});

	it("suit l'application quand elle change de panneau", async () => {
		// given
		const { group } = await addGroup();
		// when
		group.active = "Photos";
		// then
		await expect.element(panel("Photos")).toBeVisible();
		await expect.element(tab("Photos")).toHaveAttribute("aria-selected", "true");
	});

	it("se parcourt au clavier : flèche, Fin, puis Tab vers le panneau", async () => {
		// given
		await addGroup();
		await userEvent.tab();
		await expect.element(tab("Lignes")).toHaveFocus();
		// when
		await userEvent.keyboard("{ArrowRight}");
		// then
		await expect.element(panel("Client")).toBeVisible();
		// when
		await userEvent.keyboard("{End}");
		// then
		await expect.element(panel("Photos")).toBeVisible();
		// when
		await userEvent.tab();
		// then
		await expect.element(panel("Photos")).toHaveFocus();
	});

	it.each([
		{ key: "ArrowLeft", reached: "Photos" },
		{ key: "End", reached: "Photos" },
		{ key: "Home", reached: "Lignes" },
	])("va avec $key du premier onglet à « $reached »", async ({ key, reached }) => {
		// given
		await addGroup();
		tab("Lignes").element().focus();
		// when
		await userEvent.keyboard(`{${key}}`);
		// then
		await expect.element(tab(reached)).toHaveFocus();
	});

	it("attend Entrée pour changer de panneau avec activation=manual", async () => {
		// given
		await addGroup({ activation: "manual" });
		await userEvent.tab();
		// when
		await userEvent.keyboard("{ArrowRight}");
		// then
		await expect.element(tab("Client")).toHaveFocus();
		expect(shownPanels()).toEqual(["Contenu Lignes"]);
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.element(panel("Client")).toBeVisible();
	});

	it("saute un onglet désactivé, au clavier comme à la souris", async () => {
		// given
		await addGroup({}, markup(names, "Client"));
		await userEvent.click(tab("Client"), { force: true });
		expect(shownPanels()).toEqual(["Contenu Lignes"]);
		tab("Lignes").element().focus();
		// when
		await userEvent.keyboard("{ArrowRight}");
		// then
		await expect.element(tab("Photos")).toHaveFocus();
		await expect.element(tab("Client")).toHaveAttribute("aria-disabled", "true");
	});

	it("passe à l'onglet suivant, avec le focus, quand l'onglet actif est retiré", async () => {
		// given
		const { group, events } = await addGroup({ active: "Client" });
		tab("Client").element().focus();
		// when
		group.querySelector("ads-tab[panel=Client]")?.remove();
		group.querySelector("ads-tab-panel[name=Client]")?.remove();
		// then
		await expect.element(tab("Photos")).toHaveFocus();
		expect(shownPanels()).toEqual(["Contenu Photos"]);
		expect(events).toEqual(["ads-tab-hide Client", "ads-tab-show Photos"]);
	});

	it("passe à un autre onglet quand l'onglet actif est désactivé, sans prendre le focus", async () => {
		// given
		const { group } = await addGroup({ active: "Photos" });
		const last = group.querySelector("ads-tab[panel=Photos]");
		// when
		last?.toggleAttribute("disabled", true);
		// then
		await expect.element(panel("Client")).toBeVisible();
		expect(document.activeElement).toBe(document.body);
	});

	it("garde le panneau demandé quand les onglets arrivent après lui", async () => {
		// given
		const { group } = await addGroup({ active: "Photos" }, "");
		// when
		group.innerHTML = markup(names);
		// then
		await expect.element(panel("Photos")).toBeVisible();
	});

	it("donne à un lecteur d'écran le groupe, la sélection et le panneau de chaque onglet", async () => {
		// when
		const { group } = await addGroup();
		// then
		await expect.element(page.getByRole("tablist", { name: "Devis" })).toBeVisible();
		const [first, second] = group.querySelectorAll("ads-tab");
		expect([first?.ariaSelected, second?.ariaSelected]).toEqual(["true", "false"]);
		expect([first?.tabIndex, second?.tabIndex]).toEqual([0, -1]);
		expect(first?.getAttribute("aria-controls")).toBe(group.querySelector("ads-tab-panel")?.id);
	});

	it("change d'onglet avec flèche bas quand ils sont sur le côté", async () => {
		// given
		await addGroup({ placement: "start" });
		await userEvent.tab();
		// when
		await userEvent.keyboard("{ArrowRight}{ArrowDown}");
		// then
		await expect.element(tab("Client")).toHaveFocus();
		await expect.element(page.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical");
	});

	it("inverse les flèches quand la lecture va de droite à gauche", async () => {
		// given
		document.documentElement.dir = "rtl";
		await addGroup();
		await userEvent.tab();
		// when
		await userEvent.keyboard("{ArrowLeft}");
		// then
		await expect.element(tab("Client")).toHaveFocus();
	});

	it("ignore les touches tapées dans un panneau, et un groupe imbriqué", async () => {
		// given
		const nested = `<ads-tab-group><ads-tab panel="a">Un</ads-tab><ads-tab panel="b">Deux</ads-tab>
			<ads-tab-panel name="a">Contenu un</ads-tab-panel><ads-tab-panel name="b">Contenu deux</ads-tab-panel></ads-tab-group>`;
		const { group, events } = await addGroup(
			{},
			`<ads-tab panel="x">Premier</ads-tab><ads-tab panel="y">Second</ads-tab>
			<ads-tab-panel name="x">${nested}</ads-tab-panel><ads-tab-panel name="y">Contenu y</ads-tab-panel>`,
		);
		tab("Un").element().focus();
		// when
		await userEvent.keyboard("{ArrowRight}");
		// then
		await expect.element(panel("Deux")).toBeVisible();
		expect(group.active).toBe("x");
		expect(events).toEqual([]);
	});

	// Firefox s'arrête avec Tab sur une zone qui défile : ces tests, dans Chromium, ne le verraient pas
	it("garde sa barre hors du parcours au clavier", async () => {
		// when
		const { group } = await addGroup();
		// then
		expect(group.shadowRoot?.querySelector('[role="tablist"]')?.getAttribute("tabindex")).toBe("-1");
	});

	it("fait défiler la barre seule quand il y a trop d'onglets pour l'écran", async () => {
		// given
		await page.viewport(320, 640);
		const many = Array.from({ length: 10 }, (_, index) => `Chantier ${String(index + 1)}`);
		const { group } = await addGroup({}, markup(many));
		await expect.element(page.getByRole("button", { name: "Voir les onglets suivants" })).toBeVisible();
		await userEvent.tab();
		// when
		await userEvent.keyboard("{End}");
		// then
		const last = group.querySelector("ads-tab:last-of-type")?.getBoundingClientRect();
		expect(last?.right).toBeLessThanOrEqual(320);
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		expect(window.scrollX).toBe(0);
	});

	it.each([
		{ lang: "fr", label: "Voir les onglets suivants" },
		{ lang: "en", label: "Show next tabs" },
	])("fait défiler la barre avec un bouton nommé en $lang", async ({ lang, label }) => {
		// given
		document.documentElement.lang = lang;
		await page.viewport(320, 640);
		const { group } = await addGroup({}, markup(Array.from({ length: 10 }, (_, index) => `Chantier ${String(index)}`)));
		const bar = group.shadowRoot?.querySelector(".tabs");
		// when
		await userEvent.click(page.getByRole("button", { name: label }));
		// then
		await expect.poll(() => bar?.scrollLeft).toBeGreaterThan(0);
	});

	it("n'a pas de boutons de défilement quand les onglets tiennent", async () => {
		// when
		await addGroup();
		// then
		expect(page.getByRole("button").elements()).toHaveLength(0);
	});

	it.each(["start", "end"] as const)("montre l'onglet atteint au clavier avec placement=%s", async (placement) => {
		// given
		await page.viewport(800, 300);
		await addGroup({ placement }, markup(Array.from({ length: 10 }, (_, index) => `Chantier ${String(index)}`)));
		await userEvent.tab();
		// when
		await userEvent.keyboard("{End}");
		// then
		await expect.element(tab("Chantier 9")).toHaveFocus();
		expect(tab("Chantier 9").element().getBoundingClientRect().bottom).toBeLessThanOrEqual(300);
	});

	it.each([{ display: "flex" }, { display: "inline-block" }, { display: "grid", gridTemplateColumns: "auto" }])(
		"garde sa largeur dans un parent en $display",
		async (style) => {
			// given
			const { group } = await addGroup();
			const parent = document.body.appendChild(document.createElement("div"));
			Object.assign(parent.style, style);
			// when
			parent.append(group);
			// then
			await expect.poll(() => group.offsetWidth).toBeGreaterThan(200);
			expect(page.getByRole("button").elements()).toHaveLength(0);
		},
	);

	it("nomme un panneau dont le nom contient une espace", async () => {
		// when
		await addGroup({}, markup(["Mes devis", "Mes factures"]));
		// then
		await expect.element(panel("Mes devis")).toBeVisible();
	});

	it("laisse le focus où l'utilisateur l'a mis quand un onglet a disparu", async () => {
		// given
		const { group } = await addGroup({ activation: "manual" });
		const field = document.body.appendChild(document.createElement("input"));
		await userEvent.tab();
		await userEvent.keyboard("{ArrowRight}");
		// when
		group.querySelector("ads-tab[panel=Client]")?.remove();
		field.focus();
		group.active = "Photos";
		// then
		await expect.element(panel("Photos")).toBeVisible();
		expect(document.activeElement).toBe(field);
	});

	it.each(["disabled", "hidden"])("passe au suivant, avec le focus, quand l'onglet actif devient %s", async (state) => {
		// given
		const { group } = await addGroup({ active: "Client" });
		tab("Client").element().focus();
		// when
		group.querySelector("ads-tab[panel=Client]")?.toggleAttribute(state, true);
		// then
		await expect.element(tab("Photos")).toHaveFocus();
		await expect.element(panel("Photos")).toBeVisible();
	});

	it("repart d'un onglet désactivé cliqué vers son voisin", async () => {
		// given
		await addGroup({}, markup(names, "Client"));
		await userEvent.click(tab("Client"), { force: true });
		// when
		await userEvent.keyboard("{ArrowRight}");
		// then
		await expect.element(tab("Photos")).toHaveFocus();
	});

	it("sort des onglets avec Tab depuis n'importe lequel avec activation=manual", async () => {
		// given
		await addGroup({ activation: "manual", active: "Photos" });
		await userEvent.tab();
		await userEvent.keyboard("{Home}");
		// when
		await userEvent.tab();
		// then
		await expect.element(panel("Photos")).toHaveFocus();
		// when
		await userEvent.tab({ shift: true });
		// then
		await expect.element(tab("Photos")).toHaveFocus();
	});

	it("montre l'onglet actif dès l'ouverture quand la barre défile", async () => {
		// given
		await page.viewport(320, 640);
		// when
		await addGroup(
			{ active: "Chantier 9" },
			markup(Array.from({ length: 10 }, (_, index) => `Chantier ${String(index)}`)),
		);
		// then
		await expect.element(page.getByRole("button", { name: "Voir les onglets suivants" })).toBeVisible();
		await expect.poll(() => tab("Chantier 9").element().getBoundingClientRect().right).toBeLessThanOrEqual(320);
	});

	it("ajoute les boutons de défilement quand les noms s'allongent", async () => {
		// given
		await page.viewport(320, 640);
		const { group } = await addGroup();
		// when
		for (const element of group.querySelectorAll("ads-tab")) element.textContent = "Lignes du devis";
		// then
		await expect.element(page.getByRole("button", { name: "Voir les onglets suivants" })).toBeVisible();
	});

	it("suit l'onglet actif qui change de nom, sans rien annoncer", async () => {
		// given
		const { group, events } = await addGroup({ active: "Client" });
		// when
		group.querySelector("ads-tab[panel=Client]")?.setAttribute("panel", "contact");
		group.querySelector("ads-tab-panel[name=Client]")?.setAttribute("name", "contact");
		// then
		await expect.poll(() => group.active).toBe("contact");
		expect(shownPanels()).toEqual(["Contenu Client"]);
		expect(events).toEqual([]);
	});

	it("affiche l'onglet demandé quand il arrive après les autres", async () => {
		// given
		const { group } = await addGroup({ active: "Photos" }, markup(["Lignes"]));
		expect(shownPanels()).toEqual(["Contenu Lignes"]);
		// when
		group.insertAdjacentHTML("beforeend", markup(["Client", "Photos"]));
		// then
		await expect.element(panel("Photos")).toBeVisible();
	});

	it("distingue l'onglet actif en couleurs forcées", async () => {
		// given
		await addGroup();
		const border = (name: string) => getComputedStyle(tab(name).element()).borderBlockEndColor;
		// when
		await emulateMedia({ "forced-colors": "active" });
		// then
		const background = getComputedStyle(document.documentElement).backgroundColor;
		expect(border("Client")).not.toBe(border("Lignes"));
		expect(border("Client").startsWith("rgb(255, 255, 255") || border("Client") === background).toBe(true);
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		await addGroup();
		// then
		for (const element of page.getByRole("tab").elements()) {
			expect(textContrast(element), element.textContent).toBeGreaterThanOrEqual(4.5);
		}
	});
});
