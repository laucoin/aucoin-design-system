import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import { modes, setMode, textContrast } from "../../testing/contrast.js";
import { emulateMedia } from "../../testing/media.js";
import "../../testing/theme.js";
import type { AdsStep } from "../step/step.js";
import "./stepper.js";
import type { AdsStepper } from "./stepper.js";

const fourSteps = `
	<ads-step name="client" completed>Client</ads-step>
	<ads-step name="travaux">Travaux</ads-step>
	<ads-step name="photos">Photos</ads-step>
	<ads-step name="envoi">Envoi</ads-step>`;

async function addStepper(options: Partial<AdsStepper> = {}, content = fourSteps): Promise<AdsStepper> {
	const stepper = Object.assign(document.createElement("ads-stepper"), { active: "travaux", ...options });
	stepper.innerHTML = content;
	document.body.append(stepper);
	await stepper.updateComplete;
	await Promise.all(Array.from(stepper.querySelectorAll("ads-step"), (step) => step.updateComplete));
	return stepper;
}

const step = (stepper: AdsStepper, name: string): AdsStep => {
	const found = stepper.querySelector<AdsStep>(`ads-step[name="${name}"]`);
	if (!found) throw new Error(`Étape ${name} absente`);
	return found;
};
const markerOf = (element: AdsStep) => element.shadowRoot?.querySelector(".marker");
const announced = (stepper: AdsStepper) => stepper.shadowRoot?.querySelector("[role=status]")?.textContent;
const readTexts = (stepper: AdsStepper) =>
	Array.from(stepper.querySelectorAll("ads-step"), (element) => {
		const status = element.shadowRoot?.querySelector(".status")?.textContent ?? "";
		return `${element.textContent}${status}`;
	});

