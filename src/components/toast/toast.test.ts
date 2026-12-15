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
import type { AdsToastItem } from "../toast-item/toast-item.js";
import "./toast.js";
import type { AdsToast } from "./toast.js";

const shortDuration = 400;
const patience = { timeout: 5000 };

function addStack(): AdsToast {
	const stack = document.createElement("ads-toast");
	document.body.append(stack);
	return stack;
}

async function notify(stack: AdsToast, message: string, options: Partial<AdsToastItem> = {}): Promise<AdsToastItem> {
	const item = document.createElement("ads-toast-item");
	Object.assign(item, { duration: 0, textContent: message, ...options });
	const shown = new Promise((resolve) => {
		item.addEventListener("ads-after-show", resolve, { once: true });
	});
	stack.append(item);
	await shown;
	return item;
}

function closeButtons() {
	return page.getByRole("button", { name: "Fermer", exact: true });
}

function messages(stack: AdsToast): string[] {
	return [...stack.children].map((item) => item.textContent);
}

async function moveMouseAway(): Promise<void> {
	await userEvent.hover(document.body, { position: { x: 1, y: 1 } });
}

function focusCloseButton(item: AdsToastItem): Promise<void> {
	item.focus();
	return Promise.resolve();
}

function focusLink(item: AdsToastItem): Promise<void> {
	item.querySelector("a")?.focus();
	return Promise.resolve();
}

function leaveFocus(): Promise<void> {
	(document.activeElement as HTMLElement).blur();
	return Promise.resolve();
}

