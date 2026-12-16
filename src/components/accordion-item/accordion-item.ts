import { html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import { hasContent } from "../../slots.js";
import "../icon/icon.js";
import { accordionItemStyles } from "./accordion-item.styles.js";

const defaultLevel = 3;
const highestLevel = 1;
const lowestLevel = 6;
const millisecondsPerSecond = 1000;

/**
 * Section d'un `ads-accordion` : un titre qui montre ou cache son contenu. Fermé, le contenu n'est ni lu ni atteint au
 * clavier, mais la recherche du navigateur l'ouvre quand elle sait le faire.
 *
 * @element ads-accordion-item
 *
 * @slot - Contenu.
 * @slot title - Titre, à la place de l'attribut `title`. Sans lien ni bouton : le titre en est déjà un.
 * @slot icon - Icône, à la place du chevron. Elle ne tourne pas.
 *
 * @fires {undefined} ads-expand - L'utilisateur ouvre la section ; annulé, elle reste fermée.
 * @fires {undefined} ads-collapse - L'utilisateur ferme la section ; annulé, elle reste ouverte.
 * @fires {undefined} ads-after-expand - La section est ouverte, par l'utilisateur ou par l'application.
 * @fires {undefined} ads-after-collapse - La section est fermée, par l'utilisateur ou par l'application.
 */
export class AdsAccordionItem extends LitElement {
	static override properties = {
		title: { reflect: true },
		expanded: { type: Boolean, reflect: true },
		disabled: { type: Boolean, reflect: true },
		/** @internal */
		headingLevel: { attribute: false },
		/** @internal */
		staysOpen: { attribute: false },
		/** @internal */
		isPanelShown: { state: true },
	};

	static override styles = accordionItemStyles;

	/** Titre de la section. */
	declare title: string;

	/** Section ouverte. */
	declare expanded: boolean;

	/**
	 * Titre inactif : l'utilisateur ne peut ni ouvrir ni fermer la section avec lui. Elle se ferme encore si une autre doit
	 * être la seule ouverte, et s'ouvre si la recherche du navigateur y trouve un texte.
	 */
	declare disabled: boolean;

	/** @internal Niveau du titre, donné par l'accordéon. */
	declare headingLevel: number;

	/** @internal L'accordéon garde toujours une section ouverte. */
	declare staysOpen: boolean;

	/** @internal Reste vrai pendant la fermeture. */
	declare isPanelShown: boolean;

	private animation: Animation | undefined;
	private isFoundByBrowser = false;

	constructor() {
		super();
		this.title = "";
		this.expanded = false;
		this.disabled = false;
		this.headingLevel = defaultLevel;
		this.staysOpen = false;
		this.isPanelShown = false;
	}

	override focus(options?: FocusOptions): void {
		this.renderRoot.querySelector("button")?.focus(options);
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		if (this.expanded) this.isPanelShown = true;
		// Le focus serait perdu avec le contenu qui se ferme
		const isClosing = changedProperties.get("expanded") === true;
		const hasInnerFocus = this.matches(":focus-within") && !this.shadowRoot?.activeElement;
		if (isClosing && hasInnerFocus) this.focus();
	}

	protected override firstUpdated(): void {
		if (!this.title && !hasContent(this, "title")) console.warn("ads-accordion-item : le titre est absent.", this);
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		// Avant le premier rendu, expanded n'avait pas de valeur : une section déjà ouverte ne s'anime pas
		if (changedProperties.get("expanded") !== undefined) void this.finishToggle();
	}

	// title="" sur le contenu : sans lui, le navigateur montrerait le titre en infobulle au survol
	override render() {
		const level = Math.trunc(this.headingLevel);
		const isKnownLevel = level >= highestLevel && level <= lowestLevel;
		return html`<div title="">
			<div role="heading" aria-level=${isKnownLevel ? level : defaultLevel}>${this.renderButton()}</div>
			<div
				id="panel"
				class="panel"
				role=${this.isPanelShown ? "region" : nothing}
				aria-labelledby=${this.isPanelShown ? "title" : nothing}
				hidden=${this.isPanelShown ? nothing : "until-found"}
				@beforematch=${this.handleMatch}
			>
				<div class="content"><slot></slot></div>
			</div>
		</div>`;
	}

	private renderButton(): TemplateResult {
		return html`<button
			type="button"
			aria-expanded=${String(this.expanded)}
			aria-controls="panel"
			aria-disabled=${this.expanded && this.staysOpen ? "true" : nothing}
			?disabled=${this.disabled}
			@click=${this.handleClick}
		>
			<span id="title" class="title"><slot name="title">${this.title}</slot></span>
			<span class="icon" aria-hidden="true"
				><slot name="icon"><ads-icon name="chevron-down"></ads-icon></slot
			></span>
		</button>`;
	}

	private readonly handleClick = (): void => {
		if (this.expanded && this.staysOpen) return;
		const event = this.expanded
			? new CustomEvent("ads-collapse", { cancelable: true })
			: new CustomEvent("ads-expand", { cancelable: true });
		if (this.dispatchEvent(event)) this.expanded = !this.expanded;
	};

	/** Le navigateur a trouvé un texte de la section fermée et y fait défiler la page : elle s'ouvre sans mouvement. */
	private readonly handleMatch = (): void => {
		this.isFoundByBrowser = true;
		this.expanded = true;
	};

	private async finishToggle(): Promise<void> {
		const isOpen = this.expanded;
		// Hors de la page, il n'y a ni durée ni mouvement
		if (!this.isConnected) {
			this.isPanelShown = isOpen;
			return;
		}
		const animation = this.animateHeight(isOpen);
		this.animation?.cancel();
		this.animation = animation;
		await animation.finished.catch(() => undefined);
		// Un nouveau clic a repris la main pendant le mouvement
		if (this.animation !== animation) return;
		this.isPanelShown = isOpen;
		await this.updateComplete;
		this.dispatchEvent(isOpen ? new CustomEvent("ads-after-expand") : new CustomEvent("ads-after-collapse"));
	}

	private animateHeight(isOpening: boolean): Animation {
		const panel = this.renderRoot.querySelector<HTMLElement>(".panel") ?? this;
		const { transitionDuration, transitionTimingFunction } = getComputedStyle(panel);
		const heights = ["0px", `${String(panel.scrollHeight)}px`];
		const duration = this.isFoundByBrowser ? 0 : Number.parseFloat(transitionDuration) * millisecondsPerSecond;
		this.isFoundByBrowser = false;
		return panel.animate(
			{ height: isOpening ? heights : heights.toReversed(), overflow: ["clip", "clip"] },
			{ duration, easing: transitionTimingFunction },
		);
	}
}

customElements.define("ads-accordion-item", AdsAccordionItem);

declare global {
	interface HTMLElementTagNameMap {
		"ads-accordion-item": AdsAccordionItem;
	}
}
