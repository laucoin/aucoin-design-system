import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import "../carousel-item/carousel-item.js";
import "./carousel.js";
import type { AdsCarousel } from "./carousel.js";

const shortInterval = 150;

async function addCarousel(options: Partial<AdsCarousel> = {}, count = 3): Promise<AdsCarousel> {
	const carousel = Object.assign(document.createElement("ads-carousel"), options);
	carousel.style.cssText = "inline-size: 300px";
	for (let index = 1; index <= count; index++) {
		const item = document.createElement("ads-carousel-item");
		item.innerHTML = `<a href="#vue">Photo ${String(index)}</a>`;
		carousel.append(item);
	}
	document.body.append(carousel);
	await carousel.updateComplete;
	await expect.poll(() => shownSlides(carousel).length).toBeGreaterThan(0);
	return carousel;
}

function shownSlides(carousel: AdsCarousel): string[] {
	const slides = Array.from(carousel.querySelectorAll<HTMLElement>("ads-carousel-item:not([data-clone])"));
	return slides.filter((slide) => slide.matches(".--in-view")).map((slide) => slide.textContent.trim());
}

/** Vue réellement placée dans la zone, d'après sa position à l'écran. */
function visibleSlide(carousel: AdsCarousel): string | undefined {
	const area = carousel.shadowRoot?.querySelector(".slides")?.getBoundingClientRect();
	const slides = Array.from(carousel.querySelectorAll("ads-carousel-item:not([inert])"));
	return slides
		.find((slide) => Math.abs(slide.getBoundingClientRect().left - (area?.left ?? 0)) < 10)
		?.textContent.trim();
}

function listenTo(carousel: AdsCarousel): number[] {
	const indexes: number[] = [];
	carousel.addEventListener("ads-slide-change", (event) => {
		indexes.push((event as CustomEvent<{ index: number }>).detail.index);
	});
	return indexes;
}

const status = (carousel: AdsCarousel) => carousel.shadowRoot?.querySelector("[role=status]")?.textContent;
const button = (name: string) => page.getByRole("button", { name, exact: true });
const wait = (duration: number) => new Promise((resolve) => setTimeout(resolve, duration));

