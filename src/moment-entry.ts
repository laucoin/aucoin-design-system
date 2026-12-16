import { css, html, nothing, type TemplateResult } from "lit";

import { parseCivilDate } from "./civil-date.js";
import { DateEntry, type DateEntryListener, type DateEntryOptions } from "./date-entry.js";
import { TimeEntry } from "./time-entry.js";
import type { TypedText } from "./typed-text.js";
import type { EntryHost, FieldProblem } from "./value-field.js";

/** Ce que la saisie lit du champ, à chaque affichage. */
interface MomentEntryOptions extends DateEntryOptions {
	withTime: boolean;
	timeRequired: boolean;
	timeStep: number;
}

/** Nom d'une saisie : les `id` qui la nomment, et le libellé placé au-dessus d'elle. */
interface EntryName {
	ids: string;
	label?: TemplateResult;
}

/** Saisie d'une date, et d'une heure si le champ la demande. */
export class MomentEntry {
	readonly date: DateEntry;
	readonly time: TimeEntry;

	/**
	 * @param ids - `id` des deux saisies, uniques dans le champ.
	 * @param options - Options du champ, relues à chaque affichage.
	 */
	constructor(
		private readonly host: EntryHost,
		ids: { date: string; time: string },
		private readonly options: () => MomentEntryOptions,
		listener: DateEntryListener,
	) {
		this.date = new DateEntry(host, ids.date, options, listener);
		this.time = new TimeEntry(host, ids.time, () => this.timeOptions, listener);
	}

	private get timeOptions() {
		const { timeRequired, timeStep, disabled, readonly } = this.options();
		// Un champ facultatif et vide s'envoie sans heure
		return { required: timeRequired && !this.isEmpty, step: timeStep, disabled, readonly };
	}

	/** `AAAA-MM-JJ`, ou `AAAA-MM-JJTHH:mm` avec une heure ; vide sans date. */
	get value(): string {
		const day = this.date.text.value;
		const time = this.options().withTime ? this.time.text.value : "";
		return day && time ? `${day}T${time}` : day;
	}

	set(value: string): void {
		const [day = "", time = ""] = parseCivilDate(value) ? value.split("T") : [];
		this.date.text.set(day);
		this.time.text.set(time);
	}

	get texts(): TypedText[] {
		return [this.date.text, this.time.text];
	}

	get isEmpty(): boolean {
		return this.date.text.isEmpty && (!this.options().withTime || this.time.text.isEmpty);
	}

	/**
	 * @param names - Nom de chaque saisie ; sans celui de la date, un `<label for>` la nomme.
	 * @param buttons - Boutons placés après la date.
	 */
	render(names: { date?: EntryName; time: EntryName }, buttons: TemplateResult | undefined): TemplateResult {
		return html`<div class="date">
				${names.date?.label}
				<div class="box" part="base">${this.date.render(names.date?.ids)} ${buttons}</div>
			</div>
			${
				this.options().withTime
					? html`<div class="time">${names.time.label} ${this.time.render(names.time.ids)}</div>`
					: nothing
			}`;
	}

	/** Date ou heure refusée, date absente avec une heure, ou heure obligatoire absente. */
	findProblem(): FieldProblem | undefined {
		return this.date.findProblem() ?? this.findMissingDate() ?? this.findTimeProblem();
	}

	private findMissingDate(): FieldProblem | undefined {
		if (this.isEmpty || this.date.text.value) return undefined;
		const message = this.host.localize.adsTerm("dateMissing");
		return { flags: { valueMissing: true }, message, inputIds: [this.date.id] };
	}

	private findTimeProblem(): FieldProblem | undefined {
		const { withTime, timeRequired } = this.options();
		if (!withTime || this.isEmpty) return undefined;
		const problem = this.time.findProblem();
		if (problem || !timeRequired || this.time.text.value) return problem;
		const message = this.host.localize.adsTerm("timeMissing");
		return { flags: { valueMissing: true }, message, inputIds: [this.time.id] };
	}
}

/** La date et l'heure côte à côte, l'une sous l'autre quand la place manque. */
export const momentStyles = css`
	.moment {
		display: flex;
		flex-wrap: wrap;
		gap: var(--wa-space-xs);
		inline-size: 100%;
	}

	.moment .date {
		flex: 2 1 12em;
	}

	.moment .time {
		flex: 1 1 8em;
	}
`;
