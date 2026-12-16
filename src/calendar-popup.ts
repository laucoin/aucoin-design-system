import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { html, nothing, type ReactiveController, type TemplateResult } from "lit";

import "./components/calendar/calendar.js";
import type { AdsCalendar } from "./components/calendar/calendar.js";
import "./components/popover/popover.js";
import "./icons.js";
import type { EntryHost } from "./value-field.js";

/** Ce que le calendrier lit du champ, à chaque affichage. */
interface CalendarPopupOptions {
	min: string;
	max: string;
	firstDayOfWeek?: number | undefined;
	isDateDisabled?: ((day: string) => boolean) | undefined;
	disabled: boolean;
	readonly: boolean;
	lang: string;
}

/** Jours mis en valeur, celui du champ ou sa période, et consigne sous le calendrier. */
interface CalendarContent {
	instruction?: string;
	value?: string;
	rangeStart?: string;
	rangeEnd?: string;
}

const buttonId = "calendar-button";

/** Calendrier d'un champ de date, et son bouton. */
export class CalendarPopup implements ReactiveController {
	isOpen = false;
	private opener: Element | null | undefined;

	/**
	 * @param options - Options du champ, relues à chaque affichage.
	 * @param onChoice - Un jour est choisi.
	 */
	constructor(
		private readonly host: EntryHost,
		private readonly options: () => CalendarPopupOptions,
		private readonly onChoice: (day: string) => void,
	) {
		host.addController(this);
	}

	// L'application ne peut pas garder ouvert un calendrier qui ne sert plus
	hostUpdate(): void {
		if (!this.isOpen || this.canOpen) return;
		this.isOpen = false;
		if (this.host.shadowRoot?.activeElement?.localName === "ads-calendar") this.host.focus();
	}

	hostDisconnected(): void {
		this.isOpen = false;
	}

	private get canOpen(): boolean {
		const { disabled, readonly } = this.options();
		return !disabled && !readonly;
	}

	readonly open = (): void => {
		if (!this.canOpen) return;
		this.opener = this.host.shadowRoot?.activeElement;
		this.isOpen = true;
		this.host.requestUpdate();
	};

	/** Demande la fermeture, que l'application peut refuser. */
	close(): void {
		const popover = this.host.shadowRoot?.querySelector("ads-popover");
		if (popover) popover.open = false;
	}

	renderButton(): TemplateResult {
		const { disabled, readonly } = this.options();
		return html`<button
			id=${buttonId}
			type="button"
			aria-label=${this.host.localize.term("chooseDate")}
			?disabled=${disabled || readonly}
		>
			<wa-icon library="system" name="calendar" variant="regular"></wa-icon>
		</button>`;
	}

	render(content: CalendarContent): TemplateResult {
		return html`<ads-popover
			for=${buttonId}
			label=${this.host.localize.term("chooseDate")}
			lang=${this.host.localize.lang()}
			.open=${this.isOpen}
			@ads-show=${this.handleShow}
			@ads-after-show=${this.handleAfterShow}
			@ads-hide=${this.handleHide}
			@ads-after-hide=${this.handleAfterHide}
		>
			${this.isOpen ? this.renderCalendar(content) : nothing}
		</ads-popover>`;
	}

	// Recréé à chaque ouverture : il s'ouvre alors sur le jour du champ
	private renderCalendar({ value = "", rangeStart = "", rangeEnd = "", instruction }: CalendarContent): TemplateResult {
		const { min, max, firstDayOfWeek, isDateDisabled, lang } = this.options();
		return html`<ads-calendar
				value=${value}
				range-start=${rangeStart}
				range-end=${rangeEnd}
				min=${min}
				max=${max}
				lang=${lang}
				.firstDayOfWeek=${firstDayOfWeek}
				.isDateDisabled=${isDateDisabled}
				@input=${stopEvent}
				@change=${this.handleChange}
			></ads-calendar>
			${instruction === undefined ? nothing : html`<p class="instruction" role="status">${instruction}</p>`}`;
	}

	private readonly handleShow = (): void => {
		this.open();
		this.host.dispatchEvent(new CustomEvent("ads-show"));
	};

	private readonly handleAfterShow = (): void => {
		this.host.shadowRoot?.querySelector<AdsCalendar>("ads-calendar")?.focus();
	};

	private readonly handleHide = (event: Event): void => {
		const isAccepted = this.host.dispatchEvent(new CustomEvent("ads-hide", { cancelable: this.canOpen }));
		if (!isAccepted) event.preventDefault();
		else this.isOpen = false;
		this.host.requestUpdate();
	};

	// Le bouton reçoit le focus à la fermeture, même quand le calendrier s'est ouvert depuis la saisie
	private readonly handleAfterHide = (): void => {
		const isOnButton = this.host.shadowRoot?.activeElement?.id === buttonId;
		if (isOnButton && this.opener instanceof HTMLInputElement) this.opener.focus();
	};

	private readonly handleChange = (event: Event): void => {
		event.stopPropagation();
		this.onChoice((event.target as AdsCalendar).value);
	};
}

function stopEvent(event: Event): void {
	event.stopPropagation();
}
