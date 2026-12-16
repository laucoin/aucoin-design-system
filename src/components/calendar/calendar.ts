import { html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";
import { classMap } from "lit/directives/class-map.js";

import {
	addDays,
	daysInWeek,
	type Day,
	firstDay,
	firstDayOfWeekIn,
	firstDayOfWeekProperty,
	isDay,
	isMonth,
	lastDay,
	monthOf,
	monthsInYear,
	moveMonths,
	sameDayIn,
	startOfWeek,
	today,
	weeksOf,
	writeDay,
} from "../../day.js";
import { AdsLocalizeController } from "../../i18n.js";
import "../icon-button/icon-button.js";
import { calendarStyles } from "./calendar-styles.js";

const lastWeekday = daysInWeek - 1;

/** Options données par l'application sous forme de jour. */
const dayOptions = ["value", "min", "max", "rangeStart", "rangeEnd"] as const;

/**
 * Mois où choisir un jour, à la souris, au doigt ou au clavier. Seul, ou dans un champ : pour saisir une date dans un
 * formulaire, prendre `ads-date-time-picker`.
 *
 * Au clavier, Tab entre dans le mois par un seul jour. Les flèches changent de jour et de semaine, Début et Fin vont
 * aux bornes de la semaine, Page précédente et Page suivante changent de mois, ou d'année avec Maj. Entrée ou Espace
 * choisit.
 *
 * Un jour interdit reste atteint au clavier et se dit indisponible : l'application explique pourquoi à côté.
 *
 * @element ads-calendar
 *
 * @fires change - Un jour est choisi. `value` le donne.
 * @fires {{ month: string }} ads-month-change - L'utilisateur a changé de mois.
 */
export class AdsCalendar extends LitElement {
	static override properties = {
		value: { reflect: true },
		min: { reflect: true },
		max: { reflect: true },
		month: { reflect: true },
		rangeStart: { attribute: "range-start", reflect: true },
		rangeEnd: { attribute: "range-end", reflect: true },
		firstDayOfWeek: firstDayOfWeekProperty,
		disabled: { type: Boolean, reflect: true },
		isDateDisabled: { attribute: false },
		lang: { reflect: true },
		/** @internal */
		reachedDay: { state: true },
	};

	static override styles = calendarStyles;

	/** Jour choisi, `AAAA-MM-JJ`. Vide, aucun. */
	declare value: string;

	/** Premier jour permis, `AAAA-MM-JJ`. */
	declare min: string;

	/** Dernier jour permis, `AAAA-MM-JJ`. */
	declare max: string;

	/**
	 * Mois affiché, `AAAA-MM`. Par défaut, celui du jour choisi, sinon du début de la période, sinon le mois courant.
	 * Il suit ensuite l'utilisateur.
	 */
	declare month: string;

	/** Premier jour d'une période mise en valeur, `AAAA-MM-JJ`. */
	declare rangeStart: string;

	/** Dernier jour de cette période, `AAAA-MM-JJ`. */
	declare rangeEnd: string;

	/** Premier jour de la semaine, de 0 pour dimanche à 6 pour samedi. Par défaut, celui de la langue. */
	declare firstDayOfWeek: number | undefined;

	/** Désactive tout le calendrier : il se lit, mais rien ne se choisit. */
	declare disabled: boolean;

	/** Interdit un jour, en plus de `min` et `max` : reçoit `AAAA-MM-JJ`, répond `true` pour un jour interdit. */
	declare isDateDisabled: ((day: string) => boolean) | undefined;

	/** Langue des mois, des jours et des libellés. Par défaut, celle de la page. */
	declare lang: string;

	/** Seul jour dans l'ordre de tabulation. */
	declare private reachedDay: Day;

	private hadDayFocus = false;

	private readonly localize = new AdsLocalizeController(this);

	constructor() {
		super();
		this.value = "";
		this.min = "";
		this.max = "";
		this.month = "";
		this.rangeStart = "";
		this.rangeEnd = "";
		this.disabled = false;
		this.reachedDay = "";
	}

	/**
	 * Place le focus sur le dernier jour atteint ; au départ, le jour choisi, le jour courant ou le premier du mois.
	 */
	override focus(options?: FocusOptions): void {
		void this.updateComplete.then(() => {
			this.focusReachedDay(options);
		});
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		for (const name of dayOptions) {
			const text = this[name];
			if (changedProperties.has(name) && text && !isDay(text)) {
				console.warn(`ads-calendar : ${name} « ${text} » n'est pas un jour AAAA-MM-JJ.`, this);
			}
		}
		const isMonthChanged = changedProperties.has("month");
		if (isMonthChanged && this.month && !isMonth(this.month)) {
			console.warn(`ads-calendar : month « ${this.month} » n'est pas un mois AAAA-MM.`, this);
		}
		const chosen = readDay(this.value);
		if (chosen && changedProperties.has("value")) {
			this.reachedDay = chosen;
			if (!isMonthChanged || !isMonth(this.month || "")) this.month = monthOf(chosen);
		}
		this.settleMonth(isMonthChanged);
		this.hadDayFocus = this.focusedDay !== undefined;
	}

	protected override updated(): void {
		// Le jour atteint a changé de case : le focus le suit
		if (this.hadDayFocus && this.focusedDay !== this.reachedDay) this.focusReachedDay();
	}

	/** Donne un mois à afficher et, dans ce mois, le jour atteint par Tab. */
	private settleMonth(isMonthChanged: boolean): void {
		const start =
			[this.reachedDay, this.value, this.rangeStart].map(readDay).find(Boolean) ?? this.keepInLimits(today());
		if (!isMonth(this.month || "")) this.month = monthOf(start);
		const isShown = isMonthChanged ? monthOf(start) === this.month : this.weeks.flat().includes(start);
		const day = isShown ? start : this.reachedDay ? sameDayIn(this.month, start) : `${this.month}-01`;
		const allowed = this.keepInLimits(day);
		this.reachedDay = monthOf(allowed) === this.month ? allowed : day;
	}

	private get weeks(): (Day | undefined)[][] {
		return weeksOf(this.month, this.weekStart);
	}

	private get focusedDay(): Day | undefined {
		return this.shadowRoot?.activeElement?.getAttribute("data-day") ?? undefined;
	}

	private focusReachedDay(options?: FocusOptions): void {
		this.shadowRoot?.querySelector<HTMLElement>('.day[tabindex="0"]')?.focus(options);
	}

	override render() {
		const language = this.localize.lang();
		const { weeks } = this;
		return html`<div class="calendar" lang=${language}>
			<div class="header">
				${this.renderMonthButton(-1)}
				<div id="title" class="title" aria-live="polite" aria-atomic="true">
					${writeDay(`${this.month}-01`, language, { month: "long", year: "numeric" })}
				</div>
				${this.renderMonthButton(1)}
			</div>
			<div
				role="grid"
				aria-labelledby="title"
				aria-multiselectable=${this.range.some(Boolean) ? "true" : nothing}
				aria-disabled=${this.disabled ? "true" : nothing}
				@keydown=${this.handleKeydown}
				@focusin=${this.handleFocus}
			>
				<div class="row" role="row">${weeks[1]?.map((day) => day && this.renderWeekday(day, language))}</div>
				${weeks.map((week) => html`<div class="row" role="row">${week.map((day) => this.renderDay(day, language))}</div>`)}
			</div>
		</div>`;
	}

	private renderMonthButton(direction: 1 | -1): TemplateResult {
		const isNext = direction === 1;
		return html`<ads-icon-button
			icon=${isNext ? "chevron-right" : "chevron-left"}
			label=${this.localize.term(isNext ? "nextMonth" : "previousMonth")}
			lang=${this.localize.lang()}
			?disabled=${this.disabled || !this.hasMonth(direction)}
			@click=${() => this.turnMonth(direction)}
		></ads-icon-button>`;
	}

	private renderWeekday(day: Day, language: string): TemplateResult {
		return html`<div class="weekday" role="columnheader" aria-label=${writeDay(day, language, { weekday: "long" })}>
			${writeDay(day, language, { weekday: "short" })}
		</div>`;
	}

	private renderDay(day: Day | undefined, language: string): TemplateResult {
		if (!day) return html`<div role="gridcell"></div>`;
		const [start, end] = this.range;
		const isChosen = [this.value, start, end].includes(day);
		const isInRange = start < day && day < end;
		const classes = {
			day: true,
			outside: monthOf(day) !== this.month,
			chosen: isChosen,
			"in-range": isInRange,
			"range-start": day === start && start < end,
			"range-end": day === end && start < end,
		};
		return html`<div
			class=${classMap(classes)}
			role="gridcell"
			tabindex=${day === this.reachedDay ? "0" : "-1"}
			aria-label=${writeDay(day, language, { dateStyle: "full" })}
			aria-selected=${isChosen || isInRange ? "true" : "false"}
			aria-current=${day === today() ? "date" : nothing}
			aria-disabled=${this.isForbidden(day) ? "true" : nothing}
			data-day=${day}
			@click=${() => {
				this.choose(day);
			}}
		>
			${Number(day.slice(-2))}
		</div>`;
	}

	private get weekStart(): number {
		const given = this.firstDayOfWeek ?? Number.NaN;
		const isWeekday = Number.isInteger(given) && given >= 0 && given <= lastWeekday;
		return isWeekday ? given : firstDayOfWeekIn(this.localize.lang());
	}

	/** Bornes de la période, vides si elles ne sont pas données. */
	private get range(): [start: Day, end: Day] {
		return [readDay(this.rangeStart) ?? "", readDay(this.rangeEnd) ?? ""];
	}

	private isForbidden(day: Day): boolean {
		return this.disabled || this.keepInLimits(day) !== day || this.isDateDisabled?.(day) === true;
	}

	private get limits(): { min: Day; max: Day } {
		return { min: readDay(this.min) ?? firstDay, max: readDay(this.max) ?? lastDay };
	}

	private keepInLimits(day: Day): Day {
		const { min, max } = this.limits;
		if (day < min) return min;
		return day > max ? max : day;
	}

	/** Reste-t-il un jour permis par `min` et `max` dans cette direction ? */
	private hasMonth(direction: 1 | -1): boolean {
		const { min, max } = this.limits;
		return direction === 1 ? monthOf(max) > this.month : monthOf(min) < this.month;
	}

	private reach(day: Day): void {
		const reached = this.keepInLimits(day);
		const month = monthOf(reached);
		if (this.disabled && month !== this.month) return;
		this.reachedDay = reached;
		if (month === this.month) return;
		this.month = month;
		this.dispatchEvent(new CustomEvent("ads-month-change", { detail: { month }, bubbles: true }));
	}

	private async turnMonth(direction: 1 | -1): Promise<void> {
		this.reach(moveMonths(this.reachedDay, direction));
		await this.updateComplete;
		// Au dernier mois permis, le bouton se désactive et perdrait le focus
		if (!this.hasMonth(direction)) this.focus();
	}

	private choose(day: Day): void {
		if (this.isForbidden(day)) return;
		this.reach(day);
		this.value = day;
		this.dispatchEvent(new Event("change", { bubbles: true }));
	}

	private readonly handleKeydown = (event: KeyboardEvent): void => {
		if (event.altKey || event.ctrlKey || event.metaKey) return;
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			this.choose(this.reachedDay);
			return;
		}
		const target = this.dayReachedWith(event);
		if (!target) return;
		event.preventDefault();
		this.reach(target);
	};

	/** Un clic ou un lecteur d'écran peut placer le focus sur un autre jour : le clavier repart de lui. */
	private readonly handleFocus = (): void => {
		this.reachedDay = this.focusedDay ?? this.reachedDay;
	};

	private dayReachedWith({ key, shiftKey }: KeyboardEvent): Day | undefined {
		const from = this.reachedDay;
		const forward = this.localize.dir() === "rtl" ? -1 : 1;
		const months = shiftKey ? monthsInYear : 1;
		const targets: Record<string, () => Day> = {
			ArrowLeft: () => addDays(from, -forward),
			ArrowRight: () => addDays(from, forward),
			ArrowUp: () => addDays(from, -daysInWeek),
			ArrowDown: () => addDays(from, daysInWeek),
			Home: () => startOfWeek(from, this.weekStart),
			End: () => addDays(startOfWeek(from, this.weekStart), lastWeekday),
			PageUp: () => moveMonths(from, -months),
			PageDown: () => moveMonths(from, months),
		};
		return targets[key]?.();
	}
}

/** Une option illisible est ignorée, comme une option absente. */
function readDay(text: string | null | undefined): Day | undefined {
	return text && isDay(text) ? text : undefined;
}

customElements.define("ads-calendar", AdsCalendar);

declare global {
	interface HTMLElementTagNameMap {
		"ads-calendar": AdsCalendar;
	}
}
