import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cdp } from "vitest/browser";

import "./spinner.js";
import type { AdsSpinner } from "./spinner.js";

async function renderSpinner(): Promise<AdsSpinner> {
	const spinner = document.createElement("ads-spinner");
	document.body.append(spinner);
	await spinner.updateComplete;
	return spinner;
}

function announcement(spinner: AdsSpinner): string | null | undefined {
	return spinner.shadowRoot?.querySelector("[role=progressbar]")?.getAttribute("aria-label");
}

describe("ads-spinner", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});
	afterEach(() => {
		document.body.replaceChildren();
	});

	it("annonce « Chargement » en français, puis « Loading » en anglais", async () => {
		// given
		const spinner = await renderSpinner();
		expect(announcement(spinner)).toBe("Chargement");
		// when
		document.documentElement.lang = "en";
		// then
		await expect.poll(() => announcement(spinner)).toBe("Loading");
	});

	it("annonce le label fourni par l'application", async () => {
		// given
		const spinner = await renderSpinner();
		// when
		spinner.label = "Envoi du fichier";
		// then
		await expect.poll(() => announcement(spinner)).toBe("Envoi du fichier");
	});

	it("reste visible et immobile quand l'utilisateur réduit les animations", async () => {
		// given
		const reducedMotion = { name: "prefers-reduced-motion", value: "reduce" };
		await cdp().send("Emulation.setEmulatedMedia", { features: [reducedMotion] });
		// when
		const spinner = await renderSpinner();
		spinner.style.color = "rgb(1, 2, 3)";
		// then
		const drawing = spinner.shadowRoot?.querySelector("wa-spinner")?.shadowRoot;
		const [ring, track, indicator] = ["svg", ".track", ".indicator"].map((selector) => {
			const element = drawing?.querySelector(selector);
			return element ? getComputedStyle(element) : undefined;
		});
		expect(ring?.animationDuration).toBe("0s");
		expect(track?.stroke).toBe("rgb(1, 2, 3)");
		expect(indicator?.stroke).toBe("rgba(0, 0, 0, 0)");
		expect(announcement(spinner)).toBe("Chargement");
		await cdp().send("Emulation.setEmulatedMedia", { features: [] });
	});

	it("prend la couleur et la taille du texte", async () => {
		// given
		const spinner = await renderSpinner();
		// when
		spinner.style.color = "rgb(1, 2, 3)";
		spinner.style.fontSize = "40px";
		// then
		const indicator = spinner.shadowRoot?.querySelector("wa-spinner")?.shadowRoot?.querySelector(".indicator");
		expect(indicator ? getComputedStyle(indicator).stroke : "").toBe("rgb(1, 2, 3)");
		expect(spinner.getBoundingClientRect().height).toBe(40);
	});
});
