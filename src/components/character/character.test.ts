import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cdp, page } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "../../theme/theme.css";
import "../../theme/light.css";
import "../../theme/dark.css";
import "./character.js";
import type { AdsCharacter, AdsCharacterName } from "./character.js";

const names: AdsCharacterName[] = ["athena", "hephaestus", "hermes", "nemesis"];
const pageLanguage = document.documentElement.lang;

async function addCharacter(options: Partial<AdsCharacter>, parent: Element = document.body): Promise<AdsCharacter> {
	const character = Object.assign(document.createElement("ads-character"), options);
	parent.append(character);
	await character.updateComplete;
	return character;
}

function drawnParts(character: AdsCharacter): Element[] {
	return [...(character.shadowRoot?.querySelectorAll("svg *") ?? [])];
}

function characterGestures(character: AdsCharacter): Animation[] {
	return drawnParts(character).flatMap((part) => part.getAnimations());
}

function runningGestures(character: AdsCharacter): string[] {
	return characterGestures(character).map((gesture) => (gesture as CSSAnimation).animationName);
}

function isWhole(character: AdsCharacter): boolean {
	return drawnParts(character).every((part) => getComputedStyle(part).opacity === "1");
}

function bodyFill(character: AdsCharacter): string {
	const body = character.shadowRoot?.querySelector("#hermes-body > path:nth-of-type(2)");
	return body ? getComputedStyle(body).fill : "";
}

async function reduceMotion(value: "reduce" | ""): Promise<void> {
	await cdp().send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value }] });
}

describe("ads-character", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});

	afterEach(async () => {
		document.body.replaceChildren();
		document.documentElement.lang = pageLanguage;
		delete document.documentElement.dataset.brand;
		delete document.documentElement.dataset.theme;
		vi.restoreAllMocks();
		await reduceMotion("");
	});

	it("anime chaque personnage avec ses propres gestes", async () => {
		// when
		const characters = await Promise.all(names.map((name) => addCharacter({ name })));
		// then
		const gestures = characters.map(runningGestures);
		expect(gestures.every((list) => list.length > 0)).toBe(true);
		expect(new Set(gestures.map(String)).size).toBe(names.length);
	});

	it.each(names)("s'arrête de lui-même en 5 secondes au plus, entier : %s", async (name) => {
		// given
		const character = await addCharacter({ name });
		const gestures = characterGestures(character);
		// when
		const end = Math.max(...gestures.map((gesture) => Number(gesture.effect?.getComputedTiming().endTime)));
		for (const gesture of gestures) gesture.finish();
		// then
		expect(end).toBeGreaterThan(0);
		expect(end).toBeLessThanOrEqual(5000);
		expect(runningGestures(character)).toEqual([]);
		expect(isWhole(character)).toBe(true);
	});

	it("anime deux fois le même personnage sur une page", async () => {
		// when
		const [first, second] = await Promise.all([addCharacter({ name: "hermes" }), addCharacter({ name: "hermes" })]);
		// then
		expect(runningGestures(second)).toEqual(runningGestures(first));
		expect(second.shadowRoot?.innerHTML).toBe(first.shadowRoot?.innerHTML);
	});

	it("change de personnage", async () => {
		// given
		const character = await addCharacter({ name: "hermes" });
		// when
		character.name = "athena";
		await character.updateComplete;
		// then
		await expect.element(page.getByRole("img", { name: "Athéna" })).toBeVisible();
		expect(character.shadowRoot?.querySelector("#hermes-body")).toBeNull();
		expect(runningGestures(character)).toContain("character-hop");
	});

	it("reste entier et immobile quand l'utilisateur réduit les animations", async () => {
		// given
		await reduceMotion("reduce");
		// when
		const characters = await Promise.all(names.map((name) => addCharacter({ name })));
		// then
		for (const character of characters) {
			expect(runningGestures(character)).toEqual([]);
			expect(isWhole(character)).toBe(true);
		}
	});

	it("change de dessin quand la page passe en sombre", async () => {
		// given
		const character = await addCharacter({ name: "hermes" });
		// when
		document.documentElement.dataset.theme = "dark";
		// then
		expect(bodyFill(character)).toBe("rgb(232, 238, 244)");
	});

	it("ne charge rien depuis un autre serveur que celui de l'application", async () => {
		// when
		await Promise.all(names.map((name) => addCharacter({ name })));
		// then
		const requests = performance.getEntriesByType("resource").map((entry) => entry.name);
		expect(requests.filter((url) => !url.startsWith(location.origin))).toEqual([]);
	});

	it("prend le dessin sombre dans un conteneur sombre d'une page claire", async () => {
		// given
		const container = document.createElement("div");
		container.dataset.theme = "dark";
		document.body.append(container);
		// when
		const light = await addCharacter({ name: "hermes" });
		const dark = await addCharacter({ name: "hermes" }, container);
		// then
		expect(bodyFill(light)).toBe("rgb(20, 32, 43)");
		expect(bodyFill(dark)).toBe("rgb(232, 238, 244)");
	});

	it.each(["blue", "indigo", "terracotta"])("garde ses couleurs dans un logiciel %s", async (brand) => {
		// given
		const character = await addCharacter({ name: "hermes" });
		const before = bodyFill(character);
		// when
		document.documentElement.dataset.brand = brand;
		// then
		expect(bodyFill(character)).toBe(before);
	});

	it("se lit par son nom, en français puis en anglais", async () => {
		// given
		const character = await addCharacter({ name: "hephaestus" });
		await expect.element(page.getByRole("img", { name: "Héphaïstos" })).toHaveAttribute("lang", "fr");
		// when
		character.lang = "en";
		// then
		await expect.element(page.getByRole("img", { name: "Hephaestus" })).toHaveAttribute("lang", "en");
	});

	it("se lit par le texte de l'application, puis à nouveau par son nom", async () => {
		// given
		const character = await addCharacter({ name: "hermes", label: "Votre assistant" });
		await expect.element(page.getByRole("img", { name: "Votre assistant" })).toBeVisible();
		// when
		character.removeAttribute("label");
		// then
		await expect.element(page.getByRole("img", { name: "Hermès" })).toBeVisible();
	});

	it("n'est pas annoncé quand il est décoratif", async () => {
		// when
		const character = await addCharacter({ name: "hermes", label: "" });
		// then
		expect(page.getByRole("img").elements()).toHaveLength(0);
		expect(character.shadowRoot?.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
	});

	it.each(["zeus", "toString", undefined])("n'affiche rien et prévient pour un nom inconnu : %s", async (name) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const character = await addCharacter({ name: name as AdsCharacterName });
		// then
		expect(character.shadowRoot?.querySelector("svg")).toBeNull();
		expect(String(warn.mock.calls[0]?.[0])).toContain("athena, hephaestus, hermes, nemesis");
	});

	it("prend la taille donnée par l'application", async () => {
		// given
		const character = await addCharacter({ name: "athena" });
		// when
		character.style.setProperty("--ads-character-size", "200px");
		// then
		const { width, height } = character.getBoundingClientRect();
		expect([width, height]).toEqual([200, 200]);
	});
});
