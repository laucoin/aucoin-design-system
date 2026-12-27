import WaDropdown from "@awesome.me/webawesome/dist/components/dropdown/dropdown.js";
import { css, type LitElement, type PropertyValues } from "lit";

import { nativeControl, whenControlRendered } from "../../native-control.js";
import { focusedPath } from "../../restore-focus.js";
import { AdsMenuItem } from "../menu-item/menu-item.js";
import { rememberDefaults } from "../../default-options.js";

/** Côté et alignement préférés ; le menu passe de l'autre côté quand la place manque. */
export type AdsMenuPlacement =
	| "top"
	| "top-start"
	| "top-end"
	| "bottom"
	| "bottom-start"
	| "bottom-end"
	| "right"
	| "right-start"
	| "right-end"
	| "left"
	| "left-start"
	| "left-end";

/** Taille du texte des actions. */
export type AdsMenuSize = "small" | "medium" | "large";

/** Ce que le composant utilise de `wa-dropdown`, privé dans ses types. */
interface MenuBehaviour extends LitElement {
	menu: HTMLElement;
	originalTrigger: HTMLElement | null;
	getItems(includeDisabled?: boolean): AdsMenuItem[];
	getSubmenuItems(parent: AdsMenuItem, includeDisabled?: boolean): AdsMenuItem[];
	getTrigger(): HTMLElement | null;
	handleMenuSlotChange(): Promise<void>;
	handleMenuClick(event: Event): void;
	handleSizeChange(): void;
	makeSelection(item: AdsMenuItem, sourceEvent: Event): void;
	syncAriaAttributes(): Promise<void>;
}

const MenuBase = WaDropdown as unknown as new () => MenuBehaviour;

/**
 * Actions secondaires, derrière un bouton. Les flèches, Début, Fin et la première lettre d'une action la trouvent ;
 * Entrée la choisit ; Échap ferme le menu. Sans action, il ne s'ouvre pas.
 *
 * Le bouton du slot `trigger` nomme aussi le menu : un bouton avec une icône seule a donc besoin d'un nom. Pour une aide
 * ou un formulaire, utiliser `ads-popover`.
 *
 * @element ads-menu
 *
 * @slot trigger - Bouton qui ouvre le menu, placé directement dans `ads-menu`.
 * @slot - Des `ads-menu-item`, séparés au besoin par un `ads-divider` ou un titre.
 *
 * @fires {undefined} ads-show - Le menu s'ouvre.
 * @fires {undefined} ads-after-show - Le menu est ouvert.
 * @fires {undefined} ads-hide - Le menu va se fermer. Annulable : il reste alors ouvert, pour cocher plusieurs actions par exemple.
 * @fires {undefined} ads-after-hide - Le menu est fermé et le focus rendu : l'application peut le placer ailleurs.
 * @fires {{ item: AdsMenuItem }} ads-select - Une action est choisie.
 */
export class AdsMenu extends MenuBase {
	static properties = {
		open: { type: Boolean, reflect: true },
		placement: { reflect: true },
		size: { reflect: true },
	};

	// Héritage et non composition : Web Awesome cherche le bouton et les actions dans ses propres enfants
	/** @internal */
	static css = [
		WaDropdown.css,
		css`
			#menu {
				box-sizing: border-box;
				min-width: min(var(--ads-menu-min-width), var(--auto-size-available-width, 100vw));
				font-family: var(--wa-font-family-body);
				font-weight: var(--wa-font-weight-body);
				box-shadow: var(--ads-shadow-menu);
			}
		`,
	];

	/** Menu ouvert. */
	declare open: boolean;

	/** Côté et alignement préférés ; le menu passe de l'autre côté quand la place manque. */
	declare placement: AdsMenuPlacement;

	/** Taille du texte des actions. */
	declare size: AdsMenuSize;

	private lastSelected: AdsMenuItem | null = null;

	private isHideCancelled = false;

	constructor() {
		super();
		this.size = "medium";
		this.addEventListener("wa-show", this.handleShow);
		this.addEventListener("wa-after-show", this.handleAfterShow);
		this.addEventListener("wa-hide", this.handleHide);
		this.addEventListener("wa-after-hide", this.handleAfterHide);
		this.addEventListener("wa-select", this.handleSelect);
		this.addEventListener("wa-reposition", this.stopOwnEvent);
		this.addEventListener("submenu-opening", this.stopSubmenuEvent);
		rememberDefaults(this);
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		super.willUpdate(changedProperties);
		if (changedProperties.has("open") && this.open && !this.hasItem) this.open = false;
	}

