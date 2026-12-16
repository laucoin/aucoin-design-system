import "@awesome.me/webawesome/dist/components/checkbox/checkbox.js";
import { html, LitElement, nothing, type PropertyValues, type TemplateResult } from "lit";

import { AdsLocalizeController } from "../../i18n.js";
import { visuallyHidden } from "../../styles/visually-hidden.js";
import "../icon/icon.js";
import "../spinner/spinner.js";
import { treeItemStyles } from "./tree-item.styles.js";

/** Ce que l'utilisateur choisit : un élément, plusieurs, ou un élément du dernier niveau. */
export type AdsTreeSelection = "single" | "multiple" | "leaf";

class TreeItemLocalizeController extends AdsLocalizeController {
	override lang(): string {
		const treeLanguage = this.host instanceof AdsTreeItem ? this.host.treeLanguage : "";
		return this.host.lang || !treeLanguage ? super.lang() : treeLanguage;
	}
}

/** Place des éléments imbriqués, sous le texte : ils s'y rangent eux-mêmes. */
const childrenSlot = "children";

/**
 * Élément d'un `ads-tree`. Il devient une branche quand il contient d'autres `ads-tree-item`.
 *
 * Avec `lazy`, l'application charge le contenu à l'ouverture : elle écoute `ads-lazy-load`, puis ajoute les éléments. Si la
 * branche est vide, elle retire `lazy` ; si la requête échoue, elle retire `expanded` et l'utilisateur peut la rouvrir.
 *
 * @element ads-tree-item
 *
 * @slot - Texte, puis les `ads-tree-item` de la branche.
 *
 * @fires {undefined} ads-expand - L'utilisateur ouvre la branche.
 * @fires {undefined} ads-collapse - L'utilisateur ferme la branche.
 * @fires {undefined} ads-lazy-load - Une branche `lazy` encore vide s'ouvre : son contenu est attendu.
 */
export class AdsTreeItem extends LitElement {
	static override properties = {
		expanded: { type: Boolean, reflect: true },
		selected: { type: Boolean, reflect: true },
		disabled: { type: Boolean, reflect: true },
		lazy: { type: Boolean, reflect: true },
		lang: { reflect: true },
		/** @internal */
		selection: { attribute: false },
		/** @internal */
		treeLanguage: { attribute: false },
		/** @internal */
		isMixed: { attribute: false },
		/** @internal */
		isTabStop: { attribute: false },
	};

	static override styles = [visuallyHidden, treeItemStyles];

	/** Branche ouverte. */
	declare expanded: boolean;

	/** Élément choisi. */
	declare selected: boolean;

	/** Élément que l'utilisateur ne peut ni choisir, ni ouvrir, ni fermer. */
	declare disabled: boolean;

	/** Branche dont le contenu est chargé à l'ouverture. */
	declare lazy: boolean;

	/** Langue des libellés internes. Par défaut, celle de l'arborescence. */
	declare lang: string;

	/** @internal Donné par l'arborescence. */
	declare selection: AdsTreeSelection;

	/** @internal Langue de l'arborescence, pour un élément qui n'a pas la sienne. */
	declare treeLanguage: string;

	/** @internal Une partie de la branche est choisie. */
	declare isMixed: boolean;

	/** @internal Seul élément que Tab atteint. */
	declare isTabStop: boolean;

	private readonly localize = new TreeItemLocalizeController(this);
	private wasLoading = false;

	constructor() {
		super();
		this.expanded = false;
		this.selected = false;
		this.disabled = false;
		this.lazy = false;
		this.selection = "single";
		this.treeLanguage = "";
		this.isMixed = false;
		this.isTabStop = false;
	}

	/** @internal */
	get parentItem(): AdsTreeItem | undefined {
		return this.parentElement instanceof AdsTreeItem ? this.parentElement : undefined;
	}

	/** @internal */
	get childItems(): AdsTreeItem[] {
		return [...this.children].filter((child) => child instanceof AdsTreeItem);
	}

	/** @internal */
	get isBranch(): boolean {
		return this.lazy || this.childItems.length > 0;
	}

