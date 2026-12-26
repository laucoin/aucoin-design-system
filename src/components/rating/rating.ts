import "@awesome.me/webawesome/dist/components/rating/rating.js";
import type WaRating from "@awesome.me/webawesome/dist/components/rating/rating.js";
import { css, html, nothing, type PropertyValues } from "lit";
import { styleMap } from "lit/directives/style-map.js";

import { rememberDefaults } from "../../default-options.js";
import type { AdsFieldSize } from "../../form-field.js";
import { numberOr } from "../../number-or.js";
import { OwnField, ownFieldStyles } from "../../own-field.js";

const maximumDecimals = 3;

/**
 * Note en étoiles, à donner ou, avec `readonly`, à lire. Elle se donne au clic et au clavier : flèches, Début et Fin.
 * Cliquer de nouveau sur la note donnée l'annule.
 *
 * Elle s'envoie, se vérifie et se remet à zéro avec son formulaire : voir `ads-input`. Une note annulée ou jamais donnée vaut
 * 0 et part ainsi ; avec `required`, elle bloque l'envoi.
 *
 * `precision="0.5"` permet les demi-étoiles. Une moyenne se lit avec `readonly` : 3,7 s'affiche et se lit tel quel.
 *
 * @element ads-rating
 *
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - La note change ; `value` est à jour.
 * @fires change - La note change ; `value` est à jour.
 * @fires invalid - La vérification du champ a échoué.
 */
export class AdsRating extends OwnField {
	static properties = {
		label: { reflect: true },
		hint: { reflect: true },
		error: { reflect: true },
		name: { reflect: true },
		value: { type: Number },
		max: { type: Number, reflect: true },
		precision: { type: Number, reflect: true },
		required: { type: Boolean, reflect: true },
		disabled: { type: Boolean },
		readonly: { type: Boolean, reflect: true },
		size: { reflect: true },
		lang: { reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
	};

	static styles = [
		ownFieldStyles,
		css`
			:host {
				--star-size: var(--wa-font-size-2xl);
			}

			:host([size="small"]) {
				--star-size: var(--wa-font-size-xl);
			}

			:host([size="large"]) {
				--star-size: var(--wa-font-size-3xl);
			}

			wa-rating {
				--symbol-color: var(--wa-form-control-border-color);
				--symbol-color-active: var(--wa-color-warning-fill-loud);
				--star-width: 1.625;

				align-items: center;
				min-block-size: var(--ads-touch-minimum);

				/* Les étoiles rétrécissent plutôt que de sortir d'un petit écran */
				font-size: min(var(--star-size), (100vw - 2 * var(--wa-space-m)) / (var(--star-count) * var(--star-width)));
			}

			:host(:disabled) wa-rating {
				--symbol-color: var(--ads-disabled-border);
				--symbol-color-active: var(--ads-disabled-content);

				opacity: 1;
			}

			@media (forced-colors: active) {
				wa-rating {
					--symbol-color: CanvasText;
					--symbol-color-active: Highlight;
				}

				:host(:disabled) wa-rating {
					--symbol-color: GrayText;
					--symbol-color-active: GrayText;
				}
			}
		`,
	];

	/** Ce qui est noté. */
	declare label: string;

	/** Aide sous les étoiles. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom de la note dans le formulaire envoyé. */
	declare name: string | null;

	/** Note, 0 quand elle n'est pas donnée. L'attribut donne la note de départ, reprise à la remise à zéro. */
	declare value: number;

	/** Nombre d'étoiles. */
	declare max: number;

	/** Écart entre deux notes : `0.5` pour les demi-étoiles. */
	declare precision: number;

	/** Note obligatoire. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Note à lire : elle ne se modifie pas et se lit comme une image, mais s'envoie. */
	declare readonly: boolean;

	/** Taille des étoiles et du libellé. */
	declare size: AdsFieldSize;

	/** Langue de la note lue et des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	constructor() {
		super();
		this.label = "";
		this.hint = "";
		this.name = null;
		this.value = 0;
		this.max = 5;
		this.precision = 1;
		this.required = false;
		this.readonly = false;
		this.withoutLabel = false;
		rememberDefaults(this);
	}

	private get rating(): WaRating | null {
		return this.shadowRoot?.querySelector("wa-rating") ?? null;
	}

	/** Place le focus sur les étoiles. */
	override focus(options?: FocusOptions): void {
		this.rating?.focus(options);
	}

	// Un framework peut donner des textes ou rien
	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		this.max = Math.max(1, Math.round(numberOr(this.max, 5)));
		this.value = Math.min(this.max, Math.max(0, numberOr(this.value, 0)));
		const precision = numberOr(this.precision, 1);
		this.precision = precision > 0 ? precision : 1;
		super.willUpdate(changedProperties);
	}

