import { html, render, type TemplateResult } from "lit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";

import "./button.js";
import type { AdsButton } from "./button.js";

async function renderPage(content: TemplateResult): Promise<AdsButton> {
	render(content, document.body);
	const button = document.querySelector("ads-button");
	if (!button) throw new Error("ads-button absent de la page de test");
	await button.updateComplete;
	await button.shadowRoot?.querySelector("wa-button")?.updateComplete;
	return button;
}

function nativeControl(button: AdsButton): HTMLElement {
	const control = button.shadowRoot
		?.querySelector("wa-button")
		?.shadowRoot?.querySelector<HTMLElement>("[part~=button]");
	if (!control) throw new Error("Bouton natif absent");
	return control;
}

function status(button: AdsButton): string | undefined {
	return button.shadowRoot?.querySelector("[role=status]")?.textContent.trim();
}

// L'envoi part après les écouteurs de click, dans une tâche à part
function nextTask(): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve));
}

function listenSubmit(): { submits: string[][] } {
	const submits: string[][] = [];
	document.querySelector("form")?.addEventListener("submit", (event) => {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		submits.push([...new FormData(form, event.submitter)].map(([name, value]) => `${name}=${value as string}`));
	});
	return { submits };
}

describe("ads-button", () => {
	beforeEach(() => {
		document.documentElement.removeAttribute("lang");
	});
	afterEach(() => {
		render(html``, document.body);
	});

	it.each(["souris", "Entrée", "Espace"])("émet click une fois : %s", async (device) => {
		// given
		const click = vi.fn();
		const button = await renderPage(html`<ads-button @click=${click}>Enregistrer</ads-button>`);
		// when
		if (device === "souris") await userEvent.click(button);
		else {
			await userEvent.tab();
			await userEvent.keyboard(device === "Entrée" ? "{Enter}" : " ");
		}
		// then
		expect(click).toHaveBeenCalledOnce();
		expect(document.activeElement).toBe(button);
	});

	it.each([
		["disabled", html`<ads-button disabled>Enregistrer</ads-button>`],
		["fieldset", html`<fieldset disabled><ads-button>Enregistrer</ads-button></fieldset>`],
	])("n'émet aucun click et se dit désactivé : %s", async (_source, content) => {
		// given
		const button = await renderPage(content);
		const click = vi.fn();
		document.body.addEventListener("click", click, { once: true });
		// when
		await userEvent.click(button, { force: true });
		button.click();
		button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
		// then
		expect(click).not.toHaveBeenCalled();
		expect(nativeControl(button).matches(":disabled")).toBe(true);
		document.body.removeEventListener("click", click);
	});

	it("redevient actif quand le fieldset est réactivé", async () => {
		// given
		const click = vi.fn();
		const button = await renderPage(html`<fieldset disabled><ads-button @click=${click}>Oui</ads-button></fieldset>`);
		// when
		document.querySelector("fieldset")?.removeAttribute("disabled");
		await button.updateComplete;
		await userEvent.click(button);
		// then
		expect(click).toHaveBeenCalledOnce();
		expect(button.disabled).toBe(false);
	});

	it.each([
		["seul", html`<ads-button>Oui</ads-button>`, false],
		["dans un fieldset désactivé", html`<fieldset disabled><ads-button>Oui</ads-button></fieldset>`, true],
		[
			"dans la légende d'un fieldset désactivé",
			html`<fieldset disabled>
				<legend><ads-button>Oui</ads-button></legend>
			</fieldset>`,
			false,
		],
	])("suit disabled réglé puis retiré par l'application : %s", async (_place, content, expected) => {
		// given
		const button = await renderPage(content);
		button.disabled = true;
		await button.updateComplete;
		// when
		button.disabled = false;
		// then
		await expect.poll(() => nativeControl(button).matches(":disabled")).toBe(expected);
	});

	it("ignore un click demandé avant son premier affichage", () => {
		expect(() => {
			document.createElement("ads-button").click();
		}).not.toThrow();
	});

	it("en chargement, n'émet rien, montre le spinner, annonce l'attente et garde sa largeur", async () => {
		// given
		const click = vi.fn();
		const button = await renderPage(html`<ads-button @click=${click}>Enregistrer</ads-button>`);
		const { width } = button.getBoundingClientRect();
		// when
		button.loading = true;
		await button.updateComplete;
		await userEvent.click(button, { force: true });
		await userEvent.click(button, { force: true });
		// then
		expect(click).not.toHaveBeenCalled();
		expect(nativeControl(button).querySelector("wa-spinner")).not.toBeNull();
		expect(nativeControl(button).getAttribute("aria-busy")).toBe("true");
		expect(status(button)).toBe("Chargement");
		expect(button.getBoundingClientRect().width).toBe(width);
	});

	it("annonce l'attente en anglais, jusque dans le spinner interne", async () => {
		// given
		document.documentElement.lang = "en";
		// when
		const button = await renderPage(html`<ads-button loading>Save</ads-button>`);
		// then
		expect(status(button)).toBe("Loading");
		await expect
			.poll(() => nativeControl(button).querySelector("wa-spinner")?.shadowRoot?.querySelector("[aria-label=Loading]"))
			.not.toBeNull();
	});

	it("envoie le formulaire une fois, avec son name et sa value", async () => {
		// given
		const button = await renderPage(
			html`<form>
				<input name="nom" value="Athéna" />
				<ads-button type="submit" name="action" value="publier">Publier</ads-button>
			</form>`,
		);
		const { submits } = listenSubmit();
		// when
		await userEvent.click(button);
		await nextTask();
		// then
		expect(submits).toEqual([["nom=Athéna", "action=publier"]]);
		expect(document.querySelector("form > button")).toBeNull();
	});

	it.each([undefined, null])("n'envoie rien de lui-même quand name et value valent %s", async (absent) => {
		// given
		const button = await renderPage(
			html`<form>
				<input name="nom" value="Athéna" />
				<ads-button type="submit" name="action" value="publier">Publier</ads-button>
			</form>`,
		);
		Object.assign(button, { name: absent, value: absent });
		const { submits } = listenSubmit();
		// when
		await userEvent.click(button);
		await nextTask();
		// then
		expect(submits).toEqual([["nom=Athéna"]]);
	});

	it.each([
		{ value: undefined, expected: "action=" },
		{ value: null, expected: "action=" },
		{ value: 0, expected: "action=0" },
	])("envoie « $expected » quand value vaut $value", async ({ value, expected }) => {
		// given
		const button = await renderPage(
			html`<form><ads-button type="submit" name="action" value="publier">Publier</ads-button></form>`,
		);
		Object.assign(button, { value });
		const { submits } = listenSubmit();
		// when
		await userEvent.click(button);
		await nextTask();
		// then
		expect(submits).toEqual([[expected]]);
	});

	it("n'envoie pas le formulaire quand l'application annule le click", async () => {
		// given
		const cancel = (event: Event) => {
			event.preventDefault();
		};
		const button = await renderPage(html`<form><ads-button type="submit" @click=${cancel}>Publier</ads-button></form>`);
		const { submits } = listenSubmit();
		// when
		await userEvent.click(button);
		await nextTask();
		// then
		expect(submits).toEqual([]);
	});

	it("n'envoie pas un formulaire invalide et laisse le navigateur montrer le champ", async () => {
		// given
		const button = await renderPage(
			html`<form>
				<input name="nom" required />
				<ads-button type="submit">Publier</ads-button>
			</form>`,
		);
		const { submits } = listenSubmit();
		// when
		await userEvent.click(button);
		await nextTask();
		// then
		expect(submits).toEqual([]);
		expect(document.activeElement).toBe(document.querySelector("input"));
	});

	it("remet le formulaire à ses valeurs de départ", async () => {
		// given
		const button = await renderPage(
			html`<form>
				<input name="nom" value="Athéna" />
				<ads-button type="reset">Annuler</ads-button>
			</form>`,
		);
		const input = document.querySelector("input");
		if (input) input.value = "Hermès";
		// when
		await userEvent.click(button);
		await nextTask();
		// then
		expect(input?.value).toBe("Athéna");
	});

	it("est un lien avec href", async () => {
		// when
		const button = await renderPage(html`<ads-button href="#suite">Lire la suite</ads-button>`);
		// then
		expect(nativeControl(button).matches("a[href='#suite']:not([role])")).toBe(true);
	});

	it.each([
		["_blank", "", "noopener noreferrer"],
		["_BLANK", "", "noopener noreferrer"],
		["aide", "", "noopener noreferrer"],
		["_blank", "nofollow noopener", "nofollow noopener noreferrer"],
		["_self", "", null],
	])("protège un lien ouvert dans un nouvel onglet : target=%j rel=%j", async (target, rel, expected) => {
		// when
		const button = await renderPage(html`<ads-button href="#" target=${target} rel=${rel}>Aide</ads-button>`);
		// then
		expect(nativeControl(button).getAttribute("rel")).toBe(expected);
	});

	it("ne suit pas un lien désactivé", async () => {
		// given
		const button = await renderPage(html`<ads-button href="#ailleurs" disabled>Aide</ads-button>`);
		// when
		await userEvent.click(button, { force: true });
		button.click();
		// then
		expect(location.hash).toBe("");
		expect(nativeControl(button).getAttribute("aria-disabled")).toBe("true");
	});

	it("passe un libellé long à la ligne au lieu de déborder", async () => {
		// when
		const button = await renderPage(
			html`<div style="width: 280px">
				<ads-button>Enregistrer toutes les modifications du brouillon et revenir à la liste</ads-button>
			</div>`,
		);
		// then
		expect(button.getBoundingClientRect().width).toBeLessThanOrEqual(280);
		expect(nativeControl(button).scrollWidth).toBeLessThanOrEqual(nativeControl(button).clientWidth);
	});
});
