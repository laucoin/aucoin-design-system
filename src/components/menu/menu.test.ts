import "@awesome.me/webawesome/dist/components/button/button.js";
import { html, LitElement } from "lit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { announcedNames } from "../../testing/announced-roles.js";
import { emulateMedia } from "../../testing/media.js";
import "../../theme/dark.css";
import "../../theme/light.css";
import "../../theme/theme.css";
import type { AdsMenuItem } from "../menu-item/menu-item.js";
import "./menu.js";
import type { AdsMenu } from "./menu.js";

/** Comme `ads-button` : un bouton Web Awesome dans un shadow DOM, sans nom de balise connu. */
class WrappedMenuButton extends LitElement {
	static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

	override render() {
		return html`<wa-button><slot></slot></wa-button>`;
	}
}
customElements.define("wrapped-menu-button", WrappedMenuButton);

const actions = `
	<ads-menu-item value="duplicate">Dupliquer</ads-menu-item>
	<ads-menu-item value="archive" disabled>Archiver</ads-menu-item>
	<ads-menu-item value="follow" type="checkbox">Suivre</ads-menu-item>
	<ads-menu-item value="delete" variant="danger">Supprimer</ads-menu-item>`;

interface Scene {
	trigger: HTMLElement;
	menu: AdsMenu;
}

async function addMenu(content = actions, tag = "button"): Promise<Scene> {
	const menu = document.createElement("ads-menu");
	menu.innerHTML = content;
	const trigger = document.createElement(tag);
	trigger.slot = "trigger";
	trigger.textContent = "Actions";
	menu.prepend(trigger);
	document.body.append(menu);
	await menu.updateComplete;
	return { trigger, menu };
}

function once(element: Element, name: string): Promise<Event> {
	return new Promise((resolve) => {
		element.addEventListener(name, resolve, { once: true });
	});
}

async function open({ trigger, menu }: Scene): Promise<void> {
	const opened = once(menu, "ads-after-show");
	trigger.focus();
	await userEvent.keyboard("{Enter}");
	await opened;
}

function item(menu: AdsMenu, value: string): AdsMenuItem {
	const found = menu.querySelector<AdsMenuItem>(`[value="${value}"]`);
	if (!found) throw new Error(`Action absente : ${value}`);
	return found;
}

function listen(menu: AdsMenu, name: string) {
	const listener = vi.fn<(event: Event) => void>();
	menu.addEventListener(name, listener);
	return listener;
}

function panel(menu: AdsMenu): HTMLElement {
	return menu.shadowRoot?.querySelector<HTMLElement>("#menu") ?? menu;
}

function expectInsideScreen(element: Element): void {
	const { top, right, bottom, left } = element.getBoundingClientRect();
	expect(Math.min(top, left)).toBeGreaterThanOrEqual(0);
	expect(right).toBeLessThanOrEqual(window.innerWidth);
	expect(bottom).toBeLessThanOrEqual(window.innerHeight);
}

