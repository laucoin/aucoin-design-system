import { html, render, type TemplateResult } from "lit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";

import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@laucoin/aucoin-design-tokens/css/dark.css";
import "@laucoin/aucoin-design-tokens/css/tokens.css";
import { setIconBasePath } from "../../icons.js";
import { announcedNames } from "../../testing/announced-roles.js";
import "../../theme/dark.css";
import "../../theme/light.css";
import "../../theme/theme.css";
import "./copy-button.js";
import type { AdsCopyButton } from "./copy-button.js";

const link = "https://aucoin.fr/invitation/4821";

// Web Awesome ajoute sa zone d'annonce à la fin de la page : elle survit à chaque test
const container = document.body.appendChild(document.createElement("main"));

const recordedEvents = [
	"ads-copy",
	"ads-error",
	"wa-copy",
	"wa-error",
	"wa-show",
	"wa-after-show",
	"wa-hide",
	"wa-after-hide",
	"wa-reposition",
];

interface Page {
	button: AdsCopyButton;
	events: CustomEvent<{ value: string } | undefined>[];
}

async function renderPage(content: TemplateResult): Promise<Page> {
	const events: Page["events"] = [];
	render(content, container);
	const button = document.querySelector("ads-copy-button");
	if (!button) throw new Error("ads-copy-button absent de la page de test");
	for (const name of recordedEvents) {
		button.addEventListener(name, (event) => events.push(event as CustomEvent<{ value: string }>));
	}
	await button.updateComplete;
	await waButton(button)?.updateComplete;
	return { button, events };
}

function waButton(button: AdsCopyButton) {
	return button.shadowRoot?.querySelector("wa-copy-button");
}

function nativeControl(button: AdsCopyButton): HTMLElement {
	const control = waButton(button)?.shadowRoot?.querySelector<HTMLElement>("button");
	if (!control) throw new Error("Bouton natif absent");
	return control;
}

function tooltipText(button: AdsCopyButton): string | undefined {
	return waButton(button)?.shadowRoot?.querySelector("wa-tooltip[open]")?.textContent.trim();
}

function lastAnnouncement(): string | null | undefined {
	return document.querySelector("[role=log][aria-live=polite]")?.lastElementChild?.textContent;
}

function visibleIconName(button: AdsCopyButton): string | undefined {
	const shown = [...nativeControl(button).querySelectorAll("slot")].filter((slot) => !slot.hidden);
	return shown.map((slot) => slot.assignedElements()[0]?.getAttribute("name")).join();
}

function themeColour(variable: string): string {
	container.style.color = `var(${variable})`;
	const { color } = getComputedStyle(container);
	container.style.removeProperty("color");
	return color;
}

const themes = ["teal", "blue", "indigo", "terracotta"].flatMap((brand) =>
	["light", "dark"].map((theme) => ({ brand, theme })),
);

