import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/switch/switch.js";
import { afterEach, describe, expect, it } from "vitest";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "./theme.css";
import "./light.css";
import "./dark.css";

const brands = ["teal", "blue", "indigo", "terracotta"] as const;
const modes = ["light", "dark"] as const;
type Brand = (typeof brands)[number];

const brandsInEachMode = brands.flatMap((brand) => modes.map((mode) => ({ brand, mode })));
const sharedVariables = [
	...["success", "warning", "danger", "neutral"].flatMap((variant) =>
		["fill-quiet", "fill-loud", "border-loud", "on-quiet", "on-loud"].map((role) => `${variant}-${role}`),
	),
	...["text-normal", "text-quiet", "surface-default", "surface-border", "focus"],
].map((name) => `--wa-color-${name}`);

interface PageAttributes {
	brand?: string;
	theme?: string;
}

function setPage(attributes: PageAttributes): void {
	Object.assign(document.documentElement.dataset, attributes);
}

function addContainer(parent: HTMLElement, attributes: PageAttributes): HTMLElement {
	const container = document.createElement("section");
	Object.assign(container.dataset, attributes);
	parent.append(container);
	return container;
}

function addSample(parent: HTMLElement): HTMLElement {
	const button = document.createElement("wa-button");
	button.setAttribute("variant", "brand");
	const link = document.createElement("a");
	link.style.color = "var(--wa-color-text-link)";
	const activeField = document.createElement("wa-switch");
	activeField.setAttribute("checked", "");
	const sample = addContainer(parent, {});
	// La souris laissée là par un autre test survolerait le bouton et changerait sa couleur
	sample.style.pointerEvents = "none";
	sample.append(button, link, activeField);
	return sample;
}

function partBackground(sample: HTMLElement, tag: string, part: string): string {
	const element = sample.querySelector(tag)?.shadowRoot?.querySelector(`[part~="${part}"]`);
	return element ? getComputedStyle(element).backgroundColor : "";
}

function shownColours(sample: HTMLElement): string[] {
	const link = sample.querySelector("a");
	const linkColour = link ? getComputedStyle(link).color : "";
	return [partBackground(sample, "wa-button", "base"), linkColour, partBackground(sample, "wa-switch", "control")];
}

function variableColour(parent: HTMLElement, variable: string): string {
	const probe = document.createElement("span");
	probe.style.backgroundColor = `var(${variable})`;
	parent.append(probe);
	const colour = getComputedStyle(probe).backgroundColor;
	probe.remove();
	return colour;
}

// Les jetons sont lus au même endroit que l'échantillon : ils suivent donc le mode de son conteneur
async function expectBrand(sample: HTMLElement, brand: Brand): Promise<void> {
	const fill = variableColour(sample, `--color-role-${brand}-fill`);
	const link = variableColour(sample, `--color-role-${brand}-on-surface`);
	await expect.poll(() => shownColours(sample)).toEqual([fill, link, fill]);
}

describe("couleur du logiciel", () => {
	afterEach(() => {
		delete document.documentElement.dataset.brand;
		delete document.documentElement.dataset.theme;
		document.body.replaceChildren();
	});

	it.each(modes)("est la sarcelle sans data-brand, en mode %s", async (theme) => {
		// given
		setPage({ theme });
		// when
		const sample = addSample(document.body);
		// then
		await expectBrand(sample, "teal");
	});

	it.each(brandsInEachMode)("est celle de data-brand=$brand, en mode $mode", async ({ brand, mode }) => {
		// given
		setPage({ brand, theme: mode });
		// when
		const sample = addSample(document.body);
		// then
		await expectBrand(sample, brand);
	});

	it("change à la volée sur toute la page", async () => {
		// given
		setPage({ brand: "blue" });
		const sample = addSample(document.body);
		await expectBrand(sample, "blue");
		// when
		setPage({ brand: "indigo" });
		// then
		await expectBrand(sample, "indigo");
	});

	it.each(brandsInEachMode)("se limite à un conteneur $brand, en mode $mode", async ({ brand, mode }) => {
		// given
		setPage({ theme: mode });
		// when
		const inside = addSample(addContainer(document.body, { brand }));
		const outside = addSample(document.body);
		// then
		await expectBrand(inside, brand);
		await expectBrand(outside, "teal");
	});

	it("reste celle de la page dans un conteneur sombre", async () => {
		// given
		setPage({ brand: "blue", theme: "light" });
		// when
		const sample = addSample(addContainer(document.body, { theme: "dark" }));
		// then
		await expectBrand(sample, "blue");
	});

	it("est celle du conteneur le plus proche, jusque dans un conteneur sombre", async () => {
		// given
		setPage({ brand: "blue" });
		const container = addContainer(document.body, { brand: "terracotta" });
		// when
		const sample = addSample(addContainer(container, { theme: "dark" }));
		// then
		await expectBrand(sample, "terracotta");
	});

	it.each(modes)("est la sarcelle pour une page de couleur inconnue, en mode %s", async (theme) => {
		// given
		setPage({ brand: "pink", theme });
		// when
		const sample = addSample(document.body);
		// then
		await expectBrand(sample, "teal");
	});

	it("est la sarcelle dans un conteneur de couleur inconnue, même sombre, d'une page bleue", async () => {
		// given
		setPage({ brand: "blue" });
		const unknown = addContainer(document.body, { brand: "pink" });
		// when
		const outside = addSample(document.body);
		const inside = addSample(unknown);
		const insideDark = addSample(addContainer(unknown, { theme: "dark" }));
		// then
		await expectBrand(inside, "teal");
		await expectBrand(insideDark, "teal");
		await expectBrand(outside, "blue");
	});

	it.each(brandsInEachMode)("ne change ni retours, ni gris, ni focus : $brand, $mode", ({ brand, mode }) => {
		// given
		setPage({ theme: mode });
		const withoutBrand = sharedVariables.map((variable) => variableColour(document.body, variable));
		// when
		setPage({ brand });
		// then
		expect(withoutBrand).not.toContain("rgba(0, 0, 0, 0)");
		expect(sharedVariables.map((variable) => variableColour(document.body, variable))).toEqual(withoutBrand);
	});
});