	private get hasItem(): boolean {
		const content = Array.from(this.children).flatMap((child) =>
			child instanceof HTMLSlotElement ? child.assignedElements({ flatten: true }) : [child],
		);
		return content.some((element) => element instanceof AdsMenuItem && !element.hidden);
	}

	/**
	 * Web Awesome s'arrêterait sur une action masquée, qui ne peut pas prendre le focus.
	 *
	 * @internal
	 */
	override getItems(includeDisabled?: boolean): AdsMenuItem[] {
		return super.getItems(includeDisabled).filter((item) => !item.hidden);
	}

	/** @internal */
	override getSubmenuItems(parent: AdsMenuItem, includeDisabled?: boolean): AdsMenuItem[] {
		return super.getSubmenuItems(parent, includeDisabled).filter((item) => !item.hidden);
	}

	/** @internal */
	override async handleMenuSlotChange(): Promise<void> {
		if (!this.hasItem) this.open = false;
		await super.handleMenuSlotChange();
	}

	/**
	 * Web Awesome y déconseille les noms longs des tailles, qu'il accepte.
	 *
	 * @internal
	 */
	override handleSizeChange(): void {
		return undefined;
	}

	/**
	 * Web Awesome n'y reconnaît que sa propre balise.
	 *
	 * @internal
	 */
	override handleMenuClick(event: Event): void {
		const item = (event.target as Element).closest("ads-menu-item");
		if (!item || item.disabled) return;
		if (item.hasSubmenu) item.submenuOpen = true;
		else this.makeSelection(item, event);
	}

	/**
	 * Un lecteur d'écran lit l'état du menu sur le bouton natif, que Web Awesome ne cherche que dans `wa-button`.
	 *
	 * @internal
	 */
	override async syncAriaAttributes(): Promise<void> {
		const trigger = this.getTrigger();
		if (!trigger) return;
		await whenControlRendered(trigger);
		const control = nativeControl(trigger);
		control.setAttribute("aria-haspopup", "menu");
		control.setAttribute("aria-expanded", String(this.open));
		this.menu.ariaLabelledByElements = [trigger];
	}

	private get hasFocusInside(): boolean {
		return focusedPath().includes(this.menu);
	}

	private readonly stopSubmenuEvent = (event: Event): void => {
		event.stopImmediatePropagation();
	};

	private readonly stopOwnEvent = (event: Event): boolean => {
		const isOwn = event.target === this;
		if (isOwn) event.stopImmediatePropagation();
		return isOwn;
	};

	// Après une fermeture annulée, Web Awesome annonce une seconde ouverture
	private readonly handleShow = (event: Event): void => {
		if (!this.stopOwnEvent(event)) return;
		if (!this.isHideCancelled) this.dispatchEvent(new CustomEvent("ads-show"));
		this.isHideCancelled = false;
	};

	private readonly handleAfterShow = (event: Event): void => {
		if (this.stopOwnEvent(event)) this.dispatchEvent(new CustomEvent("ads-after-show"));
	};

	private readonly handleHide = (event: Event): void => {
		if (!this.stopOwnEvent(event)) return;
		const selected = this.lastSelected;
		this.lastSelected = null;
		this.isHideCancelled = !this.dispatchEvent(new CustomEvent("ads-hide", { cancelable: true }));
		if (this.isHideCancelled) {
			event.preventDefault();
			// Web Awesome a déjà rendu le focus au bouton : sans cela, Entrée fermerait le menu au lieu de cocher
			selected?.focus({ preventScroll: true });
			return;
		}
		// Web Awesome ne rend le focus qu'après Échap, et après `ads-after-hide`
		this.originalTrigger = null;
	};

	private readonly handleAfterHide = (event: Event): void => {
		if (!this.stopOwnEvent(event)) return;
		if (this.hasFocusInside) this.getTrigger()?.focus({ preventScroll: true });
		this.dispatchEvent(new CustomEvent("ads-after-hide"));
	};

	private readonly handleSelect = (event: Event): void => {
		if (!this.stopOwnEvent(event)) return;
		this.lastSelected = (event as CustomEvent<{ item: AdsMenuItem }>).detail.item;
		this.dispatchEvent(new CustomEvent("ads-select", { detail: { item: this.lastSelected } }));
	};
}

customElements.define("ads-menu", AdsMenu);

declare global {
	interface HTMLElementTagNameMap {
		"ads-menu": AdsMenu;
	}
}
