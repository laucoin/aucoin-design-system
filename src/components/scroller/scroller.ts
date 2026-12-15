import WaScroller from "@awesome.me/webawesome/dist/components/scroller/scroller.js";
import { css, html, type LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { AdsLocalizeController } from "../../i18n.js";

/** Ce que le composant utilise de `wa-scroller`, en partie privé dans ses types. */
interface ScrollerBehaviour extends LitElement {
	localize: AdsLocalizeController;
	canScroll: boolean;
	handleFocusChange(): void;
	handleKeyDown(event: KeyboardEvent): void;
	updateScroll(): void;
}

const ScrollerBase = WaScroller as unknown as new () => ScrollerBehaviour;

/**
 * Zone qui défile quand son contenu est plus grand qu'elle, par exemple un tableau large. Un dégradé et un filet montrent de quel côté
 * il continue. Elle se parcourt alors au clavier : Tab, puis les flèches, Début et Fin.
 *
 * Avec `orientation="vertical"`, donner une hauteur à la zone.
 *
 * Ne pas réunir `without-scrollbar` et `without-shadow` : rien ne montrerait plus que le contenu continue.
 *
 * @element ads-scroller
 *
 * @slot - Contenu de la zone.
 */
export class AdsScroller extends ScrollerBase {
	static properties = {
		label: { reflect: true },
		orientation: { reflect: true },
		withoutScrollbar: { type: Boolean, attribute: "without-scrollbar", reflect: true },
		withoutShadow: { type: Boolean, attribute: "without-shadow", reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static css = [
		WaScroller.css,
		css`
			:host {
				--shadow-size: var(--wa-space-xl);
				--ring: calc(var(--wa-focus-ring-width) + var(--wa-focus-ring-offset));
			}

			:host([hidden]) {
				display: none;
			}

			/* Laisse voir en entier l'anneau de focus d'un élément placé au bord, et le sort de sous l'ombre au défilement */
			#content {
				padding: var(--ring);
				scroll-padding: var(--shadow-size);
			}

			#start-shadow,
			#end-shadow {
				box-sizing: border-box;
			}

			:host([orientation="horizontal"]) #start-shadow {
				border-inline-start: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
			}

			:host([orientation="horizontal"]) #end-shadow {
				border-inline-end: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
			}

			:host([orientation="vertical"]) #start-shadow {
				border-block-start: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
			}

			:host([orientation="vertical"]) #end-shadow {
				border-block-end: var(--wa-border-width-s) solid var(--wa-form-control-border-color);
			}

			@media (prefers-reduced-motion: reduce) {
				#content {
					scroll-behavior: auto;
				}
			}
		`,
	];

	/** Nom de la zone pour un lecteur d'écran, annoncé quand elle défile. Par défaut, « Zone défilante ». */
	declare label: string;

	/** Sens du défilement. */
	declare orientation: "horizontal" | "vertical";

	/** Cache la barre de défilement. */
	declare withoutScrollbar: boolean;

	/** Retire le dégradé et le filet du côté où le contenu continue. */
	declare withoutShadow: boolean;

	/** Langue du nom par défaut. Par défaut, celle de la page. */
	declare lang: string;

	private contentSizes: ResizeObserver | undefined;
	private contentChanges: MutationObserver | undefined;

	constructor() {
		super();
		this.localize = new AdsLocalizeController(this);
		this.label = "";
		// Une image placée en profondeur ne change de taille qu'une fois chargée
		this.addEventListener("load", this.handleContentScroll, { capture: true });
		rememberDefaults(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.contentSizes = new ResizeObserver(() => {
			this.updateScroll();
		});
		// Le composant écrit lui-même l'opacité des ombres sur son élément : s'observer tournerait sans fin
		this.contentChanges = new MutationObserver((changes) => {
			if (changes.some(({ target, type }) => target !== this || type === "childList")) this.updateScroll();
		});
		this.contentChanges.observe(this, { childList: true, characterData: true, attributes: true, subtree: true });
		this.observeSizes();
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.contentSizes?.disconnect();
		this.contentChanges?.disconnect();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		if (changedProperties.has("orientation")) this.updateScroll();
	}

	private observeSizes(): void {
		this.contentSizes?.disconnect();
		for (const element of this.children) this.contentSizes?.observe(element);
	}

	protected override render(): TemplateResult {
		return html`
			${
				this.withoutShadow
					? nothing
					: html`<div id="start-shadow" aria-hidden="true"></div>
							<div id="end-shadow" aria-hidden="true"></div>`
			}
			<div
				id="content"
				role=${this.canScroll ? "region" : nothing}
				aria-label=${this.canScroll ? this.label || this.localize.term("scrollableRegion") : nothing}
				tabindex=${this.canScroll ? "0" : nothing}
				lang=${this.localize.langOf(this.label)}
				@focus=${this.handleFocusMove}
				@blur=${this.handleFocusMove}
				@keydown=${this.handleContentKeyDown}
				@scroll=${this.handleContentScroll}
			>
				<slot @slotchange=${this.handleContentChange}></slot>
			</div>
		`;
	}

	private readonly handleFocusMove = (): void => {
		this.handleFocusChange();
	};

	private readonly handleContentKeyDown = (event: KeyboardEvent): void => {
		const content = event.currentTarget as HTMLElement;
		const isLeftward = this.orientation === "horizontal" && this.localize.dir() === "rtl";
		// De droite à gauche, la fin est à une position négative, que Web Awesome ne vise pas
		if (event.key === "End" && event.target === content && isLeftward) {
			event.preventDefault();
			content.scrollTo({ left: -content.scrollWidth });
			return;
		}
		this.handleKeyDown(event);
	};

	private readonly handleContentScroll = (): void => {
		this.updateScroll();
	};

	private readonly handleContentChange = (): void => {
		this.observeSizes();
		this.updateScroll();
	};
}

customElements.define("ads-scroller", AdsScroller);

declare global {
	interface HTMLElementTagNameMap {
		"ads-scroller": AdsScroller;
	}
}
