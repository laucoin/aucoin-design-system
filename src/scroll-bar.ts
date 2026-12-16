/** Fait défiler une barre jusqu'à un de ses éléments. `scrollIntoView` ferait aussi défiler la page. */
export function revealIn(bar: HTMLElement, element: HTMLElement): void {
	const visible = bar.getBoundingClientRect();
	const { left, right } = element.getBoundingClientRect();
	if (left < visible.left) bar.scrollLeft += left - visible.left;
	else if (right > visible.right) bar.scrollLeft += right - visible.right;
}

/**
 * Fait défiler une barre de sa largeur visible, sans glisser quand les animations sont réduites.
 *
 * @param bar - Barre qui défile.
 * @param direction - 1 pour la suite, -1 pour revenir, dans le sens de la lecture.
 */
export function scrollByPage(bar: HTMLElement, direction: number): void {
	const readingDirection = bar.matches(":dir(rtl)") ? -1 : 1;
	const isReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
	bar.scrollBy({
		left: direction * readingDirection * bar.clientWidth,
		behavior: isReduced ? "instant" : "smooth",
	});
}
