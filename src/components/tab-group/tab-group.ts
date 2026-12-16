import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { revealIn, scrollByPage } from "../../scroll-bar.js";
import { tabGroupStyles } from "../../tab-group-styles.js";
import { AdsTab } from "../tab/tab.js";
import { AdsTabPanel } from "../tab-panel/tab-panel.js";

/** Côté des onglets par rapport à leur panneau. */
export type AdsTabGroupPlacement = "top" | "bottom" | "start" | "end";

/** `auto` : les flèches changent de panneau ; `manual` : elles ne déplacent que le focus, Entrée change de panneau. */
export type AdsTabGroupActivation = "auto" | "manual";

let groupCount = 0;

/**
 * Plusieurs contenus au même endroit, un seul visible à la fois. Chaque `ads-tab` montre l'`ads-tab-panel` du même nom.
 *
 * Au clavier, les flèches, Début et Fin passent d'un onglet à l'autre, Tab entre dans le panneau. Quand un panneau est long
 * à charger, préférer `activation="manual"`. Pour aller vers d'autres pages, utiliser `ads-navbar` : ses liens s'ouvrent
 * dans un nouvel onglet du navigateur et se partagent.
 *
 * ```html
 * <ads-tab-group label="Devis">
 * 	<ads-tab panel="lignes">Lignes</ads-tab>
 * 	<ads-tab panel="client">Client</ads-tab>
 * 	<ads-tab-panel name="lignes">…</ads-tab-panel>
 * 	<ads-tab-panel name="client">…</ads-tab-panel>
 * </ads-tab-group>
 * ```
 *
 * @element ads-tab-group
 *
 * @slot - Panneaux : des `ads-tab-panel`.
 * @slot nav - Onglets : des `ads-tab`, qui s'y placent seuls.
 *
 * @fires {{ name: string }} ads-tab-show - Un panneau s'affiche ; `name` est le sien.
 * @fires {{ name: string }} ads-tab-hide - Un panneau se masque ; `name` est le sien.
 */
export class AdsTabGroup extends LitElement {
	static override properties = {
		active: { reflect: true },
		placement: { reflect: true },
		activation: { reflect: true },
		label: { reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static override styles = tabGroupStyles;

	/**
	 * Nom du panneau affiché. Un onglet demandé avant d'être dans la page est affiché à son arrivée ; un onglet actif
	 * retiré, désactivé ou masqué laisse la place au suivant.
	 */
	declare active: string;

	/** Côté des onglets. Quand la place manque, `start` et `end` les placent au-dessus du panneau. */
	declare placement: AdsTabGroupPlacement;

	/** Moment où le panneau change au clavier : dès que l'onglet a le focus, ou avec Entrée. */
	declare activation: AdsTabGroupActivation;

	/** Nom du groupe d'onglets pour un lecteur d'écran. */
	declare label: string;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);
	private readonly idPrefix = `ads-tab-group-${String(++groupCount)}`;
	private linkCount = 0;
	private knownTabs: AdsTab[] = [];
	private shownTab: AdsTab | undefined;
	private announcedTab: AdsTab | undefined;
	private focusedTab: AdsTab | undefined;
	private awaitedPanel = "";
	private isOverflowing = false;
	private isToReveal = false;
	private readonly sizeObserver = new ResizeObserver(() => {
		this.updateOverflow();
	});

	constructor() {
		super();
		this.active = "";
		this.placement = "top";
		this.activation = "auto";
		this.label = "";
	}

	private get tabs(): AdsTab[] {
		return Array.from(this.children).filter((child) => child instanceof AdsTab);
	}

	private get panels(): AdsTabPanel[] {
		return Array.from(this.children).filter((child) => child instanceof AdsTabPanel);
	}

	private findAvailable(panel: string): AdsTab | undefined {
		return this.tabs.find((tab) => tab.panel === panel && isAvailable(tab));
	}

	private get bar(): HTMLElement | null {
		return this.shadowRoot?.querySelector<HTMLElement>(".tabs") ?? null;
	}

	private get isVertical(): boolean {
		return this.placement === "start" || this.placement === "end";
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.shadowRoot?.addEventListener("wa-load", stopPropagation);
		this.shadowRoot?.addEventListener("wa-error", stopPropagation);
		this.observeSizes();
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.sizeObserver.disconnect();
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		super.willUpdate(changedProperties);
		const { tabs, shownTab } = this;
		const requestedPanel = changedProperties.has("active") ? this.active : this.awaitedPanel;
		this.awaitedPanel = tabs.some((tab) => tab.panel === requestedPanel) ? "" : requestedPanel;
		const isKept = shownTab && tabs.includes(shownTab) && isAvailable(shownTab);
		const kept = isKept ? shownTab : this.findAvailable(this.active);
		const tab = this.findAvailable(requestedPanel) ?? kept ?? this.findReplacement();
		this.isToReveal ||= tab !== shownTab;
		this.shownTab = tab;
		this.active = tab?.panel ?? this.active;
		this.knownTabs = tabs;
	}

	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		super.firstUpdated(changedProperties);
		this.observeSizes();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		this.linkTabsToPanels();
		this.revealShownTab();
		this.updateOverflow();
		this.restoreFocus();
		this.announceChange(changedProperties.get("active"));
	}

