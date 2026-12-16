import "@awesome.me/webawesome/dist/components/skeleton/skeleton.js";
import { html, LitElement, nothing, type TemplateResult } from "lit";

import { AdsLocalizeController } from "../../i18n.js";
import { followText, hasContent } from "../../slots.js";
import { visuallyHidden } from "../../styles/visually-hidden.js";
import "../icon/icon.js";
import { statStyles } from "./stat.styles.js";

/** Sens de l'évolution : hausse, baisse ou stable. */
export type AdsStatTrend = "up" | "down" | "flat";

/** Couleur de l'évolution. */
export type AdsStatVariant = "neutral" | "brand" | "success" | "warning" | "danger";

const trends = {
	up: { icon: "circle-arrow-up", term: "trendUp", variant: "success" },
	down: { icon: "circle-arrow-down", term: "trendDown", variant: "danger" },
	flat: { icon: "circle-minus", term: "trendFlat", variant: "neutral" },
} as const;

/**
 * Chiffre clé : un titre, une valeur et, en dessous, son évolution et un texte de comparaison.
 *
 * L'application met la valeur en forme, ou place un `ads-format-number` dans le slot par défaut, à laisser vide sans
 * valeur. Si le chargement échoue,
 * elle remplace le chiffre par un `ads-callout` avec un nouvel essai.
 *
 * @element ads-stat
 *
 * @slot - Valeur, à la place de l'attribut `value`.
 * @slot title - Titre, à la place de l'attribut `title`.
 * @slot hint - Texte de comparaison, à la place de l'attribut `hint`.
 * @slot visual - Icône ou personnage, sous le chiffre.
 */
export class AdsStat extends LitElement {
	static override properties = {
		title: { reflect: true },
		value: { reflect: true },
		unit: { reflect: true },
		trend: { reflect: true },
		delta: { reflect: true },
		hint: { reflect: true },
		variant: { reflect: true },
		loading: { type: Boolean, reflect: true },
		lang: { reflect: true },
	};

	static override styles = [visuallyHidden, statStyles];

	/** Nom du chiffre. */
	declare title: string;

	/** Valeur, déjà mise en forme. Absente, un tiret la remplace et « Non disponible » est lu. */
	declare value: string | number | undefined;

	/** Unité, écrite après la valeur. */
	declare unit: string;

	/** Sens de l'évolution, montré par une flèche : hausse (`up`), baisse (`down`) ou stable (`flat`). */
	declare trend: AdsStatTrend | undefined;

	/** Évolution, déjà mise en forme : `8 %`. */
	declare delta: string;

	/** Texte de comparaison, après l'évolution : `depuis le mois dernier`. */
	declare hint: string;

	/** Couleur de l'évolution. Par défaut `success` en hausse, `danger` en baisse, `neutral` sinon. */
	declare variant: AdsStatVariant | undefined;

	/** Montre un squelette à la place de la valeur, le temps qu'elle arrive. */
	declare loading: boolean;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.title = "";
		this.unit = "";
		this.delta = "";
		this.hint = "";
		this.loading = false;
		followText(this);
	}

	// title="" sur le contenu : sans lui, le navigateur montrerait le titre en infobulle au survol
	override render() {
		const hasTitle = Boolean(this.title) || hasContent(this, "title");
		return html`<div
			class="stat"
			title=""
			role="group"
			aria-labelledby=${hasTitle ? "title" : nothing}
			aria-busy=${this.loading ? "true" : nothing}
			@slotchange=${this.handleSlotChange}
		>
			<div id="title" ?hidden=${!hasTitle}>${this.renderText("title", this.title)}</div>
			<div class="value">${this.renderValue()}</div>
			${this.renderEvolution()}
			<div ?hidden=${!hasContent(this, "visual")}><slot name="visual"></slot></div>
		</div>`;
	}

	/** Texte de l'attribut, ou contenu du slot quand il y en a un. */
	private renderText(slotName: string, text: string): TemplateResult {
		return html`${hasContent(this, slotName) ? nothing : text}<slot name=${slotName}></slot>`;
	}

	private renderValue(): TemplateResult {
		if (this.loading) {
			return html`<wa-skeleton effect="pulse" aria-hidden="true"></wa-skeleton
				><span class="visually-hidden" lang=${this.localize.lang()}>${this.localize.term("loading")}</span
				><slot hidden></slot>`;
		}
		const hasSlottedValue = hasContent(this, "");
		const value = String(this.value ?? "").trim();
		if (!hasSlottedValue && !value) {
			return html`<span aria-hidden="true">—</span
				><span class="visually-hidden" lang=${this.localize.lang()}>${this.localize.adsTerm("notAvailable")}</span
				><slot></slot>`;
		}
		return html`<span>${hasSlottedValue ? nothing : value}<slot></slot></span
			>${this.unit ? html` <span class="unit">${this.unit}</span>` : nothing}`;
	}

	private renderEvolution(): TemplateResult {
		const trend = this.trend && Object.hasOwn(trends, this.trend) ? trends[this.trend] : undefined;
		const hasHint = Boolean(this.hint) || hasContent(this, "hint");
		return html`<div class="evolution" ?hidden=${!trend && !this.delta && !hasHint}>
			<span class="trend" data-variant=${this.variant ?? trend?.variant ?? "neutral"} ?hidden=${!trend && !this.delta}>
				${
					trend
						? html`<ads-icon name=${trend.icon}></ads-icon>
								<span class=${this.delta ? "visually-hidden" : nothing} lang=${this.localize.lang()}
									>${this.localize.adsTerm(trend.term)}</span
								>`
						: nothing
				}
				${this.delta}
			</span>
			<span class="hint" ?hidden=${!hasHint}>${this.renderText("hint", this.hint)}</span>
		</div>`;
	}

	private readonly handleSlotChange = (): void => {
		this.requestUpdate();
	};
}

customElements.define("ads-stat", AdsStat);

declare global {
	interface HTMLElementTagNameMap {
		"ads-stat": AdsStat;
	}
}
