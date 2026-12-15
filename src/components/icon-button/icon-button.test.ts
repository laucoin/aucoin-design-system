import { html, render, type TemplateResult } from "lit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { setIconBasePath } from "../../icons.js";
import "../../theme/theme.css";
import "./icon-button.js";
import type { AdsIconButton } from "./icon-button.js";

async function renderPage(content: TemplateResult): Promise<AdsIconButton> {
	render(content, document.body);
	const button = document.querySelector("ads-icon-button");
	if (!button) throw new Error("ads-icon-button absent de la page de test");
	await button.updateComplete;
	await button.shadowRoot?.querySelector("wa-button")?.updateComplete;
	return button;
}

function nativeControl(button: AdsIconButton): HTMLElement {
	const control = button.shadowRoot?.querySelector("wa-button")?.shadowRoot?.querySelector<HTMLElement>("button");
	if (!control) throw new Error("Bouton natif absent");
	return control;
}

describe("ads-icon-button", () => {
	beforeEach(() => {
		setIconBasePath("/node_modules/@fortawesome/fontawesome-free/svgs");
	});
	afterEach(() => {
		render(html``, document.body);
		vi.restoreAllMocks();
	});

	it.each(["souris", "clavier"])("émet click une fois et porte le nom donné par label : %s", async (device) => {
		// given
		const click = vi.fn();
		const button = await renderPage(
			html`<ads-icon-button icon="trash" label="Supprimer" @click=${click}></ads-icon-button>`,
		);
		// when
		if (device === "souris") await userEvent.click(button);
		else {
			await userEvent.tab();
			await userEvent.keyboard("{Enter}");
		}
		// then
		expect(click).toHaveBeenCalledOnce();
		await expect.element(page.getByRole("button", { name: "Supprimer", exact: true })).toBeVisible();
	});

	it.each([
		[undefined, 1],
		["", 1],
		["  ", 1],
		["Supprimer", 0],
	])("avertit dans la console quand label=%j", async (label, warnings) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		await renderPage(html`<ads-icon-button icon="trash" .label=${label}></ads-icon-button>`);
		// then
		expect(warn.mock.calls.filter(([message]) => String(message).includes("label"))).toHaveLength(warnings);
	});

	it("garde une cible carrée d'au moins 24 pixels en taille small", async () => {
		// when
		const button = await renderPage(
			html`<ads-icon-button icon="trash" label="Supprimer" size="small"></ads-icon-button>`,
		);
		// then
		const { width, height } = nativeControl(button).getBoundingClientRect();
		expect(width).toBeGreaterThanOrEqual(24);
		expect(width).toBeCloseTo(height);
	});

	it.each([
		["disabled", ":disabled"],
		["loading", "[aria-busy=true]"],
	])("n'émet aucun click et annonce son état : %s", async (state, selector) => {
		// given
		const click = vi.fn();
		const button = await renderPage(
			html`<ads-icon-button
				icon="trash"
				label="Supprimer"
				?disabled=${state === "disabled"}
				?loading=${state === "loading"}
				@click=${click}
			></ads-icon-button>`,
		);
		// when
		await userEvent.click(button, { force: true });
		// then
		expect(click).not.toHaveBeenCalled();
		expect(nativeControl(button).matches(selector)).toBe(true);
	});

	it("reste nommé et utilisable quand l'icône est introuvable", async () => {
		// given
		const click = vi.fn();
		const button = await renderPage(
			html`<ads-icon-button icon="nom-inconnu" label="Supprimer" @click=${click}></ads-icon-button>`,
		);
		// when
		await userEvent.click(button);
		// then
		expect(click).toHaveBeenCalledOnce();
		await expect.element(page.getByRole("button", { name: "Supprimer", exact: true })).toBeVisible();
	});
});
