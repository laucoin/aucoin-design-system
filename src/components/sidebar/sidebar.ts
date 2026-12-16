import "@awesome.me/webawesome/dist/components/drawer/drawer.js";
import { html, LitElement, type PropertyValues, type TemplateResult } from "lit";
import { keyed } from "lit/directives/keyed.js";

import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { sidebarStyles } from "../../sidebar-styles.js";
import { solidBarStyles } from "../../solid-bar-styles.js";
import { AdsNavGroup } from "../nav-group/nav-group.js";
import { AdsNavItem } from "../nav-item/nav-item.js";

/** Côté de la page où se trouve le menu. */
export type AdsSidebarPlacement = "start" | "end";

/** `soft` : fond clair ; `solid` : fond de la couleur du logiciel. */
export type AdsSidebarAppearance = "soft" | "solid";

/** Largeur d'une tablette en portrait : en dessous, la page n'a plus la place d'un menu à côté d'elle. */
const defaultBreakpoint = 768;

/**
 * Menu latéral d'une application. Sous la largeur `breakpoint`, il quitte la page et devient un panneau, ouvert par `open`.
 *
 * Dans la page, il prend la hauteur de son conteneur. Pour qu'il reste à l'écran pendant le défilement, l'application lui donne
 * `position: sticky; inset-block-start: 0; block-size: 100dvh`.
 *
 * Le bouton qui ouvre ou réduit le menu appartient à l'application. Il porte un nom et `aria-expanded` :
 *
 * ```html
 * <button aria-label="Ouvrir le menu" aria-expanded="false">…</button>
 * <ads-sidebar label="Rubriques">
 * 	<strong slot="header">Atelier</strong>
 * 	<ads-nav-item href="/devis" current>Devis<wa-icon slot="icon" name="file-invoice"></wa-icon></ads-nav-item>
 * </ads-sidebar>
 * ```
 *
 * Réduit avec `collapsed`, il n'a que la largeur de ses icônes : l'application y place un logo court dans `header`, et une
 * icône dans `footer`.
 *
 * @element ads-sidebar
 *
 * @slot - Rubriques : des `ads-nav-item` et des `ads-nav-group`. Elles seules défilent quand la hauteur manque.
 * @slot header - Logo ou nom de l'application, au-dessus des rubriques.
 * @slot footer - Compte de l'utilisateur ou version, sous les rubriques.
 *
 * @cssprop --ads-sidebar-width - Largeur du menu et du panneau. Réduit, le menu prend celle de ses icônes.
 *
 * @fires ads-show - Le panneau s'ouvre, sauf s'il l'était dès son affichage.
 * @fires ads-hide - Le panneau se ferme : croix, Échap, clic à côté, choix d'une rubrique, fenêtre agrandie ou menu retiré de la page.
 * @fires {{ href: string }} ads-navigate - Le lien d'une rubrique va être suivi dans la page. Annulable : l'application route alors elle-même.
 */
