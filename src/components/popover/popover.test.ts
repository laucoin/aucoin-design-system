import "@awesome.me/webawesome/dist/components/button/button.js";
import { html, LitElement } from "lit";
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
import "./popover.js";
import type { AdsPopover } from "./popover.js";

/** Comme `ads-button` : un bouton Web Awesome dans un shadow DOM, sans nom de balise connu. */
class WrappedButton extends LitElement {
	static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

	override render() {
		return html`<wa-button><slot></slot></wa-button>`;
	}
}
customElements.define("wrapped-button", WrappedButton);

interface Scene {
	trigger: HTMLElement;
	popover: AdsPopover;
}

function addScene(options: Partial<AdsPopover> = {}, tag = "button"): Scene {
	const trigger = document.body.appendChild(document.createElement(tag));
	trigger.id = "taux";
	trigger.textContent = "Quel taux ?";
	const popover = document.createElement("ads-popover");
	Object.assign(popover, { for: "taux", label: "Taux de TVA", ...options });
	popover.innerHTML = '<p>Taux réduit</p><a href="#aide">En savoir plus</a>';
	document.body.append(popover);
	return { trigger, popover };
}

function once(element: Element, name: string): Promise<Event> {
	return new Promise((resolve) => {
		element.addEventListener(name, resolve, { once: true });
	});
}

async function open({ trigger, popover }: Scene): Promise<void> {
	await popover.updateComplete;
	const opened = once(popover, "ads-after-show");
	await userEvent.click(trigger);
	await opened;
}

function body(popover: AdsPopover): Element {
	return popover.shadowRoot?.querySelector(".body") ?? popover;
}

function expectInsideScreen(popover: AdsPopover): void {
	const { top, right, bottom, left } = body(popover).getBoundingClientRect();
	expect(Math.min(top, left)).toBeGreaterThanOrEqual(0);
	expect(right).toBeLessThanOrEqual(window.innerWidth);
	expect(bottom).toBeLessThanOrEqual(window.innerHeight);
}

