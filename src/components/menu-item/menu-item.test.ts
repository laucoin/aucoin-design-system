import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../theme/dark.css";
import "../../theme/light.css";
import "../../theme/theme.css";
import "./menu-item.js";
import type { AdsMenuItem } from "./menu-item.js";

async function addItem(options: Partial<AdsMenuItem> = {}, text = "Dupliquer"): Promise<AdsMenuItem> {
	const item = document.createElement("ads-menu-item");
	Object.assign(item, options);
	item.append(text);
	document.body.append(item);
	await item.updateComplete;
	return item;
}

function link(item: AdsMenuItem): HTMLAnchorElement | null {
	return item.shadowRoot?.querySelector("a") ?? null;
}

describe("ads-menu-item", () => {
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		vi.restoreAllMocks();
	});

	it("dit le danger dans son texte", async () => {
		// when
		await addItem({ variant: "danger" }, "Supprimer");
		// then
		await expect.element(page.getByRole("menuitem", { name: "Supprimer" })).toBeVisible();
	});

	it.each([
		{ checked: true, state: "true" },
		{ checked: false, state: "false" },
	])("annonce une action à cocher, checked=$checked", async ({ checked, state }) => {
		// when
		await addItem({ type: "checkbox", checked });
		// then
		await expect.element(page.getByRole("menuitemcheckbox")).toHaveAttribute("aria-checked", state);
	});

	it("annonce une action désactivée", async () => {
		// when
		await addItem({ disabled: true });
		// then
		await expect.element(page.getByRole("menuitem")).toHaveAttribute("aria-disabled", "true");
	});

	it("désactivée, garde son apparence au survol même dangereuse", async () => {
		// given
		const item = await addItem({ disabled: true, variant: "danger" });
		const { color, backgroundColor } = getComputedStyle(item);
		// when
		await userEvent.hover(item, { force: true });
		await Promise.all(document.getAnimations().map((animation) => animation.finished));
		// then
		expect(item.matches(":hover")).toBe(true);
		expect(getComputedStyle(item)).toMatchObject({ color, backgroundColor });
		await userEvent.unhover(item);
	});

	it.each([
		{ target: "_blank", rel: undefined, expected: "noopener noreferrer" },
		{ target: "_BLANK", rel: "nofollow", expected: "nofollow noopener noreferrer" },
		{ target: "devis", rel: "noopener", expected: "noopener noreferrer" },
		{ target: "_self", rel: "nofollow", expected: "nofollow" },
	])("protège un lien target=$target rel=$rel", async ({ target, rel, expected }) => {
		// when
		const item = await addItem({ href: "https://exemple.fr/devis", target, rel });
		// then
		expect(link(item)?.rel).toBe(expected);
	});

	it("reste protégé quand target change", async () => {
		// given
		const item = await addItem({ href: "https://exemple.fr/devis", rel: "nofollow" });
		// when
		item.target = "_blank";
		await item.updateComplete;
		// then
		expect(link(item)?.rel).toBe("nofollow noopener noreferrer");
	});

	it("garde pour lui les événements de ses icônes", async () => {
		// given
		const loaded = vi.fn<() => void>();
		document.body.addEventListener("wa-load", loaded);
		// when
		const item = await addItem({ type: "checkbox", checked: true });
		// then
		await expect.poll(() => item.shadowRoot?.querySelector("wa-icon")?.shadowRoot?.querySelector("svg")).toBeTruthy();
		expect(loaded).not.toHaveBeenCalled();
		document.body.removeEventListener("wa-load", loaded);
	});

	it.each(modes.flatMap((mode) => (["neutral", "danger"] as const).map((variant) => ({ mode, variant }))))(
		"reste lisible : $variant, $mode",
		async ({ mode, variant }) => {
			// given
			setMode(mode);
			// when
			const item = await addItem({ variant });
			// then
			expect(textContrast(item)).toBeGreaterThanOrEqual(4.5);
			// when
			item.focus();
			await Promise.all(document.getAnimations().map((animation) => animation.finished));
			// then
			expect(textContrast(item)).toBeGreaterThanOrEqual(4.5);
		},
	);
});
