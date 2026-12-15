import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/popup/popup.js";
import { html, LitElement, type PropertyValues } from "lit";

import { countFitting } from "../../fitting.js";
import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { navbarStyles } from "../../navbar-styles.js";
import { solidBarStyles } from "../../solid-bar-styles.js";
import "../nav-item/nav-item.js";

/** `solid` : fond de la couleur du logiciel ; `soft` : fond de la page. */
export type AdsNavbarAppearance = "solid" | "soft";

/**
 * En-tête d'une application : son logo, ses rubriques et les actions de l'utilisateur. Les rubriques qui ne tiennent pas
 * passent dans le menu « Plus », celles du slot `end` d'abord.
 *
 * Le placer dans un `<header>`. S'il reste à l'écran pendant le défilement, l'application règle `scroll-padding-top` sur la
 * page, sinon il cacherait l'élément qui prend le focus.
 *
 * Les actions, cloche ou menu du compte, sont composées par l'application. Sur le fond `solid`, leur donner des boutons qui
 * ont leur propre fond :
 *
 * ```html
 * <header>
 * 	<ads-navbar label="Rubriques">
 * 		<a slot="brand" href="/">Atelier</a>
 * 		<ads-nav-item href="/devis" current>Devis</ads-nav-item>
 * 		<ads-nav-item href="/clients">Clients</ads-nav-item>
 * 		<ads-icon-button slot="actions" appearance="soft" name="bell" label="Notifications"></ads-icon-button>
 * 		<ads-menu slot="actions">…</ads-menu>
 * 	</ads-navbar>
 * </header>
 * ```
 *
 * Les rubriques sont des enfants directs : transmises par le `<slot>` d'un autre composant, elles ne passent pas dans « Plus ».
 *
 * @element ads-navbar
 *
 * @slot - Rubriques : des `ads-nav-item`.
 * @slot end - Rubriques placées à la fin, près des actions.
 * @slot brand - Logo ou nom de l'application.
 * @slot context - Sélecteur de ce que l'utilisateur regarde, par exemple le chantier ouvert.
 * @slot actions - Boutons et menus de l'utilisateur, toujours visibles.
 * @slot subnav - Second niveau : des `ads-nav-item`, sous la barre.
 *
 * @fires {{ href: string }} ads-navigate - Le lien d'une rubrique va être suivi dans la page. Annulable : l'application route alors elle-même.
 */
export class AdsNavbar extends LitElement {
	static override properties = {
		label: { reflect: true },
		subnavLabel: { attribute: "subnav-label", reflect: true },
		moreLabel: { attribute: "more-label", reflect: true },
		appearance: { reflect: true },
		lang: { reflect: true },
	};

	// Une rubrique va de la barre au menu « Plus » sans quitter sa place dans la page de l'application
	/** @internal */
	static override shadowRootOptions: ShadowRootInit = {
		...LitElement.shadowRootOptions,
		slotAssignment: "manual",
	};

	/** @internal */
	static override styles = [navbarStyles, solidBarStyles];

	/** Nom des rubriques pour un lecteur d'écran. Par défaut, « Navigation principale ». */
	declare label: string;

	/** Nom du second niveau pour un lecteur d'écran. Par défaut, « Navigation secondaire ». */
	declare subnavLabel: string;

	/** Texte du bouton qui montre les rubriques qui ne tiennent pas. Par défaut, « Plus ». */
	declare moreLabel: string;

