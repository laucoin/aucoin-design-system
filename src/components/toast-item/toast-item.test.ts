import { afterEach, describe, expect, it } from "vitest";
import { page } from "vitest/browser";

import "../toast/toast.js";
import type { AdsToastItem } from "./toast-item.js";

async function notify(content: string, options: Partial<AdsToastItem> = {}): Promise<AdsToastItem> {
	const item = document.createElement("ads-toast-item");
	Object.assign(item, { duration: 0, title: "Devis", variant: "success", ...options });
	item.innerHTML = content;
	document.body.appendChild(document.createElement("ads-toast")).append(item);
	await item.updateComplete;
	return item;
}

describe("ads-toast-item", () => {
	afterEach(() => {
		document.body.replaceChildren();
	});

	it("montre son titre, et celui du slot à sa place", async () => {
		// when
		await notify("<p>Parti chez Mme Durand</p>");
		// then
		await expect.element(page.getByText("Devis", { exact: true })).toBeVisible();
		// when
		const replaced = await notify('<b slot="title">Facture</b><p>Partie chez Mme Durand</p>');
		// then
		await expect.element(page.getByText("Facture")).toBeVisible();
		const title = replaced.shadowRoot?.querySelector<HTMLSlotElement>('slot[name="title"]');
		expect(title?.assignedElements()).toHaveLength(1);
	});

	it.each([
		{ variant: "neutral", icon: "circle-info" },
		{ variant: "brand", icon: "circle-info" },
		{ variant: "success", icon: "circle-check" },
		{ variant: "warning", icon: "triangle-exclamation" },
		{ variant: "danger", icon: "circle-xmark" },
	] as const)("montre l'icône $icon pour $variant", async ({ variant, icon }) => {
		// when
		const item = await notify("Message", { variant });
		// then
		expect(item.shadowRoot?.querySelector("wa-icon")?.name).toBe(icon);
	});

	it("n'a pas d'icône avec without-icon", async () => {
		// when
		const item = await notify("Message", { withoutIcon: true });
		// then
		expect(item.shadowRoot?.querySelector("wa-icon")).toBeNull();
	});

	it("n'apparaît pas quand elle est fermée dès son ajout", async () => {
		// given
		const item = document.createElement("ads-toast-item");
		item.duration = 0;
		document.body.appendChild(document.createElement("ads-toast")).append(item);
		// when
		await item.hide();
		// then
		expect(item.isConnected).toBe(false);
	});
});
