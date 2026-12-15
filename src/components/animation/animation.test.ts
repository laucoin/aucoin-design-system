import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "./animation.js";
import type { AdsAnimation } from "./animation.js";

const shortDuration = 50;
const longDuration = 60_000;

async function addAnimation(
	options: Partial<AdsAnimation> = {},
): Promise<{ animation: AdsAnimation; events: string[]; button: Element }> {
	const animation = Object.assign(document.createElement("ads-animation"), { name: "fadeIn" }, options);
	animation.innerHTML = "<button>Enregistrer</button>";
	const events: string[] = [];
	for (const name of ["ads-start", "ads-finish", "ads-cancel"]) {
		animation.addEventListener(name, () => events.push(name));
	}
	document.body.append(animation);
	await animation.updateComplete;
	const [button] = animation.children;
	if (!button) throw new Error("Bouton absent");
	return { animation, events, button };
}

describe("ads-animation", () => {
	afterEach(async () => {
		document.body.replaceChildren();
		await emulateMedia({});
		vi.restoreAllMocks();
	});

	it("s'anime une fois, puis le signale, et se rejoue", async () => {
		// given
		const { animation, events, button } = await addAnimation({ duration: shortDuration });
		expect(button.getAnimations()).toHaveLength(0);
		// when
		animation.play = true;
		// then
		await expect.poll(() => events).toEqual(["ads-start", "ads-finish"]);
		expect(animation.play).toBe(false);
		// when
		animation.play = true;
		// then
		await expect.poll(() => events).toEqual(["ads-start", "ads-finish", "ads-start", "ads-finish"]);
	});

	it.each(["ads-finish", "ads-cancel"])("se rejoue quand l'application le demande dans %s", async (name) => {
		// given
		const { animation, events } = await addAnimation({
			duration: name === "ads-finish" ? shortDuration : longDuration,
		});
		animation.addEventListener(
			name,
			() => {
				animation.play = true;
			},
			{ once: true },
		);
		animation.play = true;
		await expect.poll(() => events).toContain("ads-start");
		// when
		if (name === "ads-cancel") animation.play = false;
		// then
		await expect.poll(() => events.slice(0, 3)).toEqual(["ads-start", name, "ads-start"]);
	});

	it.each([{ easing: "nimporte" }, { duration: -1 }, { iterations: -1 }, { delay: Number.NaN }])(
		"avertit sans rester bloqué avec %o",
		async (options) => {
			// given
			const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
			// when
			const { animation, events } = await addAnimation({ ...options, play: true });
			// then
			await expect.poll(() => warn.mock.calls.length).toBe(1);
			expect(animation.play).toBe(false);
			expect(events).toEqual([]);
		},
	);

	it("s'arrête et le signale quand l'élément animé est retiré", async () => {
		// given
		const { animation, events, button } = await addAnimation({ duration: longDuration, play: true });
		await expect.poll(() => events).toEqual(["ads-start"]);
		// when
		button.remove();
		// then
		await expect.poll(() => events).toEqual(["ads-start", "ads-cancel"]);
		expect(animation.play).toBe(false);
	});

	it("se termine quand l'utilisateur réduit les animations en cours de route", async () => {
		// given
		const { events } = await addAnimation({ duration: longDuration, iterations: Infinity, play: true });
		await expect.poll(() => events).toEqual(["ads-start"]);
		// when
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		// then
		await expect.poll(() => events.at(-1)).toBe("ads-finish");
	});

	it("se joue dès l'affichage, une seule fois", async () => {
		// when
		const { events } = await addAnimation({ duration: shortDuration, play: true });
		// then
		await expect.poll(() => events).toEqual(["ads-start", "ads-finish"]);
	});

	it("s'arrête quand play passe à faux", async () => {
		// given
		const { animation, events, button } = await addAnimation({ duration: longDuration, play: true });
		await expect.poll(() => button.getAnimations()).toHaveLength(1);
		// when
		animation.play = false;
		// then
		await expect.poll(() => events).toEqual(["ads-start", "ads-cancel"]);
		expect(button.getAnimations()).toHaveLength(0);
	});

	it("prend la durée et le rythme des jetons", async () => {
		// given
		const { animation, button } = await addAnimation();
		// when
		animation.play = true;
		// then
		await expect.poll(() => button.getAnimations()).toHaveLength(1);
		const timing = button.getAnimations()[0]?.effect?.getTiming();
		expect(timing?.duration).toBe(450);
		expect(timing?.easing).toBe("cubic-bezier(0.4, 0, 0.2, 1)");
		expect(timing?.iterations).toBe(1);
	});

	it("ne bouge pas et se termine aussitôt quand l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		const { animation, events, button } = await addAnimation({ duration: longDuration, iterations: Infinity });
		// when
		animation.play = true;
		// then
		await expect.poll(() => events).toEqual(["ads-start", "ads-finish"]);
		expect(button.getAnimations()).toHaveLength(0);
		expect(getComputedStyle(button).opacity).toBe("1");
	});

	it.each(["inconnue", "easings", "toString"])(
		"laisse l'élément visible et avertit pour l'animation « %s »",
		async (name) => {
			// given
			const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
			const { animation, events, button } = await addAnimation({ name });
			// when
			animation.play = true;
			// then
			await expect.poll(() => warn.mock.calls.length).toBe(1);
			expect(button.checkVisibility({ opacityProperty: true })).toBe(true);
			expect(events).toEqual([]);
			expect(animation.play).toBe(false);
		},
	);

	it("laisse l'élément au clavier et au lecteur d'écran pendant l'animation", async () => {
		// given
		await addAnimation({ duration: longDuration, play: true });
		// when
		await userEvent.tab();
		// then
		expect(page.getByRole("button", { name: "Enregistrer" }).element().matches(":focus")).toBe(true);
	});

	it("ne signale rien quand l'élément animé quitte la page", async () => {
		// given
		const { animation, events } = await addAnimation({ duration: longDuration, play: true });
		await expect.poll(() => events).toEqual(["ads-start"]);
		// when
		animation.remove();
		await new Promise((resolve) => setTimeout(resolve, shortDuration));
		// then
		expect(events).toEqual(["ads-start"]);
	});
});
