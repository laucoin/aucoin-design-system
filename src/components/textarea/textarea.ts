import WaTextarea from "@awesome.me/webawesome/dist/components/textarea/textarea.js";
import { css, type PropertyValues } from "lit";

import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { fieldBoxStyles, formFieldStyles } from "../../form-field-styles.js";
import { rememberDefaults } from "../../default-options.js";

/** Façon dont la hauteur change : avec le texte, à la main, ou jamais. */
export type AdsTextareaResize = "auto" | "vertical" | "none";

/** Ce que le composant utilise de `wa-textarea`, en partie privé dans ses types. */
interface TextareaBehaviour extends FormFieldElement {
	value: string | null;
	announcedCountText: string;
	formResetCallback(): void;
	handleBlur(): void;
	handleChange(event: Event): void;
	handleValueChange(): Promise<void>;
	relayNativeEvent(event: Event, options: EventInit): void;
	setTextareaDimensions(): void;
}

const TextareaBase = formField(WaTextarea) as unknown as new () => TextareaBehaviour;

/**
 * Champ pour un texte de plusieurs lignes, avec son libellé, son aide et son erreur. Il s'envoie, se vérifie et se remet à
 * zéro avec son formulaire, comme un `<textarea>` : voir `ads-input` pour les erreurs.
 *
 * Il grandit avec le texte, pour se relire sans défiler. Avec `maxlength`, ajouter `with-count` : la saisie s'arrête à la
 * limite, l'utilisateur doit la voir venir.
 *
 * @element ads-textarea
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 *
 * @fires input - La valeur change, à chaque frappe.
 * @fires change - La valeur a changé, une fois le champ quitté.
 * @fires focus - Le champ prend le focus.
 * @fires blur - Le champ perd le focus.
 * @fires invalid - La vérification du champ a échoué.
 *
 * @csspart textarea - Le champ natif.
 */
export class AdsTextarea extends TextareaBase {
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
		placeholder: { reflect: true },
		rows: { type: Number, reflect: true },
		resize: { reflect: true },
		minlength: { type: Number, reflect: true },
		maxlength: { type: Number, reflect: true },
		withCount: { type: Boolean, attribute: "with-count", reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
	};

	/** @internal */
	static css = [
		WaTextarea.css,
		formFieldStyles,
		fieldBoxStyles,
		css`
			textarea {
				box-sizing: border-box;
				min-block-size: calc(var(--wa-form-control-height) - 2 * var(--wa-form-control-border-width));
				color: var(--wa-form-control-value-color);
			}

			.count {
				font-size: var(--wa-font-size-xs);
			}
		`,
	];

	/**
	 * Valeur en cours. L'attribut donne la valeur de départ, reprise à la remise à zéro.
	 *
	 * @attr
	 */
	declare value: string | null;

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ : ce qui est attendu. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom de la valeur dans le formulaire envoyé. */
	declare name: string | null;

	/** Valeur obligatoire. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Valeur non modifiable, mais copiable et envoyée. */
	declare readonly: boolean;

	/** Taille du champ. */
	declare size: AdsFieldSize;

	/** Langue des libellés internes et des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Exemple affiché dans le champ vide. Il ne remplace ni le libellé ni l'aide. */
	declare placeholder: string;

	/** Nombre de lignes visibles quand le champ est vide. */
	declare rows: number;

	/** Façon dont la hauteur change : `auto` avec le texte, `vertical` à la main, `none` jamais. */
	declare resize: AdsTextareaResize;

	/** Nombre minimal de caractères. */
	declare minlength: number | undefined;

	/** Nombre maximal de caractères : la saisie s'y arrête. */
	declare maxlength: number | undefined;

	/** Affiche le nombre de caractères, ou ceux qui restent avec `maxlength`. */
	declare withCount: boolean;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	constructor() {
		super();
		this.rows = 3;
		this.resize = "auto";
		this.withoutLabel = false;
		rememberDefaults(this);
	}

	/**
	 * Web Awesome remet le texte à l'écran, mais enverrait encore l'ancien.
	 *
	 * @internal
	 */
	override formResetCallback(): void {
		super.formResetCallback();
		this.announcedCountText = "";
		this.requestUpdate("value");
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		for (const count of this.shadowRoot?.querySelectorAll<HTMLElement>(".count, .count + *") ?? []) {
			count.lang = this.localize.lang();
		}
	}

	/**
	 * Web Awesome vérifie ici le champ à voix haute : l'application recevrait `invalid` avant tout envoi.
	 *
	 * @internal
	 */
	override handleBlur(): void {
		return undefined;
	}

	/** @internal */
	override handleChange(event: Event): void {
		this.relayNativeEvent(event, { bubbles: true, composed: true });
	}

	/** @internal */
	override async handleValueChange(): Promise<void> {
		await this.updateComplete;
		this.setTextareaDimensions();
	}

	/** @internal */
	override validationTerm(flags: ValidityStateFlags): string | undefined {
		if (flags.tooShort) return this.localize.adsTerm("tooShort", this.minlength ?? 0);
		if (flags.tooLong) return this.localize.adsTerm("tooLong", this.maxlength ?? 0);
		return super.validationTerm(flags);
	}
}

customElements.define("ads-textarea", AdsTextarea);

declare global {
	interface HTMLElementTagNameMap {
		"ads-textarea": AdsTextarea;
	}
}
