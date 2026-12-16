import { html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";

import type { CivilDate } from "../../civil-date.js";
import { AdsLocalizeController } from "../../i18n.js";
import { knownOption } from "../../known-option.js";
import { type Period, readPeriod, writePeriod, writeShortDate } from "../../period.js";
import "../tooltip/tooltip.js";
import { type Place, placeOn, toRows } from "./placement.js";
import { timelineStyles } from "./timeline-styles.js";

const variants = ["neutral", "brand", "success", "warning", "danger"] as const;

/** Couleur d'une période ; elle ne porte jamais seule une information. */
export type AdsTimelineVariant = (typeof variants)[number];

/** Période de la frise. */
export interface AdsTimelineRange {
	/** Premier jour `AAAA-MM-JJ`, ou jour et heure `AAAA-MM-JJTHH:mm`. */
	start: string;
	/** Dernier jour, inclus, ou jour et heure. */
	end: string;
	/** Nom de la période. Sans lui, elle est nommée par ses dates. */
	label?: string;
	/** Couleur, `brand` par défaut. */
	variant?: AdsTimelineVariant;
}

interface ShownRange {
	label: string;
	dates: string;
	variant: AdsTimelineVariant;
	place: Place | undefined;
}

type DrawnRange = ShownRange & { place: Place };

/**
 * Périodes placées entre deux dates, pour voir des disponibilités et des chevauchements. Deux périodes qui se croisent
 * vont sur deux rangées, et deux périodes trop courtes pour se voir côte à côte aussi.
 *
 * Une date sans heure compte le jour entier, le dernier inclus. Une période qui dépasse est coupée au cadre, mais ses
 * vraies dates restent écrites. Une période entièrement en dehors n'est dite que par la légende : sans `with-legend`,
 * l'application le signale.
 *
 * Sans légende, chaque période prend le focus, et son infobulle donne son nom et ses dates. Avec la légende, le dessin est
 * décoratif : la liste dit tout. Sans période, la frise reste vide : l'application dit pourquoi.
 *
 * ```js
 * frise.ranges = [{ start: "2026-10-10", end: "2026-10-20", label: "Camp d'automne", variant: "success" }];
 * ```
 *
 * @element ads-timeline
 */
export class AdsTimeline extends LitElement {
	static override properties = {
		start: { reflect: true },
		end: { reflect: true },
		ranges: { attribute: false },
		label: { reflect: true },
		withLegend: { type: Boolean, attribute: "with-legend", reflect: true },
		withDates: { type: Boolean, attribute: "with-dates", reflect: true },
		lang: { reflect: true },
	};

	static override styles = timelineStyles;

	/** Début de la frise : `AAAA-MM-JJ` ou `AAAA-MM-JJTHH:mm`. Illisible, rien ne s'affiche et la console le dit. */
	declare start: string;

	/** Fin de la frise, incluse, au même format. */
	declare end: string;

	/** Périodes à placer. Une période illisible ou inversée est ignorée, et la console le dit. */
	declare ranges: AdsTimelineRange[];

	/** Nom de la frise pour un lecteur d'écran. Par défaut, « Frise chronologique ». */
	declare label: string;

	/** Écrit sous la frise la liste des périodes et de leurs dates. */
	declare withLegend: boolean;

	/** Écrit ses dates sous chaque période, qui a alors sa propre rangée. */
	declare withDates: boolean;

	/** Langue des dates et des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.start = "";
		this.end = "";
		this.ranges = [];
		this.label = "";
		this.withLegend = false;
		this.withDates = false;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		if (changedProperties.has("ranges")) this.warnIgnoredRanges();
		const hasNewFrame = changedProperties.has("start") || changedProperties.has("end");
		if (hasNewFrame && (this.start || this.end) && !this.frame) this.warnIgnored("cadre", this);
	}

	private warnIgnoredRanges(): void {
		for (const range of this.givenRanges) {
			if (!readPeriod(range.start, range.end)) this.warnIgnored("intervalle", range);
		}
	}

	private warnIgnored(name: string, { start, end }: { start: string; end: string }): void {
		console.warn(`ads-timeline : ${name} ignoré, du « ${start} » au « ${end} » illisible ou inversé.`, this);
	}

	private get frame(): Period | undefined {
		return readPeriod(this.start, this.end);
	}

	// Une application sans TypeScript peut donner `null` en attendant ses périodes
	private get givenRanges(): AdsTimelineRange[] {
		return Array.isArray(this.ranges) ? this.ranges : [];
	}

	override render() {
		const { frame, localize } = this;
		if (!frame) return nothing;
		const ranges = this.givenRanges.flatMap((range) => this.toShown(range, frame));
		return html`<div
			role="group"
			aria-label=${this.label || localize.adsTerm("timeline")}
			lang=${localize.langOf(this.label)}
		>
			${this.renderTrack(ranges.filter(isDrawn))}
			<div class="bounds" lang=${localize.lang()}>${this.renderBound(frame.start)}${this.renderBound(frame.end)}</div>
			${this.withLegend && ranges.length > 0 ? this.renderLegend(ranges) : nothing}
		</div>`;
	}

	private toShown(range: AdsTimelineRange, frame: Period): ShownRange[] {
		const period = readPeriod(range.start, range.end);
		if (!period) return [];
		return [
			{
				label: range.label ?? "",
				dates: writePeriod(period, this.localize.lang()),
				variant: knownOption(range.variant, variants, "brand"),
				place: placeOn(frame, period),
			},
		];
	}

	private renderTrack(ranges: DrawnRange[]): TemplateResult {
		const rows = this.withDates ? ranges.map((range) => [range]) : toRows(ranges);
		return html`<div class="track">
			${rows.map(
				(row, rowIndex) =>
					html`<div class="row">
						${row.map((range, index) => this.renderRange(range, `period-${String(rowIndex)}-${String(index)}`))}
						${this.withDates ? row.map((range) => this.renderDates(range)) : nothing}
					</div>`,
			)}
		</div>`;
	}

	/**
	 * Avec la légende, qui dit déjà tout, une période dessinée ne s'annonce pas.
	 *
	 * @param id - Tiré de la place dans la page : Lit réutilise l'élément pour une autre période, l'infobulle doit suivre.
	 */
	private renderRange(range: DrawnRange, id: string): TemplateResult {
		const { label, dates, variant, place } = range;
		return html`<div
				id=${id}
				class="period ${variant}"
				style=${styleMap({
					insetInlineStart: `${String(place.from)}%`,
					inlineSize: `${String(place.to - place.from)}%`,
				})}
				lang=${this.localize.langOf(label)}
				role=${this.withLegend ? nothing : "img"}
				tabindex=${this.withLegend ? nothing : 0}
				aria-label=${this.withLegend ? nothing : label ? `${label}, ${dates}` : dates}
				aria-hidden=${this.withLegend ? "true" : nothing}
			>
				<div class="name">${label}</div>
			</div>
			<ads-tooltip for=${id}>${this.renderText(range)}</ads-tooltip>`;
	}

	/** Nom et dates, chacun dans sa langue : le nom vient de l'application. */
	private renderText({ label, dates }: ShownRange): TemplateResult {
		const { localize } = this;
		const name = label ? html`<span lang=${localize.langOf(label)}>${label}</span>, ` : nothing;
		return html`${name}<span lang=${localize.lang()}>${dates}</span>`;
	}

	private renderDates({ place, dates }: DrawnRange): TemplateResult {
		return html`<div class="dates" aria-hidden="true">
			<span style=${styleMap({ flexBasis: `${String(place.from)}%` })}></span
			><span lang=${this.localize.lang()}>${dates}</span>
		</div>`;
	}

	private renderBound(date: CivilDate): TemplateResult {
		return html`<span>${writeShortDate(date, this.localize.lang())}</span>`;
	}

	private renderLegend(ranges: ShownRange[]): TemplateResult {
		return html`<ul class="legend" role="list">
			${ranges.map(
				(range) =>
					html`<li>
						<span class="swatch ${range.variant}" aria-hidden="true"></span><span>${this.renderText(range)}</span>
					</li>`,
			)}
		</ul>`;
	}
}

function isDrawn(range: ShownRange): range is DrawnRange {
	return range.place !== undefined;
}

customElements.define("ads-timeline", AdsTimeline);

declare global {
	interface HTMLElementTagNameMap {
		"ads-timeline": AdsTimeline;
	}
}
