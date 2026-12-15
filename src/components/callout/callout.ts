import "@awesome.me/webawesome/dist/components/callout/callout.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { css, html, LitElement, nothing, type PropertyValues } from "lit";

import "../../icons.js";

/** Sens du message. */
export type AdsCalloutVariant = "neutral" | "brand" | "success" | "warning" | "danger";

const defaultIcons: Record<string, string> = {
	success: "circle-check",
	warning: "triangle-exclamation",
	danger: "circle-xmark",
};

function stopEvent(event: Event): void {
	event.stopPropagation();
}

/**
 * Message affiché dans la page, là où il concerne l'utilisateur : une information, une réussite, un risque ou une
 * erreur. Le titre ou le texte dit ce sens ; la couleur et l'icône l'appuient.
 *
 * Ajouté à une page déjà affichée, il est annoncé par un lecteur d'écran : tout de suite pour `danger`, sans couper la
 * lecture pour les autres. Présent dès le chargement, il est lu à sa place. Une erreur récupérable contient un bouton
 * « Réessayer », fourni par l'application.
 *
 * @element ads-callout
 *
 * @slot - Message, avec ses liens et ses boutons.
 * @slot title - Titre, à la place de l'attribut `title`, pour un vrai titre de section par exemple.
 * @slot icon - Icône, à la place de celle de la variante.
 */
export class AdsCallout extends LitElement {
	static override properties = {
		variant: { reflect: true },
		title: { reflect: true },
		icon: { reflect: true },
		withoutIcon: { type: Boolean, attribute: "without-icon", reflect: true },
		contentShown: { state: true },
	};

	static override styles = css`
		:host {
			display: block;
		}

		:host([hidden]) {
			display: none;
		}

		/* Web Awesome coupe ce qui dépasse, dont l'anneau de focus d'un lien (WCAG 2.4.7) */
		wa-callout::part(message) {
			min-width: 0;
			overflow: visible;
			overflow-wrap: anywhere;
		}

		wa-callout::part(icon) {
			align-items: flex-start;
		}

		wa-icon,
		::slotted([slot="icon"]) {
			margin-inline-end: var(--wa-space-s);
		}

		slot[name="title"] {
			display: block;
			font-family: var(--wa-font-family-heading);
			font-weight: var(--wa-font-weight-heading);
		}
	`;

	/** Sens du message. */
	declare variant: AdsCalloutVariant;

	/** Titre du message. */
	declare title: string;

	/** Nom d'une icône pleine de Font Awesome Free. Par défaut, celle de la variante. */
	declare icon: string;

	/** Retire l'icône : le texte prend toute la largeur. */
	declare withoutIcon: boolean;

	declare private contentShown: boolean;

	/** Déjà dans la page avant que le composant soit chargé, même après coup : il est lu à sa place. */
	private readonly isInitial = this.isConnected || document.readyState !== "complete";

	constructor() {
		super();
		this.variant = "brand";
		this.title = "";
		this.icon = "";
		this.withoutIcon = false;
		this.contentShown = true;
	}

	override connectedCallback(): void {
		super.connectedCallback();
		// Un message déplacé dans la page n'est pas annoncé une seconde fois
		if (!this.isInitial && !this.hasUpdated) this.contentShown = false;
	}

	// Un lecteur d'écran n'annonce que ce qui change dans une zone qu'il connaît déjà : elle naît vide, puis se remplit
	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		if (this.contentShown) return;
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				this.contentShown = true;
			});
		});
	}

	override render() {
		const liveRole = this.variant === "danger" ? "alert" : "status";
		return html`<div role=${this.isInitial ? nothing : liveRole}>
			${this.contentShown ? this.renderContent() : nothing}
		</div>`;
	}

	// title="" sur le contenu : sans lui, le navigateur montrerait le titre en infobulle au survol
	private renderContent() {
		return html`<wa-callout variant=${this.variant} title=""
			>${this.withoutIcon ? nothing : this.renderIcon()}<slot name="title">${this.title}</slot><slot></slot
		></wa-callout>`;
	}

	private renderIcon() {
		const name = this.icon || (defaultIcons[this.variant] ?? "circle-info");
		return html`<slot name="icon" slot="icon"
			><wa-icon
				family="classic"
				variant="solid"
				name=${encodeURIComponent(name)}
				@wa-load=${stopEvent}
				@wa-error=${stopEvent}
			></wa-icon
		></slot>`;
	}
}

customElements.define("ads-callout", AdsCallout);

declare global {
	interface HTMLElementTagNameMap {
		"ads-callout": AdsCallout;
	}
}
