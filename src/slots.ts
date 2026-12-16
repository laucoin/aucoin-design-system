import type { ReactiveElement } from "lit";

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

/**
 * Affiche à nouveau le composant quand son texte change. Un framework réécrit souvent un texte sur place, et le navigateur
 * ne le signale pas au slot.
 */
export function followText(host: ReactiveElement): void {
	new MutationObserver(() => {
		host.requestUpdate();
	}).observe(host, { characterData: true, subtree: true });
}
