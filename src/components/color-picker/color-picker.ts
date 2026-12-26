import type WaButton from "@awesome.me/webawesome/dist/components/button/button.js";
import WaColorPicker from "@awesome.me/webawesome/dist/components/color-picker/color-picker.js";
import { css, html, type PropertyValues } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { formFieldStyles } from "../../form-field-styles.js";

const formats = ["hex", "rgb", "hsl"] as const;

/** Écriture d'une couleur : `#0f6466`, `rgb(15, 100, 102)` ou `hsl(181, 74%, 23%)`. */
export type AdsColorFormat = (typeof formats)[number];

/** Couleur proposée, avec le nom que lit un lecteur d'écran. */
export type AdsColorSwatch = string | { color: string; label: string };

/** Ce que le composant utilise de `wa-color-picker`, en partie privé dans ses types. */
interface ColorPickerBehaviour extends FormFieldElement {
	value: string | null;
	defaultValue: string | null;
	open: boolean;
	readonly trigger: HTMLElement;
	readonly internals: ElementInternals;
	readonly isEmpty: boolean;
	readonly hue: number;
	readonly saturation: number;
	readonly brightness: number;
	readonly alpha: number;
	parseColor(color: string): { hexa: string } | null;
	handleFormatChange(): void;
	updateFormValue(value: string | null): void;
	handleFormatToggle(): void;
	handleOpenChange(): Promise<void>;
	show(): Promise<void>;
}

/** Web Awesome ouvrirait le panneau pour montrer une erreur : le message est déjà sous le champ. */
class QuietColorPicker extends (WaColorPicker as unknown as new () => ColorPickerBehaviour) {
	override reportValidity(): boolean {
		this.updateValidity();
		return this.internals.reportValidity();
	}
}

const ColorPickerBase = formField(QuietColorPicker) as new () => ColorPickerBehaviour;

/**
 * Champ pour choisir une couleur : à vue dans son panneau, par son code, ou parmi celles de `swatches`. Tout se règle aussi
 * au clavier ; Échap ferme le panneau. La couleur choisie se lit à côté du bouton.
 *
 * Il s'envoie, se vérifie et se remet à zéro avec son formulaire : voir `ads-input`. La valeur suit `format` : changer de
 * format dans le panneau change aussi le texte envoyé. Avec `without-format-toggle`, l'application reçoit toujours le même.
 *
 * Un code refusé ne remplace pas la couleur en cours. La couleur est une donnée de l'utilisateur : elle ne change pas celles du
 * design system.
 *
 * @element ads-color-picker
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - La couleur change, pendant le geste.
 * @fires change - La couleur a changé, à la fin du geste.
 * @fires focus - Le champ prend le focus.
 * @fires blur - Le champ perd le focus.
 * @fires invalid - La vérification du champ a échoué.
 * @fires {undefined} ads-show - Le panneau s'ouvre.
 * @fires {undefined} ads-hide - Le panneau se ferme.
 */
