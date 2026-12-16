import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./avatar.js";
import type { AdsAvatar } from "./avatar.js";

const landscape = `data:image/svg+xml,${encodeURIComponent(
	'<svg xmlns="http://www.w3.org/2000/svg" width="80" height="20"><rect width="80" height="20" fill="gray"/></svg>',
)}`;
const missingImage = "data:image/png;base64,absente";

async function addAvatar(options: Partial<AdsAvatar> = {}, content = ""): Promise<AdsAvatar> {
	const avatar = Object.assign(document.createElement("ads-avatar"), options);
	avatar.innerHTML = content;
	document.body.append(avatar);
	await avatar.updateComplete;
	return avatar;
}

function shown(avatar: AdsAvatar, selector: string): HTMLElement | null {
	return avatar.shadowRoot?.querySelector<HTMLElement>(selector) ?? null;
}

const portrait = () => page.getByRole("img", { name: "Luc" });

describe("ads-avatar", () => {
	afterEach(() => {
		document.body.replaceChildren();
		setMode(undefined);
	});

	it.each([
		{ image: landscape },
		{ image: missingImage, initials: "LA" },
		{ initials: "LA" },
		{},
	] satisfies Partial<AdsAvatar>[])("s'annonce comme une image au nom de la personne : %j", async (options) => {
		// when
		await addAvatar({ ...options, label: "Luc" });
		// then
		await expect.element(portrait()).toBeVisible();
		expect(page.getByRole("img").elements()).toHaveLength(1);
	});

	it.each([{ image: landscape }, { initials: "LA" }, {}] satisfies Partial<AdsAvatar>[])(
		"se tait sans label, à côté du nom écrit : %j",
		async (options) => {
			// when
			const avatar = await addAvatar(options);
			// then
			expect(page.getByRole("img").elements()).toHaveLength(0);
			expect(shown(avatar, ".avatar")?.ariaHidden).toBe("true");
		},
	);

	it("montre les initiales en attendant la photo, puis la photo seule", async () => {
		// when
		const avatar = await addAvatar({ image: landscape, initials: "LA" });
		// then
		expect(shown(avatar, ".initials")?.textContent).toBe("LA");
		await expect.poll(() => shown(avatar, ".initials")).toBeNull();
		expect(shown(avatar, "img")).not.toBeNull();
	});

	it("remplace une image en échec par les initiales et le signale", async () => {
		// given
		const onError = vi.fn();
		const avatar = document.createElement("ads-avatar");
		avatar.addEventListener("ads-error", onError);
		// when
		Object.assign(avatar, { image: missingImage, initials: "LA" });
		document.body.append(avatar);
		// then
		await expect.poll(() => onError.mock.calls.length).toBe(1);
		await avatar.updateComplete;
		expect(shown(avatar, "img")).toBeNull();
		expect(shown(avatar, ".initials")?.offsetWidth).toBeGreaterThan(0);
	});

	it("essaie une nouvelle image après un échec", async () => {
		// given
		const avatar = await addAvatar({ image: missingImage });
		await expect.poll(() => shown(avatar, "img")).toBeNull();
		// when
		avatar.image = landscape;
		// then
		await expect.poll(() => shown(avatar, "img")?.getAttribute("src")).toBe(landscape);
	});

	it("montre une personne sans photo ni initiales, ou l'icône donnée", async () => {
		// when
		const avatar = await addAvatar();
		const robot = await addAvatar({}, '<ads-icon slot="icon" name="robot"></ads-icon>');
		// then
		expect(shown(avatar, "ads-icon")?.offsetWidth).toBeGreaterThan(0);
		expect(shown(robot, "ads-icon")?.offsetWidth).toBe(0);
		expect(robot.querySelector("ads-icon")?.offsetWidth).toBeGreaterThan(0);
	});

	it("recadre une image en paysage sans la déformer", async () => {
		// when
		const avatar = await addAvatar({ image: landscape });
		// then
		const image = shown(avatar, "img");
		if (!image) throw new Error("Image absente");
		expect(image.offsetWidth).toBe(image.offsetHeight);
		expect(getComputedStyle(image).objectFit).toBe("cover");
	});

	it.each([
		{ size: "small", pixels: 32 },
		{ size: "medium", pixels: 40 },
		{ size: "large", pixels: 56 },
	] as const)("mesure $pixels pixels en $size", async ({ size, pixels }) => {
		// when
		const avatar = await addAvatar({ initials: "LA", size });
		// then
		expect([avatar.offsetWidth, avatar.offsetHeight]).toEqual([pixels, pixels]);
	});

	it("change de forme", async () => {
		// when
		const circle = await addAvatar({ initials: "LA" });
		const rounded = await addAvatar({ initials: "LA", shape: "rounded" });
		// then
		const radiusOf = (avatar: AdsAvatar) => getComputedStyle(avatar).borderRadius;
		expect(radiusOf(circle)).not.toBe(radiusOf(rounded));
		expect(Number.parseFloat(radiusOf(rounded))).toBeGreaterThan(0);
	});

	it("ne prend pas le focus", async () => {
		// given
		await addAvatar({ initials: "LA", label: "Luc" });
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(document.body);
	});

	it.each(modes)("garde des initiales lisibles en %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const avatar = await addAvatar({ initials: "LA" });
		// then
		const initials = shown(avatar, ".initials");
		expect(initials && textContrast(initials)).toBeGreaterThanOrEqual(4.5);
	});
});
