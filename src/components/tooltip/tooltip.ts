import WaTooltip from "@awesome.me/webawesome/dist/components/tooltip/tooltip.js";
import { css, type PropertyValues } from "lit";
import { rememberDefaults } from "../../default-options.js";

/** Côté préféré de l'infobulle ; elle passe de l'autre côté quand la place manque. */
export type AdsTooltipPlacement = "top" | "right" | "bottom" | "left";

/**
 * Texte court qui précise un élément, au survol et au focus. Échap la ferme.
 *
 * Elle peut ne pas s'afficher sur un écran tactile : elle ne porte jamais une information absente ailleurs, et l'élément
 * décrit garde son propre nom. Son contenu n'est pas interactif.
 *
 * @element ads-tooltip
 *
 * @slot - Texte court de l'infobulle.
 *
 * @fires {undefined} ads-show - L'infobulle s'affiche.
 * @fires {undefined} ads-hide - L'infobulle se ferme.
 *
 * @csspart tooltip - L'infobulle.
 */
export class AdsTooltip extends WaTooltip {
	static override properties = {
		for: { reflect: true },
		placement: { reflect: true },
		open: { type: Boolean, reflect: true },
		disabled: { type: Boolean, reflect: true },
	};

	// Héritage et non composition : Web Awesome cherche `for` dans la même racine que son élément
	static override css = css`
		${WaTooltip.css}

		:host {
			font-family: var(--wa-font-family-body);
			font-weight: var(--wa-font-weight-body);
		}

		.body {
			max-width: min(var(--max-width), calc(100vw - 2 * var(--wa-space-m)));
			overflow-wrap: anywhere;
		}
	`;

	/** `id` de l'élément décrit, présent dans la même page avant l'infobulle. */
	declare for: string | null;

	/** Côté préféré, au-dessus par défaut ; l'infobulle passe de l'autre côté quand la place manque. */
	declare placement: AdsTooltipPlacement;

	/** Infobulle affichée. */
	declare open: boolean;

	/** Infobulle jamais affichée ni annoncée. */
	declare disabled: boolean;

	private describedElement: Element | null = null;

	private focusedControl: Element | null = null;

	/** Description posée par l'application, rendue quand le focus part. */
	private ownDescription: string | null = null;

	private readonly textObserver = new MutationObserver(() => {
		this.refreshDescription();
	});

	constructor() {
		super();
		this.addEventListener("wa-show", (event) => {
			event.stopImmediatePropagation();
			this.dispatchEvent(new CustomEvent("ads-show"));
		});
		this.addEventListener("wa-hide", (event) => {
			event.stopImmediatePropagation();
			this.dispatchEvent(new CustomEvent("ads-hide"));
		});
		for (const name of ["wa-after-show", "wa-after-hide", "wa-reposition"]) {
			this.addEventListener(name, (event) => {
				event.stopImmediatePropagation();
			});
		}
		rememberDefaults(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.internals.role = "tooltip";
		this.textObserver.observe(this, { characterData: true, childList: true, subtree: true });
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.textObserver.disconnect();
		this.describe(null);
	}

	override handleForChange(): void {
		super.handleForChange();
		this.describe(this.anchor);
	}

	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		super.firstUpdated(changedProperties);
		// Web Awesome pose la part sur un conteneur sans boîte, qu'aucun style n'atteint
		this.popup.part.remove("tooltip");
		this.body.part.add("tooltip");
	}

	override handleDisabledChange(): void {
		super.handleDisabledChange();
		this.refreshDescription();
	}

	/** L'infobulle décrit l'élément : Web Awesome en ferait son nom, à la place du sien. */
	private describe(element: Element | null): void {
		this.describedElement?.removeEventListener("focusin", this.addDescription);
		this.describedElement?.removeEventListener("focusout", this.removeDescription);
		this.removeDescription();
		this.describedElement = element;
		if (!element) return;
		const names =
			element
				.getAttribute("aria-labelledby")
				?.split(/\s+/)
				.filter((id) => id !== this.id) ?? [];
		if (names.length > 0) element.setAttribute("aria-labelledby", names.join(" "));
		else element.removeAttribute("aria-labelledby");
		element.addEventListener("focusin", this.addDescription);
		element.addEventListener("focusout", this.removeDescription);
	}

	// Le focus arrive sur le contrôle natif, souvent dans un shadow DOM qu'aucun id ne peut atteindre
	private readonly addDescription = (event: Event): void => {
		const [focused] = event.composedPath();
		if (!(focused instanceof Element)) return;
		this.focusedControl = focused;
		this.ownDescription = focused.ariaDescription;
		this.refreshDescription();
	};

	private refreshDescription(): void {
		if (!this.focusedControl) return;
		const text = this.textContent.trim();
		// Déjà lu comme nom : un lecteur d'écran le dirait deux fois
		const isAlreadyRead = text === this.focusedControl.ariaLabel;
		this.focusedControl.ariaDescription = this.disabled || isAlreadyRead ? this.ownDescription : text;
	}

	private readonly removeDescription = (): void => {
		if (this.focusedControl) this.focusedControl.ariaDescription = this.ownDescription;
		this.focusedControl = null;
	};
}

customElements.define("ads-tooltip", AdsTooltip);

declare global {
	interface HTMLElementTagNameMap {
		"ads-tooltip": AdsTooltip;
	}
}