export class AdsColorPicker extends ColorPickerBase {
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
		format: { reflect: true },
		opacity: { type: Boolean, reflect: true },
		open: { type: Boolean, reflect: true },
		withoutFormatToggle: { type: Boolean, attribute: "without-format-toggle", reflect: true },
		swatches: { attribute: false },
	};

	/** @internal */
	static css = [
		...WaColorPicker.css,
		formFieldStyles,
		css`
			:host {
				--grid-width: min(17em, 100vw - 2 * var(--wa-space-m));
				--grid-handle-size: max(var(--wa-space-l), 1.25em);
				--slider-handle-size: max(var(--wa-space-l), 1.25em);

				display: grid;
				grid-template-columns: auto minmax(0, 1fr);
				justify-items: start;
			}

			[part~="form-control-label"],
			[part~="hint"],
			ads-field-error {
				grid-column: 1 / -1;
			}

			.trigger,
			#shown-value {
				grid-row: 2;
			}

			.trigger {
				grid-column: 1;
			}

			#shown-value {
				grid-column: 2;
				align-self: center;
				margin-inline-start: var(--wa-space-xs);
				color: var(--wa-form-control-value-color);
				overflow-wrap: anywhere;
			}

			.swatches {
				grid-template-columns: repeat(auto-fill, minmax(var(--wa-space-l), 1fr));
			}

			.swatch {
				border-radius: var(--ads-border-radius-inner);
			}

			.swatch[aria-pressed="true"] {
				outline: var(--wa-border-style) var(--wa-border-width-m) var(--wa-color-text-normal);
				outline-offset: var(--wa-border-width-s);
			}

			.swatch:focus-visible {
				outline: var(--wa-focus-ring);
				outline-offset: var(--wa-focus-ring-offset);
			}

			:host([readonly]) .trigger {
				--wa-form-control-border-color: var(--wa-color-text-quiet);

				cursor: default;
			}

			:host(:is(:state(user-invalid), [error]:not([error=""]))) .trigger {
				--wa-form-control-border-color: var(--wa-color-danger-fill-loud);
				--wa-form-control-border-width: var(--wa-border-width-m);
			}

			:host(:disabled),
			:host(:disabled) :is([part~="form-control-label"], .trigger) {
				opacity: 1;
			}

			:host(:disabled) .trigger {
				--wa-form-control-border-color: var(--ads-disabled-border);
			}

			:host(:disabled) #shown-value {
				color: var(--ads-disabled-content);
			}

			/* Les couleurs y sont gardées : le cadre doit suivre celles du système */
			@media (forced-colors: active) {
				.trigger {
					--wa-form-control-border-color: CanvasText;
				}

				:host(:disabled) .trigger {
					--wa-form-control-border-color: GrayText;
				}
			}
		`,
	];

	/**
	 * Couleur en cours, écrite dans `format`. L'attribut donne la couleur de départ, reprise à la remise à zéro. Une valeur
	 * qui n'est pas une couleur compte comme une absence de couleur.
	 *
	 * @attr
	 */
	declare value: string | null;

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom de la valeur dans le formulaire envoyé. */
	declare name: string | null;

	/** Couleur obligatoire. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Couleur non modifiable, mais envoyée : le panneau ne s'ouvre pas. */
	declare readonly: boolean;

	/** Taille du champ. */
	declare size: AdsFieldSize;

	/** Langue des libellés internes et des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	/** Écriture de la couleur, affichée et envoyée. */
	declare format: AdsColorFormat;

	/** Permet une couleur en partie transparente. */
	declare opacity: boolean;

	/** Panneau ouvert. */
	declare open: boolean;

	/** Retire le bouton qui change le format. */
	declare withoutFormatToggle: boolean;

	/** Couleurs proposées sous le panneau. Donner un nom à chacune : sans lui, un lecteur d'écran lit son code. */
	declare swatches: AdsColorSwatch[];

	constructor() {
		super();
		this.readonly = false;
		this.swatches = [];
		this.addEventListener("wa-show", this.relayPanelEvent);
		this.addEventListener("wa-hide", this.relayPanelEvent);
		this.withoutLabel = false;
		rememberDefaults(this);
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		if (!Array.isArray(this.swatches)) this.swatches = [];
		if (this.readonly) this.open = false;
		this.dropInvalidColors();
		super.willUpdate(changedProperties);
	}

	private dropInvalidColors(): void {
		if (!this.isColorOrEmpty(this.defaultValue)) this.defaultValue = null;
		if (!this.isColorOrEmpty(this.value)) this.value = null;
	}

	// Un framework peut donner autre chose qu'un texte
	private isColorOrEmpty(value: unknown): boolean {
		return !value || (typeof value === "string" && this.parseColor(value) !== null);
	}

	override render() {
		const { localize } = this;
		return html`${super.render()}<span id="shown-value" lang=${localize.lang()}
				>${this.isEmpty ? localize.adsTerm("noColor") : this.value}</span
			><span id="required" lang=${localize.lang()} hidden>${this.required ? localize.adsTerm("required") : ""}</span>`;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		// Un bouton n'a ni valeur ni état « obligatoire » : ils se lisent dans sa description
		this.trigger.setAttribute("aria-describedby", "required shown-value hint error");
		this.trigger.setAttribute("aria-disabled", String(this.readonly));
		this.namePanel();
		this.markCurrentSwatch();
	}

	/** Web Awesome nomme ces réglages en anglais, et ne lit pas ce que les flèches changent dans la grille. */
	private namePanel(): void {
		const { localize } = this;
		const percent = (value: number) => localize.number(value / 100, { style: "percent" });
		this.describePart(".color-picker", { lang: localize.lang() });
		this.describePart(".grid-handle", {
			role: "slider",
			"aria-label": localize.adsTerm("colorShade"),
			"aria-valuenow": String(Math.round(this.saturation)),
			"aria-valuetext": localize.adsTerm("colorShadeValue", Math.round(this.saturation), Math.round(this.brightness)),
		});
		this.describePart(".hue .slider-handle", {
			"aria-label": localize.adsTerm("colorHue"),
			"aria-valuetext": `${String(Math.round(this.hue))}°`,
		});
		this.describePart(".alpha .slider-handle", {
			"aria-label": localize.adsTerm("colorOpacity"),
			"aria-valuetext": percent(this.alpha),
		});
		void this.nameFormatButton();
	}

	// Le nom donné au bouton de Web Awesome n'atteint pas le bouton natif qu'il contient
	private async nameFormatButton(): Promise<void> {
		const button = this.shadowRoot?.querySelector<WaButton>('[part~="format-button"]');
		await button?.updateComplete;
		const label = `${this.format}, ${this.localize.term("toggleColorFormat")}`;
		button?.shadowRoot?.querySelector("button")?.setAttribute("aria-label", label);
	}

	private describePart(selector: string, attributes: Record<string, string>): void {
		const part = this.shadowRoot?.querySelector(selector);
		for (const [name, value] of Object.entries(attributes)) part?.setAttribute(name, value);
	}

	private markCurrentSwatch(): void {
		const current = this.parseColor(this.value ?? "")?.hexa;
		const colors = this.swatches
			.map((swatch) => this.parseColor(typeof swatch === "string" ? swatch : swatch.color)?.hexa)
			.filter(Boolean);
		for (const [index, swatch] of (this.shadowRoot?.querySelectorAll(".swatch") ?? []).entries()) {
			swatch.setAttribute("aria-pressed", String(colors[index] === current));
		}
	}

	/** @internal */
	override get describedControl(): HTMLElement | null {
		return this.trigger;
	}

	/**
	 * Une valeur en lecture seule n'est pas à corriger par l'utilisateur.
	 *
	 * @internal
	 */
	override updateValidity(): void {
		if (this.readonly && !this.customError) this.setValidity({});
		else super.updateValidity();
	}

	/** @internal */
	override async handleOpenChange(): Promise<void> {
		if (this.open && this.readonly) this.open = false;
		else await super.handleOpenChange();
	}

	/** Ouvre le panneau. */
	override async show(): Promise<void> {
		if (!this.readonly) await super.show();
	}

	/**
	 * Sans couleur, Web Awesome écrirait du blanc dans le nouveau format.
	 *
	 * @internal
	 */
	override handleFormatChange(): void {
		if (this.isEmpty) return;
		super.handleFormatChange();
		this.updateFormValue(this.value);
	}

	/** @internal */
	override handleFormatToggle(): void {
		this.format = formats[(formats.indexOf(this.format) + 1) % formats.length] ?? "hex";
		void this.emitFormatChange();
	}

	private async emitFormatChange(): Promise<void> {
		await this.updateComplete;
		if (this.isEmpty) return;
		for (const name of ["input", "change"]) this.dispatchEvent(new Event(name, { bubbles: true, composed: true }));
	}

	private readonly relayPanelEvent = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		this.dispatchEvent(new CustomEvent(event.type.replace("wa-", "ads-")));
	};
}

customElements.define("ads-color-picker", AdsColorPicker);

declare global {
	interface HTMLElementTagNameMap {
		"ads-color-picker": AdsColorPicker;
	}
}