describe("ads-copy-button", () => {
	const writeText = vi.spyOn(navigator.clipboard, "writeText");

	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
		setIconBasePath("/node_modules/@fortawesome/fontawesome-free/svgs");
		writeText.mockReset().mockResolvedValue();
	});
	afterEach(async () => {
		delete document.documentElement.dataset.brand;
		delete document.documentElement.dataset.theme;
		render(html``, container);
		await userEvent.unhover(document.body);
	});

	it.each(["souris", "clavier"])("copie la valeur, l'affiche, l'annonce et émet ads-copy : %s", async (device) => {
		// given
		const { button, events } = await renderPage(html`<ads-copy-button value=${link}></ads-copy-button>`);
		// when
		if (device === "souris") await userEvent.click(button);
		else {
			await userEvent.tab();
			await userEvent.keyboard("{Enter}");
		}
		// then
		await expect.poll(() => tooltipText(button)).toBe("Copié");
		expect(writeText.mock.calls).toEqual([[link]]);
		expect(lastAnnouncement()).toBe("Copié");
		await expect.poll(() => visibleIconName(button)).toBe("check");
		expect(events.map(({ type, detail }) => [type, detail])).toEqual([["ads-copy", { value: link }]]);
	});

	it("dit l'échec quand le navigateur refuse, puis laisse réessayer", async () => {
		// given
		writeText.mockRejectedValueOnce(new DOMException("refusé", "NotAllowedError"));
		const { button, events } = await renderPage(html`<ads-copy-button value=${link}></ads-copy-button>`);
		// when
		await userEvent.click(button);
		// then
		await expect.poll(() => tooltipText(button)).toBe("Échec de la copie");
		expect(lastAnnouncement()).toBe("Échec de la copie");
		await expect.poll(() => visibleIconName(button)).toBe("xmark");
		expect(events.map(({ type }) => type)).toEqual(["ads-error"]);
		// when
		await expect.poll(() => visibleIconName(button), { timeout: 5000 }).toBe("copy");
		await expect.poll(() => waButton(button)?.isCopying).toBe(false);
		await userEvent.click(button);
		// then
		await expect.poll(() => events.map(({ type }) => type)).toEqual(["ads-error", "ads-copy"]);
	});

	it("ne copie rien et émet ads-error sans valeur", async () => {
		// given
		const { button, events } = await renderPage(html`<ads-copy-button></ads-copy-button>`);
		// when
		await userEvent.click(button);
		// then
		await expect.poll(() => events.map(({ type }) => type)).toEqual(["ads-error"]);
		expect(writeText).not.toHaveBeenCalled();
	});

	it("redevient « Copier » une fois le délai passé", async () => {
		// given
		const { button, events } = await renderPage(html`<ads-copy-button value=${link}></ads-copy-button>`);
		// when
		await userEvent.click(button);
		await expect.poll(() => announcedNames("button")).toEqual(["Copié"]);
		// then
		await expect.poll(() => announcedNames("button"), { timeout: 5000 }).toEqual(["Copier"]);
		await expect.poll(() => visibleIconName(button)).toBe("copy");
		expect(events.map(({ type }) => type)).toEqual(["ads-copy"]);
	});

	it("ne copie rien une fois désactivé", async () => {
		// given
		const { button, events } = await renderPage(html`<ads-copy-button value=${link} disabled></ads-copy-button>`);
		// when
		await userEvent.click(button, { force: true });
		// then
		expect(nativeControl(button).matches(":disabled")).toBe(true);
		expect(writeText).not.toHaveBeenCalled();
		expect(events).toEqual([]);
	});

	it.each([
		{ result: "réussite", refused: false, label: "Copied" },
		{ result: "échec", refused: true, label: "Copy failed" },
	])("parle anglais sur une page en anglais : $result", async ({ refused, label }) => {
		// given
		document.documentElement.lang = "en";
		if (refused) writeText.mockRejectedValueOnce(new DOMException("refusé", "NotAllowedError"));
		const { button } = await renderPage(html`<ads-copy-button value=${link}></ads-copy-button>`);
		expect(await announcedNames("button")).toEqual(["Copy"]);
		// when
		await userEvent.click(button);
		// then
		await expect.poll(() => announcedNames("button")).toEqual([label]);
	});

	it("prend les libellés donnés par l'application", async () => {
		// given
		const { button } = await renderPage(
			html`<ads-copy-button value=${link} copy-label="Copier le lien" success-label="Lien copié"></ads-copy-button>`,
		);
		expect(await announcedNames("button")).toEqual(["Copier le lien"]);
		// when
		await userEvent.click(button);
		// then
		await expect.poll(() => announcedNames("button")).toEqual(["Lien copié"]);
	});

	it("fait lire les libellés de l'application dans la langue de la page, même non traduite", async () => {
		// given
		document.documentElement.lang = "pt";
		// when
		const { button } = await renderPage(html`<ads-copy-button value=${link} copy-label="Copiar"></ads-copy-button>`);
		// then
		expect(waButton(button)?.getAttribute("lang")).toBe("pt");
	});

	it("prend le focus et copie quand l'application le demande", async () => {
		// given
		const { button, events } = await renderPage(html`<ads-copy-button value=${link}></ads-copy-button>`);
		// when
		button.focus();
		button.click();
		// then
		expect(document.activeElement).toBe(button);
		await expect.poll(() => events.map(({ type }) => type)).toEqual(["ads-copy"]);
	});

	it.each(themes)("montre chaque état aux couleurs du thème : $brand, $theme", async ({ brand, theme }) => {
		// given
		Object.assign(document.documentElement.dataset, { brand, theme });
		const states = [
			{ content: html`<ads-copy-button disabled></ads-copy-button>`, colour: "--ads-disabled-content" },
			{
				content: html`<ads-copy-button value=${link}></ads-copy-button>`,
				colour: "--wa-color-success-on-quiet",
			},
			{ content: html`<ads-copy-button></ads-copy-button>`, colour: "--wa-color-danger-on-quiet" },
		];
		for (const { content, colour } of states) {
			render(html``, container);
			const { button } = await renderPage(content);
			// when
			button.click();
			// then
			await expect.poll(() => getComputedStyle(nativeControl(button)).color).toBe(themeColour(colour));
		}
	});

	it("copie du HTML tel quel, sans l'ajouter à la page", async () => {
		// given
		const markup = '<img src="x" onerror="alert(1)"><b>gras</b>';
		const { button } = await renderPage(html`<ads-copy-button value=${markup}></ads-copy-button>`);
		// when
		await userEvent.click(button);
		// then
		await expect.poll(() => writeText.mock.calls).toEqual([[markup]]);
		const roots = [document, button.shadowRoot, waButton(button)?.shadowRoot];
		expect(roots.flatMap((root) => [...(root?.querySelectorAll("img, b") ?? [])])).toEqual([]);
	});
});
