import { html, type PropertyValues, type TemplateResult } from "lit";

import { CalendarPopup } from "../../calendar-popup.js";
import { parseCivilDate } from "../../civil-date.js";
import type { DateEntryListener } from "../../date-entry.js";
import { firstDayOfWeekProperty, isDay, writeDay } from "../../day.js";
import { rememberDefaults } from "../../default-options.js";
import { fieldBoxStyles } from "../../form-field-styles.js";
import { MomentEntry, momentStyles } from "../../moment-entry.js";
import { ownFieldStyles } from "../../own-field.js";
import { isInOrder } from "../../period.js";
import { textBoxStyles } from "../../text-box-styles.js";
import { defaultTimeStep, timeEntryStyles } from "../../time-entry.js";
import type { TypedText } from "../../typed-text.js";
import { type FieldProblem, ValueField } from "../../value-field.js";
import { periodStyles } from "./period-styles.js";

const startId = "start";
const endId = "end";

interface Label {
	text: string;
	lang: string;
}

/**
 * Champ pour une période, du premier au dernier jour inclus, avec des heures si besoin. Les deux dates se tapent dans
 * l'ordre de la langue, ou se choisissent en deux clics dans un calendrier : le début, puis la fin.
 *
 * `value` vaut `AAAA-MM-JJ/AAAA-MM-JJ`, fin incluse. Elle est vide tant que la période est incomplète, et une période
 * commencée doit être finie pour s'envoyer, même dans un champ facultatif. Un jour refusé au milieu de la période ne la
 * bloque pas : seuls le début et la fin sont vérifiés.
 *
 * Avec `with-time`, chaque borne peut avoir une heure : `2026-10-12T09:00/2026-10-12T17:00`. Une heure absente n'est
 * jamais minuit : la borne reste un jour entier.
 *
 * Il s'envoie, se vérifie et se remet à zéro avec son formulaire : voir `ads-input` pour les erreurs. Pour une seule
 * date, prendre `ads-date-time-picker`.
 *
 * @element ads-date-time-range-picker
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - La saisie change, à chaque frappe ou au choix d'un jour ou d'une heure.
 * @fires change - La valeur a changé : choisie, ou tapée une fois le champ quitté.
 * @fires focus - Le champ prend le focus.
 * @fires blur - Le champ perd le focus.
 * @fires invalid - La vérification du champ a échoué.
 * @fires {undefined} ads-show - Le calendrier s'ouvre.
 * @fires {undefined} ads-hide - Le calendrier va se fermer. Annulable : il reste alors ouvert.
 */
export class AdsDateTimeRangePicker extends ValueField {
	static override properties = {
		...ValueField.properties,
		startLabel: { attribute: "start-label", reflect: true },
		endLabel: { attribute: "end-label", reflect: true },
		withTime: { type: Boolean, attribute: "with-time", reflect: true },
		timeRequired: { type: Boolean, attribute: "time-required", reflect: true },
		timeStep: { type: Number, attribute: "time-step", reflect: true },
		startTimeLabel: { attribute: "start-time-label", reflect: true },
		endTimeLabel: { attribute: "end-time-label", reflect: true },
		min: { reflect: true },
		max: { reflect: true },
		firstDayOfWeek: firstDayOfWeekProperty,
		isDateDisabled: { attribute: false },
	};

	static styles = [ownFieldStyles, fieldBoxStyles, textBoxStyles, momentStyles, timeEntryStyles, periodStyles];

	/** Nom de la première date. Par défaut, « Début ». */
	declare startLabel: string;

	/** Nom de la seconde date. Par défaut, « Fin ». */
	declare endLabel: string;

	/** Ajoute la saisie d'une heure à chaque date. */
	declare withTime: boolean;

	/** Avec `with-time`, une date donnée sans heure est refusée. */
	declare timeRequired: boolean;

	/** Minutes entre deux heures de la liste, 5 au moins. */
	declare timeStep: number;

	/** Nom de la première heure. Par défaut, « Heure de début ». */
	declare startTimeLabel: string;

	/** Nom de la seconde heure. Par défaut, « Heure de fin ». */
	declare endTimeLabel: string;

	/** Premier jour accepté, `AAAA-MM-JJ`. */
	declare min: string;

	/** Dernier jour accepté, `AAAA-MM-JJ`. */
	declare max: string;

	/** Premier jour de la semaine du calendrier : 0 pour dimanche, 1 pour lundi. Par défaut, celui de la langue. */
	declare firstDayOfWeek: number | undefined;

	/** Refuse des jours entre les bornes : reçoit `AAAA-MM-JJ`, répond `true` pour un jour refusé. */
	declare isDateDisabled: ((day: string) => boolean) | undefined;

	private readonly calendar = new CalendarPopup(
		this,
		() => this,
		(day) => {
			this.chooseDay(day);
		},
	);

	private readonly momentListener: DateEntryListener = { ...this.entryListener, onOpen: this.calendar.open };

	private readonly start = this.createMoment(startId);

	private readonly end = this.createMoment(endId);

	constructor() {
		super();
		this.startLabel = "";
		this.endLabel = "";
		this.withTime = false;
		this.timeRequired = false;
		this.timeStep = defaultTimeStep;
		this.startTimeLabel = "";
		this.endTimeLabel = "";
		this.min = "";
		this.max = "";
		this.firstDayOfWeek = undefined;
		this.isDateDisabled = undefined;
		rememberDefaults(this);
	}

	private createMoment(id: string): MomentEntry {
		return new MomentEntry(this, { date: id, time: `${id}-time` }, () => this, this.momentListener);
	}

	protected override willUpdate(changedProperties: PropertyValues): void {
		this.warnUnreadableLimits(changedProperties, isDay);
		if (changedProperties.has("withTime")) this.acceptValue();
		super.willUpdate(changedProperties);
	}

