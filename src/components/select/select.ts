import WaButton from "@awesome.me/webawesome/dist/components/button/button.js";
import type WaPopup from "@awesome.me/webawesome/dist/components/popup/popup.js";
import WaSelect from "@awesome.me/webawesome/dist/components/select/select.js";
import "@awesome.me/webawesome/dist/components/spinner/spinner.js";
import { html, nothing, type PropertyValues, render, type TemplateResult } from "lit";
import { live } from "lit/directives/live.js";

import { type AdsFieldSize, formField, type FormFieldElement } from "../../form-field.js";
import { fieldBoxStyles, formFieldStyles } from "../../form-field-styles.js";
import { type FieldValidator, withRequiredChoice } from "../../required-choice.js";
import type { AdsOption } from "../option/option.js";
import "../option/option.js";
import { containsText } from "../../search-text.js";
import { selectStyles } from "../../select-styles.js";
import { rememberDefaults } from "../../default-options.js";

/** Ce que le composant utilise de `wa-select`, en partie privé dans ses types. */
interface SelectBehaviour extends FormFieldElement {
	get value(): string | string[] | null;
	set value(value: string | string[] | null);
	displayLabel: string;
	cachedOptions: AdsOption[] | null;
	currentOption: AdsOption | undefined;
	customStates: { set(name: string, isActive: boolean): void };
	displayInput: HTMLInputElement;
	popup: WaPopup;
	listbox: HTMLElement;
	selectedOptions: AdsOption[];
	readonly tags: TemplateResult[];
	handleDocumentKeyDown: (event: KeyboardEvent) => void;
	getAllOptions(): AdsOption[];
	getFirstOption(): AdsOption | null;
	setCurrentOption(option: AdsOption | null | undefined): void;
	handleOpenChange(): Promise<void>;
	handleDefaultSlotChange(): void;
	selectionChanged(): void;
	updateFormValue(value: string | string[] | null): void;
	setValue(value: FormData | string | null, state: FormData | string | null): void;
	handleClearClick(event: MouseEvent): void;
	handleOptionClick(event: Pick<MouseEvent, "target" | "button">): void;
	handleTagRemove(event: Event, option: AdsOption): void;
}

const SelectBase = formField(WaSelect) as unknown as (new () => SelectBehaviour) & { validators: FieldValidator[] };

/**
 * Liste déroulante à un ou plusieurs choix, dont les options sont des `ads-option`. Elle s'envoie, se vérifie et se remet à
 * zéro avec son formulaire : voir `ads-input` pour les erreurs.
 *
 * Au clavier, la flèche bas ou Entrée ouvre la liste, les flèches et la première lettre avancent, Entrée choisit, Échap
 * ferme sans rien changer. Jusqu'à six options à choix unique, préférer `ads-radio-group`, qui les montre toutes.
 *
 * Les options peuvent arriver après la valeur : elle s'affiche dès que la sienne est là.
 *
 * `with-search` ajoute un champ qui filtre les options, sans tenir compte des accents ni des majuscules. Pour une liste
 * trop longue à charger, `without-filter` laisse l'application chercher : elle écoute `ads-search`, attend une pause dans
 * la frappe, met `loading` pendant la requête, puis remplace les options. Elle garde parmi elles celles déjà choisies,
 * sinon leur choix n'est plus envoyé.
 *
 * ```js
 * let pause;
 * select.addEventListener("ads-search", ({ detail }) => {
 * 	clearTimeout(pause);
 * 	pause = setTimeout(() => loadOptions(detail.query), 300);
 * });
 * ```
 *
 * @element ads-select
 *
 * @slot - Options de la liste : des `ads-option`.
 * @slot label - Libellé, à la place de l'attribut `label`.
 * @slot hint - Aide, à la place de l'attribut `hint`.
 * @slot start - Icône ou texte court au début du champ.
 * @slot end - Icône ou texte court à la fin du champ.
 *
 * @fires input - Un choix change ; `value` est à jour.
 * @fires change - Un choix change ; `value` est à jour.
 * @fires focus - Le champ prend le focus.
 * @fires blur - Le champ et sa liste perdent le focus.
 * @fires invalid - La vérification du champ a échoué.
 * @fires {undefined} ads-show - La liste s'ouvre.
 * @fires {undefined} ads-after-show - La liste est ouverte.
 * @fires {undefined} ads-hide - La liste va se fermer. Annulable, sauf en lecture seule : elle reste alors ouverte.
 * @fires {undefined} ads-after-hide - La liste est fermée.
 * @fires {{ query: string }} ads-search - Le texte cherché change ; il est vidé après un choix et à la fermeture.
 * @fires {undefined} ads-retry - L'utilisateur demande de charger à nouveau les options.
 */
