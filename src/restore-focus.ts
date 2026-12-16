function parentOf(element: Element): Element | null {
	const root = element.getRootNode();
	return element.assignedSlot ?? element.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
}

/** Élément qui a le focus, jusque dans les shadow DOM, puis chacun de ses ancêtres jusqu'à `<body>` exclu. */
export function focusedPath(): HTMLElement[] {
	let focused = document.activeElement;
	while (focused?.shadowRoot?.activeElement) focused = focused.shadowRoot.activeElement;
	const path = [];
	for (let element = focused; element && element !== document.body; element = parentOf(element)) {
		if (element instanceof HTMLElement) path.push(element);
	}
	return path;
}

/** Le navigateur ne retire qu'à l'affichage suivant le focus d'un élément qui vient d'être masqué. */
function isFocusLost(): boolean {
	const focused = document.activeElement;
	return !focused || focused === document.body || !focused.checkVisibility();
}

function focusContainer(container: HTMLElement): void {
	if (!container.hasAttribute("tabindex")) {
		container.tabIndex = -1;
		container.addEventListener(
			"blur",
			() => {
				container.removeAttribute("tabindex");
			},
			{ once: true },
		);
	}
	container.focus();
}

/**
 * Rend le focus à l'élément qui l'avait. S'il ne peut plus le recevoir (retiré, masqué, désactivé), le focus va au plus
 * proche ancêtre encore visible, pour que la navigation au clavier reprenne au même endroit.
 *
 * @param path - L'élément qui avait le focus, puis ses ancêtres, du plus proche au plus lointain.
 */
export async function restoreFocus([origin, ...ancestors]: HTMLElement[]): Promise<void> {
	// Après Web Awesome, qui ne rend le focus qu'à l'hôte d'un shadow DOM
	await new Promise((resolve) => setTimeout(resolve));
	origin?.focus();
	if (!isFocusLost()) return;
	const closest = ancestors.find((element) => element.isConnected && element.checkVisibility());
	if (closest) focusContainer(closest);
}