describe("ads-toast", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		document.body.style.minHeight = "100vh";
		await page.viewport(800, 600);
		await moveMouseAway();
	});
	afterEach(async () => {
		document.body.replaceChildren();
		setMode(undefined);
		await emulateMedia({});
	});

	it("affiche la notification par-dessus la page sans déplacer le focus", async () => {
		// given
		const field = document.body.appendChild(document.createElement("input"));
		const stack = addStack();
		field.focus();
		// when
		const item = await notify(stack, "Devis envoyé");
		// then
		expect(stack.matches(":popover-open")).toBe(true);
		const { x, y } = item.getBoundingClientRect();
		expect(document.elementFromPoint(x + 5, y + 5)).toBe(item);
		expect(document.activeElement).toBe(field);
	});

	it.each([
		{ variant: "success", role: "status" },
		{ variant: "danger", role: "alert" },
	] as const)("annonce titre et message d'une notification $variant", async ({ variant, role }) => {
		// given
		const stack = addStack();
		// when
		void notify(stack, "Le réseau a coupé.", { variant, title: "Envoi" });
		// then
		await expect.element(page.getByRole(role)).toHaveTextContent("Envoi. Le réseau a coupé.");
	});

	it("n'annonce ni les commentaires d'un framework, ni les mots collés", async () => {
		// given
		const stack = addStack();
		const item = document.createElement("ads-toast-item");
		item.innerHTML = "<!--v-if--><p>Devis envoyé.</p><p>Une copie part par e-mail.</p>";
		// when
		stack.append(item);
		// then
		await expect
			.poll(() => document.querySelector('[role="status"]')?.textContent)
			.toBe("Devis envoyé. Une copie part par e-mail.");
	});

	it("n'a pas la méthode de Web Awesome qui écrit du HTML", () => {
		expect(addStack().create).toBeUndefined();
	});

	it("se ferme seule après son délai, et quitte la page", async () => {
		// given
		const stack = addStack();
		// when
		const item = await notify(stack, "Devis envoyé", { duration: shortDuration });
		// then
		expect(item.isConnected).toBe(true);
		await expect.poll(() => stack.childElementCount, patience).toBe(0);
		expect(stack.matches(":popover-open")).toBe(false);
	});

	it.each([
		{ action: "le survol", start: (item: AdsToastItem) => userEvent.hover(item), stop: moveMouseAway },
		{ action: "le focus du bouton", start: focusCloseButton, stop: leaveFocus },
		{ action: "le focus d'un lien du message", start: focusLink, stop: leaveFocus },
	])("suspend son délai pendant $action", async ({ start, stop }) => {
		// given
		const stack = addStack();
		// En haut, le témoin ajouté ensuite n'arrive pas sous la souris
		stack.placement = "top-end";
		const item = await notify(stack, "Devis envoyé", { duration: shortDuration });
		item.insertAdjacentHTML("beforeend", ' <a href="#devis">Voir</a>');
		const hide = vi.fn();
		item.addEventListener("ads-hide", hide);
		// when
		await start(item);
		const other = await notify(stack, "Témoin", { duration: shortDuration * 2 });
		await expect.poll(() => other.isConnected, patience).toBe(false);
		// then
		expect(hide).not.toHaveBeenCalled();
		await stop();
		await expect.poll(() => item.isConnected, patience).toBe(false);
	});

	it("passe le focus à la notification suivante, puis le rend où il était", async () => {
		// given
		const field = document.body.appendChild(document.createElement("input"));
		const stack = addStack();
		await notify(stack, "Première");
		const second = await notify(stack, "Seconde");
		field.focus();
		await userEvent.tab();
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => messages(stack), patience).toEqual(["Seconde"]);
		expect(document.activeElement).toBe(second);
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => stack.childElementCount, patience).toBe(0);
		expect(document.activeElement).toBe(field);
	});

	it("rend le focus jusque dans un shadow DOM", async () => {
		// given
		const root = document.body.appendChild(document.createElement("div")).attachShadow({ mode: "open" });
		const field = root.appendChild(document.createElement("input"));
		const stack = addStack();
		await notify(stack, "Devis envoyé");
		field.focus();
		await userEvent.tab();
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => root.activeElement, patience).toBe(field);
	});

	it("ne perd pas le focus quand son origine ne peut plus le recevoir", async () => {
		// given
		const region = document.body.appendChild(document.createElement("section"));
		const origin = region.appendChild(document.createElement("button"));
		const stack = addStack();
		await notify(stack, "Devis envoyé");
		origin.focus();
		await userEvent.tab();
		origin.disabled = true;
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => document.activeElement, patience).toBe(region);
	});

	it("garde les autres notifications dans leur ordre", async () => {
		// given
		const stack = addStack();
		await notify(stack, "Un");
		const middle = await notify(stack, "Deux");
		await notify(stack, "Trois");
		// when
		await middle.hide();
		// then
		expect(messages(stack)).toEqual(["Un", "Trois"]);
		const [first, last] = [...stack.children].map((item) => item.getBoundingClientRect().top);
		expect(first).toBeLessThan(last ?? 0);
	});

	it("ferme la plus récente avec Échap", async () => {
		// given
		const stack = addStack();
		await notify(stack, "Un");
		await notify(stack, "Deux");
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => messages(stack), patience).toEqual(["Un"]);
	});

	it("ferme une notification par appui sur Échap, même pendant une fermeture", async () => {
		// given
		const stack = addStack();
		for (const message of ["Un", "Deux", "Trois"]) await notify(stack, message);
		// when
		await userEvent.keyboard("{Escape}{Escape}");
		// then
		await expect.poll(() => messages(stack), patience).toEqual(["Un"]);
	});

	it("reste affichée quand l'application annule sa fermeture", async () => {
		// given
		const stack = addStack();
		const item = await notify(stack, "Devis envoyé");
		item.addEventListener("ads-hide", (event) => {
			event.preventDefault();
		});
		// when
		await item.hide();
		// then
		expect(item.isConnected).toBe(true);
	});

	it("émet chaque événement une fois, et aucun de Web Awesome", async () => {
		// given
		const stack = addStack();
		const item = document.createElement("ads-toast-item");
		const names: string[] = [];
		for (const name of ["ads-show", "ads-after-show", "ads-hide", "ads-after-hide"]) {
			item.addEventListener(name, () => names.push(name));
		}
		for (const name of ["wa-show", "wa-after-show", "wa-hide", "wa-after-hide", "wa-load"]) {
			document.body.addEventListener(name, () => names.push(name), { once: true });
		}
		const shown = new Promise((resolve) => {
			item.addEventListener("ads-after-show", resolve);
		});
		// when
		stack.append(item);
		await shown;
		await Promise.all([item.hide(), item.hide()]);
		await expect.poll(() => item.isConnected, patience).toBe(false);
		// then
		expect(names).toEqual(["ads-show", "ads-after-show", "ads-hide", "ads-after-hide"]);
	});

	it.each(["top-end", "bottom-end"] as const)(
		"montre la plus récente et laisse atteindre la plus ancienne d'une pile trop haute : %s",
		async (placement) => {
			// given
			const stack = addStack();
			stack.placement = placement;
			// when
			await Promise.all(Array.from({ length: 12 }, () => notify(stack, "Devis envoyé", { title: "Devis" })));
			// then
			const bottom = stack.lastElementChild?.getBoundingClientRect().bottom;
			expect(bottom).toBeLessThanOrEqual(window.innerHeight);
			// when
			stack.scrollTop = 0;
			// then
			expect(stack.firstElementChild?.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
		},
	);

	it("tient dans un écran de 320 px, même avec un mot sans espace", async () => {
		// given
		await page.viewport(320, 640);
		const stack = addStack();
		// when
		const item = await notify(stack, "a".repeat(200));
		// then
		const { left, right } = item.getBoundingClientRect();
		expect(left).toBeGreaterThanOrEqual(0);
		expect(right).toBeLessThanOrEqual(320);
		expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth);
	});

	it("s'affiche sans mouvement quand l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		const stack = addStack();
		// when
		const item = await notify(stack, "Devis envoyé", { duration: 60_000 });
		// then
		const ring = item.shadowRoot?.querySelector("wa-toast-item")?.shadowRoot?.querySelector("wa-progress-ring");
		expect(ring && getComputedStyle(ring).getPropertyValue("--indicator-color")).toBe("transparent");
		expect(document.getAnimations()).toEqual([]);
	});

	it.each(modes)("reste lisible dans chaque variante : %s", async (mode) => {
		// given
		setMode(mode);
		const stack = addStack();
		for (const variant of ["neutral", "brand", "success", "warning", "danger"] as const) {
			// when
			const item = await notify(stack, "Message", { variant });
			// then
			const content = item.shadowRoot?.querySelector("slot:not([name])") ?? item;
			const icon = item.shadowRoot?.querySelector("wa-icon") ?? item;
			expect(textContrast(content), variant).toBeGreaterThanOrEqual(4.5);
			expect(textContrast(icon), `icône ${variant}`).toBeGreaterThanOrEqual(3);
		}
	});

	it.each([
		{ lang: "fr", closeLabel: undefined, name: "Fermer" },
		{ lang: "en", closeLabel: undefined, name: "Close" },
		{ lang: "fr", closeLabel: "Masquer l'envoi", name: "Masquer l'envoi" },
	])("nomme son bouton « $name » en $lang", async ({ lang, closeLabel, name }) => {
		// given
		document.documentElement.lang = lang;
		const stack = addStack();
		// when
		await notify(stack, "Devis envoyé", closeLabel ? { closeLabel } : {});
		// then
		await expect.element(page.getByRole("button", { name, exact: true })).toBeInTheDocument();
	});

	it("prend en compte une durée changée pendant l'affichage", async () => {
		// given
		const stack = addStack();
		const item = await notify(stack, "Devis envoyé");
		// when
		item.duration = shortDuration;
		// then
		await expect.poll(() => item.isConnected, patience).toBe(false);
	});

	it("se ferme au clic sur son bouton", async () => {
		// given
		const stack = addStack();
		await notify(stack, "Devis envoyé");
		// when
		await userEvent.click(closeButtons());
		// then
		await expect.poll(() => stack.childElementCount, patience).toBe(0);
	});
});
