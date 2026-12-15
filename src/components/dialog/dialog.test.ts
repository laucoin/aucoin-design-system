import "@awesome.me/webawesome/dist/components/select/select.js";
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
import "./dialog.js";
import type { AdsDialog } from "./dialog.js";

const patience = { timeout: 5000 };

interface Scene {
	trigger: HTMLButtonElement;
	dialog: AdsDialog;
}

function addScene(content = "<p>Contenu</p>"): Scene {
	const region = document.body.appendChild(document.createElement("section"));
	const trigger = region.appendChild(document.createElement("button"));
	trigger.textContent = "Ouvrir";
	const dialog = region.appendChild(document.createElement("ads-dialog"));
	dialog.title = "Supprimer ce devis ?";
	dialog.innerHTML = content;
	trigger.addEventListener("click", () => {
		dialog.open = true;
	});
	return { trigger, dialog };
}

function once(element: Element, name: string): Promise<Event> {
	return new Promise((resolve) => {
		element.addEventListener(name, resolve, { once: true });
	});
}

async function open({ trigger, dialog }: Scene): Promise<void> {
	const opened = once(dialog, "ads-after-show");
	trigger.focus();
	await userEvent.keyboard("{Enter}");
	await opened;
}

function nativeDialog(dialog: AdsDialog): HTMLDialogElement {
	const native = dialog.shadowRoot?.querySelector("dialog");
	if (!native) throw new Error("Fenêtre absente");
	return native;
}

// userEvent.click viserait la fenêtre elle-même : le fond de la page est derrière elle
async function clickOutside(): Promise<void> {
	await userEvent.click(document.documentElement, { position: { x: 2, y: 2 }, force: true });
}

function removeOpen(dialog: AdsDialog): Promise<void> {
	dialog.open = false;
	return Promise.resolve();
}

async function animationsEnd(dialog: AdsDialog): Promise<void> {
	await new Promise((resolve) => requestAnimationFrame(resolve));
	await Promise.allSettled(
		nativeDialog(dialog)
			.getAnimations()
			.map((animation) => animation.finished),
	);
	await dialog.updateComplete;
}

