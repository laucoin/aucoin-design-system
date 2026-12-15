import { LitElement, html } from "lit";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { AdsLocalizeController, registerTranslation } from "./i18n.js";

// Élément de test écrit avec Lit seul, comme un ads-* sans équivalent Web Awesome
class TestLabel extends LitElement {
	static override properties = { lang: { reflect: true } };
	private readonly localize = new AdsLocalizeController(this);

	override render() {
		return html`${this.localize.term("close")}`;
	}
}
customElements.define("test-label", TestLabel);

async function renderLabel(lang?: string): Promise<TestLabel> {
	const label = new TestLabel();
	if (lang !== undefined) label.lang = lang;
	document.body.append(label);
	await label.updateComplete;
	return label;
}

async function textAfterUpdate(label: TestLabel): Promise<string> {
	await new Promise(requestAnimationFrame);
	await label.updateComplete;
	return label.shadowRoot?.textContent ?? "";
}

describe("i18n", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});
	afterEach(() => {
		document.body.replaceChildren();
	});

	it("affiche le français sans lang sur la page, jamais la langue du navigateur", async () => {
		expect(navigator.language).toBe("en-US");
		expect(await textAfterUpdate(await renderLabel())).toBe("Fermer");
	});

	it("affiche l'anglais sur une page en anglais", async () => {
		document.documentElement.lang = "en";
		expect(await textAfterUpdate(await renderLabel())).toBe("Close");
	});

	it("change de langue quand la page change de lang, sans recharger", async () => {
		const label = await renderLabel();
		document.documentElement.lang = "en";
		expect(await textAfterUpdate(label)).toBe("Close");
	});

	it("suit la langue de l'élément avant celle de la page", async () => {
		document.documentElement.lang = "fr";
		expect(await textAfterUpdate(await renderLabel("en"))).toBe("Close");
	});

	it("affiche le français pour une langue non fournie", async () => {
		document.documentElement.lang = "pt";
		expect(await textAfterUpdate(await renderLabel())).toBe("Fermer");
	});

	it("affiche un terme remplacé par le consommateur", async () => {
		registerTranslation({ $code: "fr", $name: "Français", $dir: "ltr", close: "Fermer la fenêtre" });
		try {
			expect(await textAfterUpdate(await renderLabel())).toBe("Fermer la fenêtre");
		} finally {
			registerTranslation({ $code: "fr", $name: "Français", $dir: "ltr", close: "Fermer" });
		}
	});

	it("affiche le français pour un terme absent d'une langue ajoutée", async () => {
		registerTranslation({ $code: "nl", $name: "Nederlands", $dir: "ltr", copy: "Kopiëren" });
		document.documentElement.lang = "nl";
		expect(await textAfterUpdate(await renderLabel())).toBe("Fermer");
	});

	it("prend les termes absents d'une variante régionale dans sa langue", async () => {
		registerTranslation({ $code: "en-GB", $name: "English (UK)", $dir: "ltr", copy: "Copy" });
		document.documentElement.lang = "en-GB";
		expect(await textAfterUpdate(await renderLabel())).toBe("Close");
	});
});