describe("ads-stepper", () => {
	beforeEach(async () => {
		document.documentElement.removeAttribute("lang");
		await page.viewport(800, 600);
	});
	afterEach(async () => {
		document.body.replaceChildren();
		setMode(undefined);
		await emulateMedia({});
	});

	it.each([
		{
			lang: "fr",
			name: "Étapes",
			texts: ["Client, Étape 1 sur 4, faite", "Travaux, Étape 2 sur 4, en cours", "Photos, Étape 3 sur 4, à venir"],
		},
		{
			lang: "en",
			name: "Steps",
			texts: ["Client, Step 1 of 4, done", "Travaux, Step 2 of 4, in progress", "Photos, Step 3 of 4, upcoming"],
		},
	])("dit en $lang où en est l'utilisateur et l'état de chaque étape", async ({ lang, name, texts }) => {
		// given
		document.documentElement.lang = lang;
		// when
		const stepper = await addStepper();
		// then
		await expect.element(page.getByRole("group", { name })).toBeVisible();
		expect(readTexts(stepper).slice(0, 3)).toEqual(texts);
		expect(step(stepper, "travaux").ariaCurrent).toBe("step");
		expect(page.getByRole("listitem").elements()).toHaveLength(4);
	});

	it("montre chaque état autrement que par la couleur", async () => {
		// when
		const stepper = await addStepper(
			{ active: "b", linear: true },
			`<ads-step name="a" completed>A</ads-step><ads-step name="b">B</ads-step>
			<ads-step name="c">C</ads-step><ads-step name="d" variant="danger">D</ads-step>
			<ads-step name="e" loading>E</ads-step><ads-step name="f" disabled>F</ads-step>`,
		);
		// then
		const shown = Array.from(stepper.querySelectorAll("ads-step"), (element) => {
			const marker = markerOf(element);
			return marker?.querySelector("wa-spinner, wa-icon")?.getAttribute("name") ?? marker?.textContent.trim();
		});
		expect(shown).toEqual(["check", "2", "lock", "exclamation", "", "ban"]);
		expect(markerOf(step(stepper, "e"))?.querySelector("wa-spinner")).not.toBeNull();
	});

	it("revient à une étape faite au clavier, et le dit à l'application", async () => {
		// given
		const stepper = await addStepper({ clickable: true });
		const change = vi.fn();
		stepper.addEventListener("ads-step-change", change);
		// when
		await userEvent.tab();
		await userEvent.keyboard("{Enter}");
		// then
		await expect.poll(() => stepper.active).toBe("client");
		expect((change.mock.lastCall?.[0] as CustomEvent).detail).toEqual({ name: "client" });
		expect(change).toHaveBeenCalledOnce();
		await expect.element(page.getByRole("navigation", { name: "Étapes" })).toBeVisible();
		await expect.element(page.getByRole("button", { name: /^Client/ })).toHaveAttribute("aria-current", "step");
	});

	it("annonce la nouvelle étape", async () => {
		// given
		const stepper = await addStepper();
		expect(announced(stepper)).toBe("");
		// when
		step(stepper, "travaux").completed = true;
		stepper.active = "photos";
		// then
		await expect.poll(() => announced(stepper)).toContain("Étape 3 sur 4 : Photos");
		expect(announced(stepper)).toContain("Travaux, faite");
	});

	it("garde verrouillées les étapes qui suivent la première non faite, et le dit", async () => {
		// given
		const stepper = await addStepper({ clickable: true, linear: true });
		const change = vi.fn();
		stepper.addEventListener("ads-step-change", change);
		const last = page.getByRole("button", { name: /^Envoi/ });
		// when
		await userEvent.click(last, { force: true });
		// then
		expect(change).not.toHaveBeenCalled();
		expect(stepper.active).toBe("travaux");
		await expect.element(last).toHaveAttribute("aria-disabled", "true");
		expect(readTexts(stepper).at(-1)).toBe("Envoi, Étape 4 sur 4, verrouillée");
	});

	it("débloque l'étape suivante quand la précédente est faite", async () => {
		// given
		const stepper = await addStepper({ clickable: true, linear: true });
		// when
		step(stepper, "travaux").completed = true;
		// then
		await expect.poll(() => readTexts(stepper)[2]).toBe("Photos, Étape 3 sur 4, à venir");
		expect(readTexts(stepper)[3]).toBe("Envoi, Étape 4 sur 4, verrouillée");
	});

	it("reste sur l'étape quand l'application refuse le changement", async () => {
		// given
		const stepper = await addStepper({ clickable: true });
		stepper.addEventListener("ads-step-change", (event) => {
			event.preventDefault();
		});
		// when
		await userEvent.click(page.getByRole("button", { name: /^Photos/ }));
		// then
		expect(stepper.active).toBe("travaux");
	});

	it("n'ouvre pas une étape désactivée", async () => {
		// given
		const stepper = await addStepper({ clickable: true });
		step(stepper, "photos").disabled = true;
		const photos = page.getByRole("button", { name: /^Photos/ });
		await expect.element(photos).toHaveAttribute("aria-disabled", "true");
		// when
		await userEvent.click(photos, { force: true });
		// then
		expect(stepper.active).toBe("travaux");
		expect(readTexts(stepper)[2]).toBe("Photos, Étape 3 sur 4, désactivée");
	});

	it("montre et annonce un enregistrement, immobile avec les animations réduites", async () => {
		// given
		await emulateMedia({ "prefers-reduced-motion": "reduce" });
		const stepper = await addStepper();
		const saved = step(stepper, "travaux");
		// when
		saved.loading = true;
		// then
		await expect.poll(() => announced(stepper)).toBe("Travaux, en chargement");
		expect(markerOf(saved)?.querySelector("wa-spinner")?.checkVisibility()).toBe(false);
		expect(markerOf(saved)?.querySelector(".still")?.checkVisibility()).toBe(true);
	});

	it("ne prend pas le focus sans clickable", async () => {
		// given
		await addStepper();
		// when
		await userEvent.tab();
		// then
		expect(document.activeElement).toBe(document.body);
	});

	it("aligne les titres, même quand une seule étape a une description", async () => {
		// when
		const stepper = await addStepper(
			{},
			`<ads-step name="client">Client<span slot="description">Adresse du chantier</span></ads-step>
			<ads-step name="travaux">Travaux</ads-step>`,
		);
		// then
		const tops = Array.from(
			stepper.querySelectorAll("ads-step"),
			(element) => element.shadowRoot?.querySelector(".label")?.getBoundingClientRect().top,
		);
		expect(tops[0]).toBe(tops[1]);
	});

	it("empile ses étapes sur un petit écran, sans défilement", async () => {
		// given
		const stepper = await addStepper();
		const tops = () => Array.from(stepper.querySelectorAll("ads-step"), (element) => element.offsetTop);
		expect(new Set(tops()).size).toBe(1);
		// when
		await page.viewport(320, 640);
		// then
		await expect.poll(() => new Set(tops()).size).toBe(4);
		expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
	});

	it("garde l'étape affichée quand celle demandée n'existe pas, le signale, puis la suit à son arrivée", async () => {
		// given
		const warn = vi.spyOn(console, "warn").mockReturnValue(undefined);
		const stepper = await addStepper();
		// when
		stepper.active = "paiement";
		await stepper.updateComplete;
		// then
		expect(step(stepper, "travaux").ariaCurrent).toBe("step");
		expect(warn).toHaveBeenCalledOnce();
		// when
		stepper.insertAdjacentHTML("beforeend", `<ads-step name="paiement">Paiement</ads-step>`);
		// then
		await expect.poll(() => announced(stepper)).toBe("Étape 5 sur 5 : Paiement");
		warn.mockRestore();
	});

	it("garde la langue de la page pour un nom donné par l'application", async () => {
		// given
		document.documentElement.lang = "de";
		// when
		const stepper = await addStepper({ label: "Schritte" });
		// then
		expect(stepper.shadowRoot?.querySelector("[aria-label=Schritte]")?.getAttribute("lang")).toBe("de");
		expect(stepper.shadowRoot?.querySelector("[role=status]")?.getAttribute("lang")).toBe("fr");
	});

	it("parle la langue du parcours quand elle n'est pas celle de la page", async () => {
		// given
		document.documentElement.lang = "fr";
		const stepper = await addStepper({ lang: "en" });
		expect(readTexts(stepper)[0]).toBe("Client, Step 1 of 4, done");
		expect(step(stepper, "client").shadowRoot?.querySelector(".status")?.getAttribute("lang")).toBe("en");
		// when
		stepper.lang = "fr";
		// then
		await expect.poll(() => readTexts(stepper)[0]).toBe("Client, Étape 1 sur 4, faite");
	});

	it("annonce deux enregistrements de suite, sans garder l'ancien message", async () => {
		// given
		const stepper = await addStepper();
		const saved = step(stepper, "travaux");
		const messages: string[] = [];
		const region = stepper.shadowRoot?.querySelector("[role=status]");
		if (region) {
			new MutationObserver(() => messages.push(region.textContent)).observe(region, {
				childList: true,
				characterData: true,
				subtree: true,
			});
		}
		// when
		for (const loading of [true, false, true]) {
			saved.loading = loading;
			await new Promise((resolve) => setTimeout(resolve, 50));
		}
		// then
		await expect.poll(() => messages.filter((message) => message === "Travaux, en chargement")).toHaveLength(2);
		await expect.poll(() => announced(stepper), { timeout: 3000 }).toBe("");
	});

	it.each([
		{ state: { completed: true }, text: "faite, verrouillée" },
		{ state: { variant: "danger" }, text: "en erreur, verrouillée" },
		{ state: { completed: true, disabled: true }, text: "faite, désactivée" },
	])("dit « $text » d'une étape inaccessible", async ({ state, text }) => {
		// given
		const stepper = await addStepper({ linear: true, clickable: true });
		// when
		Object.assign(step(stepper, "envoi"), state);
		// then
		await expect.poll(() => readTexts(stepper).at(-1)).toBe(`Envoi, Étape 4 sur 4, ${text}`);
	});

	it("ignore une étape masquée, dans le compte comme dans le verrouillage", async () => {
		// given
		const stepper = await addStepper({ linear: true });
		// when
		step(stepper, "travaux").hidden = true;
		// then
		await expect.poll(() => readTexts(stepper)[2]).toBe("Photos, Étape 2 sur 3, à venir");
		expect(readTexts(stepper)[3]).toBe("Envoi, Étape 3 sur 3, verrouillée");
	});

	it.each(modes)("reste lisible dans chaque état : %s", async (mode) => {
		// given
		setMode(mode);
		// when
		const stepper = await addStepper(
			{ active: "b", linear: true },
			`<ads-step name="a" completed>A</ads-step><ads-step name="b">B</ads-step><ads-step name="c">C</ads-step>
			<ads-step name="d" variant="danger">D<span slot="description">Adresse absente</span></ads-step>
			<ads-step name="e" disabled>E</ads-step>`,
		);
		// then
		for (const element of stepper.querySelectorAll("ads-step")) {
			for (const part of element.shadowRoot?.querySelectorAll(".marker, .label, .description") ?? []) {
				if (element.disabled && part.matches(".marker")) continue;
				expect(textContrast(part), `${element.name} ${part.className}`).toBeGreaterThanOrEqual(4.5);
			}
		}
	});
});