	override render() {
		return html`<span id="label" @click=${this.handleLabelClick}>${this.label}</span>
			${this.readonly ? this.renderReading() : this.renderStars()}
			<div id="hint" ?hidden=${!this.hint && !this.hasSlotController.test("hint")}>
				<slot name="hint">${this.hint}</slot>
			</div>
			${super.render()}`;
	}

	private get readValue(): string {
		return this.localize.adsTerm("ratingValue", this.localize.number(this.value), this.localize.number(this.max));
	}

	private renderStars(isReading = false) {
		return html`<wa-rating
				style=${styleMap({ "--star-count": String(this.max) })}
				lang=${this.localize.lang()}
				aria-labelledby=${isReading ? nothing : "label"}
				aria-valuetext=${this.readValue}
				.value=${this.value}
				.max=${this.max}
				.precision=${this.precision}
				.disabled=${this.disabled}
				.readonly=${isReading}
				.inert=${isReading}
				@change=${this.handleChange}
				@wa-hover=${stopEvent}
			></wa-rating>
			<span id="required" lang=${this.localize.lang()} hidden
				>${this.required ? this.localize.adsTerm("required") : ""}</span
			>`;
	}

	// Un curseur en lecture seule se lirait encore comme un réglage
	private renderReading() {
		return html`<div role="img" aria-labelledby="label reading" aria-disabled=${this.disabled ? "true" : nothing}>
			${this.renderStars(true)}<span id="reading" lang=${this.localize.lang()} hidden>${this.readValue}</span>
		</div>`;
	}

	/** @internal */
	override get describedControl(): HTMLElement | null {
		return this.shadowRoot?.querySelector('[role="img"]') ?? this.rating;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		// Un curseur n'a pas d'état « obligatoire » : il se lit dans sa description
		this.rating?.setAttribute("aria-describedby", "required hint error");
	}

	/** @internal */
	groupFormValue(): FormData {
		const formData = new FormData();
		if (this.name) formData.append(this.name, String(this.value));
		return formData;
	}

	/** @internal */
	groupState(): FormData {
		const state = new FormData();
		state.append("value", String(this.value));
		return state;
	}

	/** @internal */
	formStateRestoreCallback(state: FormData): void {
		this.value = numberOr(state.get("value"), 0);
	}

	/** @internal */
	groupValidity(): ValidityStateFlags {
		return this.required && !this.readonly && this.value === 0 ? { valueMissing: true } : {};
	}

	/** @internal */
	override formResetCallback(): void {
		this.value = numberOr(this.getAttribute("value"), 0);
		super.formResetCallback();
	}

	private readonly handleLabelClick = (): void => {
		this.focus();
	};

	private readonly handleChange = async (event: Event): Promise<void> => {
		event.stopPropagation();
		this.value = roundTo(this.precision, this.rating?.value ?? 0);
		// L'application peut envoyer le formulaire dès l'événement
		await this.updateComplete;
		for (const name of ["input", "change"]) this.dispatchEvent(new Event(name, { bubbles: true, composed: true }));
	};
}

/** Note la plus proche parmi les possibles : les additions de Web Awesome donneraient 0,30000000000000004. */
function roundTo(precision: number, value: number): number {
	return Number((Math.round(value / precision) * precision).toFixed(maximumDecimals));
}

function stopEvent(event: Event): void {
	event.stopPropagation();
}

customElements.define("ads-rating", AdsRating);

declare global {
	interface HTMLElementTagNameMap {
		"ads-rating": AdsRating;
	}
}