	protected override readValue(): string {
		const { start, end } = this;
		return start.value && end.value ? `${start.value}/${end.value}` : "";
	}

	protected override showValue(value: string): void {
		const bounds = value.split("/");
		const isPeriod = bounds.length === 2 && bounds.every((bound) => parseCivilDate(bound));
		const [start = "", end = ""] = isPeriod ? bounds : [];
		this.start.set(start);
		this.end.set(end);
	}

	protected override get texts(): TypedText[] {
		return [...this.start.texts, ...this.end.texts];
	}

	private get labels() {
		const { localize } = this;
		const labelOf = (given: string, term: "periodStart" | "periodEnd" | "periodStartTime" | "periodEndTime") => ({
			text: given || localize.adsTerm(term),
			lang: localize.langOf(given),
		});
		return {
			start: labelOf(this.startLabel, "periodStart"),
			end: labelOf(this.endLabel, "periodEnd"),
			startTime: labelOf(this.startTimeLabel, "periodStartTime"),
			endTime: labelOf(this.endTimeLabel, "periodEndTime"),
		};
	}

	override render() {
		const { start, end, labels } = this;
		const buttons = html`${this.renderClear(!start.isEmpty || !end.isEmpty)} ${this.calendar.renderButton()}
		${this.calendar.render({
			rangeStart: start.date.text.value,
			rangeEnd: end.date.text.value,
			instruction: this.instruction,
		})}`;
		return this.renderField(
			html`<div class="period" role="group" aria-labelledby="label">
				${this.renderBound(start, labels.start, labels.startTime)}
				${this.renderBound(end, labels.end, labels.endTime, buttons)}
			</div>`,
		);
	}

	private renderBound(moment: MomentEntry, label: Label, timeLabel: Label, buttons?: TemplateResult): TemplateResult {
		const names = { date: renderLabel(moment.date.id, label), time: renderLabel(moment.time.id, timeLabel) };
		return html`<div class="bound moment">${moment.render(names, buttons)}</div>`;
	}

	/**
	 * Le premier clic donne le début, le second la fin ; ou l'inverse quand seule la fin est déjà tapée. Un jour dans
	 * le désordre recommence la période, comme un clic sur une période complète.
	 */
	private chooseDay(day: string): void {
		const start = this.start.date.text;
		const end = this.end.date.text;
		if (start.value && !end.value && isInOrder(start.value, day)) {
			end.set(day);
			this.finishChoice(endId);
		} else if (!start.value && end.value && isInOrder(day, end.value)) {
			start.set(day);
			this.finishChoice(startId);
		} else {
			start.set(day);
			if (!end.isUnreadable) end.set("");
		}
		this.handleChoice();
	}

	private finishChoice(inputId: string): void {
		// Avant la fermeture, qui rendrait sinon le focus au bouton du calendrier
		this.shadowRoot?.getElementById(inputId)?.focus();
		this.calendar.close();
	}

	private get instruction(): string {
		const { localize, start, end } = this;
		const { value } = start.date.text;
		if (!value || end.date.text.value) return localize.adsTerm("chooseStart");
		return localize.adsTerm("chooseEnd", writeDay(value, localize.lang(), { day: "numeric", month: "long" }));
	}

	protected override findProblem(): FieldProblem | undefined {
		return this.findBoundProblem() ?? this.findMissingBound() ?? this.findOrderProblem();
	}

	/** Les erreurs du début et de la fin ensemble : chacune dit de quelle borne elle parle. */
	private findBoundProblem(): FieldProblem | undefined {
		const { start, end, labels } = this;
		const problems = [
			{ label: labels.start.text, problem: start.findProblem() },
			{ label: labels.end.text, problem: end.findProblem() },
		].flatMap(({ label, problem }) =>
			problem ? [{ ...problem, message: this.localize.adsTerm("boundProblem", label, problem.message) }] : [],
		);
		const [first] = problems;
		if (!first) return undefined;
		return {
			flags: first.flags,
			message: problems.map(({ message }) => message).join(". "),
			inputIds: problems.flatMap(({ inputIds }) => inputIds),
		};
	}

	/** Une période commencée doit être finie, même dans un champ facultatif. */
	private findMissingBound(): FieldProblem | undefined {
		const { localize, start, end } = this;
		const flags = { valueMissing: true };
		if (start.isEmpty && end.isEmpty) {
			const message = localize.adsTerm("valueMissing");
			return this.required ? { flags, message, inputIds: [startId, endId] } : undefined;
		}
		if (start.isEmpty) return { flags, message: localize.adsTerm("startMissing"), inputIds: [startId] };
		return end.isEmpty ? { flags, message: localize.adsTerm("endMissing"), inputIds: [endId] } : undefined;
	}

	private findOrderProblem(): FieldProblem | undefined {
		if (!this.value || isInOrder(this.start.value, this.end.value)) return undefined;
		const { start, end } = this;
		const isSameDay = start.date.text.value === end.date.text.value;
		const inputIds = [isSameDay ? end.time.id : end.date.id];
		return { flags: { rangeUnderflow: true }, message: this.localize.adsTerm("endBeforeStart"), inputIds };
	}
}

function renderLabel(inputId: string, { text, lang }: Label) {
	const ids = `${inputId}-label`;
	return { ids, label: html`<label id=${ids} class="entry-label" for=${inputId} lang=${lang}>${text}</label>` };
}

customElements.define("ads-date-time-range-picker", AdsDateTimeRangePicker);

declare global {
	interface HTMLElementTagNameMap {
		"ads-date-time-range-picker": AdsDateTimeRangePicker;
	}
}
