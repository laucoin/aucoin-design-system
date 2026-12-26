import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/popup/popup.js";
import { css, html, nothing, type ReactiveController, type TemplateResult } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { live } from "lit/directives/live.js";

import "./icons.js";
import { numberOr } from "./number-or.js";
import { isTime, readTime, type Time, timeSlots, writeTime } from "./time.js";
import { TypedText } from "./typed-text.js";
import type { EntryHost, EntryListener, FieldProblem } from "./value-field.js";

export const defaultTimeStep = 30;
/** Plus court, la liste aurait des centaines d'heures. */
const shortestStep = 5;

/** Ce que la saisie lit du champ, à chaque affichage. */
interface TimeEntryOptions {
	min?: string;
	max?: string;
	step: number;
	required: boolean;
	disabled: boolean;
	readonly: boolean;
}

/** Saisie d'une heure dans un champ : le texte tapé, et la liste des créneaux. */
export class TimeEntry implements ReactiveController {
	readonly text = new TypedText({ read: readTime, write: writeTime, isValue: isTime });

	private isOpen = false;
	private activeSlot: Time = "";

	/**
	 * @param id - Préfixe des `id` de la saisie, unique dans le champ.
	 * @param options - Options du champ, relues à chaque affichage.
	 */
	constructor(
		private readonly host: EntryHost,
		readonly id: string,
		private readonly options: () => TimeEntryOptions,
		private readonly listener: EntryListener,
	) {
		host.addController(this);
	}

	hostDisconnected(): void {
		this.close();
	}

	hostUpdate(): void {
		if (this.isOpen && !this.canChange) this.close();
	}

	hostUpdated(): void {
		if (this.isOpen) this.showActiveSlot();
	}

	private readonly handleReposition = (event: Event): void => {
		event.stopPropagation();
		this.showActiveSlot();
	};

	private readonly showActiveSlot = (): void => {
		this.host.shadowRoot?.getElementById(this.slotId(this.activeSlot))?.scrollIntoView({ block: "nearest" });
	};

	/**
	 * @param labelledBy - `id` des éléments qui nomment la saisie ; sans eux, un `<label for>` la nomme.
	 * @param clearButton - Bouton placé après la saisie.
	 */
	render(labelledBy?: string, clearButton?: TemplateResult): TemplateResult {
		const { localize } = this.host;
		const { required, disabled, readonly } = this.options();
		return html`<div id="${this.id}-box" class="box" part="base">
				<input
					id=${this.id}
					type="text"
					role="combobox"
					autocomplete="off"
					aria-labelledby=${labelledBy ?? nothing}
					aria-describedby="hint error"
					aria-haspopup="listbox"
					aria-expanded=${this.isOpen ? "true" : "false"}
					aria-controls=${this.isOpen ? `${this.id}-list` : nothing}
					aria-activedescendant=${this.isOpen ? this.slotId(this.activeSlot) : nothing}
					placeholder=${localize.adsTerm("timePlaceholder")}
					.value=${live(this.text.shown(localize.lang()))}
					?required=${required}
					?disabled=${disabled}
					?readonly=${readonly}
					@input=${this.handleInput}
					@keydown=${this.handleKeydown}
					@blur=${this.close}
				/>
				${clearButton}
				<button
					type="button"
					tabindex="-1"
					id="${this.id}-button"
					aria-label=${localize.term("chooseTime")}
					aria-labelledby="${this.id}-button ${labelledBy ?? "label"}"
					aria-expanded=${this.isOpen ? "true" : "false"}
					aria-controls=${this.isOpen ? `${this.id}-list` : nothing}
					?disabled=${!this.canChange}
					@mousedown=${keepFocus}
					@click=${this.handleToggle}
				>
					<wa-icon library="system" name="clock" variant="regular"></wa-icon>
				</button>
			</div>
			${this.isOpen ? this.renderList(labelledBy ?? "label") : nothing}`;
	}

	private renderList(labelledBy: string): TemplateResult {
		const { localize } = this.host;
		return html`<wa-popup
			class="popup"
			active
			anchor="${this.id}-box"
			placement="bottom-start"
			flip
			shift
			sync="width"
			auto-size="vertical"
			@wa-reposition=${this.handleReposition}
		>
			<ul
				id="${this.id}-list"
				class="slots"
				role="listbox"
				tabindex="-1"
				lang=${localize.lang()}
				aria-labelledby=${labelledBy}
				@mousedown=${keepFocus}
			>
				${this.slots.map((slot) => this.renderSlot(slot))}
			</ul>
		</wa-popup>`;
	}

	private renderSlot(slot: Time): TemplateResult {
		return html`<li
			id=${this.slotId(slot)}
			class=${classMap({ active: slot === this.activeSlot })}
			role="option"
			aria-selected=${slot === this.text.value ? "true" : "false"}
			@click=${() => {
				this.choose(slot);
			}}
		>
			<wa-icon library="system" name="check" variant="solid"></wa-icon>${writeTime(slot, this.host.localize.lang())}
		</li>`;
	}