	/** Fond de la couleur du logiciel, ou de la page. */
	declare appearance: AdsNavbarAppearance;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);
	private hiddenItems: Element[] = [];
	private isMoreOpen = false;
	private readonly contentObserver = new MutationObserver(() => {
		this.requestUpdate();
	});
	private readonly sizeObserver = new ResizeObserver(() => {
		requestAnimationFrame(() => {
			this.fitItems();
		});
	});

	constructor() {
		super();
		this.label = "";
		this.subnavLabel = "";
		this.moreLabel = "";
		this.appearance = "solid";
		this.addEventListener("ads-navigate", this.closeMore);
		this.addEventListener("keydown", this.handleKeyDown);
		this.addEventListener("focusout", this.handleFocusOut);
	}

	private get moreButton(): HTMLButtonElement | null {
		return this.shadowRoot?.querySelector<HTMLButtonElement>(".more") ?? null;
	}

	private childrenOf(slot: string): Element[] {
		return Array.from(this.children).filter((child) => child.slot === slot && !child.hasAttribute("hidden"));
	}

	override connectedCallback(): void {
		super.connectedCallback();
		document.addEventListener("pointerdown", this.handleOutsidePress);
		document.addEventListener("keydown", this.handlePageKeyDown);
		this.contentObserver.observe(this, {
			childList: true,
			characterData: true,
			subtree: true,
			attributeFilter: ["slot", "current", "hidden"],
		});
		this.requestUpdate();
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		document.removeEventListener("pointerdown", this.handleOutsidePress);
		document.removeEventListener("keydown", this.handlePageKeyDown);
		this.contentObserver.disconnect();
		this.sizeObserver.disconnect();
		this.isMoreOpen = false;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		for (const name of ["brand", "context", "actions", "subnav"]) this.assign(name, this.childrenOf(name));
		this.fitItems();
		this.observeSizes();
	}

	private observeSizes(): void {
		this.sizeObserver.disconnect();
		const zones = this.shadowRoot?.querySelectorAll(".zone") ?? [];
		for (const element of [this, ...zones, ...this.childrenOf(""), ...this.childrenOf("end")]) {
			this.sizeObserver.observe(element);
		}
	}

	private assign(name: string, elements: Element[]): void {
		this.shadowRoot?.querySelector<HTMLSlotElement>(`slot[name="${name}"]`)?.assign(...elements);
	}

	// Toutes les rubriques reviennent dans la barre pour être mesurées ; rien n'est affiché entre-temps
	private fitItems(): void {
		const bar = this.shadowRoot?.querySelector(".items");
		const { moreButton } = this;
		if (!bar || !moreButton) return;
		const { activeElement } = this.getRootNode() as Document | ShadowRoot;
		const hadMoreFocus = this.shadowRoot?.activeElement === moreButton;
		const items = [...this.childrenOf(""), ...this.childrenOf("end")];
		this.placeItems(items, items.length);
		const shownCount = countFitting(items, bar, moreButton);
		this.placeItems(items, shownCount);
		this.updateMore(items.slice(shownCount));
		this.keepFocus(activeElement, hadMoreFocus ? items.at(-1) : undefined);
	}

	private placeItems(items: Element[], shownCount: number): void {
		const shown = items.slice(0, shownCount);
		this.assign(
			"start",
			shown.filter((item) => item.slot === ""),
		);
		this.assign(
			"end",
			shown.filter((item) => item.slot === "end"),
		);
		this.assign("more", items.slice(shownCount));
	}

	private updateMore(hiddenItems: Element[]): void {
		const { moreButton } = this;
		this.hiddenItems = hiddenItems;
		if (hiddenItems.length === 0) this.closeMore();
		moreButton?.classList.toggle("unused", hiddenItems.length === 0);
		const hasCurrent = hiddenItems.some((item) => item.hasAttribute("current"));
		if (moreButton) moreButton.ariaCurrent = hasCurrent ? "true" : null;
	}

	// Le focus suit la rubrique qui entre dans « Plus », et revient à la barre quand « Plus » disparaît
	private keepFocus(activeElement: Element | null, returnedItem: Element | undefined): void {
		const isHidden = this.hiddenItems.some((item) => item === activeElement) && !this.isMoreOpen;
		if (isHidden) this.moreButton?.focus();
		else if (returnedItem instanceof HTMLElement && this.hiddenItems.length === 0) returnedItem.focus();
	}

	override render() {
		return html`<div class="bar ${this.appearance}">
				<div class="zone"><slot name="brand"></slot></div>
				<div class="zone" ?hidden=${this.childrenOf("context").length === 0}><slot name="context"></slot></div>
				<nav
					class="items"
					?hidden=${this.childrenOf("").length + this.childrenOf("end").length === 0}
					aria-label=${this.label || this.localize.adsTerm("mainNavigation")}
					lang=${this.localize.langOf(this.label)}
				>
					<div class="fitting">
						<div class="start"><slot name="start"></slot></div>
						<div class="end"><slot name="end"></slot></div>
					</div>
					<button
						class="more unused"
						id="more"
						type="button"
						lang=${this.localize.langOf(this.moreLabel)}
						aria-expanded=${String(this.isMoreOpen)}
						aria-controls="panel"
						@click=${this.toggleMore}
					>
						${this.moreLabel || this.localize.adsTerm("moreItems")}
						<wa-icon library="system" name="chevron-down" @wa-load=${stopOwnEvent} @wa-error=${stopOwnEvent}></wa-icon>
					</button>
					<wa-popup
						anchor="more"
						placement="bottom-end"
						flip
						shift
						?active=${this.isMoreOpen}
						@wa-reposition=${stopOwnEvent}
					>
						<div class="panel" id="panel"><slot name="more"></slot></div>
					</wa-popup>
				</nav>
				<div class="zone actions"><slot name="actions"></slot></div>
			</div>
			<nav
				class="subnav"
				aria-label=${this.subnavLabel || this.localize.adsTerm("secondaryNavigation")}
				lang=${this.localize.langOf(this.subnavLabel)}
				?hidden=${this.childrenOf("subnav").length === 0}
			>
				<slot name="subnav"></slot>
			</nav>`;
	}

	private readonly toggleMore = (): void => {
		this.isMoreOpen = !this.isMoreOpen;
		this.requestUpdate();
	};

	private readonly closeMore = (): void => {
		if (this.isMoreOpen) this.toggleMore();
	};

	private readonly handleKeyDown = (event: KeyboardEvent): void => {
		if (event.key !== "Escape" || !this.isMoreOpen) return;
		event.stopPropagation();
		this.moreButton?.focus();
		this.closeMore();
	};

	// Ouvert à la souris, « Plus » peut être déployé sans qu'aucun élément ait le focus
	private readonly handlePageKeyDown = (event: KeyboardEvent): void => {
		if (event.target === document.body) this.handleKeyDown(event);
	};

	private readonly handleFocusOut = ({ relatedTarget }: FocusEvent): void => {
		const isInside = relatedTarget === this || this.hiddenItems.some((item) => item === relatedTarget);
		if (relatedTarget && !isInside) this.closeMore();
	};

	private readonly handleOutsidePress = (event: Event): void => {
		const panel = this.shadowRoot?.querySelector(".panel");
		const isInside = event.composedPath().some((target) => target === this.moreButton || target === panel);
		if (!isInside) this.closeMore();
	};
}

// Un menu de l'application, dans les actions, émet les mêmes événements : ceux-là lui restent
function stopOwnEvent(event: Event): void {
	if (event.target === event.currentTarget) event.stopPropagation();
}

customElements.define("ads-navbar", AdsNavbar);

declare global {
	interface HTMLElementTagNameMap {
		"ads-navbar": AdsNavbar;
	}
}
