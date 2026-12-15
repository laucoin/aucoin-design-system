import "@awesome.me/webawesome/dist/components/button/button.js";
import type WaButton from "@awesome.me/webawesome/dist/components/button/button.js";
import { html, LitElement } from "lit";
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

function protectedRel(rel: string, target: string): string {
	if (targetsInSameTab.includes(target.toLowerCase())) return rel;
	return [...new Set([...rel.split(/\s+/).filter(Boolean), ...newTabProtection])].join(" ");
}

/** Comme pour un bouton natif : un `fieldset` désactivé désactive son contenu, sauf sa légende. */
function isInDisabledFieldset(element: Element): boolean {
	const fieldset = element.closest("fieldset:disabled");
	return fieldset !== null && !fieldset.querySelector(":scope > legend")?.contains(element);
}

/**
 * Bouton qui déclenche une action, envoie ou remet à zéro un formulaire, ou ouvre un lien avec `href`. En chargement ou
 * désactivé, il n'émet aucun `click`.
 *
 * Limite des navigateurs : dans un formulaire de plusieurs champs natifs, la touche Entrée n'envoie rien sans un
 * `<button type="submit">` natif.
 *
 * @element ads-button
 *
 * @slot - Libellé du bouton.
 * @slot start - Icône avant le libellé.
 * @slot end - Icône après le libellé.
 *
 * @csspart button - Le bouton ou le lien natif.
 */
export class AdsButton extends LitElement {
	static formAssociated = true;

	static override shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: true };

	static override properties = {
		variant: { reflect: true },
		appearance: { reflect: true },
		size: { reflect: true },
		type: { reflect: true },
		disabled: { type: Boolean, reflect: true },
		loading: { type: Boolean, reflect: true },
		block: { type: Boolean, reflect: true },
		name: { reflect: true },
		value: { reflect: true },
		href: { reflect: true },
		target: { reflect: true },
		rel: { reflect: true },
		download: { reflect: true },
		lang: { reflect: true },
	};

	static override styles = [visuallyHidden, buttonStyles];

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

	/** Le bouton prend toute la largeur de son conteneur. */
	declare block: boolean;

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

	declare private disabledByForm: boolean;

	private readonly internals = this.attachInternals();

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.variant = "neutral";
		this.appearance = "solid";
		this.size = "medium";
		this.type = "button";
		this.disabled = false;
		this.loading = false;
		this.block = false;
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
				><slot name="start" slot="start"></slot><slot></slot><slot name="end" slot="end"></slot></wa-button
			><span class="visually-hidden" role="status" lang=${this.localize.lang()}
				>${this.loading ? this.localize.term("loading") : ""}</span
			>`;
	}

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
		submitter.name = this.name;
		submitter.value = this.value;
		form.append(submitter);
		form.requestSubmit(submitter);
		submitter.remove();
	}
}

customElements.define("ads-button", AdsButton);

declare global {
	interface HTMLElementTagNameMap {
		"ads-button": AdsButton;
	}
}
