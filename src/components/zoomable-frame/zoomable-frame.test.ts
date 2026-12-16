import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import "../../testing/theme.js";
import "./zoomable-frame.js";
import type { AdsZoomableFrame } from "./zoomable-frame.js";

const label = "Devis n° 12";
const quote = "<!doctype html><title>Devis</title><h1>Devis n° 12</h1><a href='#'>Détail</a>";
const reportingScript = `<script>
	let canRead = false;
	try { canRead = Boolean(parent.document.body); } catch { /* isolé */ }
	parent.postMessage({ canRead }, "*");
</script>`;

function createFrame(options: Partial<AdsZoomableFrame>): { frame: AdsZoomableFrame; events: string[] } {
	const frame = Object.assign(document.createElement("ads-zoomable-frame"), { label }, options);
	const events: string[] = [];
	for (const name of ["ads-load", "ads-error", "load", "error"]) {
		frame.addEventListener(name, () => events.push(name));
	}
	document.body.append(frame);
	return { frame, events };
}

async function addFrame(options: Partial<AdsZoomableFrame> = {}): Promise<AdsZoomableFrame> {
	const { frame, events } = createFrame({ srcdoc: quote, ...options });
	await expect.poll(() => events).toEqual(["ads-load"]);
	return frame;
}

const iframeOf = (frame: AdsZoomableFrame) => frame.shadowRoot?.querySelector("iframe");
const button = (name: string) => page.getByRole("button", { name, exact: true });
const statuses = (frame: AdsZoomableFrame) =>
	Array.from(frame.shadowRoot?.querySelectorAll("[role=status]") ?? [], (status) =>
		status.textContent.replace(/\s+/g, " ").trim(),
	);

