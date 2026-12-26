import type WaTag from "@awesome.me/webawesome/dist/components/tag/tag.js";
import WaTagInput from "@awesome.me/webawesome/dist/components/tag-input/tag-input.js";
import { css, html, type PropertyValues } from "lit";

import { rememberDefaults } from "../../default-options.js";
import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { fieldBoxStyles, formFieldStyles } from "../../form-field-styles.js";
import { numberOr } from "../../number-or.js";

/** Ce que le composant utilise de `wa-tag-input`, en partie privé dans ses types. */
interface TagInputBehaviour extends FormFieldElement {
	value: string[];
	readonly isAtMax: boolean;
	readonly tagElements: WaTag[];
	tryAddTag(text: string): boolean;
	addTags(texts: string[]): string[];
	setInputText(text: string): void;
	shakeTag(index: number): void;
	handleInput(event: InputEvent): void;
	handlePaste(event: ClipboardEvent): void;
	handleKeyDown(event: KeyboardEvent): void;
	handleInputBlur(): void;
}

const defaultMaxTags = 100;

const TagInputBase = formField(WaTagInput) as unknown as new () => TagInputBehaviour;

/**
 * Champ pour une liste de mots-clés libres. Entrée, le séparateur ou la sortie du champ ajoutent le mot saisi ; un texte
 * collé avec des séparateurs en ajoute plusieurs. Retour arrière, dans une saisie vide, retire le dernier ; les flèches
 * atteignent les autres, à retirer avec Suppr. Pour choisir dans une liste connue, préférer `ads-select` avec `multiple`.
 *
 * Il s'envoie, se vérifie et se remet à zéro avec son formulaire, une valeur par mot-clé : voir `ads-input`.
 *
 * @element ads-tag-input
 *
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 * @slot start - Icône au début du champ.
 * @slot end - Icône à la fin du champ.
 *
 * @fires input - Un mot-clé est ajouté ou retiré, ou la saisie change.
 * @fires change - Un mot-clé est ajouté ou retiré.
 * @fires invalid - La vérification du champ a échoué.
 * @fires {{ value: string }} ads-create - Un mot-clé va être ajouté. Annulable : il reste alors dans la saisie.
 */
