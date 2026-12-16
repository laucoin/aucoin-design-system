import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "./nav-item.js";
import type { AdsNavItem } from "./nav-item.js";

const content = `<span slot="icon" aria-hidden="true">◆</span>Devis<span slot="badge">3</span>`;

async function addItem(options: Partial<AdsNavItem> = {}, markup = content): Promise<AdsNavItem> {
	const item = Object.assign(document.createElement("ads-nav-item"), { href: "#devis", ...options });
	item.innerHTML = markup;
	document.body.append(item);
	await item.updateComplete;
	return item;
}

const link = () => page.getByRole("link", { name: "Devis 3" });

describe("ads-nav-item", () => {
	beforeEach(async () => {
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		setMode(undefined);
		await emulateMedia({});
		history.replaceState(null, "", location.pathname + location.search);
	});

	it("ouvre la rubrique à la souris et au clavier, lue avec son compteur", async () => {
		// given
		await addItem();
		// when
		await userEvent.click(link());
		// then
		expect(location.hash).toBe("#devis");
		// given
		location.hash = "";
		// when
		link().element().focus();
		await userEvent.keyboard("{Enter}");
		// then
		expect(location.hash).toBe("#devis");
	});

	it("laisse l'application router elle-même", async () => {
		// given
		await addItem();
		const navigate = vi.fn((event: Event) => {
			event.preventDefault();
		});
		document.body.addEventListener("ads-navigate", navigate, { once: true });
		// when
		await userEvent.click(link());
		// then
		expect((navigate.mock.lastCall?.[0] as CustomEvent).detail).toEqual({ href: "#devis" });
		expect(location.hash).toBe("");
	});

	it("laisse le navigateur ouvrir un nouvel onglet avec Cmd ou Ctrl", async () => {
		// given
		const item = await addItem();
		const navigate = vi.fn();
		item.addEventListener("ads-navigate", navigate);
		let wasPrevented: boolean | undefined;
		document.body.addEventListener(
			"click",
			(event) => {
				wasPrevented = event.defaultPrevented;
				event.preventDefault();
			},
			{ once: true },
		);
		// when
		item.shadowRoot
			?.querySelector("a")
			?.dispatchEvent(new MouseEvent("click", { metaKey: true, bubbles: true, composed: true, cancelable: true }));
		// then
		expect(navigate).not.toHaveBeenCalled();
		expect(wasPrevented).toBe(false);
	});

	it("marque la rubrique courante sans la couleur, et l'annonce", async () => {
		// when
		await addItem({ current: true });
		// then
		await expect.element(link()).toHaveAttribute("aria-current", "page");
		const styles = getComputedStyle(link().element());
		expect(Number(styles.fontWeight)).toBeGreaterThanOrEqual(600);
		expect(getComputedStyle(link().element(), "::before").borderInlineStartStyle).toBe("solid");
	});

	it("reste nommée une fois réduite, et montre son nom au focus", async () => {
		// given
		const item = await addItem({ collapsed: true });
		// when
		await userEvent.tab();
		// then
		const tooltip = item.shadowRoot?.querySelector("wa-tooltip");
		await expect.poll(() => tooltip?.open).toBe(true);
		await expect.poll(() => tooltip?.textContent.trim()).toBe("Devis");
		expect(link().element().matches(":focus")).toBe(true);
	});

	it("garde son compteur dans son nom après un déplacement dans la page", async () => {
		// given
		const item = await addItem({ collapsed: true });
		// when
		document.body.appendChild(document.createElement("div")).append(item);
		// then
		await expect.element(link()).toBeVisible();
		expect(link().element().hasAttribute("aria-labelledby")).toBe(false);
	});

	it("n'émet aucun événement de Web Awesome", async () => {
		// given
		const item = await addItem({ collapsed: true });
		const heard = vi.fn();
		for (const type of ["wa-show", "wa-after-show", "wa-reposition"]) item.addEventListener(type, heard);
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => item.shadowRoot?.querySelector("wa-tooltip")?.open).toBe(true);
		expect(heard).not.toHaveBeenCalled();
	});

	it("prévient quand elle est réduite sans icône", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockReturnValue(undefined);
		// when
		await addItem({ collapsed: true }, "Devis");
		// then
		expect(warn).toHaveBeenCalledOnce();
		warn.mockRestore();
	});

	it("ne fait rien une fois désactivée, et se dit indisponible", async () => {
		// given
		const item = await addItem({ disabled: true });
		const navigate = vi.fn();
		item.addEventListener("ads-navigate", navigate);
		// when
		await userEvent.click(link(), { force: true });
		// then
		await expect.element(link()).toHaveAttribute("aria-disabled", "true");
		expect(navigate).not.toHaveBeenCalled();
		expect(location.hash).toBe("");
	});

	it("montre au clavier le nom d'une rubrique réduite et désactivée", async () => {
		// given
		const item = await addItem({ collapsed: true, disabled: true });
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => item.shadowRoot?.querySelector("wa-tooltip")?.open).toBe(true);
	});

	it("montre dans l'infobulle un nom transmis par un composant de l'application", async () => {
		// given
		const wrapper = document.body.appendChild(document.createElement("div"));
		wrapper.textContent = "Factures";
		const root = wrapper.attachShadow({ mode: "open" });
		root.innerHTML = `<ads-nav-item href="#" collapsed><span slot="icon">◆</span><slot></slot></ads-nav-item>`;
		const item = root.querySelector("ads-nav-item");
		await item?.updateComplete;
		// when
		item?.focus();
		// then
		await expect.poll(() => item?.shadowRoot?.querySelector("wa-tooltip")?.textContent.trim()).toBe("Factures");
	});

	it("n'est pas un lien sans adresse", async () => {
		// when
		const item = await addItem();
		Object.assign(item, { href: undefined });
		// then
		await expect.poll(() => page.getByRole("link").elements().length).toBe(0);
	});

	it("protège un lien vers un nouvel onglet", async () => {
		// when
		await addItem({ target: "_blank", rel: "nofollow" });
		// then
		await expect.element(link()).toHaveAttribute("rel", "nofollow noopener noreferrer");
	});

	it.each(modes)("reste lisible, courante ou non : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const items = [await addItem(), await addItem({ current: true })];
		// then
		for (const item of items) {
			const anchor = item.shadowRoot?.querySelector("a");
			expect(anchor && textContrast(anchor)).toBeGreaterThanOrEqual(4.5);
		}
	});
});
