import WaSlider from "@awesome.me/webawesome/dist/components/slider/slider.js";
import { css, type PropertyValues } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { formFieldStyles } from "../../form-field-styles.js";
import { numberOr } from "../../number-or.js";
import type { FieldValidator } from "../../required-choice.js";

/** Ce que le composant utilise de `wa-slider`, en partie privé dans ses types. */
interface SliderBehaviour extends FormFieldElement {
	value: number;
	_value: number | null;
	updateFormValue(value?: number): void;
	setValue(value: FormData | null, state: FormData | null): void;
	formStateRestoreCallback(state: string | FormData): void;
}

const SliderBase = formField(WaSlider) as unknown as (new () => SliderBehaviour) & {
	validators: FieldValidator[];
};

/** Au-delà, les repères se touchent, et les dessiner figerait la page. */
const maximumMarkedSteps = 1000;

/** Une échelle décimale de 1 000 pas en compte un peu plus, à l'arrondi près. */
const roundingTolerance = 1e-6;

const tooltipEvents = ["wa-show", "wa-after-show", "wa-hide", "wa-after-hide", "wa-reposition"];

/**
 * Curseur pour régler une valeur à vue, ou un intervalle avec `range`. Il se déplace au glisser, au clic sur l'échelle et au
 * clavier : flèches, Début, Fin, Page précédente et Page suivante.
 *
 * Il a toujours une valeur : `required` n'a pas d'effet sur l'envoi. Un intervalle s'envoie en deux valeurs sous le même nom,
 * le minimum puis le maximum. Pour une valeur précise, préférer `ads-number-input`.
 *
 * La valeur ne s'affiche que dans l'infobulle de `with-tooltip` ; l'application l'écrit aussi dans la page quand elle
 * compte. `with-markers` dessine un repère par pas : le garder pour les échelles de quelques pas. Au-delà de 1 000 pas,
 * aucun repère ne se dessine.
 *
 * @element ads-slider
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 * @slot reference - Repères écrits sous l'échelle, du minimum au maximum. Un lecteur d'écran ne les lit pas.
 *
 * @fires input - La valeur change, pendant le geste.
 * @fires change - La valeur a changé, à la fin du geste ou à chaque touche.
 * @fires focus - Le curseur prend le focus.
 * @fires blur - Le curseur perd le focus.
 * @fires invalid - La vérification du champ a échoué.
 */
