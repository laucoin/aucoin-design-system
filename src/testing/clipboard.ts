/**
 * Colle un texte dans le champ qui a le focus, sans passer par le presse-papiers de la machine : les fichiers de tests
 * lancés en même temps le partagent.
 */
export function pasteInto(field: HTMLElement, text: string): void {
	const clipboardData = new DataTransfer();
	clipboardData.setData("text/plain", text);
	const paste = new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true, composed: true });
	field.shadowRoot?.activeElement?.dispatchEvent(paste);
}