describe("ads-zoomable-frame", () => {
	let messages: unknown[];
	const collectMessage = ({ data }: MessageEvent) => {
		if (typeof data === "object" && data !== null && "canRead" in data) messages.push(data);
	};

	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
		messages = [];
		addEventListener("message", collectMessage);
	});
	afterEach(() => {
		removeEventListener("message", collectMessage);
		document.body.replaceChildren();
		setMode(undefined);
	});

	it("agrandit au clavier et annonce le niveau", async () => {
		// given
		const frame = await addFrame();
		button("Agrandir").element().focus();
		// when
		await userEvent.keyboard("{Enter}");
		// then
		expect(frame.zoom).toBe(1.25);
		await expect.poll(() => statuses(frame)).toContain("125 %");
	});

	it.each([
		{ zoom: 2, disabled: "Agrandir", enabled: "Réduire" },
		{ zoom: 0.25, disabled: "Réduire", enabled: "Agrandir" },
	])("désactive « $disabled » à la borne, sans lui retirer le focus", async ({ zoom, disabled, enabled }) => {
		// given
		const frame = await addFrame({ zoom });
		button(disabled).element().focus();
		// when
		await userEvent.keyboard("{Enter}");
		// then
		expect(frame.zoom).toBe(zoom);
		await expect.element(button(disabled)).toHaveAttribute("aria-disabled", "true");
		await expect.element(button(enabled)).not.toHaveAttribute("aria-disabled");
		expect(frame.shadowRoot?.activeElement).toBe(button(disabled).element());
	});

	it("n'exécute pas les scripts de la page embarquée, même quand l'application retire sandbox", async () => {
		// given
		const frame = await addFrame({ srcdoc: reportingScript });
		// when
		frame.removeAttribute("sandbox");
		await frame.updateComplete;
		await expect.poll(() => statuses(frame)).not.toContain("Chargement");
		// then
		expect(messages).toEqual([]);
		expect(iframeOf(frame)?.getAttribute("sandbox")).toBe("");
		expect(iframeOf(frame)?.contentDocument).toBeNull();
		expect(iframeOf(frame)?.referrerPolicy).toBe("no-referrer");
	});

	it("n'ouvre que le droit donné, dès qu'il change", async () => {
		// given
		const frame = await addFrame({ srcdoc: reportingScript });
		// when
		frame.sandbox = "allow-scripts";
		// then
		await expect.poll(() => messages).toEqual([{ canRead: false }]);
	});

	it.each([
		"javascript:parent.postMessage({canRead:true},'*')",
		" JavaScript:alert(1)",
		"java\nscript:alert(1)",
		"file:///etc/hosts",
		"http://[",
	])("refuse l'adresse %j", async (src) => {
		// when
		const { frame, events } = createFrame({ src, sandbox: "allow-scripts allow-same-origin" });
		// then
		await expect.poll(() => events).toEqual(["ads-error"]);
		expect(iframeOf(frame)).toBeNull();
		await expect.element(page.getByText("Impossible de charger l'aperçu")).toBeVisible();
		expect(messages).toEqual([]);
	});

	it.each([
		{
			how: "attribut retiré",
			revoke: (frame: AdsZoomableFrame) => {
				frame.removeAttribute("sandbox");
			},
		},
		{
			how: "propriété à null",
			revoke: (frame: AdsZoomableFrame) => {
				Object.assign(frame, { sandbox: null });
			},
		},
		{
			how: "propriété à undefined",
			revoke: (frame: AdsZoomableFrame) => {
				Object.assign(frame, { sandbox: undefined });
			},
		},
	])("reprend les droits ouverts à la création : $how", async ({ revoke }) => {
		// given
		const frame = await addFrame({
			srcdoc: reportingScript,
			sandbox: "allow-scripts allow-same-origin",
			allow: "camera",
		});
		await expect.poll(() => messages).toEqual([{ canRead: true }]);
		const openedFrame = iframeOf(frame);
		// when
		revoke(frame);
		frame.allow = undefined;
		await expect.poll(() => iframeOf(frame)).not.toBe(openedFrame);
		await expect.poll(() => statuses(frame)).not.toContain("Chargement");
		// then
		expect(iframeOf(frame)?.getAttribute("sandbox")).toBe("");
		expect(iframeOf(frame)?.hasAttribute("allow")).toBe(false);
		expect(messages).toHaveLength(1);
	});

	it("montre src quand srcdoc est retiré", async () => {
		// given
		const frame = await addFrame();
		// when
		Object.assign(frame, { srcdoc: undefined, src: "data:text/html,Facture" });
		// then
		await expect.poll(() => iframeOf(frame)?.getAttribute("src")).toBe("data:text/html,Facture");
		expect(iframeOf(frame)?.hasAttribute("srcdoc")).toBe(false);
	});

	it.each(["", undefined, null])("cache l'adresse de l'application avec referrerpolicy=%s", async (referrerpolicy) => {
		// when
		const frame = await addFrame(Object.assign({}, { referrerpolicy }) as Partial<AdsZoomableFrame>);
		// then
		expect(iframeOf(frame)?.referrerPolicy).toBe("no-referrer");
	});

	it.each([0, -1, Number.NaN, Infinity])("ignore le niveau %d", async (zoom) => {
		// given
		const frame = await addFrame();
		// when
		frame.zoom = zoom;
		await frame.updateComplete;
		// then
		expect(frame.zoom).toBe(1);
	});

	it.each(["", "abc", "0% Infinity"])("garde des bornes avec zoom-levels=%j", async (zoomLevels) => {
		// when
		await addFrame({ zoomLevels, zoom: 2 });
		// then
		await expect.element(button("Agrandir")).toHaveAttribute("aria-disabled", "true");
	});

	it("montre que le focus est dans la page embarquée", async () => {
		// given
		const frame = await addFrame({ srcdoc: "<p style='block-size: 3000px'>Devis</p>" });
		// when
		await userEvent.tab();
		// then
		await expect.poll(() => frame.matches(":state(page-focused)")).toBe(true);
		expect(getComputedStyle(frame).outlineStyle).toBe("solid");
		// when
		button("Agrandir").element().focus();
		// then
		await expect.poll(() => frame.matches(":state(page-focused)")).toBe(false);
	});

	it("suit le focus d'une page embarquée à l'autre", async () => {
		// given
		const tall = "<p style='block-size: 3000px'>Devis</p>";
		const first = await addFrame({ srcdoc: tall, withoutControls: true });
		const second = await addFrame({ srcdoc: tall, withoutControls: true });
		document.body.append(first, second);
		await userEvent.tab();
		await expect.poll(() => first.matches(":state(page-focused)")).toBe(true);
		// when
		iframeOf(second)?.focus();
		// then
		await expect.poll(() => second.matches(":state(page-focused)")).toBe(true);
		expect(first.matches(":state(page-focused)")).toBe(false);
		// when
		second.remove();
		// then
		expect(second.matches(":state(page-focused)")).toBe(false);
	});

	it("charge une adresse relative, même après une adresse refusée", async () => {
		// given
		const { frame, events } = createFrame({ src: "javascript:void 0" });
		await expect.poll(() => events).toEqual(["ads-error"]);
		// when
		frame.src = "favicon.ico";
		// then
		await expect.poll(() => events).toEqual(["ads-error", "ads-load"]);
		await expect.element(page.getByText("Impossible de charger l'aperçu")).not.toBeInTheDocument();
	});

	it("ne montre ni cadre ni erreur sans page donnée", async () => {
		// when
		const { frame, events } = createFrame({});
		await frame.updateComplete;
		// then
		expect(iframeOf(frame)).toBeNull();
		expect(events).toEqual([]);
	});

	it("montre et annonce le chargement jusqu'à ads-load", async () => {
		// when
		const { frame, events } = createFrame({ srcdoc: quote });
		await frame.updateComplete;
		// then
		expect(events).toEqual([]);
		expect(statuses(frame)).toContain("Chargement");
		expect(frame.shadowRoot?.querySelector("wa-spinner")).not.toBeNull();
		await expect.poll(() => events).toEqual(["ads-load"]);
		await expect.poll(() => frame.shadowRoot?.querySelector("wa-spinner")).toBeNull();
	});

	it("porte le nom donné", async () => {
		// when
		await addFrame();
		// then
		await expect.element(page.getByTitle(label)).toBeVisible();
	});

	it("se présente comme une image sans interaction, hors du parcours du clavier", async () => {
		// given
		const frame = await addFrame({ withoutInteraction: true });
		// when
		await userEvent.tab();
		// then
		await expect.element(page.getByRole("img", { name: label })).toBeVisible();
		expect(frame.shadowRoot?.activeElement).toBe(button("Réduire").element());
	});

	it.each([1, 2])("ne fait pas défiler la page à 320 px, au niveau %i", async (zoom) => {
		// given
		await page.viewport(320, 600);
		// when
		const frame = await addFrame({ zoom });
		// then
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
		expect(frame.offsetWidth).toBeLessThanOrEqual(320);
	});

	it("retire la barre de zoom", async () => {
		// when
		await addFrame({ withoutControls: true });
		// then
		expect(page.getByRole("button").elements()).toHaveLength(0);
	});

	it.each([
		{ lang: "fr", group: "Zoom de l'aperçu", enlarge: "Agrandir", failed: "Impossible de charger l'aperçu" },
		{ lang: "en", group: "Preview zoom", enlarge: "Zoom in", failed: "The preview could not be loaded" },
	])("parle $lang avec la page", async ({ lang, group, enlarge, failed }) => {
		// given
		document.documentElement.lang = lang;
		// when
		createFrame({ src: "javascript:void 0" });
		// then
		await expect.element(page.getByRole("group", { name: group })).toBeVisible();
		await expect.element(button(enlarge)).toBeVisible();
		await expect.element(page.getByText(failed)).toBeVisible();
	});

	it.each(modes)("reste lisible en %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const { frame } = createFrame({ src: "javascript:void 0" });
		await frame.updateComplete;
		// then
		expect(textContrast(button("Agrandir").element())).toBeGreaterThanOrEqual(4.5);
		expect(textContrast(page.getByText("Impossible de charger l'aperçu").element())).toBeGreaterThanOrEqual(4.5);
	});
});