export class AdsSelect extends SelectBase {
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
		multiple: { type: Boolean, reflect: true },
		maxOptionsVisible: { type: Number, attribute: "max-options-visible", reflect: true },
		placeholder: { reflect: true },
		withClear: { type: Boolean, attribute: "with-clear", reflect: true },
		open: { type: Boolean, reflect: true },
		withSearch: { type: Boolean, attribute: "with-search", reflect: true },
		searchLabel: { attribute: "search-label", reflect: true },
		withoutFilter: { type: Boolean, attribute: "without-filter", reflect: true },
		loading: { type: Boolean, reflect: true },
		loadError: { attribute: "load-error", reflect: true },
		withoutLabel: { type: Boolean, attribute: "without-label", reflect: true },
	};

	/** @internal */
	static css = [WaSelect.css, formFieldStyles, fieldBoxStyles, selectStyles];

	/** @internal */
	static override get validators(): FieldValidator[] {
		return withRequiredChoice(super.validators);
	}

	/** Libellé du champ. */
	declare label: string;

	/** Aide sous le champ. */
	declare hint: string;

	/** Erreur de l'application, affichée à la place de celle de la validation. */
	declare error: string;

	/** Nom de la valeur dans le formulaire envoyé, répété pour chaque choix. */
	declare name: string | null;

	/** Choix obligatoire. */
	declare required: boolean;

	/** Champ désactivé : ni modifiable, ni envoyé. */
	declare disabled: boolean;

	/** Choix non modifiable, mais envoyé : la liste ne s'ouvre pas. */
	declare readonly: boolean;

	/** Taille du champ. */
	declare size: AdsFieldSize;

	/** Langue des libellés internes et des erreurs. Par défaut, celle de la page. */
	declare lang: string;

	/** Plusieurs choix possibles : la liste reste ouverte, chaque choix est une étiquette. */
	declare multiple: boolean;

	/** Nombre d'étiquettes affichées avant « +3 » ; `0` les affiche toutes. */
	declare maxOptionsVisible: number;

	/** Texte affiché tant que rien n'est choisi. Il ne remplace ni le libellé ni l'aide. */
	declare placeholder: string;

	/** Affiche un bouton pour effacer le choix. */
	declare withClear: boolean;

	/** Liste ouverte. */
	declare open: boolean;

	/** Masque le libellé à l'écran ; un lecteur d'écran le lit toujours. */
	declare withoutLabel: boolean;

	/** Ajoute un champ de recherche en tête de la liste. */
	declare withSearch: boolean;

	/** Nom du champ de recherche. Par défaut, « Rechercher dans la liste ». */
	declare searchLabel: string;

	/** Laisse l'application filtrer les options : le composant ne fait qu'émettre `ads-search`. */
	declare withoutFilter: boolean;

	/** Options en cours de chargement : une attente les remplace. */
	declare loading: boolean;

	/** Échec du chargement, expliqué à la place des options avec un bouton pour réessayer. */
	declare loadError: string;

	private isResetting = false;
	private valueBeforeChoice: string | undefined;
	private isMoving = false;
	private isFiltered = false;
	private searchText = "";
	private isAwaitingResults = false;
	private isPressInSearch = false;

	// Une option retirée, ou dont le texte change, ne prévient pas toujours sa liste
	private readonly optionsObserver = new MutationObserver(() => {
		this.isAwaitingResults = false;
		this.replaceRemovedOption();
		this.requestUpdate();
	});

	constructor() {
		super();
		this.readonly = false;
		this.withoutLabel = false;
		this.withSearch = false;
		this.searchLabel = "";
		this.withoutFilter = false;
		this.loading = false;
		this.loadError = "";
		const handleKeyDown = this.handleDocumentKeyDown;
		this.handleDocumentKeyDown = (event) => {
			if (this.isSearchKey(event)) return;
			this.choose(() => {
				this.moveWith(event, handleKeyDown);
			});
		};
		this.addEventListener("input", this.clearSearch);
		this.addEventListener("mousedown", this.notePress, { capture: true });
		this.addEventListener("focus", this.keepInnerFocus);
		this.addEventListener("blur", this.keepInnerFocus);
		this.addEventListener("focusout", this.handleOptionBlur);
		this.addEventListener("wa-show", this.renameEvent);
		this.addEventListener("wa-after-show", this.renameEvent);
		this.addEventListener("wa-hide", this.renameEvent);
		this.addEventListener("wa-after-hide", this.renameEvent);
		this.addEventListener("wa-reposition", this.renameEvent);
		rememberDefaults(this);
	}

	/**
	 * Valeur de l'option choisie, ou tableau de valeurs avec `multiple` ; `null` efface le choix. L'attribut donne l'option
	 * de départ, reprise à la remise à zéro ; pour plusieurs, donner `selected` aux options. Une option désactivée ne
	 * compte pas.
	 *
	 * @attr
	 */
	override get value(): string | string[] | null {
		return super.value;
	}

	// Web Awesome reprendrait l'option de départ, ou l'option encore cochée si la liste change en même temps
	override set value(value: string | string[] | null) {
		if (!value?.length) for (const option of this.getAllOptions()) option.selected = false;
		super.value = value ?? [];
	}

	/** @internal */
	override get describedControl(): HTMLElement | null {
		return this.displayInput;
	}

	// Web Awesome ferme une liste ajoutée déjà ouverte à la page
	override connectedCallback(): void {
		const isOpenedAtFirst = this.open && !this.hasUpdated;
		super.connectedCallback();
		this.open = isOpenedAtFirst;
		this.optionsObserver.observe(this, { subtree: true, childList: true, characterData: true });
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.optionsObserver.disconnect();
		this.searchText = "";
	}

	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		if (changedProperties.has("readonly") && this.readonly) this.lock();
		this.displayLabel = this.choiceText;
		if (changedProperties.has("name")) this.updateFormValue(this.value);
		super.willUpdate(changedProperties);
	}

	protected override firstUpdated(changedProperties: PropertyValues<this>): void {
		super.firstUpdated(changedProperties);
		if (this.open) void this.popup.updateComplete.then(() => this.handleOpenChange());
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		this.displayInput.ariaReadOnly = String(this.readonly);
		const clearButton = this.shadowRoot?.querySelector<HTMLElement>('[part~="clear-button"]');
		if (clearButton) clearButton.tabIndex = 0;
		this.filterOptions();
		this.renderPanel();
		if (changedProperties.get("loading") === true) this.isAwaitingResults = false;
		const status = this.shadowRoot?.querySelector(".status");
		if (status && status.textContent !== this.announcement) status.textContent = this.announcement;
	}

	// Les options filtrées restent choisies : seul leur affichage change
	private filterOptions(): void {
		const isFiltering = this.withSearch && !this.withoutFilter && this.query !== "";
		if (!isFiltering && !this.isFiltered) return;
		this.isFiltered = isFiltering;
		for (const option of this.getAllOptions()) {
			option.hidden = isFiltering && !containsText(option.label, this.query);
		}
	}

	private renderPanel(): void {
		const { message } = this;
		if (message) this.leaveOptions();
		this.customStates.set("without-list", message !== "");
		render(this.withSearch ? this.renderSearch() : "", this.popup, { renderBefore: this.listbox });
		render(message ? this.renderMessage(message) : "", this.popup);
	}

	/** @internal */
	get hasChoice(): boolean {
		return Boolean(this.value?.length);
	}

	// Le focus ne reste pas sur une option qui disparaît
	private lock(): void {
		const { activeElement } = this.getRootNode() as Document | ShadowRoot;
		if (this.open && this.contains(activeElement)) this.displayInput.focus({ preventScroll: true });
		this.open = false;
	}

	private get choiceText(): string {
		const { length } = this.selectedOptions;
		if (!this.multiple) return this.selectedOptions[0]?.label ?? "";
		return length > 0 ? this.localize.term("numOptionsSelected", length) : "";
	}

	// Un message remplace les options : aucune ne reste active, ni n'emporte le focus
	private leaveOptions(): void {
		const hadFocus = this.currentOption?.matches(":focus");
		this.clearCurrentOption();
		if (hadFocus) (this.searchInput ?? this.displayInput).focus({ preventScroll: true });
	}

	private get query(): string {
		return this.searchText.trim();
	}

	private get visibleOptions(): AdsOption[] {
		return this.getAllOptions().filter((option) => !option.hidden);
	}

	// Ce qui remplace les options, quand il n'y en a pas à montrer
	private get message(): string {
		if (this.loading) return this.localize.term("loading");
		if (this.loadError) return this.loadError;
		if (this.visibleOptions.length > 0) return "";
		return this.localize.adsTerm(this.query ? "noResults" : "noOptions");
	}

	private get announcement(): string {
		if (!this.open) return "";
		const isCountKnown = this.query !== "" && !this.isAwaitingResults;
		const count = isCountKnown ? this.localize.adsTerm("numResults", this.visibleOptions.length) : "";
		return this.message || count;
	}

	// La zone annoncée existe avant son texte et reste hors de la liste, sinon un lecteur d'écran ne la lirait pas
	override render() {
		return html`${super.render()}
			<div class="status" role="status" lang=${this.localize.lang()}></div>`;
	}

	private renderSearch(): TemplateResult {
		const label = this.searchLabel || this.localize.adsTerm("searchOptions");
		return html`<input
			class="search"
			type="search"
			autocomplete="off"
			spellcheck="false"
			aria-controls="listbox"
			aria-label=${label}
			placeholder=${label}
			lang=${this.searchLabel ? nothing : this.localize.lang()}
			.value=${live(this.searchText)}
			@focus=${this.clearCurrentOption}
			@input=${this.handleSearch}
			@change=${stopPropagation}
		/>`;
	}

	private renderMessage(message: string): TemplateResult {
		const isFailure = !this.loading && this.loadError !== "";
		return html`<div class="message" @mousedown=${keepFocus} lang=${isFailure ? nothing : this.localize.lang()}>
			${this.loading ? html`<wa-spinner aria-hidden="true"></wa-spinner>` : ""}
			<span>${message}</span>
			${isFailure ? this.renderRetry() : ""}
		</div>`;
	}

	private renderRetry(): TemplateResult {
		return html`<wa-button size="s" appearance="outlined" lang=${this.localize.lang()} @click=${this.handleRetry}
			>${this.localize.adsTerm("retry")}</wa-button
		>`;
	}

	/** @internal */
	override get tags(): TemplateResult[] {
		const { selectedOptions, maxOptionsVisible } = this;
		const shown = maxOptionsVisible > 0 ? selectedOptions.slice(0, maxOptionsVisible) : selectedOptions;
		const tags = shown.map((option) => this.renderTag(option));
		const hiddenCount = selectedOptions.length - shown.length;
		return hiddenCount > 0 ? [...tags, html`<wa-tag size=${this.tagSize}>+${hiddenCount}</wa-tag>`] : tags;
	}

	// Web Awesome déconseille les noms longs des tailles : s, m ou l
	private get tagSize(): string {
		return this.size.charAt(0);
	}

	private renderTag(option: AdsOption): TemplateResult {
		const remove = (event: Event) => {
			this.handleTagRemove(event, option);
			this.focus({ preventScroll: true });
		};
		return html`<wa-tag size=${this.tagSize}>
			<span class="tag-label">${option.label}</span>
			${
				this.disabled || this.readonly
					? ""
					: html`<button
							type="button"
							tabindex="-1"
							aria-label=${this.localize.adsTerm("removeOption", option.label)}
							@mousedown=${keepClosed}
							@click=${remove}
						>
							<wa-icon library="system" name="xmark" variant="solid"></wa-icon>
						</button>`
			}
		</wa-tag>`;
	}

	/** @internal */
	override getAllOptions(): AdsOption[] {
		this.cachedOptions ??= Array.from(this.querySelectorAll("ads-option"));
		return this.isMoving ? this.cachedOptions.filter((option) => !option.hidden) : this.cachedOptions;
	}

	/** @internal */
	override getFirstOption(): AdsOption | null {
		return this.querySelector("ads-option");
	}

	/**
	 * Web Awesome garderait comme option active une option retirée ou filtrée. Avec la recherche, le focus va d'abord à son
	 * champ : les flèches seules rendent une option active.
	 *
	 * @internal
	 */
	override setCurrentOption(option: AdsOption | null | undefined): void {
		if (this.currentOption) this.currentOption.current = false;
		this.currentOption = undefined;
		const isSearching = this.withSearch && !this.isMoving;
		const isListed = option?.closest("ads-select") === this && this.message === "";
		super.setCurrentOption(isListed && !isSearching ? option : undefined);
		if (isSearching) this.searchInput?.focus({ preventScroll: true });
	}

	// Depuis la recherche, Entrée ne choisit pas l'option active auparavant, peut-être masquée depuis
	private readonly clearCurrentOption = (): void => {
		if (this.currentOption) this.currentOption.current = false;
		this.currentOption = undefined;
	};

	/**
	 * Le choix affiché est celui qui s'envoie, sans les options désactivées depuis.
	 *
	 * @internal
	 */
	override selectionChanged(): void {
		super.selectionChanged();
		this.selectedOptions = this.selectedOptions.filter((option) => !option.disabled);
		this.requestUpdate();
	}

	// Retirée alors qu'elle avait le focus, l'option active le laisserait à la page
	private replaceRemovedOption(): void {
		if (!this.open || !this.currentOption || this.contains(this.currentOption)) return;
		this.cachedOptions = null;
		const option = this.selectedOptions.find((selected) => this.contains(selected)) ?? this.getFirstOption();
		if (!option) this.displayInput.focus({ preventScroll: true });
		this.setCurrentOption(option);
	}

	// Choisir l'option déjà choisie ne change rien : l'application n'en sait rien
	private choose(action: () => void): void {
		this.valueBeforeChoice = JSON.stringify(this.value);
		action();
		if (JSON.stringify(this.value) !== this.valueBeforeChoice) this.forgetAbsentValues();
	}

	// Sans quoi un ancien choix, dont l'option est partie, reviendrait avec elle
	private forgetAbsentValues(): void {
		const { value } = this;
		this.value = value;
	}

	/**
	 * Sans état à rendre, le bouton Précédent du navigateur reprendrait le choix de départ d'un champ effacé.
	 *
	 * @internal
	 */
	override setValue(value: FormData | string | null, state: FormData | string | null): void {
		super.setValue(value, state ?? "");
	}

	/** @internal */
	override handleClearClick(event: MouseEvent): void {
		this.choose(() => {
			super.handleClearClick(event);
		});
	}

	/** @internal */
	override handleTagRemove(event: Event, option: AdsOption): void {
		this.choose(() => {
			super.handleTagRemove(event, option);
		});
	}

	private get searchInput(): HTMLInputElement | null {
		return this.shadowRoot?.querySelector<HTMLInputElement>(".search") ?? null;
	}

	// Une touche de frappe va au champ de recherche, où qu'elle soit tapée ; le bouton « Réessayer » garde les siennes
	private isSearchKey(event: KeyboardEvent): boolean {
		const path = event.composedPath();
		const isInSearch = path[0] === this.searchInput;
		if (event.key === "Escape") return false;
		if (path.some((element) => element instanceof WaButton)) return true;
		if (isInSearch) return event.isComposing || !["ArrowDown", "ArrowUp", "Enter"].includes(event.key);
		const isShortcut = event.altKey || event.ctrlKey || event.metaKey;
		const isTyped = (event.key.length === 1 && event.key !== " ") || event.key === "Backspace";
		const isLocked = this.disabled || this.readonly || (!this.open && event.key === "Backspace");
		if (!this.withSearch || !isTyped || isShortcut || isLocked) return false;
		event.preventDefault();
		this.setSearchText(event.key === "Backspace" ? this.searchText.slice(0, -1) : this.searchText + event.key);
		if (this.open) this.searchInput?.focus();
		else this.open = true;
		return true;
	}

	private moveWith(event: KeyboardEvent, handleKeyDown: (event: KeyboardEvent) => void): void {
		this.isMoving = ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key);
		handleKeyDown(event);
		this.isMoving = false;
	}

	private setSearchText(searchText: string): void {
		const previousQuery = this.query;
		this.searchText = searchText;
		const { query } = this;
		if (query === previousQuery) return;
		this.isAwaitingResults = this.withoutFilter;
		this.requestUpdate();
		this.dispatchEvent(new CustomEvent("ads-search", { detail: { query } }));
	}

	private readonly handleSearch = (event: InputEvent): void => {
		// L'application ne doit y voir ni un choix ni une modification du champ
		event.stopPropagation();
		this.setSearchText((event.target as HTMLInputElement).value);
	};

	private readonly clearSearch = (): void => {
		this.setSearchText("");
	};

	private readonly notePress = (event: MouseEvent): void => {
		this.isPressInSearch = event.composedPath()[0] === this.searchInput;
	};

	private readonly handleRetry = (): void => {
		(this.searchInput ?? this.displayInput).focus();
		this.dispatchEvent(new CustomEvent("ads-retry"));
	};

	/** @internal */
	override async handleOpenChange(): Promise<void> {
		if (this.readonly) this.open = false;
		await super.handleOpenChange();
	}

	/**
	 * Web Awesome ne cherche l'option cliquée que parmi les siennes.
	 *
	 * @internal
	 */
	override handleOptionClick(event: MouseEvent): void {
		const option = (event.target as Element).closest("ads-option");
		const target = { closest: () => option } as unknown as EventTarget;
		// Sélectionner le texte cherché peut finir au-dessus d'une option
		if (event.button !== 0 || this.readonly || this.isPressInSearch) return;
		this.choose(() => {
			super.handleOptionClick({ target, button: event.button });
		});
	}

	/**
	 * Web Awesome annonce à l'application un choix que l'utilisateur n'a pas fait.
	 *
	 * @internal
	 */
	override formResetCallback(): void {
		this.isResetting = true;
		super.formResetCallback();
		void this.updateComplete.then(() => {
			this.isResetting = false;
		});
	}

	/** @internal */
	override dispatchEvent(event: Event): boolean {
		const isChoice = event.type === "input" || event.type === "change";
		const isUnchanged = this.isResetting || JSON.stringify(this.value) === this.valueBeforeChoice;
		return isChoice && isUnchanged ? true : super.dispatchEvent(event);
	}

	/** @internal */
	override validationTerm(flags: ValidityStateFlags): string | undefined {
		return flags.valueMissing ? this.localize.adsTerm("choiceRequired") : super.validationTerm(flags);
	}

	private isInside(target: EventTarget | null): boolean {
		return target instanceof Node && this.contains(target);
	}

	// Le focus passe du champ à ses options : pour l'application, il n'a pas quitté le champ
	private readonly keepInnerFocus = (event: FocusEvent): void => {
		if (this.isInside(event.relatedTarget)) event.stopImmediatePropagation();
	};

	private readonly handleOptionBlur = (event: FocusEvent): void => {
		if (event.target === this || this.isInside(event.relatedTarget)) return;
		this.dispatchEvent(new FocusEvent("blur", { relatedTarget: event.relatedTarget, composed: true }));
	};

	private readonly renameEvent = (event: Event): void => {
		if (event.target !== this) return;
		event.stopImmediatePropagation();
		if (event.type === "wa-reposition") return;
		if (event.type === "wa-after-hide") this.clearSearch();
		const cancelable = event.type === "wa-hide" && !this.readonly;
		const renamed = new CustomEvent(event.type.replace("wa-", "ads-"), { cancelable });
		if (!this.dispatchEvent(renamed)) event.preventDefault();
	};
}

function keepFocus(event: Event): void {
	event.preventDefault();
}

function stopPropagation(event: Event): void {
	event.stopPropagation();
}

// Un appui sur le champ ouvrirait la liste
function keepClosed(event: Event): void {
	event.preventDefault();
	event.stopPropagation();
}

customElements.define("ads-select", AdsSelect);

declare global {
	interface HTMLElementTagNameMap {
		"ads-select": AdsSelect;
	}
}
