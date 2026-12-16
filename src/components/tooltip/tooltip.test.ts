import { html, render } from "lit";
import { afterEach, describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";

import { announcedNames } from "../../testing/announced-roles.js";
import "../button/button.js";
import "./tooltip.js";
import type { AdsTooltip } from "./tooltip.js";

interface Page {
	tooltip: AdsTooltip;
	button: HTMLElement;
	events: string[];
}

async function renderPage({ disabled = false, margin = "200px" } = {}): Promise<Page> {
	const events: string[] = [];
	const record = (event: Event) => events.push(event.type);
	render(
		html`<ads-button id="delete" style="margin: ${margin}">Supprimer</ads-button>
			<ads-tooltip
				for="delete"
				?disabled=${disabled}
				@ads-show=${record}
				@ads-hide=${record}
				@wa-show=${record}
				@wa-after-show=${record}
				@wa-hide=${record}
				@wa-after-hide=${record}
				@wa-reposition=${record}
				>Définitif, sans corbeille</ads-tooltip
			>`,
		document.body,
	);
	const tooltip = document.querySelector("ads-tooltip");
	const button = document.querySelector("ads-button");
	if (!tooltip || !button) throw new Error("Page de test incomplète");
	await Promise.all([tooltip.updateComplete, button.updateComplete]);
	await button.shadowRoot?.querySelector("wa-button")?.updateComplete;
	return { tooltip, button, events };
}

function nativeControl(button: HTMLElement): Element | null | undefined {
	return button.shadowRoot?.querySelector("wa-button")?.shadowRoot?.querySelector("button");
}

describe("ads-tooltip", () => {
	afterEach(async () => {
		render(html``, document.body);
		await userEvent.unhover(document.body);
	});

	it("retrouve ses options par défaut quand l'application les retire", async () => {
		// given
		const { tooltip } = await renderPage();
		const { placement, disabled } = document.createElement("ads-tooltip");
		Object.assign(tooltip, { placement: "bottom", disabled: true });
		await tooltip.updateComplete;
		// when
		Object.assign(tooltip, { placement: undefined, disabled: undefined });
		await tooltip.updateComplete;
		// then
		expect(tooltip.placement).toBe(placement);
		expect(tooltip.disabled).toBe(disabled);
	});

	it("s'affiche au survol du bouton et reste ouverte sur l'infobulle, puis se ferme", async () => {
		// given
		const { tooltip, button, events } = await renderPage();
		// when
		await userEvent.hover(button);
		await expect.poll(() => tooltip.open).toBe(true);
		await expect.poll(() => tooltip.body.getAnimations({ subtree: true }).length).toBe(0);
		await userEvent.hover(tooltip.body);
		await userEvent.hover(button);
		// then
		expect(events).toEqual(["ads-show"]);
		await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 } });
		await expect.poll(() => tooltip.open).toBe(false);
	});

	it("s'affiche au focus, décrit le bouton sans remplacer son nom, et n'émet que ads-show", async () => {
		// given
		const { tooltip, button, events } = await renderPage();
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => tooltip.open).toBe(true);
		expect(nativeControl(button)?.ariaDescription).toBe("Définitif, sans corbeille");
		expect(button.hasAttribute("aria-labelledby")).toBe(false);
		await expect.poll(() => events).toEqual(["ads-show"]);
	});

	it("se ferme avec Échap sans bouger le focus", async () => {
		// given
		const { tooltip, button, events } = await renderPage();
		await userEvent.tab();
		await expect.poll(() => tooltip.open).toBe(true);
		// when
		await userEvent.keyboard("{Escape}");
		// then
		await expect.poll(() => tooltip.open).toBe(false);
		expect(document.activeElement).toBe(button);
		expect(events).toEqual(["ads-show", "ads-hide"]);
	});

	it("passe dessous quand la place manque au-dessus", async () => {
		// given
		const { tooltip, button } = await renderPage({ margin: "0" });
		// when
		await userEvent.tab();
		await expect.poll(() => tooltip.body.getBoundingClientRect().height).toBeGreaterThan(0);
		// then
		await expect
			.poll(() => tooltip.body.getBoundingClientRect().top)
			.toBeGreaterThanOrEqual(button.getBoundingClientRect().bottom);
	});

	it("désactivée, ne s'affiche pas et n'est pas annoncée", async () => {
		// given
		const { tooltip, button, events } = await renderPage({ disabled: true });
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(button);
		expect(nativeControl(button)?.ariaDescription).toBeNull();
		expect(tooltip.open).toBe(false);
		expect(events).toEqual([]);
	});

	it("suit son texte et son état pendant que le bouton garde le focus", async () => {
		// given
		const { tooltip, button } = await renderPage();
		await userEvent.tab();
		// when
		tooltip.textContent = "Récupérable trente jours";
		// then
		await expect.poll(() => nativeControl(button)?.ariaDescription).toBe("Récupérable trente jours");
		// when
		tooltip.disabled = true;
		// then
		await expect.poll(() => nativeControl(button)?.ariaDescription).toBeNull();
	});

	it("rend au contrôle la description de l'application quand le focus part", async () => {
		// given
		render(
			html`<button id="own" aria-description="Action rare">Purger</button
				><ads-tooltip for="own">Définitif</ads-tooltip>`,
			document.body,
		);
		await document.querySelector("ads-tooltip")?.updateComplete;
		const control = document.querySelector("#own");
		await userEvent.tab();
		expect(control?.ariaDescription).toBe("Définitif");
		// when
		await userEvent.tab();
		// then
		expect(control?.ariaDescription).toBe("Action rare");
	});

	it("expose le rôle d'infobulle et sa bulle aux styles de l'application", async () => {
		// given
		const { tooltip } = await renderPage();
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => announcedNames("tooltip")).toHaveLength(1);
		expect(tooltip.shadowRoot?.querySelector("[part~=tooltip]")).toBe(tooltip.body);
	});

	it("retire sa description quand elle quitte la page", async () => {
		// given
		const { tooltip, button } = await renderPage();
		await userEvent.tab();
		expect(nativeControl(button)?.ariaDescription).not.toBeNull();
		// when
		tooltip.remove();
		// then
		expect(nativeControl(button)?.ariaDescription).toBeNull();
	});
});