export class AdsSidebar extends LitElement {
	static override properties = {
		label: { reflect: true },
		placement: { reflect: true },
		appearance: { reflect: true },
		collapsed: { type: Boolean, reflect: true },
		breakpoint: { type: Number, reflect: true },
		open: { type: Boolean, reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static override styles = [sidebarStyles, solidBarStyles];

	/** Nom de la navigation pour un lecteur d'écran, et titre du panneau. Par défaut, « Navigation latérale ». */
	declare label: string;

	/** Côté de la page : celui d'où glisse le panneau. */
	declare placement: AdsSidebarPlacement;

	/** Fond clair, ou de la couleur du logiciel. */
	declare appearance: AdsSidebarAppearance;

	/** Ne montre que les icônes des rubriques ; leur nom vient dans une infobulle. Sans effet sur le panneau. */
	declare collapsed: boolean;

	/** Largeur de fenêtre, en pixels, sous laquelle le menu devient un panneau. Par défaut, 768. */
	declare breakpoint: number;

	/** Panneau ouvert. Sans effet quand le menu est dans la page. */
	declare open: boolean;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);
	private narrowWindow: MediaQueryList | undefined;
	private isNarrow = false;
	private isPanelShown = false;
	private connectionCount = 0;
	private readonly internals = this.attachInternals();
	private readonly itemsObserver = new MutationObserver(() => {
		this.reduceItems();
	});

	constructor() {
		super();
		this.label = "";
		this.placement = "start";
		this.appearance = "soft";
		this.collapsed = false;
		this.breakpoint = defaultBreakpoint;
		this.open = false;
		this.addEventListener("ads-navigate", () => {
			this.open = false;
		});
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.connectionCount++;
		this.watchWidth();
		this.itemsObserver.observe(this, { childList: true, subtree: true });
		this.requestUpdate();
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.narrowWindow?.removeEventListener("change", this.handleWidthChange);
		this.itemsObserver.disconnect();
		this.open = false;
		this.announceHide();
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		super.willUpdate(changedProperties);
		if (changedProperties.has("breakpoint")) this.watchWidth();
		if (!this.isNarrow) this.open = false;
		if (this.isNarrow) this.internals.states.add("panel");
		else this.internals.states.delete("panel");
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		this.reduceItems();
		if (changedProperties.has("open") && this.open) this.isPanelShown = true;
		if (!this.isNarrow) this.announceHide();
	}

	// Une seule fois par ouverture : l'application peut passer `open` à faux pendant que le panneau se ferme déjà
	private announceHide(): void {
		if (!this.isPanelShown) return;
		this.isPanelShown = false;
		this.dispatchEvent(new CustomEvent("ads-hide"));
	}

	private watchWidth(): void {
		this.narrowWindow?.removeEventListener("change", this.handleWidthChange);
		this.narrowWindow = matchMedia(`(width < ${String(this.breakpoint)}px)`);
		this.narrowWindow.addEventListener("change", this.handleWidthChange);
		this.isNarrow = this.narrowWindow.matches;
	}

	private reduceItems(): void {
		const isReduced = this.collapsed && !this.isNarrow;
		for (const child of this.querySelectorAll("*")) {
			if (child instanceof AdsNavItem || child instanceof AdsNavGroup) child.reduce(isReduced);
		}
	}

	// La page reprend le menu : son panneau disparaît, et avec lui le focus de la rubrique affichée
	private async switchPlace(): Promise<void> {
		const { activeElement } = this.getRootNode() as Document | ShadowRoot;
		const focused = this.contains(activeElement) ? (activeElement as HTMLElement) : undefined;
		this.isNarrow = this.narrowWindow?.matches ?? false;
		this.requestUpdate();
		await this.updateComplete;
		const returned = focused === this ? this.querySelector("ads-nav-item") : focused;
		returned?.focus();
	}

	private readonly handleWidthChange = (): void => {
		void this.switchPlace();
	};

	override render() {
		const label = this.label || this.localize.adsTerm("sideNavigation");
		return this.isNarrow ? this.renderDrawer(label) : this.renderBar(label, "page");
	}

	// Remis dans la page, le menu reçoit un panneau neuf : l'ancien, retiré ouvert, ne bloquerait plus la page
	private renderDrawer(label: string): unknown {
		const drawer = html`<wa-drawer
			class=${this.appearance}
			lang=${this.localize.lang()}
			placement=${this.placement}
			light-dismiss
			with-label
			?open=${this.open}
			@wa-show=${this.handleShow}
			@wa-hide=${this.handleHide}
			@wa-after-show=${isOwnEvent}
			@wa-after-hide=${this.handleAfterHide}
			@wa-load=${isOwnEvent}
			@wa-error=${isOwnEvent}
			><span slot="label" lang=${this.localize.langOf(this.label)}>${label}</span>${this.renderBar(
				label,
				"",
			)}</wa-drawer
		>`;
		return keyed(this.connectionCount, drawer);
	}

	private renderBar(label: string, place: string): TemplateResult {
		const isReduced = this.collapsed && !this.isNarrow;
		return html`<div class="bar ${place} ${this.appearance} ${isReduced ? "reduced" : ""}">
			<div class="end"><slot name="header"></slot></div>
			<nav aria-label=${label} lang=${this.localize.langOf(this.label)}><slot></slot></nav>
			<div class="end"><slot name="footer"></slot></div>
		</div>`;
	}

	private readonly handleShow = (event: Event): void => {
		if (isOwnEvent(event)) this.dispatchEvent(new CustomEvent("ads-show"));
	};

	private readonly handleHide = (event: Event): void => {
		if (isOwnEvent(event)) this.announceHide();
	};

	// `open` ne change qu'une fois la fermeture finie : plus tôt, Web Awesome la recommencerait
	private readonly handleAfterHide = (event: Event): void => {
		if (isOwnEvent(event)) this.open = false;
	};
}

// Un menu du compte, placé dans le pied, émet les mêmes événements : ceux-là restent à l'application
function isOwnEvent(event: Event): boolean {
	const isOwn = event.target === event.currentTarget;
	if (isOwn) event.stopPropagation();
	return isOwn;
}

customElements.define("ads-sidebar", AdsSidebar);

declare global {
	interface HTMLElementTagNameMap {
		"ads-sidebar": AdsSidebar;
	}
}