describe("ads-popover", () => {
	beforeEach(async () => {
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		document.body.removeAttribute("style");
		document.documentElement.removeAttribute("dir");
		setMode(undefined);
		vi.restoreAllMocks();
		await emulateMedia({});
	});

	it.each(["button", "wa-button", "wrapped-button"])("s'ouvre nommé, et déplie un %s", async (tag) => {
		// given
		const scene = addScene({}, tag);
		const button = page.getByRole("button", { name: "Quel taux ?" });
		await expect.element(button).toHaveAttribute("aria-expanded", "false");
		// when
		await open(scene);
		// then
		await expect.element(button).toHaveAttribute("aria-expanded", "true");
		await expect.element(page.getByRole("dialog", { name: "Taux de TVA", exact: true })).toBeVisible();
		// when
		await userEvent.click(scene.trigger);
		// then
		await expect.element(button).toHaveAttribute("aria-expanded", "false");
	});

	it.each(["button", "wrapped-button"])("se ferme avec Échap et rend le focus au %s", async (tag) => {
		// given
		const scene = addScene({}, tag);
		await open(scene);
		scene.popover.querySelector("a")?.focus();
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => scene.popover.open).toBe(false);
		expect(document.activeElement).toBe(scene.trigger);
	});

	it("rend le focus quand l'application ferme un contenu qui l'avait", async () => {
		// given
		const scene = addScene();
		await open(scene);
		scene.popover.querySelector("a")?.focus();
		const closed = once(scene.popover, "ads-after-hide");
		// when
		scene.popover.open = false;
		await closed;
		// then
		expect(document.activeElement).toBe(scene.trigger);
	});

	it("se ferme au clic ailleurs, sans reprendre le focus", async () => {
		// given
		const scene = addScene();
		const field = document.body.appendChild(document.createElement("input"));
		field.style.cssText = "position: fixed; inset-block-end: 0; inset-inline-end: 0";
		await open(scene);
		const closed = once(scene.popover, "ads-after-hide");
		// when
		await userEvent.click(field);
		await closed;
		// then
		expect(document.activeElement).toBe(field);
	});

	it("reste ouvert, focus compris, quand l'application annule la fermeture", async () => {
		// given
		const scene = addScene();
		await open(scene);
		const link = scene.popover.querySelector("a");
		link?.focus();
		const hide = vi.fn<(event: Event) => void>((event) => {
			event.preventDefault();
		});
		scene.popover.addEventListener("ads-hide", hide);
		// when
		await userEvent.keyboard("{Escape}");
		await expect.poll(() => hide).toHaveBeenCalledOnce();
		await scene.popover.updateComplete;
		// then
		expect(scene.popover.open).toBe(true);
		expect(document.activeElement).toBe(link);
	});

	it("passe du côté libre au bord de l'écran", async () => {
		// given
		document.body.style.paddingBlockStart = "540px";
		const scene = addScene();
		// when
		await open(scene);
		// then
		expectInsideScreen(scene.popover);
		const { bottom } = body(scene.popover).getBoundingClientRect();
		expect(bottom).toBeLessThanOrEqual(scene.trigger.getBoundingClientRect().top);
	});

	it("défile quand son contenu dépasse l'écran", async () => {
		// given
		const scene = addScene();
		scene.popover.innerHTML = `<p>${"Le taux réduit s'applique. ".repeat(400)}</p>`;
		// when
		await open(scene);
		// then
		expectInsideScreen(scene.popover);
		expect(body(scene.popover).scrollHeight).toBeGreaterThan(body(scene.popover).clientHeight);
	});

	it("laisse la touche Tab continuer dans la page", async () => {
		// given
		const scene = addScene();
		const next = document.body.appendChild(document.createElement("input"));
		await open(scene);
		scene.popover.querySelector("a")?.focus();
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(next);
	});

	it("tient dans un écran de 320 px", async () => {
		// given
		await page.viewport(320, 640);
		const scene = addScene();
		scene.popover.textContent = "Le taux réduit s'applique aux logements de plus de deux ans. ".repeat(4);
		// when
		await open(scene);
		// then
		expectInsideScreen(scene.popover);
	});

	it.each([
		{ placement: "top", dir: "ltr", side: "top" },
		{ placement: "bottom", dir: "ltr", side: "bottom" },
		{ placement: "start", dir: "ltr", side: "left" },
		{ placement: "end", dir: "ltr", side: "right" },
		{ placement: "start", dir: "rtl", side: "right" },
		{ placement: "end", dir: "rtl", side: "left" },
	] as const)("s'ouvre du côté $side avec placement=$placement en $dir", async ({ placement, dir, side }) => {
		// given
		document.documentElement.dir = dir;
		document.body.style.cssText = "display: grid; place-content: center; block-size: 560px";
		const scene = addScene({ placement });
		scene.popover.textContent = "20 %";
		// when
		await open(scene);
		// then
		const trigger = scene.trigger.getBoundingClientRect();
		const content = body(scene.popover).getBoundingClientRect();
		const gaps = {
			top: trigger.top - content.bottom,
			bottom: content.top - trigger.bottom,
			left: trigger.left - content.right,
			right: content.left - trigger.right,
		};
		expect(gaps[side]).toBeGreaterThanOrEqual(0);
	});

	it("ouvert dès son ajout, se ferme avec Échap", async () => {
		// given
		const { popover } = addScene({ open: true });
		const hide = vi.fn();
		popover.addEventListener("ads-hide", hide);
		await once(popover, "ads-after-show");
		expect(hide).not.toHaveBeenCalled();
		expect(body(popover).checkVisibility()).toBe(true);
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => popover.open).toBe(false);
	});

	it.each([
		{ clicks: 2, isOpen: true },
		{ clicks: 3, isOpen: false },
	])("ouvert, reste cohérent après $clicks appuis rapides", async ({ clicks, isOpen }) => {
		// given
		const scene = addScene();
		await open(scene);
		// when
		for (let count = 0; count < clicks; count += 1) {
			scene.trigger.click();
			await scene.popover.updateComplete;
		}
		// then
		await expect.poll(() => body(scene.popover).checkVisibility()).toBe(isOpen);
		expect(scene.popover.open).toBe(isOpen);
	});

	it("déplacé ailleurs dans la page, se ferme et se rouvre", async () => {
		// given
		const scene = addScene();
		const elsewhere = document.body.appendChild(document.createElement("div"));
		await open(scene);
		// when
		elsewhere.append(scene.popover);
		// then
		await expect.poll(() => body(scene.popover).checkVisibility()).toBe(false);
		// when
		await open(scene);
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => scene.popover.open).toBe(false);
	});

	it("rend le focus quand son contenu vient d'un composant de l'application", async () => {
		// given
		const component = document.createElement("div");
		component.innerHTML = '<a href="#aide">En savoir plus</a>';
		document.body.append(component);
		const { trigger, popover } = addScene();
		popover.replaceChildren(document.createElement("slot"));
		component.attachShadow({ mode: "open" }).append(trigger, popover);
		await open({ trigger, popover });
		component.querySelector("a")?.focus();
		const closed = once(popover, "ads-after-hide");
		// when
		popover.open = false;
		await closed;
		// then
		expect(component.shadowRoot?.activeElement).toBe(trigger);
	});

	it("n'émet que ses événements", async () => {
		// given
		const scene = addScene();
		const names: string[] = [];
		for (const name of ["ads-show", "ads-after-show", "ads-hide", "ads-after-hide"]) {
			scene.popover.addEventListener(name, () => names.push(name));
		}
		for (const name of ["wa-show", "wa-after-show", "wa-hide", "wa-after-hide", "wa-reposition"]) {
			document.body.addEventListener(name, () => names.push(name), { once: true });
		}
		// when
		await open(scene);
		const closed = once(scene.popover, "ads-after-hide");
		scene.popover.open = false;
		await closed;
		// then
		expect(names).toEqual(["ads-show", "ads-after-show", "ads-hide", "ads-after-hide"]);
	});

	it("s'ouvre sans mouvement quand l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		const scene = addScene();
		const durations: unknown[] = [];
		scene.popover.addEventListener("ads-show", () => {
			requestAnimationFrame(() => {
				const animations = document.getAnimations();
				durations.push(...animations.map((animation) => animation.effect?.getTiming().duration));
			});
		});
		// when
		await open(scene);
		// then
		expect(durations.filter((duration) => duration !== 0)).toEqual([]);
	});

	it("avertit sans label", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		await open(addScene());
		expect(warn).not.toHaveBeenCalled();
		document.body.replaceChildren();
		// when
		await open(addScene({ label: "" }));
		// then
		expect(warn).toHaveBeenCalledOnce();
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		const scene = addScene();
		// when
		await open(scene);
		// then
		expect(textContrast(body(scene.popover))).toBeGreaterThanOrEqual(4.5);
	});
});
