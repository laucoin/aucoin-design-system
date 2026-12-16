import "@awesome.me/webawesome/dist/components/icon/icon.js";
import { css, html, type PropertyValues, type TemplateResult } from "lit";
import { live } from "lit/directives/live.js";

import { rememberDefaults } from "../../default-options.js";
import { type Duration, type DurationUnit, durationUnits, formatDuration, parseDuration } from "../../duration.js";
import { fieldBoxStyles } from "../../form-field-styles.js";
import "../../icons.js";
import { ownFieldStyles } from "../../own-field.js";
import { textBoxStyles } from "../../text-box-styles.js";
import type { TypedText } from "../../typed-text.js";
import { type FieldProblem, ValueField } from "../../value-field.js";

const defaultUnits = "days hours minutes";
const unitNames = new Map<string, DurationUnit>(durationUnits.map((unit) => [`${unit}s`, unit]));
/** Ce que `parseDuration` sait relire. */
const longestAmount = 9;
const highestAmount = 10 ** longestAmount - 1;

/**
 * Champ pour une durée, une case par unité. `value` est au format ISO 8601 : `P2DT3H30M`.
 *
 * Une unité n'est jamais convertie dans une autre : 90 minutes valent `PT90M`. Seules les semaines, `P2W`, se lisent en
 * jours. Un champ vide n'a pas de valeur ; une durée nulle se tape avec un 0. Une unité présente dans la valeur mais
 * absente de `units` y reste.
 *
 * Au clavier, les flèches haut et bas ajoutent et retirent 1. Il s'envoie, se vérifie et se remet à zéro avec son
 * formulaire : voir `ads-input` pour les erreurs.
 *
 * @element ads-duration-picker
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - La saisie change, à chaque frappe, flèche ou bouton.
 * @fires change - La durée a changé : par une flèche ou un bouton, ou tapée une fois le champ quitté.
 * @fires focus - Le champ prend le focus.
 * @fires blur - Le champ perd le focus.
 * @fires invalid - La vérification du champ a échoué.
 */
export class AdsDurationPicker extends ValueField {
	static override properties = {
		...ValueField.properties,
		units: { reflect: true },
		withoutSteppers: { type: Boolean, attribute: "without-steppers", reflect: true },
	};

	static styles = [
		ownFieldStyles,
		fieldBoxStyles,
		textBoxStyles,
		css`
			.units {
				display: flex;
				flex-wrap: wrap;
				gap: var(--wa-space-xs);
				inline-size: 100%;
			}

			.units .box {
				flex: 1 1 11em;
				inline-size: auto;
			}

			.units label {
				margin-inline-end: var(--wa-space-xs);
				color: var(--wa-color-text-quiet);
			}

			.units .clear {
				flex: none;
			}

			:host(:disabled) .units label {
				color: inherit;
			}
		`,
	];

	/**
	 * Unités affichées, séparées par des espaces : `years`, `months`, `days`, `hours`, `minutes`, `seconds`. Elles vont
	 * toujours de la plus grande à la plus petite.
	 */
	declare units: string;

	/** Retire les boutons − et + ; les flèches du clavier restent. */
	declare withoutSteppers: boolean;

	private amounts: Duration = {};

	/** Chiffres tels que tapés, « 05 » : réécrits à chaque frappe, ils déplaceraient le curseur. */
	private typedDigits: Partial<Record<DurationUnit, string>> = {};

	constructor() {
		super();
		this.units = defaultUnits;
		this.withoutSteppers = false;
		rememberDefaults(this);
	}

	protected override willUpdate(changedProperties: PropertyValues): void {
		if (changedProperties.has("units")) this.warnUnknownUnits();
		super.willUpdate(changedProperties);
	}

	private get givenUnits(): string[] {
		return (this.units || "").split(/\s+/).filter(Boolean);
	}

	private warnUnknownUnits(): void {
		const unknown = this.givenUnits.filter((name) => !unitNames.has(name));
		if (unknown.length > 0) console.warn(`ads-duration-picker : unités inconnues, « ${unknown.join(" ")} ».`, this);
	}

	private get shownUnits(): DurationUnit[] {
		const given = this.givenUnits.filter((name) => unitNames.has(name));
		const names = given.length > 0 ? given : defaultUnits.split(" ");
		return durationUnits.filter((unit) => names.includes(`${unit}s`));
	}

	protected override readValue(): string {
		return formatDuration(this.amounts);
	}

	protected override showValue(value: string): void {
		this.amounts = parseDuration(value) ?? {};
		this.typedDigits = {};
	}

	protected override get texts(): TypedText[] {
		return [];
	}

	protected override commit(): void {
		this.typedDigits = {};
		super.commit();
	}

