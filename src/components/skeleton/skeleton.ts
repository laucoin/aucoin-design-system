import "@awesome.me/webawesome/dist/components/skeleton/skeleton.js";
import { css, html, LitElement } from "lit";

/** Forme du contenu attendu. */
export type AdsSkeletonShape = "text" | "rectangle" | "circle";

/**
 * Place tenue par un contenu qui arrive, à sa forme et à sa taille : celle du CSS de l'application. Un lecteur d'écran
 * l'ignore ; la zone en chargement porte `aria-busy="true"` et dit elle-même qu'elle charge.
 *
 * L'application le remplace par le contenu, ou par un `ads-callout` si le chargement échoue.
 *
 * @element ads-skeleton
 */
export class AdsSkeleton extends LitElement {
	static override properties = {
		shape: { reflect: true },
	};

	static override styles = css`
		:host {
			display: block;
			height: var(--wa-font-size-m);
		}

		:host([shape="rectangle"]) {
			height: var(--wa-space-3xl);
		}

		:host([shape="circle"]) {
			width: var(--wa-space-3xl);
			height: auto;
			aspect-ratio: 1;
		}

		:host([hidden]) {
			display: none;
		}

		wa-skeleton {
			min-height: 0;
		}

		wa-skeleton::part(indicator) {
			border-radius: var(--wa-border-radius-pill);
		}

		:host([shape="rectangle"]) wa-skeleton::part(indicator) {
			border-radius: var(--wa-border-radius-m);
		}

		:host([shape="circle"]) wa-skeleton::part(indicator) {
			border-radius: var(--wa-border-radius-circle);
		}

		/* En contraste forcé, Web Awesome choisit déjà une couleur du système */
		@media (forced-colors: none) {
			wa-skeleton {
				--color: var(--wa-color-neutral-border-quiet);
			}
		}

		@media (prefers-reduced-motion: reduce) {
			wa-skeleton::part(indicator) {
				animation: none;
			}
		}
	`;

	/** Forme : ligne de texte (`text`), bloc (`rectangle`) ou rond (`circle`). */
	declare shape: AdsSkeletonShape;

	constructor() {
		super();
		this.shape = "text";
	}

	override render() {
		return html`<wa-skeleton effect="pulse" aria-hidden="true"></wa-skeleton>`;
	}
}

customElements.define("ads-skeleton", AdsSkeleton);

declare global {
	interface HTMLElementTagNameMap {
		"ads-skeleton": AdsSkeleton;
	}
}
