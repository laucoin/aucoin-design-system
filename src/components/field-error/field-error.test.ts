import { afterEach, describe, expect, it } from "vitest";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./field-error.js";
import type { AdsFieldError } from "./field-error.js";

function addError(text: string): AdsFieldError {
	const error = document.createElement("ads-field-error");
	error.textContent = text;
	document.body.append(error);
	return error;
}

function icon(error: AdsFieldError): Element | null {
	return error.shadowRoot?.querySelector("wa-icon") ?? null;
}

describe("ads-field-error", () => {
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
	});

	it("montre son message avec une icône, dans une zone annoncée", async () => {
		// when
		const error = addError("Choisissez une date");
		// then
		await expect.poll(() => icon(error)).not.toBeNull();
		expect(error.shadowRoot?.querySelector("slot")?.closest('[aria-live="polite"]')).not.toBeNull();
	});

	it("vide, n'occupe aucune place, puis montre le message ajouté", async () => {
		// given
		const error = addError(" ");
		await error.updateComplete;
		expect(icon(error)).toBeNull();
		expect(error.offsetHeight).toBe(0);
		// when
		error.textContent = "Choisissez une date";
		// then
		await expect.poll(() => icon(error)).not.toBeNull();
	});

	it("suit un texte changé sur place par un framework", async () => {
		// given
		const error = addError("");
		const text = error.appendChild(document.createTextNode(""));
		await error.updateComplete;
		// when
		text.data = "Choisissez une date";
		// then
		await expect.poll(() => icon(error)).not.toBeNull();
		// when
		text.data = "";
		// then
		await expect.poll(() => icon(error)).toBeNull();
	});

	it.each(modes)("reste lisible : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const error = addError("Choisissez une date");
		await error.updateComplete;
		// then
		expect(textContrast(error)).toBeGreaterThanOrEqual(4.5);
	});
});
