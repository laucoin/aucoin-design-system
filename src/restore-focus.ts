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
export function restoreFocus([origin, ...ancestors]: HTMLElement[]): void {
	// Après Web Awesome, qui ne rend le focus qu'à l'hôte d'un shadow DOM
	setTimeout(() => {
		origin?.focus();
		if (!isFocusLost()) return;
		const closest = ancestors.find((element) => element.isConnected && element.checkVisibility());
		if (closest) focusContainer(closest);
	});
}
