import { html, type PropertyValues } from "lit";

import { CalendarPopup } from "../../calendar-popup.js";
import { firstDayOfWeekProperty, isDay } from "../../day.js";
import { rememberDefaults } from "../../default-options.js";
import { fieldBoxStyles } from "../../form-field-styles.js";
import { MomentEntry, momentStyles } from "../../moment-entry.js";
import { ownFieldStyles } from "../../own-field.js";
import { textBoxStyles } from "../../text-box-styles.js";
import { defaultTimeStep, timeEntryStyles } from "../../time-entry.js";
import type { TypedText } from "../../typed-text.js";
import { type FieldProblem, ValueField } from "../../value-field.js";

const dateId = "input";

/**
 * Champ pour une date, avec une heure si besoin, sans fuseau horaire. La date se tape dans l'ordre de la langue
 * (`31/10/2026`, ou `31102026` d'un trait) ou se choisit dans un calendrier.
 *
 * `value` vaut `AAAA-MM-JJ`, ou `AAAA-MM-JJTHH:mm` avec une heure. Une date sans heure reste une date : elle ne vaut
 * jamais minuit. Elle est vide tant que la date manque.
 *
 * Au clavier, la flèche bas ouvre le calendrier, Échap le ferme. Il s'envoie, se vérifie et se remet à zéro avec son
 * formulaire : voir `ads-input` pour les erreurs. Pour une heure seule, prendre `ads-time-picker`.
 *
 * @element ads-date-time-picker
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
export class AdsDateTimePicker extends ValueField {
	static override properties = {
		...ValueField.properties,
		withTime: { type: Boolean, attribute: "with-time", reflect: true },
		timeRequired: { type: Boolean, attribute: "time-required", reflect: true },
		timeStep: { type: Number, attribute: "time-step", reflect: true },
		min: { reflect: true },
		max: { reflect: true },
		firstDayOfWeek: firstDayOfWeekProperty,
		isDateDisabled: { attribute: false },
	};

	static styles = [ownFieldStyles, fieldBoxStyles, textBoxStyles, timeEntryStyles, momentStyles];

	/** Ajoute la saisie d'une heure. */
	declare withTime: boolean;

	/** Avec `with-time`, une date donnée sans heure est refusée. */
	declare timeRequired: boolean;

	/** Minutes entre deux heures de la liste, 5 au moins. */
	declare timeStep: number;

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

	private readonly entry = new MomentEntry(this, { date: dateId, time: "time" }, () => this, {
		...this.entryListener,
		onOpen: this.calendar.open,
	});

	constructor() {
		super();
		this.withTime = false;
		this.timeRequired = false;
		this.timeStep = defaultTimeStep;
		this.min = "";
		this.max = "";
		this.firstDayOfWeek = undefined;
		this.isDateDisabled = undefined;
		rememberDefaults(this);
	}

	protected override willUpdate(changedProperties: PropertyValues): void {
		this.warnUnreadableLimits(changedProperties, isDay);
		if (changedProperties.has("withTime")) this.acceptValue();
		super.willUpdate(changedProperties);
	}

	protected override readValue(): string {
		return this.entry.value;
	}

	protected override showValue(value: string): void {
		this.entry.set(value);
	}

	protected override get texts(): TypedText[] {
		return this.entry.texts;
	}

	override render() {
		const buttons = html`${this.renderClear(!this.entry.isEmpty)} ${this.calendar.renderButton()}
		${this.calendar.render({ value: this.entry.date.text.value })}`;
		return this.renderField(
			html`<div class="moment">
				<span id="time-label" hidden lang=${this.localize.lang()}>${this.localize.term("time")}</span>
				${this.entry.render({ time: { ids: "label time-label" } }, buttons)}
			</div>`,
		);
	}

	private chooseDay(day: string): void {
		this.entry.date.text.set(day);
		// Avant la fermeture, qui rendrait sinon le focus au bouton du calendrier
		this.shadowRoot?.getElementById(dateId)?.focus();
		this.calendar.close();
		this.handleChoice();
	}

	protected override findProblem(): FieldProblem | undefined {
		const problem = this.entry.findProblem();
		if (problem || this.value || !this.required) return problem;
		return { flags: { valueMissing: true }, message: this.localize.adsTerm("valueMissing"), inputIds: [dateId] };
	}
}

customElements.define("ads-date-time-picker", AdsDateTimePicker);

declare global {
	interface HTMLElementTagNameMap {
		"ads-date-time-picker": AdsDateTimePicker;
	}
}
