import { css, html, LitElement, nothing, type PropertyValues } from "lit";

import { type CivilDate, parseCivilDate, parseInstant } from "../../civil-date.js";
import { AdsLocalizeController } from "../../i18n.js";
import { knownOption } from "../../known-option.js";

/** Longueur du jour de la semaine : « samedi », « sam. » ou « S ». */
export type AdsFormatDateWeekday = "long" | "short" | "narrow";

/** Écriture d'un nombre de la date, sur deux chiffres ou non. */
export type AdsFormatDateNumber = "numeric" | "2-digit";

/** Écriture du mois, en lettres ou en chiffres. */
export type AdsFormatDateMonth = AdsFormatDateNumber | AdsFormatDateWeekday;

interface ShownDate {
	moment: Date;
	machineText: string;
	options: Intl.DateTimeFormatOptions;
}

const numbers = ["numeric", "2-digit"] as const;
const names = ["long", "short", "narrow"] as const;

const fullDate: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" };

/**
 * Date écrite dans la langue de la page. Un jour (`2026-10-31`) reste le même jour partout ; seul un instant
 * (`2026-10-31T13:30:00Z`) dépend du fuseau horaire.
 *
 * Les options disent ce qui est écrit, dans l'ordre de la langue. Sans aucune : « 31 octobre 2026 ».
 *
 * ```html
 * <ads-format-date date="2026-10-31"></ads-format-date> <ads-format-date date="2026-10-31T13:30:00Z"
 * time-zone="Europe/Paris" hour="numeric" minute="2-digit"></ads-format-date>
 * ```
 *
 * @element ads-format-date
 */
export class AdsFormatDate extends LitElement {
	static override properties = {
		date: { reflect: true },
		weekday: { reflect: true },
		year: { reflect: true },
		month: { reflect: true },
		day: { reflect: true },
		hour: { reflect: true },
		minute: { reflect: true },
		timeZone: { attribute: "time-zone", reflect: true },
		lang: { reflect: true },
	};

	static override styles = css`
		:host([hidden]) {
			display: none;
		}
	`;

	/**
	 * Jour `AAAA-MM-JJ`, jour et heure `AAAA-MM-JJTHH:mm`, ou instant ISO 8601 avec son fuseau. Vide, rien ne s'affiche
	 * ; illisible non plus, et la console le dit.
	 */
	declare date: string;

	/** Jour de la semaine. */
	declare weekday: AdsFormatDateWeekday | undefined;

	/** Année. */
	declare year: AdsFormatDateNumber | undefined;

	/** Mois, en lettres ou en chiffres. */
	declare month: AdsFormatDateMonth | undefined;

	/** Jour du mois. */
	declare day: AdsFormatDateNumber | undefined;

	/** Heure. Sans effet sur un jour seul : il n'a pas d'heure. */
	declare hour: AdsFormatDateNumber | undefined;

	/** Minutes. Sans effet sur un jour seul. */
	declare minute: AdsFormatDateNumber | undefined;

	/**
	 * Fuseau horaire d'un instant, `Europe/Paris` par exemple. Par défaut, celui de l'appareil. Sans effet sur une date
	 * sans fuseau.
	 */
	declare timeZone: string;

	/** Langue de la date. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.date = "";
		this.timeZone = "";
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		if (!changedProperties.has("date") && !changedProperties.has("timeZone")) return;
		if (this.date && !this.shadowRoot?.querySelector("time")) {
			console.warn(`ads-format-date : date « ${this.date} » ou fuseau « ${this.timeZone} » illisible.`, this);
		}
	}

	override render() {
		const shown = this.readDate();
		if (!shown) return nothing;
		const language = this.localize.lang();
		const text = new Intl.DateTimeFormat(language, shown.options).format(shown.moment);
		return html`<time datetime=${shown.machineText} lang=${language}>${text}</time>`;
	}

	private readDate(): ShownDate | undefined {
		const text = this.date || "";
		const civil = parseCivilDate(text);
		if (civil) return { moment: civil.moment, machineText: text, options: this.civilOptions(civil) };
		const instant = parseInstant(text);
		const options = this.instantOptions();
		return instant && options && { moment: instant, machineText: instant.toISOString(), options };
	}

	private civilOptions({ hasTime }: CivilDate): Intl.DateTimeFormatOptions {
		const { hour, minute, ...day } = this.chosenParts();
		return { ...orFullDate(hasTime ? { ...day, hour, minute } : day), timeZone: "UTC" };
	}

	/** Un fuseau inconnu de l'appareil ne s'affiche pas : l'heure serait fausse. */
	private instantOptions(): Intl.DateTimeFormatOptions | undefined {
		const options = { ...orFullDate(this.chosenParts()), timeZone: this.timeZone || undefined };
		try {
			new Intl.DateTimeFormat(undefined, options);
			return options;
		} catch {
			return undefined;
		}
	}

	private chosenParts(): Intl.DateTimeFormatOptions {
		return {
			weekday: knownOption(this.weekday, names, undefined),
			year: knownOption(this.year, numbers, undefined),
			month: knownOption(this.month, [...numbers, ...names], undefined),
			day: knownOption(this.day, numbers, undefined),
			hour: knownOption(this.hour, numbers, undefined),
			minute: knownOption(this.minute, numbers, undefined),
		};
	}
}

function orFullDate(options: Intl.DateTimeFormatOptions): Intl.DateTimeFormatOptions {
	return Object.values(options).some((part) => part !== undefined) ? options : fullDate;
}

customElements.define("ads-format-date", AdsFormatDate);

declare global {
	interface HTMLElementTagNameMap {
		"ads-format-date": AdsFormatDate;
	}
}