export class AdsSlider extends SliderBase {
	static properties = {
		label: { reflect: true },
		hint: { reflect: true },
		error: { reflect: true },
		name: { reflect: true },
		required: { type: Boolean, reflect: true },
		disabled: { type: Boolean },
		readonly: { type: Boolean, reflect: true },
		size: { reflect: true },
		lang: { reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
		min: { type: Number, reflect: true },
		max: { type: Number, reflect: true },
		step: { type: Number, reflect: true },
		range: { type: Boolean, reflect: true },
		minValue: { type: Number, attribute: "min-value" },
		maxValue: { type: Number, attribute: "max-value" },
		minLabel: { attribute: "min-label", reflect: true },
		maxLabel: { attribute: "max-label", reflect: true },
		withMarkers: { type: Boolean, attribute: "with-markers", reflect: true },
		withTooltip: { type: Boolean, attribute: "with-tooltip", reflect: true },
		valueFormatter: { attribute: false },
	};

	/** @internal */
	static css = [
		WaSlider.css,
		formFieldStyles,
		css`
			/* Cible d'au moins 24 pixels, même pour un petit curseur (WCAG 2.5.8) */
			:host {
				--thumb-width: max(var(--wa-space-l), 1.4em);
				--thumb-height: max(var(--wa-space-l), 1.4em);
			}

			.has-label {
				display: block;
				overflow-wrap: anywhere;
			}

			#track {
				background: var(--wa-form-control-border-color);
			}

			#references ::slotted(*) {
				font-size: var(--wa-font-size-smaller);
			}

			:host([readonly]) {
				--wa-form-control-activated-color: var(--wa-color-text-quiet);
			}

			:host([readonly]) :is(#thumb, #thumb-min, #thumb-max) {
				cursor: default;
			}

			:host(:is(:state(user-invalid), [error]:not([error=""]))) {
				--wa-form-control-activated-color: var(--wa-color-danger-fill-loud);
			}

			:host(:disabled) {
				--wa-form-control-activated-color: var(--ads-disabled-border);
				--wa-form-control-border-color: var(--ads-disabled-fill);
			}

			.disabled #track {
				opacity: 1;
			}

			@media (forced-colors: active) {
				#track {
					border: var(--wa-border-width-s) solid CanvasText;
				}

				#indicator,
				#thumb,
				#thumb-min,
				#thumb-max {
					background-color: Highlight;
					forced-color-adjust: none;
				}

				.disabled :is(#indicator, #thumb, #thumb-min, #thumb-max) {
					background-color: GrayText;
				}
			}
		`,
	];

	/**
	 * Un curseur a toujours une valeur de l'échelle. Web Awesome bloquerait l'envoi d'une valeur de départ entre deux pas.
	 *
	 * @internal
	 */
	static override get validators(): FieldValidator[] {
		return super.validators.filter(({ observedAttributes }) => !observedAttributes?.includes("step"));
	}

	/**
	 * Valeur en cours. L'attribut donne la valeur de départ, reprise à la remise à zéro. Par défaut, `min`.
	 *
	 * @attr
	 */
	declare value: number;

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ. */
	declare hint: string;

	/** Erreur de l'application. */
	declare error: string;

	/** Nom de la valeur dans le formulaire envoyé. */
	declare name: string | null;

	/** Présent pour le contrat commun des champs : un curseur a toujours une valeur. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Valeur non modifiable, mais envoyée. */
	declare readonly: boolean;

	/** Taille du champ. */
	declare size: AdsFieldSize;

	/** Langue des libellés internes et des nombres. Par défaut, celle de la page. */
	declare lang: string;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	/** Plus petite valeur de l'échelle. */
	declare min: number;

	/** Plus grande valeur de l'échelle. */
	declare max: number;

	/** Écart entre deux valeurs possibles. */
	declare step: number;

	/** Règle un intervalle, avec deux curseurs : `min-value` et `max-value` remplacent `value`. */
	declare range: boolean;

	/** Début de l'intervalle. L'attribut donne la valeur de départ. Par défaut, `min`. */
	declare minValue: number;

	/** Fin de l'intervalle. L'attribut donne la valeur de départ. Par défaut, `max` au premier affichage. */
	declare maxValue: number;

	/** Ce que règle le premier curseur, lu après le libellé. Par défaut, « minimum ». */
	declare minLabel: string;

	/** Ce que règle le second curseur, lu après le libellé. Par défaut, « maximum ». */
	declare maxLabel: string;

	/** Dessine un repère à chaque pas, jusqu'à 1 000 pas. */
	declare withMarkers: boolean;

	/** Affiche la valeur au-dessus du curseur pendant le geste et au focus. */
	declare withTooltip: boolean;

	/** Écrit une valeur pour l'infobulle et le lecteur d'écran : « 12 km ». */
	declare valueFormatter: ((value: number) => string) | undefined;

	constructor() {
		super();
		Object.assign(this, { minValue: undefined, maxValue: undefined });
		this.minLabel = "";
		this.maxLabel = "";
		for (const name of ["focus", "blur"]) this.addEventListener(name, stopRepeatedEvent);
		this.withoutLabel = false;
		rememberDefaults(this);
	}

	override connectedCallback(): void {
		super.connectedCallback();
		for (const name of tooltipEvents) this.shadowRoot?.addEventListener(name, stopEvent);
		for (const name of ["pointerdown", "touchstart"]) {
			this.shadowRoot?.addEventListener(name, this.keepValueOnHint, { capture: true });
		}
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		this.normalizeScale();
		super.willUpdate(changedProperties);
	}

	// Un framework peut donner des textes ou rien : les repères se calculeraient sans fin
	private normalizeScale(): void {
		this.min = numberOr(this.min, 0);
		this.max = numberOr(this.max, 100);
		const step = numberOr(this.step, 1);
		this.step = step > 0 ? step : 1;
		this.minValue = numberOr(this.minValue, this.min);
		this.maxValue = numberOr(this.maxValue, this.max);
		if (Number.isNaN(this._value)) this._value = null;
	}

	private get canDrawMarkers(): boolean {
		// Sur des bornes immenses, ajouter le pas ne change plus le nombre : les repères se dessineraient sans fin
		if (this.min + this.step === this.min || this.max - this.step === this.max) return false;
		return Math.floor((this.max - this.min) / this.step + roundingTolerance) <= maximumMarkedSteps;
	}

	override render() {
		if (this.canDrawMarkers) return super.render();
		// Web Awesome lit l'option pendant le rendu : elle est masquée le temps du rendu, sans changer pour l'application
		Object.defineProperty(this, "withMarkers", { value: false, configurable: true });
		try {
			return super.render();
		} finally {
			Reflect.deleteProperty(this, "withMarkers");
		}
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		// Web Awesome ne branche le glisser qu'au premier rendu, pour un ou deux curseurs
		if (changedProperties.get("range") !== undefined) {
			super.firstUpdated(changedProperties);
			this.updateFormValue(this.value);
			// Le nouveau glisser se bloque lui aussi en lecture seule
			changedProperties.set("readonly", !this.readonly);
		}
		super.updated(changedProperties);
		this.describeThumbs();
		void this.nameThumbs();
	}

	private get thumbs(): HTMLElement[] {
		return Array.from(this.shadowRoot?.querySelectorAll<HTMLElement>('[role="slider"]') ?? []);
	}

	/** @internal */
	override get describedControl(): HTMLElement | null {
		return this.thumbs[0] ?? null;
	}

	private describeThumbs(): void {
		const isInvalid = this.describedControl?.getAttribute("aria-invalid") ?? null;
		for (const thumb of this.thumbs) {
			thumb.lang = this.localize.lang();
			thumb.setAttribute("aria-readonly", String(this.readonly));
			thumb.setAttribute("aria-describedby", "hint error");
			if (isInvalid) thumb.setAttribute("aria-invalid", isInvalid);
			else thumb.removeAttribute("aria-invalid");
		}
	}

	private async nameThumbs(): Promise<void> {
		if (!this.range) return;
		const label = this.label || (this.querySelector('[slot="label"]')?.textContent.trim() ?? "");
		const names = [
			this.minLabel || this.localize.adsTerm("minimum"),
			this.maxLabel || this.localize.adsTerm("maximum"),
		];
		const { thumbs } = this;
		for (const [index, thumb] of thumbs.entries()) {
			thumb.ariaLabel = [label, names[index]].filter(Boolean).join(", ");
		}
		// L'infobulle de Web Awesome se donne pour nom du curseur
		await Promise.all(
			Array.from(this.shadowRoot?.querySelectorAll("wa-tooltip") ?? [], (tooltip) => tooltip.updateComplete),
		);
		for (const thumb of thumbs) thumb.removeAttribute("aria-labelledby");
	}

	/** @internal */
	override updateFormValue(value?: number): void {
		if (this.range && !this.name) this.setValue(null, null);
		else super.updateFormValue(value);
	}

	/** @internal */
	override formStateRestoreCallback(state: string | FormData): void {
		if (!(state instanceof FormData)) {
			super.formStateRestoreCallback(state);
			return;
		}
		const [minValue, maxValue] = [...state.values()];
		this.minValue = numberOr(minValue, this.min);
		this.maxValue = numberOr(maxValue, this.max);
	}

	// L'aide est dans la zone qui déplace le curseur
	private readonly keepValueOnHint = (event: Event): void => {
		const hint = this.shadowRoot?.querySelector("#hint");
		if (hint && event.composedPath().includes(hint)) event.stopPropagation();
	};
}

function stopEvent(event: Event): void {
	event.stopPropagation();
}

// Web Awesome répète l'événement natif, que l'application reçoit déjà
function stopRepeatedEvent(event: Event): void {
	if (!event.isTrusted) event.stopImmediatePropagation();
}

customElements.define("ads-slider", AdsSlider);

declare global {
	interface HTMLElementTagNameMap {
		"ads-slider": AdsSlider;
	}
}
