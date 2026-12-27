import { css, html, LitElement } from "lit";

import { hasContent } from "../../slots.js";

/** `soft` : fond discret ; `solid` : fond de la couleur du logiciel. */
export type AdsFooterAppearance = "soft" | "solid";

/** Largeur d'un téléphone : en dessous, les blocs s'empilent. */
const phoneWidth = css`30rem`;

/**
 * Pied de page : le logo, les liens et les mentions fournis par l'application.
 *
 * Il contient un `<footer>` : le placer hors de `<main>`, `<article>` et `<section>`, sinon un lecteur d'écran ne l'annonce
 * plus comme le pied de la page.
 *
 * Les liens se placent directement dans le composant. Dans une liste, ils ne sont lisibles sur le fond `solid` que si la page
 * charge `webawesome.css`. Un bouton y garde un fond à lui.
 *
 * ```html
 * <ads-footer>
 * 	<img slot="brand" src="/logo.svg" alt="Atelier" />
 * 	<a href="/contact">Contact</a>
 * 	<a href="/aide">Aide</a>
 * 	<a slot="legal" href="/mentions-legales">Mentions légales</a>
 * </ads-footer>
 * ```
 *
 * @element ads-footer
 *
 * @slot - Liens.
 * @slot brand - Logo ou nom de l'application.
 * @slot legal - Mentions légales, sous les liens.
 */
export class AdsFooter extends LitElement {
	static override properties = {
		appearance: { reflect: true },
	};

	/** @internal */
	static override styles = css`
		:host {
			display: block;
			font-family: var(--wa-font-family-body);
			font-size: var(--wa-font-size-m);
			line-height: var(--wa-line-height-normal);
		}

		:host([hidden]),
		[hidden] {
			display: none !important;
		}

		footer {
			display: flex;
			flex-direction: column;
			gap: var(--wa-space-m);
			padding: var(--wa-space-l) var(--wa-space-m);
			overflow-wrap: anywhere;
		}

		.soft {
			border-block-start: var(--wa-border-width-s) solid var(--wa-color-surface-border);
			background-color: var(--wa-color-surface-lowered);
			color: var(--wa-color-text-normal);
		}

		/* Les styles d'une page l'emportent sur ::slotted : ceux de Web Awesome lisent ces deux variables */
		.solid {
			--wa-color-text-link: var(--wa-color-brand-on-loud);
			--wa-focus-ring: var(--wa-focus-ring-style) var(--wa-focus-ring-width) var(--wa-color-brand-on-loud);

			background-color: var(--wa-color-brand-fill-loud);
			color: var(--wa-color-brand-on-loud);
		}

		.main {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			justify-content: space-between;
			gap: var(--wa-space-m) var(--wa-space-xl);
		}

		.brand,
		.links,
		.legal {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			gap: var(--wa-space-xs) var(--wa-space-m);
			min-inline-size: 0;
		}

		.legal {
			font-size: var(--wa-font-size-s);
		}

		.soft .legal {
			color: var(--wa-color-text-quiet);
		}

		::slotted(*) {
			max-inline-size: 100%;
		}

		::slotted(a) {
			display: inline-flex;
			align-items: center;
			min-block-size: var(--ads-link-minimum);
			color: var(--wa-color-text-link);
			text-decoration: underline var(--wa-border-width-s);
			text-underline-offset: var(--ads-link-underline-offset);
		}

		::slotted(a:hover),
		::slotted(a:active) {
			text-decoration-thickness: var(--wa-border-width-m);
		}

		::slotted(a:active) {
			text-underline-offset: var(--wa-space-3xs);
		}

		::slotted(a:focus-visible) {
			outline: var(--wa-focus-ring);
			outline-offset: var(--wa-focus-ring-offset);
		}

		@media (max-width: ${phoneWidth}) {
			.main,
			.brand,
			.links,
			.legal {
				flex-direction: column;
				align-items: start;
			}
		}

		@media (forced-colors: active) {
			.solid {
				border-block-start: var(--wa-border-width-s) solid CanvasText;
			}
		}
	`;

	/** Fond discret, ou de la couleur du logiciel. */
	declare appearance: AdsFooterAppearance;

	constructor() {
		super();
		this.appearance = "soft";
	}

	override render() {
		const hasBrand = hasContent(this, "brand");
		const hasLinks = hasContent(this, "");
		return html`<footer class=${this.appearance}>
			<div class="main" ?hidden=${!hasBrand && !hasLinks}>
				<div class="brand" ?hidden=${!hasBrand}><slot name="brand" @slotchange=${this.handleSlotChange}></slot></div>
				<div class="links" ?hidden=${!hasLinks}><slot @slotchange=${this.handleSlotChange}></slot></div>
			</div>
			<div class="legal" ?hidden=${!hasContent(this, "legal")}>
				<slot name="legal" @slotchange=${this.handleSlotChange}></slot>
			</div>
		</footer>`;
	}

	private readonly handleSlotChange = (): void => {
		this.requestUpdate();
	};
}

customElements.define("ads-footer", AdsFooter);

declare global {
	interface HTMLElementTagNameMap {
		"ads-footer": AdsFooter;
	}
}
