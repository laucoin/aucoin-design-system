import WaDropdownItem from "@awesome.me/webawesome/dist/components/dropdown-item/dropdown-item.js";
import { css, type LitElement, type PropertyValues } from "lit";

import "../../icons.js";
import { rememberDefaults } from "../../default-options.js";

/** Sens de l'action. */
export type AdsMenuItemVariant = "neutral" | "danger";

/** `checkbox` : l'action se coche et se décoche. */
export type AdsMenuItemType = "normal" | "checkbox";

/** Ce que le composant utilise de `wa-dropdown-item`, en partie privé dans ses types. */
interface MenuItemBehaviour extends LitElement {
	readonly hasSubmenu: boolean;
	submenuOpen: boolean;
	linkElement: HTMLAnchorElement | null;
	submenuElement: HTMLElement | null;
	getSubmenuItems(): HTMLElement[];
	handleSizeChange(): void;
}

const MenuItemBase = WaDropdownItem as unknown as new () => MenuItemBehaviour;

const newTabProtection = ["noopener", "noreferrer"];
const targetsInSameTab = ["", "_self", "_parent", "_top"];

function protectedRel(rel: string | undefined, target: string | undefined): string {
	if (targetsInSameTab.includes((target ?? "").toLowerCase())) return rel ?? "";
	return [...new Set([...(rel ?? "").split(/\s+/).filter(Boolean), ...newTabProtection])].join(" ");
}

/**
 * Une action d'un `ads-menu`, un choix à cocher ou un lien. Choisie, elle fait émettre `ads-select` à son menu.
 *
 * Son texte dit ce qu'elle fait : « Supprimer le devis » se comprend sans la couleur de `variant="danger"`. Une action
 * avec un sous-menu l'ouvre, et ne se choisit pas.
 *
 * @element ads-menu-item
 *
 * @slot - Texte de l'action.
 * @slot icon - Icône avant le texte.
 * @slot details - Complément après le texte, un raccourci clavier par exemple.
 * @slot submenu - Des `ads-menu-item`, dans un sous-menu.
 */
export class AdsMenuItem extends MenuItemBase {
	static properties = {
		value: { reflect: true },
		variant: { reflect: true },
		type: { reflect: true },
		checked: { type: Boolean, reflect: true },
		disabled: { type: Boolean, reflect: true },
		href: { reflect: true },
		target: { reflect: true },
		rel: { reflect: true },
	};

	/** @internal */
	static css = css`
		${WaDropdownItem.css}

		:host {
			box-sizing: border-box;
			min-block-size: var(--wa-form-control-height);
			border-radius: var(--ads-menu-item-radius);
			overflow-wrap: anywhere;
		}

		:host([hidden]) {
			display: none;
		}

		:host(:state(disabled)),
		:host([disabled]),
		:host([disabled]) #details {
			opacity: 1;
			color: var(--ads-disabled-content);
		}

		/* Aussi précis que le survol d'une action dangereuse dans Web Awesome, pour l'emporter */
		:host([disabled][variant="danger"]:hover) {
			background-color: transparent;
			color: var(--ads-disabled-content);
		}

		@media (forced-colors: active) {
			:host([disabled]),
			:host([disabled][variant="danger"]:hover),
			:host([disabled]) #details {
				color: GrayText;
			}
		}

		#details {
			flex: 0 1 auto;
		}

		#submenu[popover] {
			box-sizing: border-box;
			min-width: min(var(--ads-menu-min-width), 100vw - 2 * var(--wa-space-m));
			max-width: calc(100vw - 2 * var(--wa-space-m));
			max-height: calc(100dvh - 2 * var(--wa-space-m));
			overflow: auto;
			box-shadow: var(--ads-shadow-menu);
		}

		::slotted(ads-menu-item) {
			font-size: inherit;
		}
	`;

	/** Valeur de l'action, à lire dans `ads-select`. */
	declare value: string | undefined;

	/** Sens de l'action : `danger` pour une action qui supprime ou ne s'annule pas. */
	declare variant: AdsMenuItemVariant;

	/** Action simple, ou à cocher. */
	declare type: AdsMenuItemType;

	/** Action cochée, avec `type="checkbox"`. */
	declare checked: boolean;

	/** Action affichée mais impossible à choisir. */
	declare disabled: boolean;

	/**
	 * Adresse à ouvrir : l'action devient un lien.
	 * Vérifier celle qui vient d'un utilisateur : comme sur un `<a>`, `javascript:` s'exécute.
	 */
	declare href: string | undefined;

	/** Où ouvrir le lien. Pour un nouvel onglet, `rel` contient toujours `noopener` et `noreferrer`. */
	declare target: string | undefined;

	/** Relation du lien avec la page. */
	declare rel: string | undefined;

	constructor() {
		super();
		this.variant = "neutral";
		rememberDefaults(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.shadowRoot?.addEventListener("wa-load", this.stopInnerEvent);
		this.shadowRoot?.addEventListener("wa-error", this.stopInnerEvent);
	}

	/**
	 * Web Awesome reconnaît les actions d'un menu à ce nom, au clavier comme dans un sous-menu. La balise, `tagName` et
	 * les sélecteurs CSS restent `ads-menu-item`.
	 *
	 * @internal
	 */
	override get localName(): string {
		return "wa-dropdown-item";
	}

	/**
	 * Web Awesome y déconseille les noms longs des tailles, qu'il accepte et que le menu lui transmet.
	 *
	 * @internal
	 */
	override handleSizeChange(): void {
		return undefined;
	}

	/**
	 * Web Awesome donnerait le focus à une action masquée, qui ne peut pas le prendre.
	 *
	 * @internal
	 */
	override getSubmenuItems(): HTMLElement[] {
		return super.getSubmenuItems().filter((item) => !item.hidden);
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		const label = this.shadowRoot?.querySelector("#label");
		if (this.submenuElement && label) this.submenuElement.ariaLabelledByElements = [label];
		if (this.linkElement) this.linkElement.rel = protectedRel(this.rel ?? "", this.target ?? "");
	}

	private readonly stopInnerEvent = (event: Event): void => {
		event.stopPropagation();
	};
}

customElements.define("ads-menu-item", AdsMenuItem);

declare global {
	interface HTMLElementTagNameMap {
		"ads-menu-item": AdsMenuItem;
	}
}
