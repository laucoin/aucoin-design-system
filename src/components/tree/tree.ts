import { css, html, LitElement, nothing, type PropertyValues } from "lit";

import { AdsLocalizeController } from "../../i18n.js";
import {
	followChangedBranches,
	inheritSelection,
	selectWithDescendants,
	summarizeBranches,
} from "../../tree-selection.js";
import { AdsTreeItem, type AdsTreeSelection } from "../tree-item/tree-item.js";

/** Un lien, un champ ou un bouton placé dans le texte d'un élément garde ses clics. */
const controls = "a[href], button, input, select, summary, textarea";

/**
 * Éléments imbriqués à explorer et à choisir. Au clavier : haut et bas passent d'un élément à l'autre, droite ouvre une
 * branche ou y entre, gauche la ferme ou remonte, Début et Fin vont aux extrémités, Entrée et Espace choisissent.
 *
 * Un élément désactivé ne change pas quand sa branche est cochée. Sans élément, l'application affiche un texte à la place.
 *
 * @element ads-tree
 *
 * @slot - Éléments, en `ads-tree-item`.
 *
 * @fires {{ selection: AdsTreeItem[] }} ads-selection-change - L'utilisateur change son choix ; `selection` donne tous les
 *   éléments choisis.
 */
export class AdsTree extends LitElement {
	static override properties = {
		label: { reflect: true },
		selection: { reflect: true },
		lang: { reflect: true },
	};

	static override styles = css`
		:host {
			display: block;
			min-width: 0;
		}

		:host([hidden]) {
			display: none;
		}
	`;

	/** Nom de l'arborescence, lu par un lecteur d'écran. */
	declare label: string;

	/** Choix d'un élément (`single`), de plusieurs (`multiple`), ou d'un élément du dernier niveau (`leaf`). */
	declare selection: AdsTreeSelection;

	/** Langue des libellés internes. Par défaut, celle de la page. */
	declare lang: string;

	private readonly localize = new AdsLocalizeController(this);

	/** Dernier élément à avoir eu le focus, où Tab revient. */
	private currentItem: AdsTreeItem | undefined;

	private readonly itemsObserver = new MutationObserver((changes) => {
		const added = new Set(changes.flatMap(({ addedNodes }) => [...addedNodes]));
		const reselected = new Set(
			changes.filter(({ attributeName }) => attributeName === "selected").map(({ target }) => target),
		);
		this.arrange(
			(item) => isInside(item, added),
			(item) => reselected.has(item),
		);
	});

	constructor() {
		super();
		this.label = "";
		this.selection = "single";
		this.addEventListener("click", this.handleClick);
		this.addEventListener("keydown", this.handleKeyDown);
		this.addEventListener("focusin", this.handleFocusIn);
	}

	private get items(): AdsTreeItem[] {
		return [...this.querySelectorAll("ads-tree-item")];
	}

	/** Éléments que le focus peut atteindre : ni désactivés, ni masqués, ni dans une branche fermée. */
	private get reachableItems(): AdsTreeItem[] {
		return this.items.filter((item) => !item.disabled && isVisible(item));
	}

	override connectedCallback(): void {
		super.connectedCallback();
		this.itemsObserver.observe(this, {
			attributeFilter: ["selected", "expanded", "disabled", "hidden"],
			childList: true,
			subtree: true,
		});
		if (this.hasUpdated) this.arrange(() => true);
	}

	override disconnectedCallback(): void {
		super.disconnectedCallback();
		this.itemsObserver.disconnect();
	}

	protected override firstUpdated(): void {
		if (!this.label) console.warn("ads-tree : le nom de l'arborescence, label, est absent.", this);
	}

	protected override updated(changedProperties: PropertyValues<this>): void {
		super.updated(changedProperties);
		if (changedProperties.has("selection")) this.arrange(() => true);
		for (const item of this.items) item.treeLanguage = this.localize.lang();
	}

	override render() {
		return html`<div
			role="tree"
			aria-label=${this.label || nothing}
			aria-multiselectable=${this.selection === "multiple" ? "true" : nothing}
		>
			<slot></slot>
		</div>`;
	}

	/** Remet en accord les éléments entre eux après un changement de l'application ou de l'utilisateur. */
	private arrange(
		isAdded: (item: AdsTreeItem) => boolean = () => false,
		isReselected: (item: AdsTreeItem) => boolean = () => false,
	): void {
		const items = this.items;
		for (const item of items) {
			item.selection = this.selection;
			item.treeLanguage = this.localize.lang();
		}
		if (this.selection === "multiple") {
			inheritSelection(items.filter(isAdded));
			followChangedBranches(items.filter((item) => isReselected(item) && !isAdded(item)));
			summarizeBranches(items);
		}
		this.placeTabStop();
	}

