import { html, nothing, type TemplateResult } from "lit";
import { live } from "lit/directives/live.js";

import { addDays, type Day, isDay } from "./day.js";
import { TypedText } from "./typed-text.js";
import { datePattern, exampleDay, isJoinedDate, readTypedDate, writeTypedDate } from "./typed-date.js";
import type { EntryHost, EntryListener, FieldProblem } from "./value-field.js";

/** Ce que la saisie lit du champ, à chaque affichage. */
export interface DateEntryOptions {
	min: string;
	max: string;
	required: boolean;
	disabled: boolean;
	readonly: boolean;
	isDateDisabled?: ((day: string) => boolean) | undefined;
}

export interface DateEntryListener extends EntryListener {
	/** Alt et flèche bas, ou flèche bas : ouvrir le calendrier. */
	onOpen: () => void;
}

/** Au-delà, aucun jour n'est sans doute permis. */
const longestSearch = 366;

/** Saisie d'une date au clavier, dans un champ. */
export class DateEntry {
	readonly text = new TypedText({ read: readTypedDate, write: writeTypedDate, isValue: isDay });

	/**
	 * @param id - `id` de la saisie, unique dans le champ.
	 * @param options - Options du champ, relues à chaque affichage.
	 */
	constructor(
		private readonly host: EntryHost,
		readonly id: string,
		private readonly options: () => DateEntryOptions,
		private readonly listener: DateEntryListener,
	) {}

	/** @param labelledBy - `id` des éléments qui nomment la saisie ; sans eux, un `<label for>` la nomme. */
	render(labelledBy?: string): TemplateResult {
		const { localize } = this.host;
		const { required, disabled, readonly } = this.options();
		const letters = {
			day: localize.adsTerm("dayLetters"),
			month: localize.adsTerm("monthLetters"),
			year: localize.adsTerm("yearLetters"),
		};
		return html`<input
			id=${this.id}
			type="text"
			inputmode="numeric"
			autocomplete="off"
			aria-labelledby=${labelledBy ?? nothing}
			aria-describedby="hint error"
			placeholder=${datePattern(localize.lang(), letters)}
			.value=${live(this.text.shown(localize.lang()))}
			?required=${required}
			?disabled=${disabled}
			?readonly=${readonly}
			@input=${this.handleInput}
			@keydown=${this.handleKeydown}
		/>`;
	}

	/** Pourquoi la date tapée est refusée : elle n'existe pas, sort des bornes ou n'est pas disponible. */
	findProblem(): FieldProblem | undefined {
		const { localize } = this.host;
		const refuse = (flags: ValidityStateFlags, message: string) => ({ flags, message, inputIds: [this.id] });
		const write = (day: Day) => writeTypedDate(day, localize.lang());
		const { value } = this.text;
		const { min, max, isDateDisabled } = this.options();
		if (this.text.isUnreadable) return refuse({ badInput: true }, localize.adsTerm("invalidDate", write(exampleDay)));
		if (!value) return undefined;
		if (isDay(min) && value < min)
			return refuse({ rangeUnderflow: true }, localize.adsTerm("dateTooEarly", write(this.allowedDayFrom(min, 1))));
		if (isDay(max) && value > max)
			return refuse({ rangeOverflow: true }, localize.adsTerm("dateTooLate", write(this.allowedDayFrom(max, -1))));
		// Comme un nombre entre deux pas : dans les bornes, mais pas parmi les valeurs permises
		if (isDateDisabled?.(value)) return refuse({ stepMismatch: true }, localize.adsTerm("dateUnavailable"));
		return undefined;
	}

	/** La borne, ou le premier jour permis après elle : conseiller un jour refusé n'aiderait pas. */
	private allowedDayFrom(limit: Day, direction: 1 | -1): Day {
		const { isDateDisabled } = this.options();
		const days = Array.from({ length: longestSearch }, (_day, index) => addDays(limit, index * direction));
		return days.find((day) => !isDateDisabled?.(day)) ?? limit;
	}

	private readonly handleInput = (event: Event): void => {
		const { value } = event.target as HTMLInputElement;
		this.text.type(value, this.host.localize.lang());
		if (isJoinedDate(value)) this.text.settle();
		this.listener.onTyping();
	};

	private readonly handleKeydown = (event: KeyboardEvent): void => {
		if (event.isComposing) return;
		if (event.key === "Enter") {
			event.preventDefault();
			this.listener.onEnter();
		} else if (event.key === "ArrowDown") {
			event.preventDefault();
			this.listener.onOpen();
		}
	};
}
