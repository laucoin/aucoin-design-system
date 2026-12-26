import { html, render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it } from "vitest";

import "../testing/theme.js";
import "../components/badge/badge.js";
import "../components/button/button.js";
import "../components/card/card.js";
import "../components/checkbox/checkbox.js";
import "../components/copy-button/copy-button.js";
import "../components/dialog/dialog.js";
import "../components/icon-button/icon-button.js";
import "../components/input/input.js";
import "../components/menu-item/menu-item.js";
import "../components/menu/menu.js";
import "../components/option/option.js";
import "../components/page-title/page-title.js";
import "../components/rating/rating.js";
import "../components/slider/slider.js";
import "../components/switch/switch.js";
import "../components/tag/tag.js";
import "../components/textarea/textarea.js";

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

afterEach(() => {
	render(html``, document.body);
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