	/** Un seul arrêt pour Tab : l'élément courant, sinon la branche qui le cache, sinon le choix, sinon le premier. */
	private placeTabStop(): void {
		const items = this.reachableItems;
		const current = this.currentItem;
		const stop =
			closestItem(current, (item) => items.includes(item)) ?? items.find((item) => item.selected) ?? items[0];
		for (const item of this.items) item.isTabStop = item === stop;
	}

	private choose(item: AdsTreeItem): void {
		if (item.disabled) return;
		if (this.selection === "leaf" && item.isBranch) {
			item.toggle();
			return;
		}
		if (this.selection === "multiple") {
			selectWithDescendants(item, !item.selected);
			summarizeBranches(this.items);
		} else {
			const others = this.items.filter((other) => other !== item && other.selected);
			if (item.selected && others.length === 0) return;
			for (const other of others) other.selected = false;
			item.selected = true;
		}
		const selection = this.items.filter(({ selected }) => selected);
		this.dispatchEvent(new CustomEvent("ads-selection-change", { detail: { selection } }));
	}

	private readonly handleClick = (event: MouseEvent): void => {
		const path = event.composedPath();
		const item = path.find((target) => target instanceof AdsTreeItem);
		if (item?.closest("ads-tree") !== this || item.disabled) return;
		const inside = path.slice(0, path.indexOf(item));
		if (inside.some((target) => target instanceof Element && target.matches(controls))) return;
		item.focus({ preventScroll: true });
		if (item.isToggleClick(event)) item.toggle();
		else this.choose(item);
	};

	private readonly handleFocusIn = (event: FocusEvent): void => {
		if (!(event.target instanceof AdsTreeItem)) return;
		this.currentItem = event.target;
		this.placeTabStop();
	};

	private readonly handleKeyDown = (event: KeyboardEvent): void => {
		const item = event.target;
		// Une touche dans un champ ou un bouton placé dans le texte n'a pas l'élément pour cible
		if (!(item instanceof AdsTreeItem) || event.ctrlKey || event.metaKey || event.altKey) return;
		const action = this.keyActions[event.key];
		if (!action) return;
		event.preventDefault();
		action(item);
	};

	private readonly keyActions: Record<string, (item: AdsTreeItem) => void> = {
		ArrowDown: (item) => {
			this.moveFocus(item, 1);
		},
		ArrowUp: (item) => {
			this.moveFocus(item, -1);
		},
		ArrowRight: (item) => {
			if (this.isRightToLeft) this.leaveBranch(item);
			else this.enterBranch(item);
		},
		ArrowLeft: (item) => {
			if (this.isRightToLeft) this.enterBranch(item);
			else this.leaveBranch(item);
		},
		Home: () => this.reachableItems.at(0)?.focus(),
		End: () => this.reachableItems.at(-1)?.focus(),
		Enter: (item) => {
			this.choose(item);
		},
		" ": (item) => {
			this.choose(item);
		},
	};

	private get isRightToLeft(): boolean {
		return this.matches(":dir(rtl)");
	}

	/** Ouvre la branche ou, déjà ouverte, va à son premier élément. */
	private enterBranch(item: AdsTreeItem): void {
		if (!item.expanded) item.toggle();
		else this.reachableItems.find(({ parentItem }) => parentItem === item)?.focus();
	}

	/** Ferme la branche ou, déjà fermée, remonte à son parent. */
	private leaveBranch(item: AdsTreeItem): void {
		if (item.expanded && item.isBranch) item.toggle();
		else closestItem(item.parentItem, ({ disabled }) => !disabled)?.focus();
	}

	private moveFocus(from: AdsTreeItem, step: 1 | -1): void {
		const items = this.reachableItems;
		const place = items.indexOf(from) + step;
		if (place >= 0) items[place]?.focus();
	}
}

/** L'élément ou son plus proche parent qui convient. */
function closestItem(
	item: AdsTreeItem | undefined,
	isSuitable: (item: AdsTreeItem) => boolean,
): AdsTreeItem | undefined {
	return !item || isSuitable(item) ? item : closestItem(item.parentItem, isSuitable);
}

function isVisible({ hidden, parentItem }: AdsTreeItem): boolean {
	return !hidden && (!parentItem || (parentItem.expanded && isVisible(parentItem)));
}

function isInside(item: AdsTreeItem, nodes: Set<Node>): boolean {
	return nodes.has(item) || (item.parentItem !== undefined && isInside(item.parentItem, nodes));
}

customElements.define("ads-tree", AdsTree);

declare global {
	interface HTMLElementTagNameMap {
		"ads-tree": AdsTree;
	}
}
