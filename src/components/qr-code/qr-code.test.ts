import { afterEach, describe, expect, it, vi } from "vitest";
import { page } from "vitest/browser";

import { modes, setMode } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./qr-code.js";
import type { AdsQrCode } from "./qr-code.js";

const invitation = "https://exemple.fr/invitation/42";
/** Capacité d'un QR code au niveau M, en octets, donnée par la norme. */
const largestLength = 2331;

async function addQrCode(options: Partial<AdsQrCode> = {}): Promise<AdsQrCode> {
	const code = Object.assign(document.createElement("ads-qr-code"), { label: "Lien d'invitation" }, options);
	document.body.append(code);
	await code.updateComplete;
	return code;
}

function drawing(code: AdsQrCode): string {
	return code.canvas.toDataURL();
}

/** Couleur du coin du premier repère, toujours rempli. */
function inkOf({ canvas }: AdsQrCode): string {
	const pixel = canvas.getContext("2d")?.getImageData(2, 2, 1, 1).data ?? [];
	return `rgb(${Array.from(pixel).slice(0, 3).join(", ")})`;
}

const picture = () => page.getByRole("img", { name: "Lien d'invitation" });

describe("ads-qr-code", () => {
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
		vi.restoreAllMocks();
	});

	it("s'annonce comme une image avec son nom", async () => {
		// when
		await addQrCode({ value: invitation });
		// then
		await expect.element(picture()).toBeVisible();
	});

	it.each(modes)("reste foncé sur clair en %s, avec sa marge", async (mode) => {
		// given
		setMode(mode);
		// when
		const code = await addQrCode({ value: invitation });
		// then
		const { backgroundColor, color, paddingLeft } = getComputedStyle(code.canvas);
		expect(inkOf(code)).toBe("rgb(20, 32, 43)");
		expect(color).toBe("rgb(20, 32, 43)");
		expect(backgroundColor).toBe("rgb(255, 255, 255)");
		expect(Number.parseFloat(paddingLeft)).toBeCloseTo((code.size * 4) / 29, 0);
	});

	it("change avec sa valeur", async () => {
		// given
		const code = await addQrCode({ value: invitation });
		const before = drawing(code);
		// when
		code.value = "https://exemple.fr/invitation/43";
		await code.updateComplete;
		// then
		expect(drawing(code)).not.toBe(before);
	});

	it.each([
		{ length: largestLength, isDrawn: true },
		{ length: largestLength + 1, isDrawn: false },
	])("dessine un texte de $length caractères : $isDrawn", async ({ length, isDrawn }) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		const code = await addQrCode({ value: invitation });
		// when
		code.value = "a".repeat(length);
		await code.updateComplete;
		// then
		expect(code.canvas.checkVisibility()).toBe(isDrawn);
		expect(warn).toHaveBeenCalledTimes(isDrawn ? 0 : 1);
	});

	it.each(["", undefined, null])("ne dessine plus rien quand la valeur devient %s", async (value) => {
		// given
		const code = await addQrCode({ value: invitation });
		// when
		Object.assign(code, { value });
		await code.updateComplete;
		// then
		await expect.element(picture()).not.toBeInTheDocument();
		expect(code.offsetHeight).toBe(0);
	});

	it.each([0, -5])("ne dessine rien et avertit avec size=%i", async (size) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const code = await addQrCode({ value: invitation, size });
		// then
		expect(code.canvas.checkVisibility()).toBe(false);
		expect(warn).toHaveBeenCalledOnce();
	});

	it("rétrécit sans se déformer dans un écran de 320 px", async () => {
		// given
		await page.viewport(320, 600);
		// when
		const code = await addQrCode({ value: invitation, size: 600 });
		// then
		const { width, height, right } = code.canvas.getBoundingClientRect();
		expect(right).toBeLessThanOrEqual(320);
		expect(width).toBeCloseTo(height, 0);
		expect(width).toBeGreaterThan(250);
	});
});
