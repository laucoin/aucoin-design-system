import WaPagination from "@awesome.me/webawesome/dist/components/pagination/pagination.js";
import { css, html, type LitElement, nothing, type TemplateResult } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";

/** Ce que le composant utilise de `wa-pagination`, en partie privé dans ses types. */
interface PaginationBehaviour extends LitElement {
	localize: AdsLocalizeController;
	handlePageBoundsChange(): void;
	requestPage(page: number, restoreFocus: boolean): Promise<void>;
	restoreFocusToCurrentPage(): void;
	announcePage(): void;
	readonly totalPages: number;
	renderPage(page: number): TemplateResult;
	renderSummary(): TemplateResult | string;
}

const PaginationBase = WaPagination as unknown as new () => PaginationBehaviour;

/**
 * Pages d'une longue liste de résultats, que l'application charge une par une.
 *
 * Le composant change de page et l'annonce ; l'application charge les résultats quand `ads-page-change` est émis, et met
 * `disabled` pendant la requête pour éviter un second clic. Sans résultat (`total="0"`), rien ne s'affiche : c'est à
 * l'application de le dire.
 *
 * @element ads-pagination
 *
 * @fires {{ page: number }} ads-before-page-change - La page va changer. Annulable : la page affichée reste alors la même.
 * @fires {{ page: number }} ads-page-change - L'utilisateur a changé de page.
 */
export class AdsPagination extends PaginationBase {
	static properties = {
		total: { type: Number, reflect: true },
		page: { type: Number, reflect: true },
		pageSize: { type: Number, attribute: "page-size", reflect: true },
		siblingCount: { type: Number, attribute: "sibling-count", reflect: true },
		withEdges: { type: Boolean, attribute: "with-edges", reflect: true },
		withSummary: { type: Boolean, attribute: "with-summary", reflect: true },
		hideSinglePage: { type: Boolean, attribute: "hide-single-page", reflect: true },
		label: { reflect: true },
		disabled: { type: Boolean, reflect: true },
		lang: { reflect: true },
	};

	/** @internal */
	static css = [
		WaPagination.css,
		css`
			:host {
				display: block;
				font-family: var(--wa-font-family-body);
				font-size: var(--wa-font-size-m);
			}

			:host([hidden]) {
				display: none;
			}

			.announcement {
				position: absolute;
				inline-size: 1px;
				block-size: 1px;
				overflow: hidden;
				clip-path: inset(50%);
				white-space: nowrap;
			}

			.summary {
				font-size: var(--wa-font-size-s);
				white-space: normal;
			}

			.button {
				min-inline-size: var(--wa-form-control-height);
				min-block-size: var(--wa-form-control-height);
				border-color: var(--wa-form-control-border-color);
				border-radius: var(--wa-border-radius-s);
			}

			.button:active {
				box-shadow: inset 0 0 0 var(--wa-border-width-m) currentColor;
			}

			.button.current {
				border-color: var(--wa-form-control-activated-color);
			}

			@media (hover: hover) {
				.button:not(.current):hover {
					border-color: var(--wa-color-text-normal);
				}
			}

			/* Web Awesome n'a qu'une opacité, les jetons ont leurs couleurs */
			.button[aria-disabled="true"],
			.button[aria-disabled="true"]:hover {
				border-color: var(--ads-disabled-border);
				background-color: var(--ads-disabled-fill);
				box-shadow: none;
				color: var(--ads-disabled-content);
				opacity: 1;
			}

			.button.current[aria-disabled="true"],
			.button.current[aria-disabled="true"]:hover {
				border-color: var(--ads-disabled-content);
				background-color: var(--ads-disabled-content);
				color: var(--wa-color-surface-default);
			}

			/* Couleurs forcées : le fond de la page courante disparaîtrait */
			@media (forced-colors: active) {
				.button.current {
					border-color: Highlight;
					background-color: Highlight;
					color: HighlightText;
					forced-color-adjust: none;
				}

				.button.current:focus-visible {
					outline-color: Highlight;
				}

				.button[aria-disabled="true"],
				.button[aria-disabled="true"]:hover {
					border-color: GrayText;
					color: GrayText;
				}

				.button.current[aria-disabled="true"],
				.button.current[aria-disabled="true"]:hover {
					border-color: GrayText;
					background-color: GrayText;
					color: Canvas;
				}
			}
		`,
	];