	// Rien au premier affichage, ni quand l'onglet actif change seulement de nom
	private announceChange(previous: string | undefined): void {
		const { announcedTab, shownTab } = this;
		this.announcedTab = shownTab;
		if (!announcedTab || announcedTab === shownTab || previous === undefined) return;
		this.dispatchEvent(new CustomEvent("ads-tab-hide", { detail: { name: previous } }));
		if (shownTab) this.dispatchEvent(new CustomEvent("ads-tab-show", { detail: { name: this.active } }));
	}

	// Le focus d'un onglet qui disparaît va à l'onglet actif, sauf si l'utilisateur est déjà ailleurs
	private restoreFocus(): void {
		const { focusedTab } = this;
		if (!focusedTab || (this.tabs.includes(focusedTab) && isAvailable(focusedTab))) return;
		this.focusedTab = undefined;
		const { activeElement } = this.getRootNode() as Document | ShadowRoot;
		const isLost = activeElement === null || activeElement === document.body || activeElement === focusedTab;
		if (isLost) this.shownTab?.focus();
	}

	private observeSizes(): void {
		this.sizeObserver.disconnect();
		for (const element of [this.bar, ...this.tabs]) if (element) this.sizeObserver.observe(element);
	}

	// Le suivant de l'onglet disparu, sinon le précédent
	private findReplacement(): AdsTab | undefined {
		const index = this.shownTab ? this.knownTabs.indexOf(this.shownTab) : 0;
		const { tabs } = this;
		return tabs.slice(Math.max(index, 0)).find(isAvailable) ?? tabs.findLast(isAvailable);
	}

	private linkTabsToPanels(): void {
		const { shownTab, tabs, panels } = this;
		for (const tab of tabs) {
			tab.ariaSelected = String(tab === shownTab);
			tab.id ||= this.createId("tab");
			const panel = panels.find(({ name }) => name === tab.panel);
			if (panel) tab.setAttribute("aria-controls", (panel.id ||= this.createId("panel")));
			else tab.removeAttribute("aria-controls");
		}
		for (const panel of panels) {
			const tab = tabs.find(({ panel: name }) => name === panel.name);
			if (tab) panel.setAttribute("aria-labelledby", tab.id);
			else panel.removeAttribute("aria-labelledby");
			panel.hidden = tab === undefined || tab !== shownTab;
		}
		this.updateTabStop();
	}

	// Tab entre par l'onglet actif, et sort depuis celui qui a le focus
	private updateTabStop(): void {
		const tabStop = this.focusedTab ?? this.shownTab;
		for (const tab of this.tabs) tab.tabIndex = tab === tabStop ? 0 : -1;
	}

	private revealShownTab(): void {
		if (this.isToReveal && this.bar && this.shownTab) revealIn(this.bar, this.shownTab);
		this.isToReveal = false;
	}

	private createId(role: string): string {
		return `${this.idPrefix}-${role}-${String(++this.linkCount)}`;
	}

	private updateOverflow(): void {
		const { bar } = this;
		const isOverflowing = bar !== null && !this.isVertical && bar.scrollWidth > this.offsetWidth;
		if (isOverflowing === this.isOverflowing) return;
		this.isOverflowing = isOverflowing;
		this.isToReveal = true;
		this.requestUpdate();
	}

