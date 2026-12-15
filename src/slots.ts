/**
 * Un slot du composant a-t-il un contenu ? Un slot vide transmis par un composant de l'application, un commentaire laissé
 * par un framework ou des espaces n'en sont pas un.
 */
export function hasContent(host: Element, slotName: string): boolean {
	return Array.from(host.childNodes)
		.filter((child) => (child instanceof Element ? child.slot === slotName : slotName === ""))
		.flatMap((child) => (child instanceof HTMLSlotElement ? child.assignedNodes({ flatten: true }) : [child]))
		.some((node) => node instanceof Element || (node instanceof Text && node.data.trim() !== ""));
}
