/**
 * Contrôle natif qui reçoit le focus dans un `ads-*` ou un `wa-*`, ou l'élément lui-même. Un lecteur d'écran n'y lit que
 * les états posés sur ce contrôle.
 */
export function nativeControl(element: Element): Element {
	const inner = element.shadowRoot?.querySelector("button, a, wa-button");
	return inner ? nativeControl(inner) : element;
}

/** Attend le premier rendu d'un élément et de ceux qu'il contient, jusqu'à son contrôle natif. */
export async function whenControlRendered(element: Element): Promise<void> {
	if (!element.localName.includes("-")) return;
	await customElements.whenDefined(element.localName);
	if ("updateComplete" in element) await element.updateComplete;
	const inner = element.shadowRoot?.querySelector("wa-button");
	if (inner) await whenControlRendered(inner);
}
