import "@awesome.me/webawesome/dist/components/button/button.js";
import type WaButton from "@awesome.me/webawesome/dist/components/button/button.js";
import { type CSSResultGroup, html, LitElement, type PropertyDeclarations, type TemplateResult } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

import { AdsLocalizeController } from "../../i18n.js";
import { visuallyHidden } from "../../styles/visually-hidden.js";
import { buttonStyles } from "./button.styles.js";

/** Sens de l'action. */
export type AdsButtonVariant = "neutral" | "brand" | "success" | "warning" | "danger";

/** Apparence : fond plein, contour, ou texte seul. */
export type AdsButtonAppearance = "solid" | "outlined" | "text";

/** Taille du bouton. */
export type AdsButtonSize = "small" | "medium" | "large";

/** Effet du bouton sur son formulaire. */
export type AdsButtonType = "button" | "submit" | "reset";

const webAwesomeAppearances: Record<string, WaButton["appearance"]> = { outlined: "outlined", text: "plain" };
const webAwesomeSizes: Record<string, WaButton["size"]> = { small: "s", large: "l" };

/** Un lien ouvert dans un nouvel onglet n'y donne jamais accès à la page d'origine. */
const newTabProtection = ["noopener", "noreferrer"];

/** Toute autre cible, `_blank` ou un nom choisi par l'application, peut ouvrir un onglet. */
const targetsInSameTab = ["", "_self", "_parent", "_top"];

function protectedRel(rel: string | undefined, target: string | undefined): string {
	if (targetsInSameTab.includes((target ?? "").toLowerCase())) return rel ?? "";
	return [...new Set([...(rel ?? "").split(/\s+/).filter(Boolean), ...newTabProtection])].join(" ");
}

function presentText(option: string | null | undefined): string {
	return option ?? "";
}

/** Comme pour un bouton natif : un `fieldset` désactivé désactive son contenu, sauf sa légende. */
function isInDisabledFieldset(element: Element): boolean {
	const fieldset = element.closest("fieldset:disabled");
	return fieldset !== null && !fieldset.querySelector(":scope > legend")?.contains(element);
}

/**
 * Comportement commun à `ads-button` et `ads-icon-button` : action, formulaire, lien, attente. Le contenu vient de
 * chacun.
 */
export abstract class AdsButtonElement extends LitElement {
	static formAssociated = true;

	static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: true };

	static override properties: PropertyDeclarations = {
		variant: { reflect: true },
		appearance: { reflect: true },
		size: { reflect: true },
		type: { reflect: true },
		disabled: { type: Boolean, reflect: true },
		loading: { type: Boolean, reflect: true },
		name: { reflect: true },
		value: { reflect: true },
		href: { reflect: true },
		target: { reflect: true },
		rel: { reflect: true },
		download: { reflect: true },
		lang: { reflect: true },
	};

	static override styles: CSSResultGroup = [visuallyHidden, buttonStyles];

	/** Sens de l'action. */
	declare variant: AdsButtonVariant;

	/** Apparence : fond plein (`solid`), contour (`outlined`) ou texte seul (`text`). */
	declare appearance: AdsButtonAppearance;

	/** Taille du bouton. */
	declare size: AdsButtonSize;

	/** Effet sur le formulaire qui contient le bouton : aucun, envoi ou remise à zéro. Ignoré avec `href`. */
	declare type: AdsButtonType;

	/** Désactive le bouton. Un `fieldset` désactivé le fait aussi. */
	declare disabled: boolean;

	/** Attente en cours : le spinner remplace le contenu, sans changer la largeur, et l'attente est annoncée. */
	declare loading: boolean;

	/** Nom envoyé avec le formulaire, seulement si ce bouton l'envoie. */
	declare name: string;

	/** Valeur envoyée avec le formulaire, seulement si ce bouton l'envoie. */
	declare value: string;

	/** Adresse : le bouton devient un lien. */
	declare href: string;

	/** Où ouvrir le lien. Pour un nouvel onglet, `rel` contient toujours `noopener` et `noreferrer`. */
	declare target: string;

	/** Relation du lien avec la page. */
	declare rel: string;

	/** Le lien télécharge le fichier, sous ce nom. */
	declare download: string | undefined;

	/** Langue des libellés du bouton. Par défaut, celle de la page. */
	declare lang: string;

	private readonly internals = this.attachInternals();

	protected readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.variant = "neutral";
		this.appearance = "solid";
		this.size = "medium";
		this.type = "button";
		this.disabled = false;
		this.loading = false;
		this.name = "";
		this.value = "";
		this.href = "";
		this.target = "";
		this.rel = "";
		// En capture, avant tout écouteur de l'application : un bouton inactif n'émet aucun click
		this.addEventListener("click", this.blockWhenInactive, { capture: true });
		this.addEventListener("click", this.activateForm);
	}

	/** Active le bouton, comme un clic de l'utilisateur. */
	override click(): void {
		this.innerButton?.click();
	}

	/** Appelé par le navigateur quand un `fieldset` désactive ou réactive le bouton. */
	formDisabledCallback(): void {
		this.requestUpdate();
	}

	protected override updated(): void {
		void this.translateSpinner();
	}

	/** Sans `lang`, le spinner interne de Web Awesome suivrait la langue du navigateur. */
	private async translateSpinner(): Promise<void> {
		await this.innerButton?.updateComplete;
		this.innerButton?.shadowRoot?.querySelector("wa-spinner")?.setAttribute("lang", this.localize.lang());
	}

	override render() {
		return html`<wa-button
				exportparts="button"
				lang=${this.localize.lang()}
				variant=${this.variant}
				appearance=${webAwesomeAppearances[this.appearance] ?? "accent"}
				size=${webAwesomeSizes[this.size] ?? "m"}
				?disabled=${this.isDisabled}
				?loading=${this.loading}
				href=${ifDefined(this.href || undefined)}
				target=${ifDefined(this.target || undefined)}
				rel=${ifDefined(protectedRel(this.rel, this.target) || undefined)}
				download=${ifDefined(this.download)}
				>${this.renderContent()}</wa-button
			><span class="visually-hidden" role="status" lang=${this.localize.lang()}
				>${this.loading ? this.localize.term("loading") : ""}</span
			>`;
	}

	/** Contenu du bouton, placé dans `wa-button`. */
	protected abstract renderContent(): TemplateResult;

	private get innerButton(): WaButton | null {
		return this.shadowRoot?.querySelector("wa-button") ?? null;
	}

	private get isDisabled(): boolean {
		return this.disabled || isInDisabledFieldset(this);
	}

	private readonly blockWhenInactive = (event: Event): void => {
		if (!this.isDisabled && !this.loading) return;
		event.preventDefault();
		event.stopImmediatePropagation();
	};

	// Après tous les écouteurs : l'application peut encore annuler l'envoi par preventDefault
	private readonly activateForm = (event: Event): void => {
		setTimeout(() => {
			const { form } = this.internals;
			if (event.defaultPrevented || this.href || !form) return;
			if (this.type === "submit") this.submit(form);
			if (this.type === "reset") form.reset();
		});
	};

	/** Seul un bouton natif peut porter `name` et `value` jusqu'à l'envoi : il n'existe que le temps de l'appel. */
	private submit(form: HTMLFormElement): void {
		const submitter = document.createElement("button");
		submitter.hidden = true;
		// Une option retirée vaut undefined ou null, que le formulaire enverrait en toutes lettres
		submitter.name = presentText(this.name);
		submitter.value = presentText(this.value);
		form.append(submitter);
		form.requestSubmit(submitter);
		submitter.remove();
	}
}
