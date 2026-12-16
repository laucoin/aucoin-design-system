import { css, html, LitElement, nothing, type PropertyValues } from "lit";

import {
	daysInWeek,
	type Duration,
	durationBetween,
	durationUnits,
	formatDuration,
	parseDuration,
} from "../../duration.js";
import { AdsLocalizeController } from "../../i18n.js";
import { knownOption } from "../../known-option.js";

/** Longueur des unités : « 2 heures », « 2 h » ou « 2h ». */
export type AdsFormatDurationFormat = "long" | "short" | "narrow";

const formats = ["long", "short", "narrow"] as const;

/**
 * Durée écrite dans la langue de la page : « 1 heure et 30 minutes ». Elle vient de `value`, ou se calcule entre deux
 * dates. Sans heure au début et à la fin, elle se compte en jours, le dernier inclus : du 12 au 15 octobre, « 4 jours
 * ».
 *
 * `value` ne change pas d'unité : `PT90M` s'écrit « 90 minutes ». Seules les semaines se lisent en jours, sauf avec
 * `with-weeks`.
 *
 * ```html
 * <ads-format-duration value="PT1H30M"></ads-format-duration>
 * <ads-format-duration start="2026-10-12" end="2026-10-15"></ads-format-duration>
 * ```
 *
 * @element ads-format-duration
 */
export class AdsFormatDuration extends LitElement {
	static override properties = {
		value: { reflect: true },
		start: { reflect: true },
		end: { reflect: true },
		format: { reflect: true },
		withWeeks: { type: Boolean, attribute: "with-weeks", reflect: true },
		lang: { reflect: true },
	};

	static override styles = css`
		:host([hidden]) {
			display: none;
		}
	`;

	/**
	 * Durée ISO 8601, `P2DT3H30M`. Vide, rien ne s'affiche ; illisible non plus, et la console le dit. Sans effet avec
	 * `start` ou `end`.
	 */
	declare value: string;

	/** Début de la période : `AAAA-MM-JJ` ou `AAAA-MM-JJTHH:mm`. */
	declare start: string;

	/** Fin de la période, au même format. */
	declare end: string;

	/** Longueur des unités. */
	declare format: AdsFormatDurationFormat;

	/** Compte les jours en semaines : « 2 semaines et 1 jour » au lieu de « 15 jours ». */
	declare withWeeks: boolean;

	/** Langue de la durée. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.value = "";
		this.start = "";
		this.end = "";
		this.format = "long";
		this.withWeeks = false;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		const hasNewValue = (["value", "start", "end"] as const).some((name) => changedProperties.has(name));
		if (!hasNewValue || this.readDuration()) return;
		if (this.isPeriod) {
			console.warn(
				`ads-format-duration : période du « ${this.start} » au « ${this.end} » illisible ou inversée.`,
				this,
			);
		} else if (this.value) {
			console.warn(`ads-format-duration : durée « ${this.value} » illisible.`, this);
		}
	}

	override render() {
		const duration = this.readDuration();
		if (!duration) return nothing;
		const language = this.localize.lang();
		return html`<time datetime=${this.writeForMachines(duration)} lang=${language}
			>${new Intl.ListFormat(language, { type: "unit", style: this.knownFormat }).format(this.writeUnits(duration))}</time
		>`;
	}

	private get knownFormat(): AdsFormatDurationFormat {
		return knownOption(this.format, formats, "long");
	}

	/** HTML n'accepte ni mois ni années dans `datetime` : leur nombre de jours varie. */
	private writeForMachines(duration: Duration): string | typeof nothing {
		return duration.year || duration.month ? nothing : formatDuration(duration);
	}

	private get isPeriod(): boolean {
		return Boolean(this.start || this.end);
	}

	private readDuration(): Duration | undefined {
		return this.isPeriod ? durationBetween(this.start || "", this.end || "") : parseDuration(this.value || "");
	}

	/** Les unités à zéro ne s'écrivent pas, sauf la plus petite quand toutes le sont : « 0 minute ». */
	private writeUnits(duration: Duration): string[] {
		const given = durationUnits.filter((unit) => duration[unit] !== undefined);
		const shown = given.filter((unit) => duration[unit] !== 0);
		return (shown.length > 0 ? shown : given.slice(-1)).flatMap((unit) => {
			const amount = duration[unit] ?? 0;
			return unit === "day" && this.withWeeks ? this.writeWeeks(amount) : [this.writeUnit(amount, unit)];
		});
	}

	private writeWeeks(days: number): string[] {
		const weeks = Math.floor(days / daysInWeek);
		const rest = days % daysInWeek;
		return [
			...(weeks > 0 ? [this.writeUnit(weeks, "week")] : []),
			...(rest > 0 || weeks === 0 ? [this.writeUnit(rest, "day")] : []),
		];
	}

	private writeUnit(amount: number, unit: string): string {
		return new Intl.NumberFormat(this.localize.lang(), { style: "unit", unit, unitDisplay: this.knownFormat }).format(
			amount,
		);
	}
}

customElements.define("ads-format-duration", AdsFormatDuration);

declare global {
	interface HTMLElementTagNameMap {
		"ads-format-duration": AdsFormatDuration;
	}
}