export class AdsTagInput extends TagInputBase {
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
		placeholder: { reflect: true },
		delimiter: { reflect: true },
		maxTags: { type: Number, attribute: "max-tags", reflect: true },
		minTags: { type: Number, attribute: "min-tags", reflect: true },
		allowDuplicates: { type: Boolean, attribute: "allow-duplicates", reflect: true },
		withClear: { type: Boolean, attribute: "with-clear", reflect: true },
		notice: { state: true },
	};

	/** @internal */
	static css = [
		WaTagInput.css,
		formFieldStyles,
		fieldBoxStyles,
		css`
			/* Un mot-clé long passe à la ligne au lieu d'être coupé (WCAG 1.4.10) */
			wa-tag {
				block-size: auto;
				min-block-size: calc(var(--wa-form-control-height) * 0.8);
			}

			wa-tag:not([pill]) {
				border-radius: var(--ads-border-radius-chip);
			}

			wa-tag::part(content) {
				padding-block: var(--wa-space-2xs);
				font-size: var(--wa-font-size-smaller);
				line-height: var(--wa-line-height-condensed);
				white-space: normal;
				overflow-wrap: anywhere;
			}

			wa-tag::part(remove-button__button) {
				inline-size: var(--wa-space-l);
				block-size: var(--wa-space-l);
				padding: 0;
			}

			:host(:disabled) wa-tag::part(content),
			:host(:disabled) wa-tag::part(remove-button__button) {
				color: var(--ads-disabled-content);
			}

			input {
				min-inline-size: min(8ch, 100%);
			}

			#notice:not(:empty) {
				margin-block-start: 0.5em;
				color: var(--wa-form-control-hint-color);
				font-size: var(--wa-font-size-xs);
				overflow-wrap: anywhere;
			}
		`,
	];

	/**
	 * Mots-clés en cours. L'attribut donne ceux de départ, séparés par `delimiter`, repris à la remise à zéro.
	 *
	 * @attr
	 */
	declare value: string[];

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom des valeurs dans le formulaire envoyé. */
	declare name: string | null;

	/** Au moins un mot-clé est à saisir. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Mots-clés non modifiables, mais envoyés. */
	declare readonly: boolean;

	/** Taille du champ. */
	declare size: AdsFieldSize;

	/** Langue des libellés internes et des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	/** Exemple affiché dans le champ vide. Il ne remplace ni le libellé ni l'aide. */
	declare placeholder: string;

	/** Caractères qui séparent deux mots-clés, à la saisie et au collage. Vide, seule Entrée les sépare. */
	declare delimiter: string;

	/**
	 * Nombre maximal de mots-clés, 100 par défaut. Relevé à des dizaines de milliers, il laisserait un collage aussi long
	 * figer la page.
	 */
	declare maxTags: number;

	/** Nombre minimal de mots-clés, dès qu'il y en a un. Au-delà de 100, relever aussi `max-tags`. */
	declare minTags: number | undefined;

	/** Accepte deux fois le même mot-clé. */
	declare allowDuplicates: boolean;

	/** Affiche un bouton pour retirer tous les mots-clés. */
	declare withClear: boolean;

	/** Pourquoi le dernier mot-clé n'a pas été ajouté. */
	declare private notice: string;

	constructor() {
		super();
		this.notice = "";
		this.addEventListener("wa-create", this.relayCreate);
		this.withoutLabel = false;
		this.maxTags = defaultMaxTags;
		rememberDefaults(this);
	}

	/**
	 * Web Awesome bloquerait la saisie une fois le maximum atteint, sans dire pourquoi.
	 *
	 * @internal
	 */
	override get isAtMax(): boolean {
		return false;
	}

	/** @internal */
	override tryAddTag(text: string): boolean {
		const tag = text.trim();
		if (!tag) return false;
		const refusal = this.refusalOf(tag);
		if (!refusal) return super.tryAddTag(tag);
		this.notice = refusal;
		this.shakeTag(this.value.indexOf(tag));
		return false;
	}

	private refusalOf(tag: string): string {
		const { maxTags, value } = this;
		if (value.length >= maxTags) return this.localize.adsTerm("tagLimitReached", maxTags);
		return !this.allowDuplicates && value.includes(tag) ? this.localize.term("tagAlreadyAdded", tag) : "";
	}

	/** @internal */
	override handleInput(event: InputEvent): void {
		this.notice = "";
		super.handleInput(event);
	}

	/** @internal */
	override handlePaste(event: ClipboardEvent): void {
		this.notice = "";
		super.handlePaste(event);
	}

	/** @internal */
	override handleKeyDown(event: KeyboardEvent): void {
		if (event.key === "Enter") this.notice = "";
		super.handleKeyDown(event);
	}

	/**
	 * En quittant le champ, Web Awesome effacerait sans rien dire un mot-clé refusé.
	 *
	 * @internal
	 */
	override handleInputBlur(): void {
		const text = (this.input as HTMLInputElement | null)?.value;
		if (!text || this.readonly || this.disabled) return;
		this.notice = "";
		this.setInputText(this.addTags([text]).join(""));
	}

	/** @internal */
	override formResetCallback(): void {
		this.notice = "";
		super.formResetCallback();
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		// Un framework peut donner des textes, et un attribut retiré vaut null
		this.maxTags = numberOr(this.maxTags, 0) || defaultMaxTags;
		this.minTags = Number(this.minTags) || undefined;
		// La raison d'un refus ne vaut plus quand la liste change
		if (changedProperties.has("value") && !(changedProperties as Map<PropertyKey, unknown>).has("notice"))
			this.notice = "";
		super.willUpdate(changedProperties);
	}

	override render() {
		return html`${super.render()}
			<div id="notice" role="status" lang=${this.localize.lang()}>${this.notice}</div>`;
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		this.input?.setAttribute("aria-required", String(this.required));
		this.shadowRoot?.querySelector("#tag-help")?.setAttribute("lang", this.localize.lang());
		// Web Awesome retire « Effacer » du parcours au clavier
		this.shadowRoot?.querySelector('[part="clear-button"]')?.removeAttribute("tabindex");
		void this.nameRemoveButtons();
	}

	/** Web Awesome donne le même nom à toutes les croix. */
	private async nameRemoveButtons(): Promise<void> {
		const { tagElements } = this;
		for (const tag of tagElements) tag.lang = this.localize.lang();
		await Promise.all(tagElements.map((tag) => tag.updateComplete));
		for (const tag of tagElements) {
			const label = this.localize.adsTerm("removeOption", tag.textContent.trim());
			tag.shadowRoot?.querySelector("wa-icon")?.setAttribute("label", label);
		}
	}

	private readonly relayCreate = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		const { inputValue } = (event as CustomEvent<{ inputValue: string }>).detail;
		const create = new CustomEvent("ads-create", { detail: { value: inputValue }, bubbles: true, cancelable: true });
		if (!this.dispatchEvent(create)) event.preventDefault();
	};
}

customElements.define("ads-tag-input", AdsTagInput);

declare global {
	interface HTMLElementTagNameMap {
		"ads-tag-input": AdsTagInput;
	}
}
