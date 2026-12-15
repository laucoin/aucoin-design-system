import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/spinner/spinner.js";
import { html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";
import { classMap } from "lit/directives/class-map.js";

import type { AdsLocalizeController } from "../../i18n.js";
import "../../icons.js";
import { stepStyles } from "../../step-styles.js";

/** `danger` : l'étape est en erreur. */
export type AdsStepVariant = "brand" | "danger";

/** Place d'une étape dans son parcours, donnée par `ads-stepper`. */
export interface StepPlace {
	localize: AdsLocalizeController;
	lang: string;
	position: number;
	count: number;
	isActive: boolean;
	isLocked: boolean;
	isClickable: boolean;
	isVertical: boolean;
}

/**
 * Étape d'un `ads-stepper`. Elle ne s'utilise pas hors d'un parcours.
 *
 * Son rond montre son état : numéro, coche une fois faite, cadenas, interdiction, erreur ou attente. Un lecteur d'écran
 * lit le même état, dans la langue du parcours.
 *
 * @element ads-step
 *
 * @slot - Titre de l'étape.
 * @slot description - Précision courte sous le titre.
 * @slot icon - Icône à la place du numéro, tant que l'étape est à venir ou en cours.
 */
export class AdsStep extends LitElement {
	static override properties = {
		name: { reflect: true },
		completed: { type: Boolean, reflect: true },
		loading: { type: Boolean, reflect: true },
		disabled: { type: Boolean, reflect: true },
		variant: { reflect: true },
		hidden: { type: Boolean, reflect: true },
	};

	/** @internal */
	static override shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

	/** @internal */
	static override styles = stepStyles;

	/** Nom de l'étape, repris par l'attribut `active` du parcours. */
	declare name: string;

	/** Étape faite. */
	declare completed: boolean;

	/** Étape en cours d'enregistrement ou de chargement. */
	declare loading: boolean;

	/** Étape désactivée : visible, mais pas disponible. */
	declare disabled: boolean;

	/** `danger` quand l'étape est en erreur ; sa description dit laquelle. */
	declare variant: AdsStepVariant;

	/** Étape masquée, comme si elle n'était pas dans le parcours. */
	declare hidden: boolean;

	private place: StepPlace | undefined;

	constructor() {
		super();
		this.name = "";
		this.completed = false;
		this.loading = false;
		this.disabled = false;
		this.variant = "brand";
		this.hidden = false;
	}

	private get isFailed(): boolean {
		return this.variant === "danger";
	}

	/** @internal */
	get status(): string {
		if (!this.place) return "";
		const { localize, isActive } = this.place;
		const states = [this.progressTerm, this.accessTerm].filter((term) => term !== undefined);
		if (states.length === 0 && !isActive) return localize.adsTerm("stepUpcoming");
		return states.map((state) => localize.adsTerm(state)).join(", ");
	}

	private get progressTerm(): "stepLoading" | "stepFailed" | "stepDone" | undefined {
		if (this.loading) return "stepLoading";
		if (this.isFailed) return "stepFailed";
		return this.completed ? "stepDone" : undefined;
	}

	private get accessTerm(): "stepDisabled" | "stepLocked" | undefined {
		if (this.disabled) return "stepDisabled";
		return this.place?.isLocked ? "stepLocked" : undefined;
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.role = "listitem";
		this.shadowRoot?.addEventListener("wa-load", stopPropagation);
		this.shadowRoot?.addEventListener("wa-error", stopPropagation);
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		const isStatusChanged =
			changedProperties.get("completed") !== undefined ||
			changedProperties.get("loading") !== undefined ||
			changedProperties.get("variant") !== undefined;
		const stepper = this.closest("ads-stepper");
		if (changedProperties.size > 0 && stepper?.matches(":defined")) stepper.updateStep(this, isStatusChanged);
	}

	/** @internal */
	setPlace(place: StepPlace): void {
		const { place: known } = this;
		const keys = Object.keys(place) as (keyof StepPlace)[];
		if (known && keys.every((key) => known[key] === place[key])) return;
		this.place = place;
		this.ariaCurrent = place.isActive && !place.isClickable ? "step" : null;
		this.requestUpdate();
	}

	override render() {
		const { place } = this;
		if (!place) return html`<slot></slot>`;
		const classes = classMap({
			step: true,
			active: place.isActive,
			completed: this.completed,
			failed: this.isFailed,
			locked: place.isLocked,
			disabled: this.disabled,
			vertical: place.isVertical,
			last: place.position === place.count,
		});
		if (!place.isClickable) return html`<div class=${classes}>${this.renderContent(place)}</div>`;
		return html`<button
			class=${classes}
			type="button"
			aria-current=${place.isActive ? "step" : nothing}
			aria-disabled=${place.isLocked || this.disabled ? "true" : nothing}
			@click=${this.handleClick}
		>
			${this.renderContent(place)}
		</button>`;
	}

	private renderContent({ position, count, isActive, localize, lang }: StepPlace): TemplateResult {
		const current = isActive ? localize.adsTerm("stepCurrent") : "";
		const status = [localize.term("stepXOfY", position, count), current, this.status].filter(Boolean);
		return html`<span class="marker" aria-hidden="true">${this.renderMarker(localize.number(position))}</span>
			<span class="line"></span>
			<span class="content">
				<span class="label"><slot></slot></span>
				<span class="status" lang=${lang}>, ${status.join(", ")}</span>
				<span class="description"><slot name="description"></slot></span>
			</span>`;
	}

	private renderMarker(position: string): TemplateResult {
		if (this.loading) {
			return html`<wa-spinner></wa-spinner><wa-icon class="still" name="hourglass-half"></wa-icon>`;
		}
		if (this.isFailed) return html`<wa-icon name="exclamation"></wa-icon>`;
		if (this.completed) return html`<wa-icon library="system" name="check"></wa-icon>`;
		if (this.disabled) return html`<wa-icon name="ban"></wa-icon>`;
		if (this.place?.isLocked) return html`<wa-icon name="lock"></wa-icon>`;
		return html`<slot name="icon">${position}</slot>`;
	}

	private readonly handleClick = (): void => {
		if (!this.disabled && !this.place?.isLocked) this.closest("ads-stepper")?.requestStep(this);
	};
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-step", AdsStep);

declare global {
	interface HTMLElementTagNameMap {
		"ads-step": AdsStep;
	}
}