	private get isLoading(): boolean {
		return this.lazy && this.expanded && this.childItems.length === 0;
	}

	override connectedCallback(): void {
		super.connectedCallback();
		if (this.parentItem) this.slot = childrenSlot;
		else if (this.slot === childrenSlot) this.removeAttribute("slot");
	}

	override focus(options?: FocusOptions): void {
		this.renderRoot.querySelector<HTMLElement>('[role="treeitem"]')?.focus(options);
	}

	/**
	 * Ouvre ou ferme la branche pour l'utilisateur.
	 *
	 * @internal
	 */
	toggle(): void {
		if (!this.isBranch) return;
		this.expanded = !this.expanded;
		this.dispatchEvent(this.expanded ? new CustomEvent("ads-expand") : new CustomEvent("ads-collapse"));
	}

	/**
	 * Le clic vise-t-il le chevron, qui ouvre sans choisir ?
	 *
	 * @internal
	 */
	isToggleClick(event: Event): boolean {
		const toggle = this.renderRoot.querySelector(".toggle");
		return this.isBranch && toggle !== null && event.composedPath().includes(toggle);
	}

	// Avant que le contenu ne disparaisse : le focus serait perdu avec lui
	protected override willUpdate(changedProperties: PropertyValues<this>): void {
		super.willUpdate(changedProperties);
		const hasInnerFocus = this.childItems.some((child) => child.matches(":focus-within"));
		if (changedProperties.has("expanded") && !this.expanded && hasInnerFocus) this.focus();
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		if (this.isLoading && !this.wasLoading) this.dispatchEvent(new CustomEvent("ads-lazy-load"));
		this.wasLoading = this.isLoading;
	}

	override render() {
		const isBranch = this.isBranch;
		const isChoice = this.selection !== "leaf" || !isBranch;
		const isMultiple = this.selection === "multiple";
		// Le contenu est à côté de la ligne, et non dedans : le nom de l'élément est ainsi son seul texte visible
		return html`<div
				class="row"
				role="treeitem"
				tabindex=${this.isTabStop ? "0" : "-1"}
				aria-labelledby="label"
				aria-owns=${isBranch ? "children" : nothing}
				aria-expanded=${isBranch ? String(this.expanded) : nothing}
				aria-selected=${isChoice && !isMultiple ? String(this.selected) : nothing}
				aria-checked=${isMultiple ? (this.isMixed ? "mixed" : String(this.selected)) : nothing}
				aria-disabled=${this.disabled ? "true" : nothing}
				aria-busy=${this.isLoading ? "true" : nothing}
			>
				<span class="toggle" aria-hidden="true">${isBranch ? this.renderToggle() : nothing}</span>
				${isMultiple ? this.renderCheckbox() : nothing}
				<span id="label" class="label"><slot></slot></span>
				${this.lazy ? this.renderStatus() : nothing}
			</div>
			<div id="children" role="group" ?hidden=${!this.expanded || this.childItems.length === 0}>
				<slot name=${childrenSlot} @slotchange=${this.handleChildrenChange}></slot>
			</div>`;
	}

	private renderStatus(): TemplateResult {
		return html`<span class="visually-hidden" role="status" lang=${this.localize.lang()}
			>${this.isLoading ? this.localize.term("loading") : nothing}</span
		>`;
	}

	private renderToggle(): TemplateResult {
		return this.isLoading ? html`<ads-spinner></ads-spinner>` : html`<ads-icon name="chevron-right"></ads-icon>`;
	}

	/** Dessin seul : l'élément porte lui-même l'état coché, le focus et le clic. */
	private renderCheckbox(): TemplateResult {
		return html`<wa-checkbox
			inert
			.checked=${this.selected}
			.indeterminate=${this.isMixed}
			?disabled=${this.disabled}
		></wa-checkbox>`;
	}

	private readonly handleChildrenChange = (): void => {
		this.requestUpdate();
	};
}

customElements.define("ads-tree-item", AdsTreeItem);

declare global {
	interface HTMLElementTagNameMap {
		"ads-tree-item": AdsTreeItem;
	}
}
