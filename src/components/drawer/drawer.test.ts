import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../theme/dark.css";
import "../../theme/light.css";
import "../../theme/theme.css";
import "./drawer.js";
import type { AdsDrawer } from "./drawer.js";

const patience = { timeout: 5000 };

interface Scene {
	trigger: HTMLButtonElement;
	drawer: AdsDrawer;
}

function addScene(options: Partial<AdsDrawer> = {}): Scene {
	const trigger = document.body.appendChild(document.createElement("button"));
	const drawer = document.body.appendChild(document.createElement("ads-drawer"));
	Object.assign(drawer, { title: "Devis de Mme Durand", ...options });
	drawer.innerHTML = '<p>Chauffe-eau 200 L</p><button slot="footer">Modifier</button>';
	trigger.addEventListener("click", () => {
		drawer.open = true;
	});
	return { trigger, drawer };
}

async function open({ trigger, drawer }: Scene): Promise<void> {
	const opened = new Promise((resolve) => {
		drawer.addEventListener("ads-after-show", resolve, { once: true });
	});
	trigger.focus();
	await userEvent.keyboard("{Enter}");
	await opened;
}

function nativeDialog(drawer: AdsDrawer): HTMLDialogElement {
	const native = drawer.shadowRoot?.querySelector("dialog");
	if (!native) throw new Error("Panneau absent");
	return native;
}

describe("ads-drawer", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		setMode(undefined);
		await emulateMedia({});
	});

	it("s'ouvre avec son titre pour nom, garde le focus, et le rend avec Échap", async () => {
		// given
		const scene = addScene();
		const behind = document.body.appendChild(document.createElement("input"));
		const focusBehind = vi.fn();
		behind.addEventListener("focus", focusBehind);
		// when
		await open(scene);
		// then
		await expect.element(page.getByRole("dialog", { name: "Devis de Mme Durand", exact: true })).toBeVisible();
		expect(document.activeElement).toBe(scene.drawer);
		// when
		for (let count = 0; count < 5; count += 1) await userEvent.tab();
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => document.activeElement, patience).toBe(scene.trigger);
		expect(focusBehind).not.toHaveBeenCalled();
		expect(scene.drawer.open).toBe(false);
	});

	it.each([
		{ source: "escape", close: () => userEvent.keyboard("{Escape}") },
		{
			source: "application",
			close: (drawer: AdsDrawer) => {
				drawer.open = false;
				return Promise.resolve();
			},
		},
	])("reste ouvert quand l'application annule une fermeture ($source), demandée une fois", async (example) => {
		// given
		const scene = addScene();
		await open(scene);
		const sources: unknown[] = [];
		scene.drawer.addEventListener("ads-hide", (event) => {
			event.preventDefault();
			sources.push((event as CustomEvent<{ source: string }>).detail.source);
		});
		const afterHide = vi.fn();
		scene.drawer.addEventListener("ads-after-hide", afterHide);
		// when
		await example.close(scene.drawer);
		await scene.drawer.updateComplete;
		await new Promise((resolve) => requestAnimationFrame(resolve));
		const animations = nativeDialog(scene.drawer).getAnimations();
		await Promise.allSettled(animations.map((animation) => animation.finished));
		// then
		expect(sources).toEqual([example.source]);
		expect(afterHide).not.toHaveBeenCalled();
		expect(nativeDialog(scene.drawer).open).toBe(true);
	});

	it.each([
		{ placement: "end", sides: ["top", "right", "bottom"] },
		{ placement: "start", sides: ["top", "left", "bottom"] },
		{ placement: "top", sides: ["left", "top", "right"] },
		{ placement: "bottom", sides: ["left", "bottom", "right"] },
	] as const)("touche les bords $sides avec placement=$placement", async ({ placement, sides }) => {
		// given
		const scene = addScene({ placement });
		// when
		await open(scene);
		// then
		const { top, right, bottom, left } = nativeDialog(scene.drawer).getBoundingClientRect();
		const touched = { top: top === 0, right: right === 800, bottom: bottom === 600, left: left === 0 };
		const expected = { top: false, right: false, bottom: false, left: false };
		for (const side of sides) expected[side] = true;
		expect(touched).toEqual(expected);
	});

	it.each([
		{ placement: "end", dimension: "width" },
		{ placement: "top", dimension: "height" },
	] as const)("prend la taille donnée par l'application : $dimension pour $placement", async (example) => {
		// given
		const scene = addScene({ placement: example.placement });
		scene.drawer.style.setProperty("--ads-drawer-size", "240px");
		// when
		await open(scene);
		// then
		expect(nativeDialog(scene.drawer).getBoundingClientRect()[example.dimension]).toBe(240);
	});

	it("tient dans un écran de 320 px, sa croix visible", async () => {
		// given
		await page.viewport(320, 640);
		const scene = addScene({ title: "Devis de Mme Durand-Delacroix pour le chauffe-eau et les radiateurs" });
		// when
		await open(scene);
		// then
		expect(nativeDialog(scene.drawer).getBoundingClientRect().left).toBeGreaterThanOrEqual(0);
		await expect.element(page.getByRole("button", { name: "Fermer" })).toBeInViewport({ ratio: 1 });
		await expect.element(page.getByRole("button", { name: "Modifier" })).toBeInViewport({ ratio: 1 });
	});

	it("apparaît sans glisser quand l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		const scene = addScene();
		const durations: unknown[] = [];
		scene.drawer.addEventListener("ads-show", () => {
			requestAnimationFrame(() => {
				const animations = nativeDialog(scene.drawer).getAnimations();
				durations.push(...animations.map((animation) => animation.effect?.getTiming().duration));
			});
		});
		// when
		await open(scene);
		// then
		expect(durations.filter((duration) => duration !== 0)).toEqual([]);
	});

	it.each([
		{ lang: "fr", name: "Fermer" },
		{ lang: "en", name: "Close" },
	])("nomme sa croix « $name » en $lang", async ({ lang, name }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await open(addScene());
		// then
		await expect.element(page.getByRole("button", { name, exact: true })).toBeVisible();
	});

	it("ouvert dès son ajout sur un écran très bas, commence par son titre", async () => {
		// given
		await page.viewport(320, 256);
		const drawer = document.createElement("ads-drawer");
		Object.assign(drawer, { title: "Devis de Mme Durand", open: true });
		drawer.innerHTML = `<p>${"Chauffe-eau 200 L. ".repeat(200)}</p><button slot="footer">Modifier</button>`;
		const opened = new Promise((resolve) => {
			drawer.addEventListener("ads-after-show", resolve, { once: true });
		});
		// when
		document.body.append(drawer);
		await opened;
		// then
		expect(nativeDialog(drawer).scrollHeight).toBeGreaterThan(nativeDialog(drawer).clientHeight);
		expect(nativeDialog(drawer).scrollTop).toBe(0);
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		const scene = addScene();
		// when
		await open(scene);
		// then
		for (const selector of [".title", ".body", "wa-icon"]) {
			const element = scene.drawer.shadowRoot?.querySelector(selector);
			if (!element) throw new Error(`Élément absent : ${selector}`);
			expect(textContrast(element), selector).toBeGreaterThanOrEqual(4.5);
		}
	});
});