describe("ads-carousel", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
		await userEvent.unhover(document.body);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		setMode(undefined);
		await emulateMedia({});
	});

	it("avance au clavier, le signale et l'annonce", async () => {
		// given
		const carousel = await addCarousel({ navigation: true, label: "Photos" });
		const indexes = listenTo(carousel);
		button("Vue suivante").element().focus();
		// when
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => status(carousel)).toBe("2 sur 3");
		await expect.poll(() => shownSlides(carousel)).toEqual(["Photo 2"]);
		expect(indexes).toEqual([1]);
		await expect.element(page.getByRole("region", { name: "Photos" })).toBeVisible();
		await expect.element(page.getByRole("group", { name: "2 sur 3" })).toBeVisible();
	});

	it("désactive « Vue précédente » au début et « Vue suivante » à la fin, sans perdre le focus", async () => {
		// given
		const carousel = await addCarousel({ navigation: true }, 2);
		await expect.element(button("Vue précédente")).toHaveAttribute("aria-disabled", "true");
		// when
		await userEvent.click(button("Vue suivante"));
		// then
		await expect.element(button("Vue suivante")).toHaveAttribute("aria-disabled", "true");
		await expect.element(button("Vue précédente")).not.toHaveAttribute("aria-disabled");
		expect(carousel.shadowRoot?.activeElement).toBe(button("Vue suivante").element());
	});

	it("revient au début après la dernière vue avec loop", async () => {
		// given
		const carousel = await addCarousel({ navigation: true, loop: true }, 2);
		// when
		await userEvent.click(button("Vue précédente"));
		// then
		await expect.poll(() => shownSlides(carousel)).toEqual(["Photo 2"]);
		await expect.element(button("Vue suivante")).not.toHaveAttribute("aria-disabled");
	});

	it("va à la vue du point activé, marqué par sa forme", async () => {
		// given
		const carousel = await addCarousel({ pagination: true });
		const widthOf = (dot: Element) => Number.parseFloat(getComputedStyle(dot, "::before").inlineSize);
		// when
		await userEvent.click(button("Aller à la vue 3 sur 3"));
		// then
		await expect.poll(() => shownSlides(carousel)).toEqual(["Photo 3"]);
		const current = button("Aller à la vue 3 sur 3");
		await expect.element(current).toHaveAttribute("aria-current", "true");
		expect(widthOf(current.element())).toBeGreaterThan(widthOf(button("Aller à la vue 1 sur 3").element()));
		const { width, height } = button("Aller à la vue 1 sur 3").element().getBoundingClientRect();
		expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
	});

	it("suit un glissement du doigt", async () => {
		// given
		const carousel = await addCarousel({ navigation: true });
		const indexes = listenTo(carousel);
		const slides = carousel.shadowRoot?.querySelector(".slides");
		// when
		slides?.scrollBy({ left: 300, behavior: "smooth" });
		// then
		await expect.poll(() => shownSlides(carousel)).toEqual(["Photo 2"]);
		await expect.poll(() => indexes).toEqual([1]);
	});

	it("défile aux flèches du clavier, sans prendre celles d'un champ placé dans une vue", async () => {
		// given
		const carousel = await addCarousel({ navigation: true });
		const input = document.createElement("input");
		input.value = "Devis";
		carousel.querySelector("ads-carousel-item")?.append(input);
		input.focus();
		// when
		await userEvent.keyboard("{Home}{ArrowRight}");
		// then
		expect(input.selectionStart).toBe(1);
		expect(shownSlides(carousel)).toHaveLength(1);
		// when
		carousel.shadowRoot?.querySelector<HTMLElement>(".slides")?.focus();
		await userEvent.keyboard("{ArrowRight}");
		// then
		await expect.poll(() => shownSlides(carousel)).toEqual(["Photo 2"]);
	});

	it("ne donne pas le focus au lien d'une vue cachée", async () => {
		// given
		const carousel = await addCarousel();
		const links = carousel.querySelectorAll("a");
		links[0]?.focus();
		// when
		await userEvent.tab();
		// then
		expect(Array.from(links)).not.toContain(document.activeElement);
	});

	it("avance seul, s'arrête avec « Pause » puis repart, sans annoncer chaque vue", async () => {
		// given
		const carousel = await addCarousel({ autoplay: true, autoplayInterval: shortInterval });
		const indexes = listenTo(carousel);
		await expect.poll(() => indexes.length).toBeGreaterThan(3);
		expect(new Set(indexes)).toEqual(new Set([0, 1, 2]));
		expect(status(carousel)).toBe("");
		// when
		await userEvent.click(button("Pause"));
		await userEvent.unhover(button("Lecture"));
		const count = indexes.length;
		await wait(shortInterval * 3);
		// then
		expect(indexes).toHaveLength(count);
		// when
		await userEvent.click(button("Lecture"));
		// then
		await expect.element(button("Pause")).toBeVisible();
		await expect.poll(() => indexes.length).toBeGreaterThan(count + 1);
	});

	it("s'arrête le temps du survol", async () => {
		// given
		const carousel = await addCarousel({ autoplay: true, autoplayInterval: shortInterval });
		const indexes = listenTo(carousel);
		// when
		await userEvent.hover(carousel);
		const count = indexes.length;
		await wait(shortInterval * 3);
		// then
		expect(indexes).toHaveLength(count);
		// when
		await userEvent.unhover(carousel);
		// then
		await expect.poll(() => indexes.length).toBeGreaterThan(count);
	});

	it.each(["Vue suivante", "Aller à la vue 2 sur 3"])(
		"s'arrête quand « %s » prend le focus, jusqu'à « Lecture »",
		async (name) => {
			// given
			const carousel = await addCarousel({
				autoplay: true,
				autoplayInterval: shortInterval,
				navigation: true,
				pagination: true,
				loop: true,
			});
			const indexes = listenTo(carousel);
			button("Pause").element().focus();
			await expect.poll(() => indexes.length).toBeGreaterThan(1);
			// when
			button(name).element().focus();
			await carousel.updateComplete;
			const count = indexes.length;
			button(name).element().blur();
			await wait(shortInterval * 3);
			// then
			expect(indexes).toHaveLength(count);
			await expect.element(button("Lecture")).toBeVisible();
		},
	);

	it("garde un rythme lisible quand autoplay-interval est retiré", async () => {
		// given
		const carousel = await addCarousel({ autoplay: true, autoplayInterval: 60_000 });
		const indexes = listenTo(carousel);
		// when
		carousel.removeAttribute("autoplay-interval");
		await wait(shortInterval * 3);
		// then
		expect(indexes).toEqual([]);
	});

	it.each([true, false])("remontre la même vue après un passage caché, avec loop=%s", async (loop) => {
		// given
		const carousel = await addCarousel({ pagination: true, loop });
		await userEvent.click(button("Aller à la vue 3 sur 3"));
		await expect.poll(() => shownSlides(carousel)).toEqual(["Photo 3"]);
		// when
		carousel.hidden = true;
		await wait(shortInterval);
		carousel.hidden = false;
		// then
		await expect.poll(() => visibleSlide(carousel)).toBe("Photo 3");
		expect(shownSlides(carousel)).toEqual(["Photo 3"]);
	});

	it.each([true, false])("remontre la même vue après un déplacement dans la page, avec loop=%s", async (loop) => {
		// given
		const carousel = await addCarousel({ pagination: true, loop });
		await userEvent.click(button("Aller à la vue 3 sur 3"));
		await expect.poll(() => shownSlides(carousel)).toEqual(["Photo 3"]);
		const indexes = listenTo(carousel);
		const section = document.createElement("section");
		document.body.append(section);
		// when
		section.append(carousel);
		// then
		await expect.poll(() => visibleSlide(carousel)).toBe("Photo 3");
		await wait(shortInterval);
		expect(indexes).toEqual([]);
		// when
		carousel.append(document.createElement("ads-carousel-item"));
		// then
		await expect
			.poll(() =>
				carousel
					.querySelector("ads-carousel-item:not([data-clone]):nth-last-child(1 of :not([data-clone]))")
					?.hasAttribute("inert"),
			)
			.toBe(true);
	});

	it.each([{ loop: true }, { loop: false }])(
		"montre tout sans commande quand tout tient sur une page, avec $loop",
		async ({ loop }) => {
			// when
			const carousel = await addCarousel({ slidesPerPage: 4, navigation: true, pagination: true, loop }, 2);
			const indexes = listenTo(carousel);
			await wait(shortInterval);
			// then
			expect(carousel.children).toHaveLength(2);
			expect(shownSlides(carousel)).toEqual(["Photo 1", "Photo 2"]);
			expect(carousel.querySelector("[inert]")).toBeNull();
			expect(page.getByRole("button").elements()).toHaveLength(0);
			expect(indexes).toEqual([]);
		},
	);

	it("revient à une vue par page quand slides-per-page est retiré", async () => {
		// given
		const carousel = await addCarousel({ slidesPerPage: 2, pagination: true });
		// when
		carousel.removeAttribute("slides-per-page");
		// then
		await expect.poll(() => page.getByRole("button").elements().length).toBe(3);
	});

	it("laisse une attente entière à la vue choisie par l'utilisateur", async () => {
		// given
		const interval = shortInterval * 4;
		const carousel = await addCarousel({ autoplay: true, autoplayInterval: interval });
		const indexes = listenTo(carousel);
		await wait(interval * 0.7);
		// when
		carousel.shadowRoot?.querySelector(".slides")?.scrollBy({ left: carousel.clientWidth, behavior: "instant" });
		await expect.poll(() => indexes).toEqual([1]);
		await wait(interval * 0.6);
		// then
		expect(indexes).toEqual([1]);
	});

	it.each([Infinity, 2 ** 31])("ne clignote pas avec autoplay-interval=%d", async (autoplayInterval) => {
		// given
		const carousel = await addCarousel({ autoplay: true, autoplayInterval });
		const indexes = listenTo(carousel);
		// when
		await wait(shortInterval * 3);
		// then
		expect(indexes).toEqual([]);
	});

	it("nomme la copie d'une vue comme l'original", async () => {
		// when
		const carousel = await addCarousel({ loop: true });
		// then
		const names = Array.from(carousel.children, (slide) => slide.getAttribute("aria-label"));
		await expect.poll(() => names).toEqual(["3 sur 3", "1 sur 3", "2 sur 3", "3 sur 3", "1 sur 3"]);
	});

	it("ne démarre pas seul quand l'utilisateur réduit les animations", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		// when
		const carousel = await addCarousel({ autoplay: true, autoplayInterval: shortInterval, navigation: true });
		const indexes = listenTo(carousel);
		await wait(shortInterval * 3);
		// then
		expect(indexes).toEqual([]);
		await expect.element(button("Lecture")).toBeVisible();
		// when
		await userEvent.click(button("Vue suivante"));
		await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
		// then
		const slides = carousel.shadowRoot?.querySelector(".slides");
		expect(slides?.scrollLeft).toBeGreaterThan(200);
	});

	it("n'a ni flèche, ni point, ni pause avec une seule vue, puis les montre quand une autre arrive", async () => {
		// given
		const carousel = await addCarousel({ navigation: true, pagination: true, autoplay: true }, 1);
		expect(page.getByRole("button").elements()).toHaveLength(0);
		// when
		carousel.append(document.createElement("ads-carousel-item"));
		// then
		await expect.element(button("Vue suivante")).toBeVisible();
		await expect.element(button("Pause")).toBeVisible();
	});

	it("montre plusieurs vues côte à côte", async () => {
		// when
		const carousel = await addCarousel({ slidesPerPage: 2, pagination: true }, 4);
		// then
		await expect.poll(() => shownSlides(carousel)).toEqual(["Photo 1", "Photo 2"]);
		expect(page.getByRole("button").elements()).toHaveLength(3);
	});

	it("ne coupe pas un texte plus haut que les proportions demandées", async () => {
		// given
		const carousel = await addCarousel();
		const item = carousel.querySelector("ads-carousel-item");
		// when
		if (item) item.innerHTML = "<p>Ligne</p>".repeat(15);
		// then
		const slides = carousel.shadowRoot?.querySelector(".slides");
		expect(slides?.scrollHeight).toBeLessThanOrEqual(slides?.clientHeight ?? 0);
	});

	it("garde ses proportions avec une image plus haute", async () => {
		// given
		const carousel = await addCarousel({}, 1);
		carousel.style.setProperty("--ads-carousel-aspect-ratio", "2 / 1");
		const picture = "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='900'/>";
		const item = carousel.querySelector("ads-carousel-item");
		// when
		if (item) item.innerHTML = `<img alt="Cuisine" src="data:image/svg+xml,${encodeURIComponent(picture)}">`;
		await item?.querySelector("img")?.decode();
		// then
		expect((item?.offsetWidth ?? 0) / (item?.offsetHeight ?? 1)).toBeCloseTo(2, 1);
	});

	it.each([
		{ lang: "fr", region: "Carrousel", next: "Vue suivante", dot: "Aller à la vue 1 sur 3", slide: "1 sur 3" },
		{ lang: "en", region: "Carousel", next: "Next slide", dot: "Go to slide 1 of 3", slide: "1 of 3" },
	])("parle $lang avec la page", async ({ lang, region, next, dot, slide }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await addCarousel({ navigation: true, pagination: true });
		// then
		await expect.element(page.getByRole("region", { name: region })).toBeVisible();
		await expect.element(button(next)).toBeVisible();
		await expect.element(button(dot)).toBeVisible();
		await expect.element(page.getByRole("group", { name: slide })).toBeVisible();
	});

	it.each(modes)("garde ses commandes visibles en %s", async (mode) => {
		// given
		setMode(mode);
		// when
		await addCarousel({ navigation: true });
		// then
		expect(textContrast(button("Vue suivante").element())).toBeGreaterThanOrEqual(4.5);
	});
});
