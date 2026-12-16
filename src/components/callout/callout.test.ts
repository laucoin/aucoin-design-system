import { html, render, type TemplateResult } from "lit";
import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { setIconBasePath } from "../../icons.js";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../theme/dark.css";
import "../../theme/light.css";
import "../../theme/theme.css";
import { AdsCallout } from "./callout.js";

setIconBasePath("/node_modules/@fortawesome/fontawesome-free/svgs");

async function renderCallout(content: TemplateResult): Promise<AdsCallout> {
	document.body.replaceChildren();
	render(content, document.body.appendChild(document.createElement("div")));
	const callout = document.querySelector("ads-callout");
	if (!callout) throw new Error("ads-callout absent de la page de test");
	await expect.poll(() => waCallout(callout)).not.toBeNull();
	return callout;
}

function waCallout(callout: AdsCallout): Element | null {
	return callout.shadowRoot?.querySelector("wa-callout") ?? null;
}

function shownIcon(callout: AdsCallout): string | null | undefined {
	return callout.shadowRoot?.querySelector("wa-icon")?.getAttribute("name");
}

function textStart(callout: AdsCallout): number {
	const range = document.createRange();
	range.selectNodeContents(callout);
	return range.getBoundingClientRect().left;
}

describe("ads-callout", () => {
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		vi.restoreAllMocks();
	});

	it("montre son titre, son texte et son icône", async () => {
		// when
		const callout = await renderCallout(
			html`<ads-callout variant="warning" title="Saisie non enregistrée"
				><p>Enregistrez avant de partir.</p></ads-callout
			>`,
		);
		// then
		await expect.element(page.getByText("Saisie non enregistrée", { exact: true })).toBeVisible();
		await expect.element(page.getByText("Enregistrez avant de partir.", { exact: true })).toBeVisible();
		expect(shownIcon(callout)).toBe("triangle-exclamation");
	});

	it.each([
		{ variant: "neutral", icon: "", expected: "circle-info" },
		{ variant: "brand", icon: "", expected: "circle-info" },
		{ variant: "success", icon: "", expected: "circle-check" },
		{ variant: "danger", icon: "", expected: "circle-xmark" },
		{ variant: "danger", icon: "bell", expected: "bell" },
	])("choisit l'icône $expected pour $variant", async ({ variant, icon, expected }) => {
		// when
		const callout = await renderCallout(html`<ads-callout variant=${variant} icon=${icon}>Message</ads-callout>`);
		// then
		expect(shownIcon(callout)).toBe(expected);
	});

	it.each([
		{ variant: "danger", role: "alert" },
		{ variant: "success", role: "status" },
	] as const)("annonce $variant ajouté après coup avec le rôle $role", async ({ variant, role }) => {
		// given
		const callout = document.createElement("ads-callout");
		callout.textContent = "Message";
		// when
		document.body.append(callout);
		callout.variant = variant;
		await callout.updateComplete;
		// then
		const region = callout.shadowRoot?.querySelector(`[role=${role}]`);
		expect(region?.childElementCount).toBe(0);
		await expect.poll(() => region?.childElementCount).toBe(1);
	});

	it("n'est pas annoncé à part quand il est là au chargement", async () => {
		// given
		vi.spyOn(document, "readyState", "get").mockReturnValue("interactive");
		// when
		const callout = await renderCallout(html`<ads-callout variant="danger">Message</ads-callout>`);
		// then
		expect(callout.shadowRoot?.querySelector("[role]")).toBeNull();
	});

	it("n'est pas annoncé à part quand le composant se charge après lui", async () => {
		// given
		class LateCallout extends AdsCallout {}
		document.body.append(document.createElement("late-callout"));
		// when
		customElements.define("late-callout", LateCallout);
		// then
		const callout = document.querySelector<LateCallout>("late-callout");
		await callout?.updateComplete;
		expect(callout?.shadowRoot?.querySelector("wa-callout")).not.toBeNull();
		expect(callout?.shadowRoot?.querySelector("[role]")).toBeNull();
	});

	it("garde son contenu affiché quand il est déplacé dans la page", async () => {
		// given
		const callout = await renderCallout(html`<ads-callout>Message</ads-callout>`);
		// when
		document.body.append(callout);
		await callout.updateComplete;
		// then
		expect(waCallout(callout)).not.toBeNull();
	});

	it.each(modes)("distingue chaque variante et reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		const backgrounds = new Set<string>();
		for (const variant of ["neutral", "brand", "success", "warning", "danger"]) {
			// when
			const callout = await renderCallout(html`<ads-callout variant=${variant}>Message</ads-callout>`);
			// then
			const surface = waCallout(callout) ?? callout;
			const icon = callout.shadowRoot?.querySelector("wa-icon") ?? callout;
			backgrounds.add(getComputedStyle(surface).backgroundColor);
			expect(textContrast(surface), variant).toBeGreaterThanOrEqual(4.5);
			expect(textContrast(icon), `icône ${variant}`).toBeGreaterThanOrEqual(3);
		}
		expect(backgrounds.size).toBe(5);
	});

	it("donne toute la largeur au texte sans icône", async () => {
		// given
		const iconStart = textStart(await renderCallout(html`<ads-callout>Message</ads-callout>`));
		// when
		const withoutIcon = await renderCallout(html`<ads-callout without-icon>Message</ads-callout>`);
		// then
		expect(shownIcon(withoutIcon)).toBeUndefined();
		expect(textStart(withoutIcon)).toBeLessThan(iconStart);
	});

	it("laisse le focus atteindre son bouton", async () => {
		// given
		await renderCallout(html`<ads-callout>Envoi impossible. <button>Réessayer</button></ads-callout>`);
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement?.textContent).toBe("Réessayer");
	});
});
