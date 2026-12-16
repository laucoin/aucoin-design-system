import { afterEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import "../../testing/theme.js";
import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "./timeline.js";
import type { AdsTimeline, AdsTimelineRange, AdsTimelineVariant } from "./timeline.js";

const camp: AdsTimelineRange = { start: "2026-10-10", end: "2026-10-20", label: "Camp" };
const training: AdsTimelineRange = { start: "2026-10-15", end: "2026-10-25", label: "Formation" };
const november: AdsTimelineRange = { start: "2026-11-02", end: "2026-11-05", label: "Réunion" };

async function addTimeline(options: Partial<AdsTimeline> = {}): Promise<AdsTimeline> {
	const timeline = Object.assign(document.createElement("ads-timeline"), {
		start: "2026-10-01",
		end: "2026-10-31",
		...options,
	});
	document.body.append(timeline);
	await timeline.updateComplete;
	return timeline;
}

const drawn = (timeline: AdsTimeline) => [...(timeline.shadowRoot?.querySelectorAll<HTMLElement>(".period") ?? [])];
const boxOf = (element: Element | undefined | null) => (element ?? document.body).getBoundingClientRect();
const openTooltip = (timeline: AdsTimeline) => timeline.shadowRoot?.querySelector("ads-tooltip[open]")?.textContent;

describe("ads-timeline", () => {
	afterEach(async () => {
		document.body.replaceChildren();
		document.documentElement.lang = "";
		setMode(undefined);
		vi.restoreAllMocks();
		await page.viewport(414, 896);
	});

	it("donne à une période la bonne part de la frise", async () => {
		// when
		const timeline = await addTimeline({ ranges: [camp] });
		// then
		const track = boxOf(timeline.shadowRoot?.querySelector(".track"));
		const period = boxOf(drawn(timeline)[0]);
		expect((period.left - track.left) / track.width).toBeCloseTo(9 / 31, 2);
		expect(period.width / track.width).toBeCloseTo(11 / 31, 2);
	});

	it("met deux périodes qui se croisent sur deux rangées", async () => {
		// when
		const timeline = await addTimeline({ ranges: [camp, training] });
		// then
		const [first, second] = drawn(timeline);
		expect(boxOf(second).top).toBeGreaterThanOrEqual(boxOf(first).bottom);
	});

	it("coupe une période qui dépasse, et garde ses vraies dates", async () => {
		// when
		const timeline = await addTimeline({ ranges: [{ start: "2026-09-25", end: "2026-10-05", label: "Vacances" }] });
		// then
		expect(boxOf(drawn(timeline)[0]).left).toBe(boxOf(timeline).left);
		await expect.element(page.getByRole("img", { name: "Vacances, 25 sept. – 5 oct. 2026" })).toBeVisible();
	});

	it("laisse une période hors cadre dans la légende seulement", async () => {
		// when
		const timeline = await addTimeline({ ranges: [november], withLegend: true });
		// then
		expect(drawn(timeline)).toHaveLength(0);
		await expect.element(page.getByRole("listitem")).toHaveTextContent("Réunion, 2–5 nov. 2026");
	});

	it("montre le nom et les dates d'une période au focus", async () => {
		// given
		const timeline = await addTimeline({ ranges: [camp] });
		// when
		await userEvent.tab();
		// then
		const period = page.getByRole("img", { name: "Camp, 10–20 oct. 2026" });
		await expect.poll(() => period.element().matches(":focus")).toBe(true);
		await expect.poll(() => openTooltip(timeline)).toBe("Camp, 10–20 oct. 2026");
	});

	it.each([
		{
			name: "les périodes changent",
			change: { ranges: [camp, { ...training, start: "2026-10-01", end: "2026-10-05" }] },
		},
		{ name: "les rangées changent", change: { withDates: true } },
	])("garde à chaque période sa propre infobulle quand $name", async ({ change }) => {
		// given
		const timeline = await addTimeline({
			ranges: [camp, training, { ...camp, start: "2026-10-22", end: "2026-10-28" }],
		});
		// when
		Object.assign(timeline, change);
		await timeline.updateComplete;
		// then
		for (const period of drawn(timeline)) {
			period.focus();
			await expect.poll(() => openTooltip(timeline)).toBe(period.ariaLabel);
			expect(period.ariaDescription).toBeNull();
		}
	});

	it("dit la langue des dates quand celle de la page n'est pas traduite", async () => {
		// given
		document.documentElement.lang = "de";
		// when
		const timeline = await addTimeline({ ranges: [{ ...camp, label: "Lager" }], withLegend: true });
		// then
		const texts = [...(timeline.shadowRoot?.querySelectorAll<HTMLElement>(".legend span[lang]") ?? [])];
		expect(texts.map(({ lang, textContent }) => [lang, textContent])).toEqual([
			["de", "Lager"],
			["fr", "10–20 oct. 2026"],
		]);
	});

	it("montre le nom et les dates d'une période au survol", async () => {
		// given
		const timeline = await addTimeline({ ranges: [camp] });
		// when
		await userEvent.hover(page.getByRole("img"));
		// then
		await expect.poll(() => openTooltip(timeline)).toBe("Camp, 10–20 oct. 2026");
	});

	it("avec la légende, ne fait lire que la liste", async () => {
		// when
		const timeline = await addTimeline({ ranges: [camp, training], withLegend: true });
		// then
		const list = page.getByRole("list");
		await expect.element(list.getByRole("listitem").first()).toHaveTextContent("Camp, 10–20 oct. 2026");
		expect(list.getByRole("listitem").elements()).toHaveLength(2);
		for (const period of drawn(timeline)) {
			expect(period.getAttribute("aria-hidden")).toBe("true");
			expect(period.tabIndex).toBe(-1);
		}
	});

	it("écrit le nom des périodes, pour les distinguer sans la couleur", async () => {
		// when
		const timeline = await addTimeline({ ranges: [camp, { ...training, variant: "danger" }] });
		// then
		expect(drawn(timeline).map(({ textContent }) => textContent.trim())).toEqual(["Camp", "Formation"]);
	});

	it.each([
		{ name: "inversée", range: { start: "2026-10-20", end: "2026-10-10" } },
		{ name: "illisible", range: { start: "2026-02-31", end: "2026-10-10" } },
	])("ignore une période $name et avertit", async ({ range }) => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const timeline = await addTimeline({ ranges: [range, camp], withLegend: true });
		// then
		expect(drawn(timeline)).toHaveLength(1);
		expect(page.getByRole("listitem").elements()).toHaveLength(1);
		expect(warn).toHaveBeenCalledOnce();
	});

	it("avertit d'un cadre illisible et n'affiche rien", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
		// when
		const timeline = await addTimeline({ start: "octobre", ranges: [camp] });
		// then
		expect(timeline.shadowRoot?.textContent.trim()).toBe("");
		expect(warn).toHaveBeenCalledOnce();
	});

	it.each([{ ranges: [] }, { ranges: null as unknown as AdsTimelineRange[] }])(
		"sans période, $ranges, garde la frise et ses bornes",
		async ({ ranges }) => {
			// when
			const timeline = await addTimeline({ ranges, withLegend: true });
			// then
			expect(boxOf(timeline.shadowRoot?.querySelector(".track")).height).toBeGreaterThan(0);
			await expect.element(page.getByText("1 oct. 2026", { exact: true })).toBeVisible();
			await expect.element(page.getByText("31 oct. 2026")).toBeVisible();
		},
	);

	it("à 320 px, tient avec ses dates, sans qu'elles se recouvrent", async () => {
		// given
		await page.viewport(320, 896);
		// when
		const late: AdsTimelineRange = { start: "2026-10-31T09:00", end: "2026-10-31T18:30", label: "Rangement" };
		const timeline = await addTimeline({ ranges: [camp, training, late], withDates: true });
		// then
		const texts = [...(timeline.shadowRoot?.querySelectorAll(".dates > :last-child") ?? [])].map(boxOf);
		expect(texts).toHaveLength(3);
		for (const [index, text] of texts.entries()) {
			expect(text.right).toBeLessThanOrEqual(boxOf(timeline).right + 0.5);
			expect(text.top).toBeGreaterThanOrEqual(texts[index - 1]?.bottom ?? 0);
		}
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it.each([
		{ lang: "fr", name: "Frise chronologique", dates: "Camp, 10–20 oct. 2026" },
		{ lang: "en", name: "Timeline", dates: "Camp, Oct 10 – 20, 2026" },
	])("est nommée et datée dans la langue de la page : $lang", async ({ lang, name, dates }) => {
		// given
		document.documentElement.lang = lang;
		// when
		await addTimeline({ ranges: [camp] });
		// then
		await expect.element(page.getByRole("group", { name }).getByRole("img", { name: dates })).toBeVisible();
	});

	it.each(
		modes.flatMap((mode) =>
			(["neutral", "brand", "success", "warning", "danger"] as const).map((variant: AdsTimelineVariant) => ({
				mode,
				variant,
			})),
		),
	)("le nom d'une période $variant est lisible en $mode", async ({ mode, variant }) => {
		// given
		setMode(mode);
		// when
		const timeline = await addTimeline({ ranges: [{ ...camp, variant }] });
		// then
		const [period] = drawn(timeline);
		expect(period && textContrast(period)).toBeGreaterThanOrEqual(4.5);
	});
});