	/** Pourquoi l'heure tapée est refusée : illisible, ou hors des bornes. */
	findProblem(): FieldProblem | undefined {
		const { localize } = this.host;
		const write = (time: Time) => writeTime(time, localize.lang());
		const refuse = (flags: ValidityStateFlags, message: string) => ({ flags, message, inputIds: [this.id] });
		const { value } = this.text;
		const { min, max } = this.limits;
		if (this.text.isUnreadable) return refuse({ badInput: true }, localize.adsTerm("invalidTime", write("14:30")));
		if (value && min && value < min)
			return refuse({ rangeUnderflow: true }, localize.adsTerm("timeTooEarly", write(min)));
		if (value && max && value > max)
			return refuse({ rangeOverflow: true }, localize.adsTerm("timeTooLate", write(max)));
		return undefined;
	}

	private slotId(slot: Time): string {
		return `${this.id}-${slot.replace(":", "")}`;
	}

	private get canChange(): boolean {
		const { disabled, readonly } = this.options();
		return !disabled && !readonly;
	}

	private get limits(): { min: Time | undefined; max: Time | undefined } {
		const { min, max } = this.options();
		return { min: readLimit(min), max: readLimit(max) };
	}

	private get slots(): Time[] {
		const step = Math.round(numberOr(this.options().step, defaultTimeStep));
		return timeSlots(Math.max(shortestStep, step), this.limits);
	}

	/** La liste s'ouvre sur l'heure du champ, sinon sur la suivante. */
	private open(): void {
		const { slots } = this;
		if (!this.canChange || slots.length === 0) return;
		this.activeSlot = slots.find((slot) => slot >= this.text.value) ?? slots.at(-1) ?? "";
		this.isOpen = true;
		document.addEventListener("pointerdown", this.closeFromOutside);
		this.host.requestUpdate();
	}

	private readonly close = (): void => {
		this.isOpen = false;
		document.removeEventListener("pointerdown", this.closeFromOutside);
		this.host.requestUpdate();
	};

	private choose(slot: Time): void {
		this.close();
		this.text.set(slot);
		this.listener.onChoice();
	}

	private move(direction: 1 | -1): void {
		if (!this.isOpen) {
			this.open();
			return;
		}
		const { slots } = this;
		const index = slots.indexOf(this.activeSlot) + direction;
		this.activeSlot = slots[Math.min(Math.max(index, 0), slots.length - 1)] ?? "";
		this.host.requestUpdate();
	}

	private readonly handleInput = (event: Event): void => {
		this.text.type((event.target as HTMLInputElement).value, this.host.localize.lang());
		// Sinon Entrée prendrait un créneau à la place de l'heure tapée
		this.close();
		this.listener.onTyping();
	};

	private readonly handleKeydown = (event: KeyboardEvent): void => {
		if (event.isComposing) return;
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			this.move(event.key === "ArrowDown" ? 1 : -1);
		} else if (event.key === "Enter") {
			event.preventDefault();
			if (this.isOpen) this.choose(this.activeSlot);
			else this.listener.onEnter();
		} else if (event.key === "Escape" && this.isOpen) {
			// Une fenêtre autour du champ reste ouverte
			event.preventDefault();
			event.stopPropagation();
			this.close();
		}
	};

	private readonly handleToggle = (event: PointerEvent): void => {
		if (this.isOpen) this.close();
		else this.open();
		// Au doigt, le focus ouvrirait le clavier par-dessus la liste
		if (event.pointerType !== "touch") this.host.shadowRoot?.getElementById(this.id)?.focus();
	};

	private readonly closeFromOutside = (event: PointerEvent): void => {
		const inside = [`${this.id}-box`, `${this.id}-list`].map((id) => this.host.shadowRoot?.getElementById(id));
		if (!event.composedPath().some((target) => inside.includes(target as HTMLElement))) this.close();
	};
}

/** Une borne illisible est ignorée, comme une borne absente. */
function readLimit(text: string | null | undefined): Time | undefined {
	return text && isTime(text) ? text : undefined;
}

/** Le focus reste dans la saisie quand on clique sur la liste ou sur son bouton. */
function keepFocus(event: Event): void {
	event.preventDefault();
}

/** Styles de la liste des créneaux. */
export const timeEntryStyles = css`
	.slots {
		box-sizing: border-box;
		max-block-size: min(calc(6 * var(--wa-form-control-height)), var(--auto-size-available-height, 100vh));
		margin: 0;
		padding: var(--wa-space-2xs);
		overflow: auto;
		list-style: none;
	}

	.slots li {
		display: flex;
		align-items: center;
		gap: var(--wa-space-xs);
		box-sizing: border-box;
		min-block-size: var(--wa-form-control-height);
		padding: var(--wa-space-2xs) var(--wa-space-xs);
		border-radius: var(--ads-border-radius-option);
		cursor: pointer;
	}

	.slots li wa-icon {
		visibility: hidden;
	}

	.slots li[aria-selected="true"] {
		font-weight: var(--wa-font-weight-bold);
	}

	.slots li[aria-selected="true"] wa-icon {
		visibility: visible;
	}

	.slots li.active {
		background-color: var(--wa-color-brand-fill-loud);
		color: var(--wa-color-brand-on-loud);
	}

	@media (hover: hover) {
		.slots li:not(.active):hover {
			background-color: var(--wa-color-neutral-fill-quiet);
		}
	}

	@media (forced-colors: active) {
		.slots li.active {
			background-color: Highlight;
			color: HighlightText;
			forced-color-adjust: none;
		}
	}
`;