describe("ads-dialog", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});
	afterEach(async () => {
		document.body.replaceChildren();
		setMode(undefined);
		vi.restoreAllMocks();
		await emulateMedia({});
		await page.viewport(800, 600);
	});

	it("s'ouvre avec son titre pour nom, et le focus y entre", async () => {
		// given
		const scene = addScene();
		// when
		await open(scene);
		// then
		await expect.element(page.getByRole("dialog", { name: "Supprimer ce devis ?", exact: true })).toBeVisible();
		expect(document.activeElement).toBe(scene.dialog);
	});

	it("prend son nom du slot title", async () => {
		// given
		const scene = addScene('<span slot="title">Choisir un client</span>');
		// when
		await open(scene);
		// then
		await expect.element(page.getByRole("dialog", { name: "Choisir un client", exact: true })).toBeVisible();
	});

	it("garde le focus, et la page derrière ne défile pas", async () => {
		// given
		const scene = addScene('<button slot="footer">Supprimer</button>');
		const behind = document.body.appendChild(document.createElement("input"));
		document.body.insertAdjacentHTML("beforeend", '<div style="height: 3000px"></div>');
		const focusBehind = vi.fn();
		behind.addEventListener("focus", focusBehind);
		// when
		await open(scene);
		for (let count = 0; count < 5; count += 1) await userEvent.tab();
		// then
		expect(focusBehind).not.toHaveBeenCalled();
		expect(getComputedStyle(document.body).overflowY).toBe("hidden");
	});

	it("se ferme avec Échap et rend le focus au bouton", async () => {
		// given
		const scene = addScene();
		await open(scene);
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => document.activeElement, patience).toBe(scene.trigger);
		expect(scene.dialog.open).toBe(false);
		expect(nativeDialog(scene.dialog).open).toBe(false);
	});

	it.each([
		{ source: "close-button", close: () => userEvent.click(page.getByRole("button", { name: "Fermer" })) },
		{ source: "escape", close: () => userEvent.keyboard("{Escape}") },
		{ source: "outside", close: clickOutside },
		{
			source: "application",
			close: removeOpen,
		},
	])("donne l'origine de la fermeture ($source), une seule fois", async ({ source, close }) => {
		// given
		const scene = addScene();
		scene.dialog.lightDismiss = true;
		const hide = vi.fn<(event: Event) => void>();
		scene.dialog.addEventListener("ads-hide", hide);
		await open(scene);
		const closed = once(scene.dialog, "ads-after-hide");
		// when
		await close(scene.dialog);
		scene.dialog.open = false;
		await closed;
		// then
		expect(hide.mock.calls.map(([event]) => (event as CustomEvent<unknown>).detail)).toEqual([{ source }]);
	});

	it.each([
		{ action: "Échap", close: () => userEvent.keyboard("{Escape}") },
		{ action: "open = false", close: removeOpen },
	])("reste ouverte quand l'application annule la fermeture par $action", async ({ close }) => {
		// given
		const scene = addScene();
		await open(scene);
		const requested = new Promise<void>((resolve) => {
			scene.dialog.addEventListener("ads-hide", (event) => {
				event.preventDefault();
				resolve();
			});
		});
		const afterHide = vi.fn();
		scene.dialog.addEventListener("ads-after-hide", afterHide);
		// when
		await close(scene.dialog);
		await requested;
		await animationsEnd(scene.dialog);
		// then
		expect(afterHide).not.toHaveBeenCalled();
		expect(scene.dialog.open).toBe(true);
		expect(nativeDialog(scene.dialog).open).toBe(true);
	});

	it.each([
		{ lightDismiss: false, requests: 0 },
		{ lightDismiss: true, requests: 1 },
	])("demande $requests fermeture au clic à l'extérieur avec light-dismiss=$lightDismiss", async (example) => {
		// given
		const scene = addScene();
		scene.dialog.lightDismiss = example.lightDismiss;
		await open(scene);
		const hide = vi.fn();
		scene.dialog.addEventListener("ads-hide", hide);
		// when
		await clickOutside();
		// then
		expect(hide).toHaveBeenCalledTimes(example.requests);
	});

	it("ouverte dès son ajout, émet ses événements et donne le focus au champ autofocus", async () => {
		// given
		const dialog = document.createElement("ads-dialog");
		dialog.title = "Motif";
		dialog.open = true;
		dialog.innerHTML = "<label>Motif <input autofocus /></label>";
		const show = once(dialog, "ads-show");
		const shown = once(dialog, "ads-after-show");
		// when
		document.body.append(dialog);
		await show;
		await shown;
		// then
		expect(document.activeElement).toBe(dialog.querySelector("input"));
	});

	it("laisse l'application placer le focus après la fermeture", async () => {
		// given
		const scene = addScene();
		const field = document.body.appendChild(document.createElement("input"));
		scene.dialog.addEventListener("ads-after-hide", () => {
			field.focus();
		});
		const focusBack = vi.fn();
		await open(scene);
		field.addEventListener("blur", focusBack);
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => document.activeElement, patience).toBe(field);
		await new Promise((resolve) => requestAnimationFrame(resolve));
		expect(focusBack).not.toHaveBeenCalled();
	});

	it("donne le focus au champ autofocus", async () => {
		// given
		const scene = addScene("<label>Motif <input autofocus /></label>");
		// when
		await open(scene);
		// then
		expect(document.activeElement).toBe(scene.dialog.querySelector("input"));
	});

	it("ne fait défiler que le contenu quand il dépasse l'écran", async () => {
		// given
		await page.viewport(320, 640);
		const scene = addScene(
			`<p>${"Conditions générales de vente. ".repeat(200)}</p><button slot="footer">Accepter</button>`,
		);
		await open(scene);
		// when
		const body = scene.dialog.shadowRoot?.querySelector(".body");
		body?.scrollTo(0, body.scrollHeight);
		// then
		expect(body?.scrollTop).toBeGreaterThan(0);
		const native = nativeDialog(scene.dialog);
		expect(native.scrollHeight).toBeLessThanOrEqual(native.clientHeight);
		expect(native.getBoundingClientRect().right).toBeLessThanOrEqual(320);
		await expect.element(page.getByRole("heading")).toBeInViewport({ ratio: 1 });
		await expect.element(page.getByRole("button", { name: "Accepter" })).toBeInViewport({ ratio: 1 });
	});

	it("laisse lire le contenu sur un écran très bas", async () => {
		// given
		await page.viewport(320, 256);
		const scene = addScene('<p>Contenu</p><button slot="footer">Accepter</button>');
		// when
		await open(scene);
		// then
		expect(scene.dialog.shadowRoot?.querySelector(".body")?.clientHeight).toBeGreaterThan(40);
	});

	it.each([
		{
			state: "retiré",
			change: (trigger: HTMLButtonElement) => {
				trigger.remove();
			},
		},
		{
			state: "désactivé",
			change: (trigger: HTMLButtonElement) => {
				trigger.disabled = true;
			},
		},
		{
			state: "masqué",
			change: (trigger: HTMLButtonElement) => {
				trigger.hidden = true;
			},
		},
	])("ne perd pas le focus quand le bouton d'origine est $state", async ({ change }) => {
		// given
		const scene = addScene();
		const region = scene.trigger.parentElement;
		await open(scene);
		change(scene.trigger);
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => document.activeElement, patience).toBe(region);
		// when
		(document.activeElement as HTMLElement).blur();
		// then
		expect(region?.hasAttribute("tabindex")).toBe(false);
	});

	it("rend le focus jusque dans un shadow DOM", async () => {
		// given
		const scene = addScene();
		const host = document.body.appendChild(document.createElement("div"));
		const root = host.attachShadow({ mode: "open" });
		root.append(scene.trigger);
		await open(scene);
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => root.activeElement, patience).toBe(scene.trigger);
	});

	it("n'émet que ses événements, et ignore ceux de son contenu", async () => {
		// given
		const scene = addScene('<wa-select label="Motif"><wa-option value="a">A</wa-option></wa-select>');
		const names: string[] = [];
		for (const name of ["ads-show", "ads-after-show", "ads-hide", "ads-after-hide"]) {
			scene.dialog.addEventListener(name, () => names.push(name));
		}
		for (const name of ["wa-show", "wa-after-show", "wa-hide", "wa-after-hide"]) {
			document.body.addEventListener(name, (event) => {
				if (event.target === scene.dialog) names.push(name);
			});
		}
		await open(scene);
		const select = scene.dialog.querySelector("wa-select");
		// when
		await select?.show();
		await select?.hide();
		// then
		expect(names).toEqual(["ads-show", "ads-after-show"]);
		// when
		const closed = once(scene.dialog, "ads-after-hide");
		await userEvent.keyboard("{Escape}");
		await closed;
		// then
		expect(names).toEqual(["ads-show", "ads-after-show", "ads-hide", "ads-after-hide"]);
	});

	it("s'ouvre sans mouvement quand l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		const scene = addScene();
		await open(scene);
		// when
		await clickOutside();
		// then
		expect(nativeDialog(scene.dialog).getAnimations()).toEqual([]);
	});

	it("avertit sans titre", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		const scene = addScene();
		await open(scene);
		expect(warn).not.toHaveBeenCalled();
		const unnamed = addScene();
		unnamed.dialog.title = "";
		// when
		unnamed.dialog.open = true;
		await unnamed.dialog.updateComplete;
		// then
		expect(warn).toHaveBeenCalledOnce();
	});

	it.each([
		{ lang: "fr", closeLabel: undefined, name: "Fermer" },
		{ lang: "en", closeLabel: undefined, name: "Close" },
		{ lang: "fr", closeLabel: "Annuler la suppression", name: "Annuler la suppression" },
	])("nomme sa croix « $name » en $lang", async ({ lang, closeLabel, name }) => {
		// given
		document.documentElement.lang = lang;
		const scene = addScene();
		scene.dialog.closeLabel = closeLabel;
		// when
		await open(scene);
		// then
		await expect.element(page.getByRole("button", { name, exact: true })).toBeVisible();
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		const scene = addScene();
		// when
		await open(scene);
		// then
		for (const selector of [".title", ".body", "wa-icon"]) {
			const element = scene.dialog.shadowRoot?.querySelector(selector) ?? scene.dialog;
			expect(textContrast(element), selector).toBeGreaterThanOrEqual(4.5);
		}
	});
});
