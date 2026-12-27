import { html, render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";

import { modes, setMode } from "../testing/contrast.js";
import "../testing/theme.js";
import "../components/avatar/avatar.js";
import "../components/badge/badge.js";
import "../components/button/button.js";
import "../components/card/card.js";
import "../components/checkbox/checkbox.js";
import "../components/copy-button/copy-button.js";
import "../components/dialog/dialog.js";
import "../components/icon-button/icon-button.js";
import "../components/input/input.js";
import "../components/list/list.js";
import "../components/list-item/list-item.js";
import "../components/menu/menu.js";
import type { AdsMenuPlacement } from "../components/menu/menu.js";
import "../components/menu-item/menu-item.js";
import "../components/nav-item/nav-item.js";
import "../components/navbar/navbar.js";
import "../components/option/option.js";
import "../components/page-title/page-title.js";
import "../components/popover/popover.js";
import "../components/progress-bar/progress-bar.js";
import "../components/radio/radio.js";
import "../components/radio-group/radio-group.js";
import "../components/rating/rating.js";
import "../components/select/select.js";
import "../components/slider/slider.js";
import "../components/step/step.js";
import "../components/stepper/stepper.js";
import "../components/switch/switch.js";
import "../components/tag/tag.js";
import "../components/textarea/textarea.js";
import "../components/tile/tile.js";
import "../components/time-picker/time-picker.js";
import "../components/tree/tree.js";
import "../components/tree-item/tree-item.js";

type Settled = HTMLElement & { updateComplete: Promise<unknown> };

const minimumTarget = 48;
const minimumTextSize = 14;
const sizes = ["small", "medium", "large"] as const;

async function show(content: TemplateResult): Promise<HTMLElement> {
	render(content, document.body);
	const element = document.body.firstElementChild as Settled;
	await element.updateComplete;
	for (const inner of element.shadowRoot?.querySelectorAll<Settled>("*") ?? []) await inner.updateComplete;
	return element;
}

/** Cherche aussi dans les éléments Web Awesome rendus par le composant. */
function insideOf(element: Element, selector: string): Element {
	const root = element.shadowRoot;
	const found =
		root?.querySelector(selector) ??
		[...(root?.querySelectorAll("*") ?? [])]
			.map((inner) => inner.shadowRoot?.querySelector(selector))
			.find((match) => match);
	if (!found) throw new Error(`${selector} introuvable`);
	return found;
}

function token(name: string): string {
	return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Écrite comme le navigateur la calcule, pour la comparer à celle d'un élément. */
function computedOf(property: "color" | "box-shadow", name: string): string {
	const sample = document.createElement("span");
	sample.style.setProperty(property, `var(${name})`);
	document.documentElement.append(sample);
	const value = getComputedStyle(sample).getPropertyValue(property);
	sample.remove();
	return value;
}

function colourOf(name: string): string {
	return computedOf("color", name);
}

function shadowOf(name: string): string {
	return computedOf("box-shadow", name);
}

function openMenu(placement: AdsMenuPlacement = "bottom-start"): TemplateResult {
	return html`<ads-menu open placement=${placement}
		><button slot="trigger">Actions</button><ads-menu-item>Voir</ads-menu-item></ads-menu
	>`;
}

async function openSubmenu(): Promise<Element> {
	const menu = await show(
		html`<ads-menu open
			><button slot="trigger">Actions</button
			><ads-menu-item>Exporter<ads-menu-item slot="submenu">PDF</ads-menu-item></ads-menu-item></ads-menu
		>`,
	);
	const item = menu.querySelector("ads-menu-item");
	if (!item) throw new Error("Action introuvable");
	await item.updateComplete;
	item.submenuOpen = true;
	await item.updateComplete;
	return insideOf(item, "#submenu");
}

async function openMore(): Promise<Element> {
	const names = ["Devis", "Factures", "Clients", "Chantiers", "Fournisseurs", "Réglages"];
	const navbar = await show(
		html`<ads-navbar>${names.map((name) => html`<ads-nav-item href="#">${name}</ads-nav-item>`)}</ads-navbar>`,
	);
	const more = insideOf(navbar, "slot[name='more']") as HTMLSlotElement;
	await expect.poll(() => more.assignedElements().length).toBeGreaterThan(0);
	(insideOf(navbar, ".more") as HTMLElement).click();
	return insideOf(navbar, ".panel");
}

afterEach(() => {
	render(html``, document.body);
	setMode(undefined);
});

describe("charte", () => {
	it.each(
		sizes.flatMap((size) => [
			{ name: "bouton", size, content: html`<ads-button size=${size}>Oui</ads-button>`, part: "" },
			{
				name: "bouton à icône",
				size,
				content: html`<ads-icon-button size=${size} label="Fermer"></ads-icon-button>`,
				part: "",
			},
			{ name: "case à cocher", size, content: html`<ads-checkbox size=${size}>Accepter</ads-checkbox>`, part: "" },
			{ name: "interrupteur", size, content: html`<ads-switch size=${size}>Alertes</ads-switch>`, part: "" },
			{ name: "champ", size, content: html`<ads-input size=${size}></ads-input>`, part: '[part~="base"]' },
			{
				name: "texte d'une ligne",
				size,
				content: html`<ads-textarea size=${size} rows="1"></ads-textarea>`,
				part: '[part~="base"]',
			},
			{ name: "note", size, content: html`<ads-rating size=${size} label="Accueil"></ads-rating>`, part: "wa-rating" },
		]),
	)("donne au moins 48 px de haut, en $size : $name", async ({ content, part }) => {
		// when
		const element = await show(content);
		// then
		const target = part ? insideOf(element, part) : element;
		expect(target.getBoundingClientRect().height).toBeGreaterThanOrEqual(minimumTarget);
	});

	it.each([
		{ name: "bouton de copie", content: html`<ads-copy-button value="A1"></ads-copy-button>` },
		{ name: "action de menu", content: html`<ads-menu-item>Dupliquer</ads-menu-item>` },
		{ name: "option", content: html`<ads-option value="a">Athéna</ads-option>` },
	])("donne au moins 48 px de haut à ce qui se touche : $name", async ({ content }) => {
		// when
		const element = await show(content);
		// then
		expect(element.getBoundingClientRect().height).toBeGreaterThanOrEqual(minimumTarget);
	});

	it.each(
		sizes.flatMap((size) => [
			{
				name: "raccourci d'une action",
				size,
				content: html`<ads-menu size=${size} open
					><button slot="trigger">Actions</button
					><ads-menu-item>Dupliquer<span slot="details" class="text">⌘D</span></ads-menu-item></ads-menu
				>`,
			},
			{
				name: "titre dans un menu",
				size,
				content: html`<ads-menu size=${size} open
					><button slot="trigger">Actions</button>
					<h3 class="text">Devis</h3></ads-menu
				>`,
			},
			{
				name: "repère d'une échelle",
				size,
				content: html`<ads-slider size=${size} label="Distance"
					><span slot="reference" class="text">0 km</span></ads-slider
				>`,
			},
		]),
	)("n'écrit rien sous 14 px, en $size : $name", async ({ content }) => {
		// when
		const element = await show(content);
		// then
		const text = element.querySelector(".text") ?? element;
		expect(Number.parseFloat(getComputedStyle(text).fontSize)).toBeGreaterThanOrEqual(minimumTextSize);
	});

	it.each([
		{ name: "bouton", content: html`<ads-button>Oui</ads-button>`, part: ".button", radius: "--radius-small" },
		{
			name: "champ",
			content: html`<ads-input label="Nom"></ads-input>`,
			part: '[part~="base"]',
			radius: "--radius-small",
		},
		{ name: "carte", content: html`<ads-card>Devis</ads-card>`, part: "", radius: "--radius-medium" },
		{
			name: "fenêtre",
			content: html`<ads-dialog title="Devis"></ads-dialog>`,
			part: "dialog",
			radius: "--radius-large",
		},
	])("arrondit selon le rôle : $name", async ({ content, part, radius }) => {
		// when
		const element = await show(content);
		// then
		const target = part ? insideOf(element, part) : (element.shadowRoot?.querySelector("wa-card") ?? element);
		expect(getComputedStyle(target).borderStartStartRadius).toBe(token(radius));
	});

	it.each([
		{ name: "étiquette", content: html`<ads-tag>Devis</ads-tag>`, tag: "wa-tag" },
		{ name: "état", content: html`<ads-badge>Payé</ads-badge>`, tag: "wa-badge" },
	])("arrondit complètement une puce : $name", async ({ content, tag }) => {
		// when
		const element = await show(content);
		// then
		const chip = insideOf(element, tag);
		const radius = Number.parseFloat(getComputedStyle(chip).borderStartStartRadius);
		expect(radius).toBeGreaterThanOrEqual(chip.getBoundingClientRect().height / 2);
	});

	it.each(
		sizes.flatMap((size) => [
			{
				name: "case à cocher",
				size,
				content: html`<ads-checkbox size=${size}>Accepter</ads-checkbox>`,
				part: '[part~="control"]',
				box: [24, 24],
				radius: "--radius-checkbox",
			},
			{
				name: "interrupteur",
				size,
				content: html`<ads-switch size=${size}>Alertes</ads-switch>`,
				part: ".switch",
				box: [48, 28],
				radius: undefined,
			},
			{
				name: "pastille d'un interrupteur",
				size,
				content: html`<ads-switch size=${size}>Alertes</ads-switch>`,
				part: ".thumb",
				box: [20, 20],
				radius: undefined,
			},
		]),
	)("dessine à la mesure de la charte, en $size : $name", async ({ content, part, box, radius }) => {
		// when
		const element = await show(content);
		// then
		const drawn = insideOf(element, part);
		const { width, height } = drawn.getBoundingClientRect();
		expect([width, height]).toEqual(box);
		if (radius) expect(getComputedStyle(drawn).borderStartStartRadius).toBe(token(radius));
	});

	it.each(sizes)("dessine un bouton radio de 20 px, en %s", async (size) => {
		// given
		const group = await show(
			html`<ads-radio-group size=${size} label="Envoi"><ads-radio value="a">Courrier</ads-radio></ads-radio-group>`,
		);
		// when
		const radio = group.querySelector("ads-radio");
		await radio?.updateComplete;
		// then
		expect(radio?.getBoundingClientRect().height).toBeGreaterThanOrEqual(minimumTarget);
		const control = radio && insideOf(radio, ".control").getBoundingClientRect();
		expect([control?.width, control?.height]).toEqual([20, 20]);
	});

	it.each([
		{
			name: "seule",
			content: html`<div><ads-progress-bar value="40"></ads-progress-bar></div>`,
			height: "--progress-height-summary",
		},
		{
			name: "dans une carte",
			content: html`<ads-card><ads-progress-bar value="40"></ads-progress-bar></ads-card>`,
			height: "--progress-height-card",
		},
	])("donne sa hauteur à une barre de progression $name", async ({ content, height }) => {
		// given
		const parent = await show(content);
		// when
		const bar = parent.querySelector("ads-progress-bar");
		await bar?.updateComplete;
		await bar?.shadowRoot?.querySelector("wa-progress-bar")?.updateComplete;
		// then
		const track = bar && insideOf(bar, ".progress-bar");
		expect(track && `${String(track.getBoundingClientRect().height)}px`).toBe(token(height));
	});

	it("donne au moins 56 px à une ligne de liste et la sépare par la couleur des jetons", async () => {
		// given
		const list = await show(
			html`<ads-list><ads-list-item>Devis</ads-list-item><ads-list-item>Facture</ads-list-item></ads-list>`,
		);
		// when
		const item = list.querySelector("ads-list-item");
		await item?.updateComplete;
		// then
		expect(item?.getBoundingClientRect().height).toBeGreaterThanOrEqual(56);
		expect(item && getComputedStyle(item).borderBlockEndColor).toBe(colourOf("--color-border-separator"));
	});

	it("dessine la pastille d'une étape à 24 px", async () => {
		// given
		const stepper = await show(html`<ads-stepper><ads-step name="client">Client</ads-step></ads-stepper>`);
		// when
		const step = stepper.querySelector("ads-step");
		await step?.updateComplete;
		// then
		const marker = step && insideOf(step, ".marker").getBoundingClientRect();
		expect([marker?.width, marker?.height]).toEqual([24, 24]);
	});

	it.each(["checked", "off"])("rougit le rail d'un interrupteur en erreur : %s", async (state) => {
		// when
		const element = await show(
			html`<ads-switch ?checked=${state === "checked"} error="Réglage refusé">Alertes</ads-switch>`,
		);
		// then
		const rail = insideOf(element, ".switch");
		expect(getComputedStyle(rail).backgroundColor).toBe(getComputedStyle(rail).borderBlockStartColor);
		expect(colourOf("--wa-color-danger-fill-loud")).toBe(getComputedStyle(rail).backgroundColor);
	});

	it.each(
		modes.flatMap((mode) => [
			{ mode, brand: "teal" },
			{ mode, brand: "blue" },
		]),
	)("donne au rail la couleur du logiciel, puis le gris des jetons, en $mode : $brand", async ({ mode, brand }) => {
		// given
		setMode(mode);
		const field = (await show(html`<ads-switch data-brand=${brand}>Alertes</ads-switch>`)) as Settled & {
			checked: boolean;
		};
		const rail = insideOf(field, ".switch");
		const settledColour = async () => {
			await field.updateComplete;
			await Promise.all(rail.getAnimations().map((animation) => animation.finished));
			return getComputedStyle(rail).backgroundColor;
		};
		// when
		field.checked = true;
		const onColour = await settledColour();
		field.checked = false;
		const offColour = await settledColour();
		// then
		expect(onColour).toBe(colourOf(`--color-role-${brand}-fill`));
		expect(offColour).toBe(colourOf("--color-switch-off"));
	});

	it("vide le rail d'un interrupteur désactivé et coupé", async () => {
		// when
		const field = await show(html`<ads-switch disabled>Alertes</ads-switch>`);
		// then
		expect(getComputedStyle(insideOf(field, ".switch")).backgroundColor).toBe(colourOf("--color-disabled-fill"));
		expect(getComputedStyle(insideOf(field, ".thumb")).backgroundColor).toBe(colourOf("--color-disabled-content"));
	});

	it.each(["solid", "soft"])("donne à la barre du haut sa hauteur minimale : %s", async (appearance) => {
		// when
		const navbar = await show(html`<ads-navbar appearance=${appearance}></ads-navbar>`);
		// then
		const { height } = insideOf(navbar, ".bar").getBoundingClientRect();
		expect(height).toBeGreaterThanOrEqual(Number.parseFloat(token("--layout-top-bar-min-height")));
	});

	it("arrondit la case d'un arbre comme une case à cocher", async () => {
		// given
		const tree = await show(html`<ads-tree selection="multiple"><ads-tree-item>Lot 1</ads-tree-item></ads-tree>`);
		// when
		const item = tree.querySelector("ads-tree-item");
		await item?.updateComplete;
		await item?.shadowRoot?.querySelector("wa-checkbox")?.updateComplete;
		// then
		const control = item && insideOf(item, '[part~="control"]');
		expect(control && getComputedStyle(control).borderStartStartRadius).toBe(token("--radius-checkbox"));
	});

	it("agrandit l'icône d'un grand avatar", async () => {
		// when
		const avatar = await show(html`<ads-avatar size="large"></ads-avatar>`);
		// then
		expect(getComputedStyle(insideOf(avatar, "ads-icon")).fontSize).toBe(token("--icon-size-xx-large"));
	});

	it("couvre la page derrière une fenêtre avec le voile des jetons", async () => {
		// when
		const dialog = await show(html`<ads-dialog title="Devis" open></ads-dialog>`);
		// then
		const backdrop = getComputedStyle(insideOf(dialog, "dialog"), "::backdrop");
		expect(backdrop.backgroundColor).toBe(colourOf("--color-scrim"));
	});

	it.each([
		{ type: "checkbox", size: "--size-checkbox", radius: "--radius-checkbox" },
		{ type: "radio", size: "--size-radio", radius: undefined },
	])("donne la mesure de la charte à un champ natif : $type", async ({ type, size, radius }) => {
		// when : comme les styles natifs de Web Awesome, sans quoi le navigateur dessine la case à sa façon
		const field = await show(html`<input type=${type} aria-label="Accepter" style="appearance: none" />`);
		// then
		expect(getComputedStyle(field).getPropertyValue("--wa-form-control-toggle-size")).toBe(token(size));
		if (radius) expect(getComputedStyle(field).borderStartStartRadius).toBe(token(radius));
	});

	it.each(modes)("entoure une tuile de la bordure des cartes cliquables, en %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const tile = await show(html`<ads-tile title="Devis"></ads-tile>`);
		// then
		const { borderBlockStartColor } = getComputedStyle(insideOf(tile, ".tile"));
		expect(borderBlockStartColor).toBe(colourOf("--color-border-interactive"));
	});

	it.each(modes)("donne à un menu la largeur et l'ombre de la charte, en %s", async (mode) => {
		// given
		setMode(mode);
		await page.viewport(800, 600);
		// when
		const menu = await show(openMenu());
		// then
		const panel = getComputedStyle(insideOf(menu, "#menu"));
		expect(panel.minWidth).toBe(token("--menu-min-width"));
		expect(panel.boxShadow).toBe(shadowOf("--shadow-menu"));
	});

	it("donne à un sous-menu la largeur et l'ombre de la charte", async () => {
		// given
		await page.viewport(800, 600);
		// when
		const panel = getComputedStyle(await openSubmenu());
		// then
		expect(panel.minWidth).toBe(token("--menu-min-width"));
		expect(panel.boxShadow).toBe(shadowOf("--shadow-menu"));
	});

	it.each([
		{ name: "menu sous son bouton", open: async () => insideOf(await show(openMenu()), "#menu") },
		{ name: "menu à côté de son bouton", open: async () => insideOf(await show(openMenu("right")), "#menu") },
		{ name: "sous-menu", open: openSubmenu },
		{ name: "« Plus » de la barre", open: openMore },
	])("garde dans une fenêtre étroite : $name", async ({ open }) => {
		// given
		const narrowWidth = 200;
		await page.viewport(narrowWidth, 600);
		// when
		const panel = await open();
		// then
		await expect
			.poll(() => {
				const { left, right, width } = panel.getBoundingClientRect();
				const isStill = panel.getAnimations().length === 0;
				return isStill && width > 0 && left >= 0 && right <= narrowWidth;
			})
			.toBe(true);
	});

	it("dessine « Plus » de la barre comme un menu", async () => {
		// given
		await page.viewport(400, 600);
		// when
		const panel = await openMore();
		// then
		expect(getComputedStyle(panel).minInlineSize).toBe(token("--menu-min-width"));
		const item = document.querySelector("ads-nav-item:last-child");
		expect(item && getComputedStyle(insideOf(item, "a")).borderStartStartRadius).toBe(token("--menu-item-radius"));
	});

	it.each([
		{
			name: "liste d'un choix",
			content: html`<ads-select label="Lot"><ads-option value="a">Gros œuvre</ads-option></ads-select>`,
			part: '[part~="popup"]',
		},
		{ name: "bulle", content: html`<ads-popover label="Filtres">Lot</ads-popover>`, part: ".body" },
		{ name: "« Plus » de la barre", content: html`<ads-navbar></ads-navbar>`, part: ".panel" },
	])("donne la même ombre à tout panneau ouvert : $name", async ({ content, part }) => {
		// when
		const element = await show(content);
		// then
		expect(getComputedStyle(insideOf(element, part)).boxShadow).toBe(shadowOf("--shadow-menu"));
	});

	it("donne la même ombre à la liste des heures", async () => {
		// given
		const picker = (await show(html`<ads-time-picker label="Heure"></ads-time-picker>`)) as Settled;
		// when
		(insideOf(picker, "button[aria-expanded]") as HTMLElement).click();
		await picker.updateComplete;
		// then
		const list = insideOf(picker, ".popup") as Settled;
		await list.updateComplete;
		expect(getComputedStyle(insideOf(picker, '[part~="popup"]')).boxShadow).toBe(shadowOf("--shadow-menu"));
	});

	it("arrondit une action de menu selon la charte", async () => {
		// when
		const item = await show(html`<ads-menu-item>Dupliquer</ads-menu-item>`);
		// then
		expect(getComputedStyle(item).borderStartStartRadius).toBe(token("--menu-item-radius"));
	});

	it("ouvre une fenêtre à la largeur de la charte", async () => {
		// given
		await page.viewport(800, 600);
		// when
		const dialog = await show(html`<ads-dialog title="Devis" open></ads-dialog>`);
		// then
		expect(getComputedStyle(insideOf(dialog, "dialog")).width).toBe(token("--layout-dialog-width"));
	});

	it.each([
		{
			name: "titre de page",
			content: html`<ads-page-title>Devis</ads-page-title>`,
			part: ".heading",
			size: "--font-size-x-large",
			weight: "--font-weight-bold",
		},
		{
			name: "titre de fenêtre",
			content: html`<ads-dialog title="Devis"></ads-dialog>`,
			part: ".title",
			size: "--font-size-large",
			weight: "--font-weight-semibold",
		},
		{
			name: "texte courant",
			content: html`<ads-input></ads-input>`,
			part: "input",
			size: "--font-size-small",
			weight: "--font-weight-regular",
		},
		{
			name: "bouton",
			content: html`<ads-button>Oui</ads-button>`,
			part: ".button",
			size: "--font-size-small",
			weight: "--font-weight-medium",
		},
		{
			name: "libellé d'un champ",
			content: html`<ads-input label="Nom"></ads-input>`,
			part: '[part~="form-control-label"]',
			size: "--font-size-x-small",
			weight: "--font-weight-medium",
		},
		{
			name: "puce",
			content: html`<ads-tag>Devis</ads-tag>`,
			part: '[part~="content"]',
			size: "--font-size-x-small",
			weight: "--font-weight-medium",
		},
		{
			name: "initiales d'un avatar",
			content: html`<ads-avatar initials="LA"></ads-avatar>`,
			part: ".initials",
			size: "--font-size-x-small",
			weight: "--font-weight-semibold",
		},
	])("écrit dans la taille et la graisse du rôle : $name", async ({ content, part, size, weight }) => {
		// when
		const element = await show(content);
		// then
		const text = getComputedStyle(insideOf(element, part));
		expect(text.fontSize).toBe(token(size));
		expect(text.fontWeight).toBe(token(weight));
		expect(text.fontFamily).toBe(token("--font-family-text"));
	});
});
