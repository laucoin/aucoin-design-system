import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { css, html, LitElement, nothing, type TemplateResult } from "lit";

import "../../icons.js";
import { announceNavigation, protectedRel } from "../../link.js";

const chevron = html`<wa-icon library="system" name="chevron-right"></wa-icon>`;

/**
 * Niveau d'un `ads-breadcrumb`. Il ne s'utilise pas hors d'un fil d'Ariane.
 *
 * @element ads-breadcrumb-item
 *
 * @slot - Nom du niveau.
 * @slot start - Icône ou texte court avant le nom.
 * @slot end - Icône ou texte court après le nom.
 *
 * @fires {{ href: string }} ads-navigate - Le lien va être suivi dans la page. Annulable : l'application route alors
 * elle-même.
 */
export class AdsBreadcrumbItem extends LitElement {
	static override properties = {
		href: { reflect: true },
		target: { reflect: true },
		rel: { reflect: true },
		current: { type: Boolean, reflect: true },
	};

	/** @internal */
	static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

	/** @internal */
	static override styles = css`
		:host {
			display: inline-flex;
			align-items: center;
			min-inline-size: 0;
			color: var(--wa-color-text-normal);
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-m);
			line-height: var(--wa-line-height-normal);
		}

		:host([hidden]) {
			display: none;
		}

		/* Cible d'au moins 24 pixels (WCAG 2.5.8) */
		.level {
			display: inline-flex;
			align-items: center;
			gap: var(--wa-space-2xs);
			min-inline-size: 0;
			min-block-size: var(--ads-link-minimum);
			color: inherit;
			overflow-wrap: anywhere;
		}

		a.level {
			border-radius: var(--ads-border-radius-inner);
			color: var(--wa-color-text-link);
			text-decoration-line: underline;
			text-decoration-thickness: var(--wa-border-width-s);
			text-underline-offset: var(--ads-link-underline-offset);
		}

		@media (hover: hover) {
			a.level:hover {
				color: var(--wa-color-text-normal);
			}
		}

		a.level:active {
			text-decoration-thickness: var(--wa-border-width-m);
		}

		a.level:focus-visible {
			outline: var(--wa-focus-ring);
			outline-offset: var(--wa-focus-ring-offset);
		}

		:host([current]) .level {
			font-weight: var(--wa-font-weight-bold);
		}

		.separator {
			display: inline-flex;
			flex: none;
			margin-inline: var(--wa-space-xs);
			color: var(--wa-color-text-quiet);
		}

		.separator:dir(rtl) wa-icon {
			scale: -1 1;
		}
	`;

	/**
	 * Adresse du niveau. Sans elle, le nom s'affiche sans lien.
	 * Vérifier celle qui vient d'un utilisateur : comme sur un `<a>`, `javascript:` s'exécute.
	 */
	declare href: string | null;

	/** Où ouvrir le lien : `_blank` pour un nouvel onglet, alors protégé par `rel`. */
	declare target: string | null;

	/** Relation avec la page liée, comme sur un `<a>`. */
	declare rel: string | null;

	/** Niveau de la page affichée, le dernier en général. Un lecteur d'écran l'annonce comme la page courante. */
	declare current: boolean;

	private separator: Node | TemplateResult | null = null;

	constructor() {
		super();
		this.href = null;
		this.target = null;
		this.rel = null;
		this.current = false;
	}

	// Un framework peut donner undefined pour une adresse absente
	private get hasLink(): boolean {
		return (this.href ?? null) !== null;
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.role = "listitem";
	}

	/**
	 * Affiche ce qui sépare ce niveau du suivant.
	 *
	 * @param separator - Séparateur de l'application, à la place du chevron.
	 * @internal
	 */
	showSeparator(separator: Node | undefined): void {
		this.separator = separator ?? chevron;
		this.requestUpdate();
	}

	/** @internal */
	hideSeparator(): void {
		this.separator = null;
		this.requestUpdate();
	}

	override render() {
		const current = this.current ? "page" : nothing;
		const name = html`<slot name="start"></slot><span><slot></slot></span><slot name="end"></slot>`;
		const level = !this.hasLink
			? html`<span class="level" aria-current=${current}>${name}</span>`
			: html`<a
					class="level"
					href=${this.href ?? nothing}
					target=${this.target ?? nothing}
					rel=${protectedRel(this.rel ?? "", this.target ?? "") || nothing}
					aria-current=${current}
					@click=${this.handleClick}
					>${name}</a
				>`;
		return html`${level}${this.separator ? html`<span class="separator" aria-hidden="true" @wa-load=${stopPropagation} @wa-error=${stopPropagation}>${this.separator}</span>` : ""}`;
	}

	private readonly handleClick = (event: MouseEvent): void => {
		announceNavigation(this, event);
	};
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-breadcrumb-item", AdsBreadcrumbItem);

declare global {
	interface HTMLElementTagNameMap {
		"ads-breadcrumb-item": AdsBreadcrumbItem;
	}
}