	override render() {
		const { shownUnits, localize } = this;
		const clear = this.renderClear(this.value !== "");
		// Un lecteur d'écran n'a pas d'état « obligatoire » pour un groupe : il le lit dans sa description
		const requiredText = this.required ? localize.adsTerm("required") : "";
		return html`${this.renderField(
				html`<div class="units" role="group" aria-labelledby="label">
					${shownUnits.map((unit) => this.renderUnit(unit))} ${clear ? html`<div class="box clear">${clear}</div>` : ""}
				</div>`,
				shownUnits[0],
			)}<span id="required" lang=${localize.lang()} hidden>${requiredText}</span>`;
	}

	private renderUnit(unit: DurationUnit): TemplateResult {
		const amount = this.amounts[unit];
		const name = this.nameOf(unit);
		return html`<div class="box" part="base">
			<input
				id=${unit}
				type="text"
				role="spinbutton"
				inputmode="numeric"
				autocomplete="off"
				maxlength=${longestAmount}
				aria-labelledby="label ${unit}-label"
				aria-describedby="hint error"
				aria-valuemin="0"
				aria-valuenow=${amount ?? ""}
				.value=${live(this.typedDigits[unit] ?? String(amount ?? ""))}
				?disabled=${this.disabled}
				?readonly=${this.readonly}
				@beforeinput=${refuseNonDigits}
				@input=${this.handleInput}
				@keydown=${this.handleKeydown}
			/>
			<label id="${unit}-label" for=${unit} lang=${this.localize.lang()}>${name}</label>
			${this.withoutSteppers ? "" : html`${this.renderStepper(unit, -1)}${this.renderStepper(unit, 1)}`}
		</div>`;
	}

	private renderStepper(unit: DurationUnit, step: 1 | -1): TemplateResult {
		const action = this.localize.term(step === 1 ? "increment" : "decrement");
		return html`<button
			type="button"
			tabindex="-1"
			aria-label="${action}, ${this.nameOf(unit)}"
			?disabled=${this.disabled || this.readonly || (step === -1 && this.amounts[unit] === 0)}
			@click=${(event: PointerEvent) => {
				this.handleStepperClick(event, unit, step);
			}}
		>
			<wa-icon library="system" name=${step === 1 ? "plus" : "minus"} variant="solid"></wa-icon>
		</button>`;
	}

	/** Nom d'une unité au pluriel, dans la langue du champ. */
	private nameOf(unit: DurationUnit): string {
		const format = new Intl.NumberFormat(this.localize.lang(), { style: "unit", unit, unitDisplay: "long" });
		return format.formatToParts(2).find(({ type }) => type === "unit")?.value ?? unit;
	}

	protected override findProblem(): FieldProblem | undefined {
		if (!this.required || this.value) return undefined;
		return { flags: { valueMissing: true }, message: this.localize.adsTerm("valueMissing"), inputIds: this.shownUnits };
	}

	private setAmount(unit: DurationUnit, amount: number | undefined): void {
		this.amounts = { ...this.amounts, [unit]: amount };
	}

	private move(unit: DurationUnit, step: 1 | -1): void {
		const amount = Math.min(Math.max((this.amounts[unit] ?? 0) + step, 0), highestAmount);
		if (this.readonly || amount === this.amounts[unit]) return;
		this.setAmount(unit, amount);
		this.handleChoice();
	}

	private handleStepperClick(event: PointerEvent, unit: DurationUnit, step: 1 | -1): void {
		// Au doigt, le focus ouvrirait le clavier à chaque pas
		if (event.pointerType !== "touch") this.shadowRoot?.getElementById(unit)?.focus();
		this.move(unit, step);
	}

	private readonly handleInput = (event: Event): void => {
		const { id, value } = event.target as HTMLInputElement;
		// Une saisie composée, sur mobile, ne peut pas être refusée avant
		const digits = value.replace(/\D/g, "").slice(0, longestAmount);
		this.typedDigits = { ...this.typedDigits, [id]: digits };
		this.setAmount(id as DurationUnit, digits ? Number(digits) : undefined);
		this.handleTyping();
	};

	private readonly handleKeydown = (event: KeyboardEvent): void => {
		const unit = (event.target as HTMLInputElement).id as DurationUnit;
		if (event.key === "ArrowUp" || event.key === "ArrowDown") {
			event.preventDefault();
			this.move(unit, event.key === "ArrowUp" ? 1 : -1);
		} else if (event.key === "Enter" && !event.isComposing) {
			event.preventDefault();
			void this.submitForm();
		}
	};
}

/** Garder les seuls chiffres d'un collage changerait le nombre : « 1,5 » deviendrait 15. */
function refuseNonDigits(event: InputEvent): void {
	if (/\D/.test(event.data?.trim() ?? "")) event.preventDefault();
}

customElements.define("ads-duration-picker", AdsDurationPicker);

declare global {
	interface HTMLElementTagNameMap {
		"ads-duration-picker": AdsDurationPicker;
	}
}
