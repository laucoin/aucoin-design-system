import "@awesome.me/webawesome/dist/components/details/details.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { afterEach, describe, expect, it } from "vitest";

import { setIconBasePath } from "./icons.js";

// Les SVG de Font Awesome Free, servis par le serveur de test comme par une application
const servedIcons = "/node_modules/@fortawesome/fontawesome-free/svgs";

function iconEvent(icon: HTMLElement): Promise<string> {
	return new Promise((resolve) => {
		icon.addEventListener("wa-load", () => {
			resolve("wa-load");
		});
		icon.addEventListener("wa-error", () => {
			resolve("wa-error");
		});
	});
}

function requestedUrls(): string[] {
	return performance.getEntriesByType("resource").map((entry) => entry.name);
}

describe("icônes", () => {
	afterEach(() => {
		document.body.replaceChildren();
		performance.clearResourceTimings();
	});

	it("lit une icône depuis le serveur de l'application, sans autre domaine", async () => {
		setIconBasePath(servedIcons);
		const icon = document.createElement("wa-icon");
		icon.setAttribute("name", "house");
		const loaded = iconEvent(icon);
		document.body.append(icon);

		expect(await loaded).toBe("wa-load");
		expect(requestedUrls().every((url) => url.startsWith(location.origin))).toBe(true);
		expect(requestedUrls().filter((url) => url.endsWith(".svg"))).toEqual([
			`${location.origin}${servedIcons}/solid/house.svg`,
		]);
	});

	it("n'affiche rien et émet wa-error pour un nom inconnu", async () => {
		setIconBasePath(servedIcons);
		const icon = document.createElement("wa-icon");
		icon.setAttribute("name", "nom-inconnu");
		const result = iconEvent(icon);
		document.body.append(icon);

		expect(await result).toBe("wa-error");
		expect(icon.shadowRoot?.querySelector("svg path")).toBeNull();
	});

	it("dessine les icônes internes de Web Awesome sans requête", async () => {
		const details = document.createElement("wa-details");
		details.setAttribute("summary", "Résumé");
		document.body.append(details);
		await customElements.whenDefined("wa-details");
		await details.updateComplete;
		const chevron = details.shadowRoot?.querySelector("wa-icon");
		await chevron?.updateComplete;

		expect(chevron?.getAttribute("library")).toBe("system");
		await expect.poll(() => chevron?.shadowRoot?.querySelector("svg path")).not.toBeNull();
		expect(requestedUrls().filter((url) => url.includes("chevron"))).toEqual([]);
	});

	it("prend la couleur du texte", async () => {
		setIconBasePath(servedIcons);
		const icon = document.createElement("wa-icon");
		icon.setAttribute("name", "house");
		icon.style.color = "rgb(1, 2, 3)";
		const loaded = iconEvent(icon);
		document.body.append(icon);
		await loaded;

		const path = icon.shadowRoot?.querySelector("svg path");
		expect(path === null || path === undefined ? "" : getComputedStyle(path).fill).toBe("rgb(1, 2, 3)");
	});
});