describe("ads-menu", () => {
	beforeEach(async () => {
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		document.body.removeAttribute("style");
		vi.restoreAllMocks();
		await emulateMedia({});
	});

	it.each(["button", "wa-button", "wrapped-menu-button"])(
		"s'ouvre avec Entrée sur un %s, première action au focus",
		async (tag) => {
			// given
			const scene = await addMenu(actions, tag);
			const button = page.getByRole("button", { name: "Actions" });
			await expect.element(button).toHaveAttribute("aria-haspopup", "menu");
			await expect.element(button).toHaveAttribute("aria-expanded", "false");
			// when
			await open(scene);
			// then
			expect(document.activeElement).toBe(item(scene.menu, "duplicate"));
			await expect.element(button).toHaveAttribute("aria-expanded", "true");
			expect(await announcedNames("menu")).toEqual(["Actions"]);
		},
	);

	it.each([
		{ keys: "{ArrowDown}", expected: "follow" },
		{ keys: "{ArrowDown}{ArrowDown}", expected: "delete" },
		{ keys: "{ArrowUp}", expected: "delete" },
		{ keys: "{End}", expected: "delete" },
		{ keys: "{End}{Home}", expected: "duplicate" },
		{ keys: "a", expected: "duplicate" },
		{ keys: "su", expected: "follow" },
		{ keys: "sup", expected: "delete" },
	])("va à $expected avec $keys", async ({ keys, expected }) => {
		// given
		const scene = await addMenu();
		await open(scene);
		// when
		await userEvent.keyboard(keys);
		// then
		expect(document.activeElement).toBe(item(scene.menu, expected));
	});

	it.each([
		{ device: "clavier", choose: () => userEvent.keyboard("{End}{Enter}") },
		{ device: "souris", choose: () => userEvent.click(page.getByRole("menuitem", { name: "Supprimer" })) },
	])("choisit une action : $device", async ({ choose }) => {
		// given
		const scene = await addMenu();
		const select = listen(scene.menu, "ads-select");
		await open(scene);
		const closed = once(scene.menu, "ads-after-hide");
		// when
		await choose();
		await closed;
		// then
		expect(select).toHaveBeenCalledOnce();
		const [event] = select.mock.calls[0] as [CustomEvent<{ item: AdsMenuItem }>];
		expect(event.detail.item).toBe(item(scene.menu, "delete"));
		expect(scene.menu.open).toBe(false);
		expect(document.activeElement).toBe(scene.trigger);
	});

	it.each(["button", "wrapped-menu-button"])("se ferme avec Échap et rend le focus au %s", async (tag) => {
		// given
		const scene = await addMenu(actions, tag);
		const select = listen(scene.menu, "ads-select");
		await open(scene);
		const closed = once(scene.menu, "ads-after-hide");
		// when
		await userEvent.keyboard("{Escape}");
		await closed;
		// then
		expect(select).not.toHaveBeenCalled();
		expect(document.activeElement).toBe(scene.trigger);
	});

	it("laisse l'application placer le focus après la fermeture", async () => {
		// given
		const scene = await addMenu();
		const field = document.body.appendChild(document.createElement("input"));
		await open(scene);
		scene.menu.addEventListener("ads-after-hide", () => {
			field.focus();
		});
		const closed = once(scene.menu, "ads-after-hide");
		// when
		await userEvent.keyboard("{Escape}");
		await closed;
		// then
		expect(document.activeElement).toBe(field);
	});

	it("rend le focus quand l'application ferme le menu", async () => {
		// given
		const scene = await addMenu();
		await open(scene);
		const closed = once(scene.menu, "ads-after-hide");
		// when
		scene.menu.open = false;
		await closed;
		// then
		expect(document.activeElement).toBe(scene.trigger);
	});

	it("se ferme au clic ailleurs, sans reprendre le focus", async () => {
		// given
		const scene = await addMenu();
		const field = document.body.appendChild(document.createElement("input"));
		field.style.cssText = "position: fixed; inset-block-end: 0; inset-inline-end: 0";
		await open(scene);
		const closed = once(scene.menu, "ads-after-hide");
		// when
		await userEvent.click(field);
		await closed;
		// then
		expect(document.activeElement).toBe(field);
	});

	it("ignore un clic sur une action désactivée", async () => {
		// given
		const scene = await addMenu();
		const select = listen(scene.menu, "ads-select");
		await open(scene);
		// when
		await userEvent.click(item(scene.menu, "archive"), { force: true });
		// then
		expect(select).not.toHaveBeenCalled();
		expect(scene.menu.open).toBe(true);
	});

	it("coche une action", async () => {
		// given
		const scene = await addMenu();
		const select = listen(scene.menu, "ads-select");
		await open(scene);
		// when
		await userEvent.keyboard("{ArrowDown}{Enter}");
		// then
		expect(item(scene.menu, "follow").checked).toBe(true);
		expect(select).toHaveBeenCalledOnce();
	});

	it("reste ouvert quand l'application annule la fermeture, pour cocher et décocher", async () => {
		// given
		const scene = await addMenu();
		const show = listen(scene.menu, "ads-show");
		const follow = item(scene.menu, "follow");
		await open(scene);
		scene.menu.addEventListener("ads-hide", (event) => {
			event.preventDefault();
		});
		// when
		await userEvent.keyboard("{ArrowDown}{Enter}");
		await expect.poll(() => document.activeElement).toBe(follow);
		// then
		expect(scene.menu.open).toBe(true);
		expect(follow.checked).toBe(true);
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => follow.checked).toBe(false);
		expect(scene.menu.open).toBe(true);
		expect(show).toHaveBeenCalledOnce();
	});

	it("ouvre le lien d'une action, sur la même page que son adresse", async () => {
		// given
		const scene = await addMenu('<ads-menu-item value="pdf" href="#devis">Ouvrir</ads-menu-item>');
		await open(scene);
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => window.location.hash).toBe("#devis");
		window.history.replaceState(null, "", window.location.pathname + window.location.search);
	});

	describe("avec un sous-menu", () => {
		const nested = `<ads-menu-item value="send">Envoyer
			<ads-menu-item slot="submenu" value="client">Au client</ads-menu-item>
			<ads-menu-item slot="submenu" value="accountant">Au comptable</ads-menu-item>
		</ads-menu-item>`;

		it("l'ouvre avec la flèche droite, le ferme avec la gauche", async () => {
			// given
			const scene = await addMenu(nested);
			await open(scene);
			const parent = item(scene.menu, "send");
			// when
			await userEvent.keyboard("{ArrowRight}");
			// then
			await expect.poll(() => document.activeElement).toBe(item(scene.menu, "client"));
			expect(parent.getAttribute("aria-expanded")).toBe("true");
			expect(await announcedNames("menu")).toEqual(["Actions", "Envoyer"]);
			// when
			await userEvent.keyboard("{ArrowLeft}");
			// then
			await expect.poll(() => document.activeElement).toBe(parent);
			expect(parent.getAttribute("aria-expanded")).toBe("false");
		});

		it("y choisit une action à la souris", async () => {
			// given
			const scene = await addMenu(nested);
			const select = listen(scene.menu, "ads-select");
			await open(scene);
			await userEvent.click(item(scene.menu, "send"), { position: { x: 24, y: 12 } });
			await expect.poll(() => document.activeElement).toBe(item(scene.menu, "client"));
			expect(select).not.toHaveBeenCalled();
			// when
			await userEvent.click(page.getByRole("menuitem", { name: "Au comptable" }));
			// then
			const [event] = select.mock.calls[0] as [CustomEvent<{ item: AdsMenuItem }>];
			expect(event.detail.item).toBe(item(scene.menu, "accountant"));
		});
	});

	it.each(["", "<h3>Actions</h3>"])("vide, ne s'ouvre pas : « %s »", async (content) => {
		// given
		const scene = await addMenu(content);
		const show = listen(scene.menu, "ads-show");
		// when
		await userEvent.click(scene.trigger);
		await scene.menu.updateComplete;
		// then
		expect(scene.menu.open).toBe(false);
		expect(scene.menu.hasAttribute("open")).toBe(false);
		expect(show).not.toHaveBeenCalled();
	});

	it("saute une action masquée", async () => {
		// given
		const scene = await addMenu();
		item(scene.menu, "duplicate").hidden = true;
		// when
		await open(scene);
		// then
		expect(document.activeElement).toBe(item(scene.menu, "follow"));
	});

	it("ne s'ouvre pas quand toutes ses actions sont masquées", async () => {
		// given
		const scene = await addMenu("<ads-menu-item hidden>Dupliquer</ads-menu-item>");
		// when
		await userEvent.click(scene.trigger);
		await scene.menu.updateComplete;
		// then
		expect(scene.menu.open).toBe(false);
	});

	it("se ferme quand l'application retire ses actions", async () => {
		// given
		const scene = await addMenu();
		await open(scene);
		const closed = once(scene.menu, "ads-after-hide");
		// when
		scene.menu.replaceChildren(scene.trigger);
		await closed;
		// then
		expect(scene.menu.open).toBe(false);
	});

	describe("dont les actions viennent d'un composant de l'application", () => {
		async function addForwarded(content: string) {
			const scene = await addMenu("<slot></slot>");
			const component = document.body.appendChild(document.createElement("div"));
			component.innerHTML = content;
			component.attachShadow({ mode: "open" }).append(scene.menu);
			await scene.menu.updateComplete;
			return { ...scene, component };
		}

		it("rend le focus à la fermeture", async () => {
			// given
			const { component, ...scene } = await addForwarded(actions);
			await open(scene);
			expect(document.activeElement).toBe(component.querySelector("ads-menu-item"));
			const closed = once(scene.menu, "ads-after-hide");
			// when
			await userEvent.keyboard("{Escape}");
			await closed;
			// then
			expect(component.shadowRoot?.activeElement).toBe(scene.trigger);
		});

		it("ne s'ouvre pas sans action", async () => {
			// given
			const { menu, trigger } = await addForwarded("");
			// when
			await userEvent.click(trigger);
			await menu.updateComplete;
			// then
			expect(menu.open).toBe(false);
		});
	});

	it("défile quand il est plus haut que l'écran", async () => {
		// given
		const scene = await addMenu("<ads-menu-item>Dupliquer</ads-menu-item>".repeat(60));
		// when
		await open(scene);
		// then
		expectInsideScreen(panel(scene.menu));
		expect(panel(scene.menu).scrollHeight).toBeGreaterThan(panel(scene.menu).clientHeight);
	});

	it("s'ouvre du côté libre au bord de l'écran", async () => {
		// given
		document.body.style.paddingBlockStart = "520px";
		const scene = await addMenu();
		// when
		await open(scene);
		// then
		expectInsideScreen(panel(scene.menu));
		expect(panel(scene.menu).getBoundingClientRect().bottom).toBeLessThanOrEqual(
			scene.trigger.getBoundingClientRect().top,
		);
	});

	it("tient dans un écran de 320 px", async () => {
		// given
		await page.viewport(320, 640);
		const scene = await addMenu(`<ads-menu-item>${"Envoyer au comptable ".repeat(6)}</ads-menu-item>`);
		// when
		await open(scene);
		// then
		expectInsideScreen(panel(scene.menu));
	});

	it.each(["small", "medium", "large"] as const)("transmet sa taille à ses actions : %s", async (size) => {
		// given
		const warn = vi.spyOn(console, "warn");
		const scene = await addMenu();
		// when
		scene.menu.size = size;
		await open(scene);
		// then
		const expected = getComputedStyle(document.documentElement).getPropertyValue(`--font-size-${size}`);
		const reference = document.body.appendChild(document.createElement("p"));
		reference.style.fontSize = expected;
		expect(getComputedStyle(item(scene.menu, "delete")).fontSize).toBe(getComputedStyle(reference).fontSize);
		expect(warn).not.toHaveBeenCalled();
	});

	it("n'émet que ses événements", async () => {
		// given
		const scene = await addMenu();
		const names: string[] = [];
		const ours = ["ads-show", "ads-after-show", "ads-select", "ads-hide", "ads-after-hide"];
		const theirs = ["wa-show", "wa-after-show", "wa-select", "wa-hide", "wa-after-hide", "wa-reposition"];
		for (const name of [...ours, ...theirs]) scene.menu.addEventListener(name, () => names.push(name));
		await open(scene);
		const closed = once(scene.menu, "ads-after-hide");
		// when
		await userEvent.keyboard("{Enter}");
		await closed;
		// then
		expect(names).toEqual(ours);
	});

	it("s'ouvre sans mouvement quand l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		const scene = await addMenu();
		const durations: unknown[] = [];
		scene.menu.addEventListener("ads-show", () => {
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
});
