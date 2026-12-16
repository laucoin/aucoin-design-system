import "@awesome.me/webawesome/dist/components/tooltip/tooltip.js";
import type WaTooltip from "@awesome.me/webawesome/dist/components/tooltip/tooltip.js";
import { html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import "../../icons.js";
import { announceNavigation, protectedRel } from "../../link.js";
import { navItemStyles } from "../../nav-item-styles.js";

const tooltipEvents = ["wa-show", "wa-after-show", "wa-hide", "wa-after-hide", "wa-reposition"];

/**
 * Rubrique d'un menu : un lien qui montre où est l'utilisateur. Elle se place dans `ads-sidebar`, `ads-navbar` ou
 * `ads-nav-group`.
 *
 * Le slot `badge` reçoit un compteur. Un chiffre seul dit peu à un lecteur d'écran : le compléter d'un texte masqué, par
 * exemple « 3 devis à relire ».
 *
 * ```html
 * <ads-nav-item href="/devis" current>Devis<wa-icon slot="icon" name="file-invoice"></wa-icon></ads-nav-item>
 * ```
 *
 * @element ads-nav-item
 *
 * @slot - Nom de la rubrique.
 * @slot icon - Icône avant le nom, indispensable avec `collapsed`.
 * @slot badge - Compteur ou état court après le nom.
 *
 * @fires {{ href: string }} ads-navigate - Le lien va être suivi dans la page. Annulable : l'application route alors elle-même.
 */
export class AdsNavItem extends LitElement {
	static override properties = {
		href: { reflect: true },
		target: { reflect: true },
		rel: { reflect: true },
		current: { type: Boolean, reflect: true },
		disabled: { type: Boolean, reflect: true },
		collapsed: { type: Boolean, reflect: true },
	};

	/** @internal */
	static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

	/** @internal */
	static override styles = navItemStyles;

	/**
	 * Adresse de la rubrique. Sans elle, le nom s'affiche sans lien.
	 * Vérifier celle qui vient d'un utilisateur : comme sur un `<a>`, `javascript:` s'exécute.
	 */
	declare href: string | null;

	/** Où ouvrir le lien : `_blank` pour un nouvel onglet, alors protégé par `rel`. */
	declare target: string | null;

	/** Relation avec la page liée, comme sur un `<a>`. */
	declare rel: string | null;

	/** Rubrique de la page affichée. Un lecteur d'écran l'annonce comme la page courante. */
	declare current: boolean;

	/** Rubrique désactivée : visible et atteinte au clavier, mais sans effet. */
	declare disabled: boolean;

	/** N'affiche que l'icône ; le nom vient dans une infobulle et reste lu par un lecteur d'écran. */
	declare collapsed: boolean;

	private name = "";
	private isReducedBySidebar = false;
	private wasReduced = false;

	constructor() {
		super();
		this.href = null;
		this.target = null;
		this.rel = null;
		this.current = false;
		this.disabled = false;
		this.collapsed = false;
	}

	private get isReduced(): boolean {
		return this.collapsed || this.isReducedBySidebar;
	}

	private get tooltip(): WaTooltip | null {
		return this.shadowRoot?.querySelector("wa-tooltip") ?? null;
	}

	override connectedCallback(): void {
		super.connectedCallback();
		for (const type of tooltipEvents) this.shadowRoot?.addEventListener(type, stopPropagation);
		void this.keepFullName();
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.reduce(false);
	}

	/**
	 * Réduit la rubrique avec son menu latéral, sans toucher à `collapsed`, qui reste à l'application.
	 *
	 * @internal
	 */
	reduce(isReduced: boolean): void {
		if (isReduced === this.isReducedBySidebar) return;
		this.isReducedBySidebar = isReduced;
		this.requestUpdate();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		const becameReduced = this.isReduced && !this.wasReduced;
		this.wasReduced = this.isReduced;
		if (!becameReduced) return;
		void this.keepFullName();
		if (!this.querySelector(':scope > [slot="icon"]')) {
			console.warn("ads-nav-item : sans icône, une rubrique réduite est invisible.", this);
		}
	}

	// L'infobulle remplace le nom du lien par son propre texte, et le compteur ne serait plus lu
	private async keepFullName(): Promise<void> {
		await this.updateComplete;
		await this.tooltip?.updateComplete;
		this.shadowRoot?.querySelector("a")?.removeAttribute("aria-labelledby");
	}

	override render() {
		const isLink = !this.disabled && (this.href ?? null) !== null;
		return html`<a
				id="item"
				class="item ${this.isReduced ? "reduced" : ""}"
				href=${isLink ? (this.href ?? nothing) : nothing}
				target=${this.target ?? nothing}
				rel=${protectedRel(this.rel ?? "", this.target ?? "") || nothing}
				role=${this.disabled ? "link" : nothing}
				tabindex=${this.disabled ? "0" : nothing}
				aria-current=${this.current ? "page" : nothing}
				aria-disabled=${this.disabled ? "true" : nothing}
				@click=${this.handleClick}
			>
				<slot name="icon"></slot>
				<span class="text">
					<span class="label"><slot></slot></span>
					<slot name="badge"></slot>
				</span>
			</a>
			${this.isReduced ? this.renderTooltip() : ""}`;
	}

	private renderTooltip(): TemplateResult {
		return html`<wa-tooltip
			for="item"
			aria-hidden="true"
			placement=${this.matches(":dir(rtl)") ? "left" : "right"}
			@wa-show=${this.updateName}
			>${this.name}</wa-tooltip
		>`;
	}

	private readonly updateName = (): void => {
		const slot = this.shadowRoot?.querySelector<HTMLSlotElement>(".label slot");
		const nodes = slot?.assignedNodes({ flatten: true }) ?? [];
		this.name = nodes
			.map((node) => node.textContent)
			.join("")
			.trim();
		this.requestUpdate();
	};

	private readonly handleClick = (event: MouseEvent): void => {
		announceNavigation(this, event);
	};
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-nav-item", AdsNavItem);

declare global {
	interface HTMLElementTagNameMap {
		"ads-nav-item": AdsNavItem;
	}
}
