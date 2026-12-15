import WaCarouselItem from "@awesome.me/webawesome/dist/components/carousel-item/carousel-item.js";
import { css, type LitElement } from "lit";
import { rememberDefaults } from "../../default-options.js";

const CarouselItemBase = WaCarouselItem as unknown as new () => LitElement;

/**
 * Vue d'un `ads-carousel` : une image, une carte ou tout autre contenu.
 *
 * @element ads-carousel-item
 *
 * @slot - Contenu de la vue. Une image remplit la vue, recadrée si ses proportions sont différentes.
 */
export class AdsCarouselItem extends CarouselItemBase {
	constructor() {
		super();
		rememberDefaults(this);
	}
	/** @internal */
	static css = [
		WaCarouselItem.css,
		css`
			:host([hidden]) {
				display: none;
			}

			/* Les proportions ne sont qu'un minimum : un texte agrandi n'est pas coupé */
			:host {
				max-block-size: none;
				overflow-wrap: anywhere;
			}

			::slotted(img) {
				flex: 1 1 0;
				min-block-size: 0;
			}
		`,
	];
}

customElements.define("ads-carousel-item", AdsCarouselItem);

declare global {
	interface HTMLElementTagNameMap {
		"ads-carousel-item": AdsCarouselItem;
	}
}