	/** Nombre total de résultats. À 0, ou tant qu'il est inconnu, rien ne s'affiche. */
	declare total: number;

	/** Page affichée, à partir de 1. Elle revient sans événement à la dernière page quand les résultats diminuent. */
	declare page: number;

	/** Nombre de résultats par page. Par défaut, 10. */
	declare pageSize: number;

	/** Nombre de pages proposées de chaque côté de la page affichée. Par défaut, 2. */
	declare siblingCount: number;

	/** Ajoute les boutons « Première page » et « Dernière page ». */
	declare withEdges: boolean;

	/** Dit quels résultats sont affichés : « Résultats 1 à 10 sur 237 ». */
	declare withSummary: boolean;

	/** N'affiche rien quand une page suffit. */
	declare hideSinglePage: boolean;

	/** Nom de la navigation pour un lecteur d'écran, « Pagination » par défaut. Utile s'il y en a deux dans la page. */
	declare label: string;

	/** Refuse tout changement de page, pendant un chargement par exemple. Le focus reste où il est. */
	declare disabled: boolean;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private announcement = "";

	constructor() {
		super();
		this.localize = new AdsLocalizeController(this);
		this.addEventListener("wa-before-page-change", this.announceChange);
		this.addEventListener("wa-page-change", this.announceChange);
		rememberDefaults(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.shadowRoot?.addEventListener("wa-load", stopPropagation);
		this.shadowRoot?.addEventListener("wa-error", stopPropagation);
	}

	/**
	 * Sans résultat encore connu, garde la page demandée : Web Awesome reviendrait à la première.
	 *
	 * @internal
	 */
	override handlePageBoundsChange(): void {
		if (this.total > 0) super.handlePageBoundsChange();
	}

	/**
	 * Garde le focus sur la flèche activée, pour passer plusieurs pages de suite.
	 *
	 * @internal
	 */
	override restoreFocusToCurrentPage(): void {
		if (!this.shadowRoot?.activeElement?.matches(".nav-button")) super.restoreFocusToCurrentPage();
	}

	/**
	 * Annonce la page dans la langue du composant : Web Awesome le ferait dans celle de la page.
	 *
	 * @internal
	 */
	override announcePage(): void {
		this.announcement = this.localize.term("pageXOfY", this.page, this.totalPages);
		this.requestUpdate();
	}

	/** @internal */
	override renderPage(page: number): TemplateResult {
		const isCurrent = page === this.page;
		return html`<li role="listitem">
			<button
				class="button page ${isCurrent ? "current" : ""}"
				part=${isCurrent ? "page-current" : nothing}
				type="button"
				aria-label=${this.localize.adsTerm("pageNumber", this.localize.number(page))}
				aria-current=${isCurrent ? "page" : nothing}
				aria-disabled=${this.disabled ? "true" : nothing}
				@click=${() => this.requestPage(page, true)}
			>
				${this.localize.number(page)}
			</button>
		</li>`;
	}

	/** @internal */
	override renderSummary(): TemplateResult | string {
		if (!this.withSummary) return "";
		const first = this.localize.number((this.page - 1) * this.pageSize + 1);
		const last = this.localize.number(Math.min(this.page * this.pageSize, this.total));
		const total = this.localize.number(this.total);
		return html`<span class="summary">${this.localize.adsTerm("resultsSummary", first, last, total)}</span>`;
	}

	protected override render(): unknown {
		if (!(this.total > 0)) return nothing;
		return html`<div lang=${this.localize.lang()}>
			${super.render()}
			<div class="announcement" role="status">${this.announcement}</div>
		</div>`;
	}

	private readonly announceChange = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		const { page } = (event as CustomEvent<{ page: number }>).detail;
		const renamed = new CustomEvent(event.type.replace("wa-", "ads-"), {
			detail: { page },
			cancelable: event.cancelable,
		});
		if (!this.dispatchEvent(renamed)) event.preventDefault();
	};
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-pagination", AdsPagination);

declare global {
	interface HTMLElementTagNameMap {
		"ads-pagination": AdsPagination;
	}
}
