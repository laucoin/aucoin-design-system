import { css, html, LitElement, type PropertyValues } from "lit";

import { AdsAccordionItem } from "../accordion-item/accordion-item.js";

/** Sections ouvertes : autant que voulu, toujours une, ou une au plus. */
export type AdsAccordionMode = "multiple" | "single" | "single-collapsible";

/** Apparence : cadre, fond doux ou aucun des deux. */
export type AdsAccordionAppearance = "outlined" | "soft" | "text";

/** Côté de l'icône, dans le sens de lecture. */
export type AdsAccordionIconPlacement = "end" | "start";

/**
 * Sections que l'utilisateur ouvre et ferme : d'un clic, avec Entrée ou Espace. Les flèches haut et bas, Début et Fin
 * passent d'un titre à l'autre.
 *
 * @element ads-accordion
 *
 * @slot - Sections, en `ads-accordion-item`.
 */
export class AdsAccordion extends LitElement {
	static override properties = {
		mode: { reflect: true },
		headingLevel: { type: Number, attribute: "heading-level", reflect: true },
		appearance: { reflect: true },
		iconPlacement: { attribute: "icon-placement", reflect: true },
	};

	// Les sections lisent les --ads-accordion-* : elles sont internes à ces deux composants
	static override styles = css`
		:host {
			--ads-accordion-icon-order: 0;
			--ads-accordion-line: var(--wa-color-surface-border);

			display: block;
			border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
			border-radius: var(--wa-panel-border-radius);
			background: var(--wa-color-surface-default);
		}

		:host([hidden]) {
			display: none;
		}

		:host([icon-placement="start"]) {
			--ads-accordion-icon-order: -1;
		}

		:host([appearance="soft"]) {
			--ads-accordion-line: var(--wa-color-surface-default);

			border-color: transparent;
			background: var(--wa-color-neutral-fill-quiet);
		}

		:host([appearance="text"]) {
			border: none;
			border-radius: 0;
			background: none;
		}

		::slotted(*) {
			--ads-accordion-top-radius: 0;
			--ads-accordion-bottom-radius: 0;
		}

		::slotted(:not(:last-child)) {
			border-block-end: var(--wa-border-width-s) solid var(--ads-accordion-line);
		}

		:host(:not([appearance="text"])) ::slotted(:first-child) {
			--ads-accordion-top-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));
		}

		:host(:not([appearance="text"])) ::slotted(:last-child) {
			--ads-accordion-bottom-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));
		}
	`;

	/**
	 * Plusieurs sections ouvertes (`multiple`), une seule qui ne se ferme qu'en ouvrant une autre (`single`), ou une au plus
	 * (`single-collapsible`).
	 */
	declare mode: AdsAccordionMode;

	/** Niveau des titres de section dans la page, de 1 à 6. */
	declare headingLevel: number;

	/** Apparence : cadre (`outlined`), fond doux (`soft`) ou lignes seules (`text`). */
	declare appearance: AdsAccordionAppearance;

	/** Icône après le titre (`end`) ou avant (`start`). */
	declare iconPlacement: AdsAccordionIconPlacement;

	/** Suit l'ouverture d'une section par l'utilisateur, par l'application ou par la recherche du navigateur. */
	private readonly expansionObserver = new MutationObserver((changes) => {
		const changed = new Set(changes.map(({ target }) => target));
		this.keepOneOpen(this.items.findLast((item) => changed.has(item) && item.expanded));
	});

	constructor() {
		super();
		this.mode = "multiple";
		this.headingLevel = 3;
		this.appearance = "outlined";
		this.iconPlacement = "end";
		this.addEventListener("keydown", this.handleKeyDown);
	}

	/** Sections de cet accordéon, sans celles d'un accordéon placé dans une section. */
	private get items(): AdsAccordionItem[] {
		return [...this.children].filter((child) => child instanceof AdsAccordionItem);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.expansionObserver.observe(this, { attributeFilter: ["expanded"], subtree: true });
		if (this.hasUpdated) this.arrangeItems();
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.expansionObserver.disconnect();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		if (changedProperties.has("mode") || changedProperties.has("headingLevel")) this.arrangeItems();
	}

	override render() {
		return html`<slot @slotchange=${this.arrangeItems}></slot>`;
	}

	private readonly arrangeItems = (): void => {
		for (const item of this.items) {
			item.headingLevel = this.headingLevel;
			item.staysOpen = this.mode === "single";
		}
		this.keepOneOpen();
	};

	/** Dans un mode à une seule section, ferme les autres. Par défaut, garde la première ouverte. */
	private keepOneOpen(kept = this.items.find((item) => item.expanded)): void {
		if (this.mode !== "single" && this.mode !== "single-collapsible") return;
		if (!kept) return;
		for (const item of this.items) {
			if (item !== kept) item.expanded = false;
		}
	}

	private readonly handleKeyDown = (event: KeyboardEvent): void => {
		if (event.ctrlKey || event.metaKey || event.altKey) return;
		const items = this.items.filter((item) => !item.disabled && !item.hidden);
		// Une touche dans le contenu d'une section n'a pas la section pour cible
		const current = items.findIndex((item) => item === event.target);
		if (current === -1) return;
		const places: Record<string, number> = {
			ArrowUp: current - 1,
			ArrowDown: (current + 1) % items.length,
			Home: 0,
			End: -1,
		};
		const place = places[event.key];
		if (place === undefined) return;
		event.preventDefault();
		items.at(place)?.focus();
	};
}

customElements.define("ads-accordion", AdsAccordion);

declare global {
	interface HTMLElementTagNameMap {
		"ads-accordion": AdsAccordion;
	}
}
