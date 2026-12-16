/** Ce que le choix multiple lit et écrit d'un élément d'arborescence. */
export interface SelectableItem {
	selected: boolean;
	isMixed: boolean;
	readonly disabled: boolean;
	readonly parentItem: SelectableItem | undefined;
	readonly childItems: SelectableItem[];
}

/** Coche ou décoche un élément avec tout ce qu'il contient, sauf ce qui est désactivé. */
export function selectWithDescendants(item: SelectableItem, isSelected: boolean): void {
	item.selected = isSelected;
	item.isMixed = false;
	for (const child of item.childItems) {
		if (!child.disabled) selectWithDescendants(child, isSelected);
	}
}

/** Un élément ajouté dans une branche cochée l'est aussi. `items` va des parents aux enfants. */
export function inheritSelection(items: SelectableItem[]): void {
	for (const item of items) {
		if (item.parentItem?.selected && !item.disabled) item.selected = true;
	}
}

/** Une branche est cochée quand tout ce qu'elle contient l'est, mixte quand une partie l'est. */
export function summarizeBranches(items: SelectableItem[]): void {
	for (const item of items.toReversed()) {
		const choices = item.childItems.filter((child) => !child.disabled);
		if (choices.length === 0) {
			item.isMixed = false;
			continue;
		}
		item.selected = choices.every((child) => child.selected);
		item.isMixed = !item.selected && choices.some((child) => child.selected || child.isMixed);
	}
}

/**
 * L'application a coché ou décoché une branche entière : son contenu la suit. Quand elle change aussi ce contenu, c'est lui
 * qui compte.
 */
export function followChangedBranches(changedItems: SelectableItem[]): void {
	const changedInside = new Set(changedItems.flatMap(ancestorsOf));
	for (const item of changedItems) {
		if (changedInside.has(item)) continue;
		const differs = item.childItems.some((child) => !child.disabled && child.selected !== item.selected);
		// Non cochée et mixte : c'est le résumé de son contenu, pas un choix de l'application
		const isSummary = item.isMixed && !item.selected;
		if (differs && !isSummary) selectWithDescendants(item, item.selected);
	}
}

function ancestorsOf({ parentItem }: SelectableItem): SelectableItem[] {
	return parentItem ? [parentItem, ...ancestorsOf(parentItem)] : [];
}