	// Barre hors du parcours de Tab : Firefox s'arrête sinon sur toute zone qui défile
	override render() {
		return html`<div class="group">
			<div class="bar">
				${this.isOverflowing ? this.renderScrollButton("chevron-left", "previousTabs", -1) : ""}
				<div
					class="tabs"
					role="tablist"
					tabindex="-1"
					aria-label=${this.label || nothing}
					aria-orientation=${this.isVertical ? "vertical" : nothing}
					@click=${this.handleClick}
					@keydown=${this.handleKeyDown}
					@focusin=${this.handleFocusIn}
					@focusout=${this.handleFocusOut}
				>
					<slot name="nav" @slotchange=${this.handleTabsChange}></slot>
				</div>
				${this.isOverflowing ? this.renderScrollButton("chevron-right", "nextTabs", 1) : ""}
			</div>
			<div class="panels"><slot @slotchange=${this.handleTabsChange}></slot></div>
		</div>`;
	}

	// À la souris et au toucher seulement : au clavier, les flèches font déjà défiler la barre
	private renderScrollButton(icon: string, label: "previousTabs" | "nextTabs", direction: number): TemplateResult {
		return html`<button
			class="scroll"
			type="button"
			tabindex="-1"
			aria-label=${this.localize.adsTerm(label)}
			lang=${this.localize.lang()}
			@click=${() => {
				if (this.bar) scrollByPage(this.bar, direction);
			}}
		>
			<wa-icon library="system" name=${icon}></wa-icon>
		</button>`;
	}

	private tabOf(event: Event): AdsTab | undefined {
		return this.tabs.find((tab) => event.composedPath().includes(tab));
	}

	private select(tab: AdsTab | undefined): void {
		if (!tab || !isAvailable(tab)) return;
		this.awaitedPanel = "";
		this.active = tab.panel;
	}

	private readonly handleTabsChange = (): void => {
		this.observeSizes();
		this.requestUpdate();
	};

	private readonly handleClick = (event: Event): void => {
		this.select(this.tabOf(event));
	};

	private readonly handleKeyDown = (event: KeyboardEvent): void => {
		const tab = this.tabOf(event);
		if (!tab || event.altKey || event.ctrlKey || event.metaKey) return;
		const isActivation = event.key === "Enter" || event.key === " ";
		const destination = isActivation ? tab : this.findDestination(event.key, tab);
		if (!destination) return;
		event.preventDefault();
		destination.focus({ preventScroll: !this.isVertical });
		if (this.bar) revealIn(this.bar, destination);
		if (isActivation || this.activation === "auto") this.select(destination);
	};

	private findDestination(key: string, from: AdsTab): AdsTab | undefined {
		const { tabs } = this;
		const horizontalKeys = this.matches(":dir(rtl)") ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
		const [previousKey, nextKey] = this.isVertical ? ["ArrowUp", "ArrowDown"] : horizontalKeys;
		const index = tabs.indexOf(from);
		const others = [...tabs.slice(index + 1), ...tabs.slice(0, index)];
		if (key === "Home") return tabs.find(isAvailable);
		if (key === "End") return tabs.findLast(isAvailable);
		if (key === nextKey) return others.find(isAvailable);
		return key === previousKey ? others.findLast(isAvailable) : undefined;
	}

	private readonly handleFocusIn = (event: Event): void => {
		this.focusedTab = this.tabOf(event);
		this.updateTabStop();
	};

	// Un onglet retiré de la page perd le focus juste avant de partir : il est à rendre à celui qui le remplace
	private readonly handleFocusOut = (event: FocusEvent): void => {
		const tab = event.target as AdsTab;
		queueMicrotask(() => {
			if (!this.contains(tab) || this.focusedTab !== tab || !isAvailable(tab)) return;
			this.focusedTab = undefined;
			this.updateTabStop();
		});
	};
}

function isAvailable(tab: AdsTab): boolean {
	return !tab.disabled && !tab.hidden;
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-tab-group", AdsTabGroup);

declare global {
	interface HTMLElementTagNameMap {
		"ads-tab-group": AdsTabGroup;
	}
}
