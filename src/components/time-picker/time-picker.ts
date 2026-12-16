import type { PropertyValues } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { fieldBoxStyles } from "../../form-field-styles.js";
import { ownFieldStyles } from "../../own-field.js";
import { textBoxStyles } from "../../text-box-styles.js";
import { isTime } from "../../time.js";
import { defaultTimeStep, TimeEntry, timeEntryStyles } from "../../time-entry.js";
import type { TypedText } from "../../typed-text.js";
import { type FieldProblem, ValueField } from "../../value-field.js";

const inputId = "input";

/**
 * Champ pour une heure, sans date ni fuseau horaire. Elle se tape (`9h30`, `09:30`, `930`) ou se choisit dans une
 * liste. Elle s'affiche sur 24 heures en français, selon la région en anglais ; `value` est toujours `HH:mm`.
 *
 * Au clavier, les flèches ouvrent la liste et la parcourent, Entrée choisit, Échap ferme. La liste est une aide : une
 * heure entre deux créneaux se tape.
 *
 * Il s'envoie, se vérifie et se remet à zéro avec son formulaire : voir `ads-input` pour les erreurs. Pour une date et
 * une heure, prendre `ads-date-time-picker`.
 *
 * @element ads-time-picker
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - La saisie change, à chaque frappe ou au choix d'une heure.
 * @fires change - L'heure a changé : choisie dans la liste, ou tapée une fois le champ quitté.
 * @fires focus - Le champ prend le focus.
 * @fires blur - Le champ perd le focus.
 * @fires invalid - La vérification du champ a échoué.
 */
export class AdsTimePicker extends ValueField {
	static override properties = {
		...ValueField.properties,
		min: { reflect: true },
		max: { reflect: true },
		step: { type: Number, reflect: true },
	};

	static styles = [ownFieldStyles, fieldBoxStyles, textBoxStyles, timeEntryStyles];

	/** Première heure acceptée, `HH:mm`. Elle précède `max` : une plage ne passe pas minuit. */
	declare min: string;

	/** Dernière heure acceptée, `HH:mm`. */
	declare max: string;

	/** Minutes entre deux heures de la liste, 5 au moins. */
	declare step: number;

	private readonly entry = new TimeEntry(this, inputId, () => this, this.entryListener);

	constructor() {
		super();
		this.min = "";
		this.max = "";
		this.step = defaultTimeStep;
		rememberDefaults(this);
	}

	protected override willUpdate(changedProperties: PropertyValues): void {
		this.warnUnreadableLimits(changedProperties, isTime);
		super.willUpdate(changedProperties);
	}

	protected override readValue(): string {
		return this.entry.text.value;
	}

	protected override showValue(value: string): void {
		this.entry.text.set(value);
	}

	protected override get texts(): TypedText[] {
		return [this.entry.text];
	}

	override render() {
		return this.renderField(this.entry.render(undefined, this.renderClear(!this.entry.text.isEmpty)));
	}

	protected override findProblem(): FieldProblem | undefined {
		const problem = this.entry.findProblem();
		if (problem || this.value || !this.required) return problem;
		return { flags: { valueMissing: true }, message: this.localize.adsTerm("valueMissing"), inputIds: [inputId] };
	}
}

customElements.define("ads-time-picker", AdsTimePicker);

declare global {
	interface HTMLElementTagNameMap {
		"ads-time-picker": AdsTimePicker;
	}
}
