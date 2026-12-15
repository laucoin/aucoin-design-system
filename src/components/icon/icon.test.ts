import { setDefaultIconFamily } from "@awesome.me/webawesome/dist/webawesome.js";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";

import { setIconBasePath } from "../../icons.js";
import "./icon.js";
import type { AdsIcon } from "./icon.js";

// Les SVG de Font Awesome Free, servis par le serveur de test comme par une application
const servedIcons = "/node_modules/@fortawesome/fontawesome-free/svgs";

async function renderIcon(attributes: Record<string, string>): Promise<AdsIcon> {
	const icon = document.createElement("ads-icon");
	for (const [name, value] of Object.entries(attributes)) icon.setAttribute(name, value);
	document.body.append(icon);
	await icon.updateComplete;
	return icon;
}

function innerIcon(icon: AdsIcon): HTMLElement | null | undefined {
	return icon.shadowRoot?.querySelector("wa-icon");
}

function drawnPath(icon: AdsIcon): SVGPathElement | null | undefined {
	return innerIcon(icon)?.shadowRoot?.querySelector("svg path");
}

async function servedPath(file: string): Promise<string | undefined> {
	const svg = await (await fetch(`${servedIcons}/${file}.svg`)).text();
	return / d="([^"]+)"/.exec(svg)?.[1];
}

async function expectDrawing(icon: AdsIcon, file: string): Promise<void> {
	const expected = await servedPath(file);
	expect(expected).toBeDefined();
	await expect.poll(() => drawnPath(icon)?.getAttribute("d")).toBe(expected);
}

describe("ads-icon", () => {
	beforeEach(() => {
		setIconBasePath(servedIcons);
		performance.clearResourceTimings();
	});
	afterEach(() => {
		document.body.replaceChildren();
		document.body.removeAttribute("style");
		setDefaultIconFamily("classic");
	});

	it("affiche l'icône du style solid, lue sur le serveur de l'application seulement", async () => {
		// when
		const icon = await renderIcon({ name: "house" });
		// then
		await expectDrawing(icon, "solid/house");
		const requests = performance.getEntriesByType("resource").map((entry) => entry.name);
		expect(requests.filter((url) => !url.startsWith(location.origin))).toEqual([]);
	});

	it("affiche l'icône au trait avec variant=regular", async () => {
		// given
		const icon = await renderIcon({ name: "star" });
		// when
		icon.variant = "regular";
		// then
		await expectDrawing(icon, "regular/star");
	});

	it("remplace l'icône quand name change", async () => {
		// given
		const icon = await renderIcon({ name: "house" });
		await expectDrawing(icon, "solid/house");
		// when
		icon.name = "bell";
		// then
		await expectDrawing(icon, "solid/bell");
	});

	it("est ignorée du lecteur d'écran sans label", async () => {
		// when
		const icon = await renderIcon({ name: "house" });
		// then
		expect(innerIcon(icon)?.getAttribute("aria-hidden")).toBe("true");
		expect(innerIcon(icon)?.hasAttribute("role")).toBe(false);
	});

	it("est annoncée comme une image nommée par label", async () => {
		// when
		const icon = await renderIcon({ name: "star", label: "Favori" });
		// then
		expect(innerIcon(icon)?.getAttribute("role")).toBe("img");
		expect(innerIcon(icon)?.getAttribute("aria-label")).toBe("Favori");
		expect(innerIcon(icon)?.hasAttribute("aria-hidden")).toBe(false);
	});

	it("n'affiche rien et émet ads-error, seul événement visible, pour un nom inconnu", async () => {
		// given
		const events: string[] = [];
		const icon = document.createElement("ads-icon");
		icon.setAttribute("name", "nom-inconnu");
		for (const type of ["ads-error", "wa-error", "wa-load"]) {
			icon.addEventListener(type, () => events.push(type));
		}
		// when
		document.body.append(icon);
		// then
		await expect.poll(() => events).toEqual(["ads-error"]);
		expect(drawnPath(icon)).toBeNull();
	});

	it("affiche le style solid pour un style inconnu, jamais le jeu brands", async () => {
		// when
		const icon = await renderIcon({ name: "house", variant: "brands" });
		// then
		await expectDrawing(icon, "solid/house");
	});

	it("garde le style solid quand la page choisit le jeu brands pour Web Awesome", async () => {
		// given
		setDefaultIconFamily("brands");
		// when
		const icon = await renderIcon({ name: "house" });
		// then
		await expectDrawing(icon, "solid/house");
	});

	it("ne lit aucun fichier hors des dossiers solid et regular", async () => {
		// given
		const error = new Promise((resolve) => {
			document.body.addEventListener("ads-error", resolve, { capture: true, once: true });
		});
		// when
		await renderIcon({ name: "../brands/github" });
		// then
		await error;
		const requests = performance.getEntriesByType("resource").map((entry) => entry.name);
		expect(requests.filter((url) => url.includes("/brands/"))).toEqual([]);
	});

	it("prend la couleur et l'échelle du texte", async () => {
		// given
		const icon = await renderIcon({ name: "house" });
		await expectDrawing(icon, "solid/house");
		const initialHeight = icon.getBoundingClientRect().height;
		// when
		document.body.style.color = "rgb(1, 2, 3)";
		icon.style.fontSize = "2em";
		// then
		const path = drawnPath(icon);
		expect(path ? getComputedStyle(path).fill : "").toBe("rgb(1, 2, 3)");
		expect(icon.getBoundingClientRect().height).toBe(initialHeight * 2);
	});

	it("n'est jamais un arrêt du clavier", async () => {
		// given
		await renderIcon({ name: "house", label: "Maison" });
		const button = document.createElement("button");
		document.body.append(button);
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(button);
	});
});
